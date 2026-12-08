import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { MAX_ACCESS_BYTES, main, projectVendors, writeAccessJson } from "./mcp.mts";
import type { AccessFileData, CheckReportPrinted, ListReport } from "./mcp.mts";
import { PROBE_MAX_OUTPUT_BYTES, PROBE_TIMEOUT_MS } from "./mcp-vendors.mts";
import { captureIo, createTestDeps, tempFixture } from "./runtime/test-helpers.mts";
import type { RuntimeDeps, RunResult, SpawnOptions } from "./runtime/types.mts";

const base = createTestDeps();
const { fs, path } = base;
const MARKER = "SECRET-TOKEN-MARKER";

const registry = (servers: unknown[]): string => JSON.stringify({ schemaVersion: 1, servers });
const server = (id: string, vendors: string[] | "all" = "all") => ({ id, transport: "stdio", vendors });
const mcpJson = (names: string[], key = "mcpServers"): string => JSON.stringify({ [key]: Object.fromEntries(names.map((name) => [name, {}])) });

interface Run { code: number; out: string; err: string; report: () => ListReport }

function setup(t: TestContext, files: Record<string, string>): { project: string; home: string; run: (...args: string[]) => Run } {
  const root = tempFixture(base, files);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  const home = path.join(root, "home");
  for (const dir of [project, home]) fs.mkdirSync(dir, { recursive: true });
  const refuse = (): never => { throw new Error("list must not spawn a child process"); };
  const run = (...args: string[]): Run => {
    // HOME is always the temp one, so no test reads the real user configs.
    const deps: RuntimeDeps = { ...createTestDeps({ HOME: home }), child: { run: refuse, runSync: refuse, runBytesSync: refuse } };
    const captured = captureIo(deps);
    const code = main(["list", "--root", project, ...args], captured);
    const out = captured.out.join("");
    return { code, out, err: captured.err.join(""), report: () => JSON.parse(out) as ListReport };
  };
  return { project, home, run };
}

const stateOf = (report: ListReport, id: string, vendor: string) => report.results.find((item) => item.server === id && item.vendor === vendor)?.declared;

test("no registry prints an empty valid result and opens no vendor config", (t) => {
  const { run } = setup(t, { "project/.mcp.json": mcpJson(["hand-added"]) });
  const result = run("--json");
  assert.equal(result.code, 0);
  assert.deepEqual(result.report(), {
    schemaVersion: 1, registry: { status: "absent", code: null }, vendors: { status: "not-checked", ids: [] },
    servers: [], results: [], unlisted: [], invalidNameCount: 0, unreadableConfigs: [],
  });
  assert.match(run().out, /No MCP registry/);
});

test("list reports declared, not-declared and unlisted servers per vendor", (t) => {
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs"), server("search", ["codex", "other-vendor"])]),
    "project/.claude/keep": "",
    "project/.cursor/keep": "",
    "project/.mcp.json": mcpJson(["docs", "hand-added"]),
    "home/.codex/config.toml": "[mcp_servers.search]\n",
  });
  const report = run("--json").report();
  assert.deepEqual(report.vendors, { status: "ok", ids: ["claude-code", "cursor"] });
  assert.deepEqual(stateOf(report, "docs", "claude-code"), { state: "declared", scope: "project" });
  assert.deepEqual(stateOf(report, "docs", "cursor"), { state: "not-declared", scope: null });
  assert.deepEqual(stateOf(report, "search", "codex"), { state: "declared", scope: "user" });
  assert.equal(stateOf(report, "search", "other-vendor"), null);
  assert.deepEqual(report.unlisted, [{ server: "hand-added", vendor: "claude-code", scope: "project", configs: ["project:.mcp.json"] }]);
  const text = run().out;
  assert.match(text, /search {2}other-vendor {2}unsupported/);
  assert.match(text, /unlisted: hand-added/);
});

test("the same server at project and user scope reports both", (t) => {
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs", ["cursor"])]),
    "project/.cursor/mcp.json": mcpJson(["docs"]),
    "home/.cursor/mcp.json": mcpJson(["docs"]),
  });
  const report = run("--json").report();
  assert.deepEqual(stateOf(report, "docs", "cursor"), { state: "declared", scope: "both" });
  assert.deepEqual(report.results[0].configs, ["project:.cursor/mcp.json", "user:~/.cursor/mcp.json"]);
});

test("an unparseable config is config-unreadable and never not-declared", (t) => {
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs", ["cursor"])]),
    "project/.cursor/mcp.json": `{ ${MARKER}`,
  });
  const result = run("--json");
  assert.equal(result.code, 0);
  assert.deepEqual(stateOf(result.report(), "docs", "cursor"), { state: "config-unreadable", scope: null });
  assert.deepEqual(result.report().unreadableConfigs, [{ vendor: "cursor", config: "project:.cursor/mcp.json", code: "unparseable" }]);
  assert.ok(!(result.out + run().out).includes(MARKER));
});

test("tokens in env, args, headers, command and url never reach text or JSON output", (t) => {
  const entry = { command: MARKER, args: [MARKER], env: { KEY: MARKER }, headers: { Authorization: MARKER }, url: MARKER };
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs", ["claude-code", "codex", "cursor", "opencode"])]),
    "project/.mcp.json": JSON.stringify({ mcpServers: { docs: entry, extra: entry } }),
    "home/.claude.json": JSON.stringify({ oauthAccount: MARKER, mcpServers: { docs: entry } }),
    "project/.cursor/mcp.json": JSON.stringify({ mcpServers: { docs: entry } }),
    "project/opencode.json": JSON.stringify({ mcp: { docs: entry } }),
    "project/.codex/config.toml": `[mcp_servers.docs]\ncommand = "${MARKER}"\nargs = ["${MARKER}"]\n[mcp_servers.docs.env]\nKEY = "${MARKER}"\n[mcp_servers.docs.http_headers]\nA = "${MARKER}"\n`,
  });
  for (const result of [run(), run("--json")]) {
    assert.equal(result.code, 0);
    assert.match(result.out, /extra/);
    assert.ok(!(result.out + result.err).includes(MARKER));
  }
});

test("hostile server names are folded into one count and never printed", (t) => {
  const hostile = ["evil\u001b[2J", "z".repeat(300), "../escape"];
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs", ["cursor"])]),
    "project/.cursor/mcp.json": mcpJson(hostile),
  });
  for (const result of [run(), run("--json")]) {
    for (const part of ["evil", "z".repeat(65), "escape", "\u001b", "\\u001b"]) assert.ok(!result.out.includes(part), part);
  }
  assert.equal(run("--json").report().invalidNameCount, 3);
  assert.match(run().out, /invalid-name: 3 /);
});

test("a corrupt, off-schema or refused registry is registry-unreadable and is left untouched", (t) => {
  const { project, run } = setup(t, { "project/.project/mcp/registry.json": "" });
  const file = path.join(project, ".project/mcp/registry.json");
  const cases: [string, string][] = [
    [`{ ${MARKER}`, "unparseable"],
    [JSON.stringify({ schemaVersion: 2, servers: [] }), "schema"],
    [registry([{ ...server("docs"), command: MARKER }]), "schema"],
    [registry([server("../x")]), "schema"],
    [registry([server("docs"), server("docs")]), "schema"],
    [registry([{ id: "docs", transport: "pipe", vendors: "all" }]), "schema"],
    [registry([server("docs", [])]), "schema"],
  ];
  for (const [content, code] of cases) {
    fs.writeFileSync(file, content);
    const result = run("--json");
    assert.equal(result.code, 1, content);
    assert.deepEqual(result.report().registry, { status: "registry-unreadable", code }, content);
    assert.ok(!result.out.includes(MARKER));
    assert.equal(new TextDecoder().decode(fs.readBytesSync(file)), content);
  }
  fs.rmSync(file);
  fs.symlinkSync(path.join(project, "missing.json"), file);
  assert.deepEqual(run("--json").report().registry, { status: "registry-unreadable", code: "symlink" });
});

test("unresolved vendor discovery is reported without error text", (t) => {
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs")]),
    "project/.project/skills/vendors.json": `{ ${MARKER}`,
  });
  const result = run("--json");
  assert.equal(result.code, 0);
  assert.deepEqual(result.report().vendors, { status: "unresolved", ids: [] });
  assert.ok(!(result.out + result.err).includes(MARKER));
  assert.match(run().out, /vendors unresolved/);
});

test("bad arguments print usage without echoing them", (t) => {
  const { run } = setup(t, {});
  const result = run(`--${MARKER}`);
  assert.equal(result.code, 1);
  assert.match(result.err, /^Usage:/);
  assert.ok(!result.err.includes(MARKER));
});

// ---- S2 fixes from the real capture ----

test("OpenCode servers nested under mcp.servers are reported by list", (t) => {
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs", ["opencode"])]),
    "project/opencode.json": JSON.stringify({ mcp: { servers: { docs: {}, extra: {} } } }),
  });
  const report = run("--json").report();
  assert.deepEqual(stateOf(report, "docs", "opencode"), { state: "declared", scope: "project" });
  // The nesting key itself never reads as a server.
  assert.ok(!report.unlisted.some((item) => item.server === "servers"));
  assert.deepEqual(report.unlisted, [{ server: "extra", vendor: "opencode", scope: "project", configs: ["project:opencode.json"] }]);
});

test("Claude Code local scope is reported by list as scope local", (t) => {
  const { project, home, run } = setup(t, { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]) });
  fs.writeFileSync(path.join(home, ".claude.json"), JSON.stringify({ projects: { [project]: { mcpServers: { docs: {} } } } }));
  const report = run("--json").report();
  assert.deepEqual(stateOf(report, "docs", "claude-code"), { state: "declared", scope: "local" });
  assert.deepEqual(report.results[0].configs, ["local:~/.claude.json"]);
  assert.match(run().out, /declared \(local: ~\/\.claude\.json\)/);
});

test("list renders each scope once", (t) => {
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs", ["cursor"])]),
    "project/.claude/keep": "",
    "project/.cursor/mcp.json": mcpJson(["docs"]),
    "home/.cursor/mcp.json": mcpJson(["docs"]),
    "project/.mcp.json": mcpJson(["hand-added"]),
  });
  const text = run().out;
  assert.match(text, /docs {2}cursor {2}declared \(both: \.cursor\/mcp\.json, ~\/\.cursor\/mcp\.json\)/);
  assert.match(text, /unlisted: hand-added {2}claude-code {2}project: \.mcp\.json/);
  for (const duplicated of ["user: user:", "project: project:", "local: local:", "both: project:", "both: user:", "both: local:"]) {
    assert.ok(!text.includes(duplicated), duplicated);
  }
});

test("list spawns no child process", (t) => {
  // Every child method on the injected deps throws; a full list run proves the sentinel.
  const { run } = setup(t, {
    "project/.project/mcp/registry.json": registry([server("docs")]),
    "project/.claude/keep": "",
    "project/.mcp.json": mcpJson(["docs"]),
  });
  const result = run("--json");
  assert.equal(result.code, 0);
  assert.ok(result.report().results.length > 0);
});

// ---- check: harness with injected fake probe runners ----

/** One vendor's scripted probe run. Nothing here is ever really executed. */
interface FakeProbe {
  stdout?: string;
  status?: number;
  signal?: string | null;
  errorCode?: string;
  /** How much fake clock the run consumes. */
  elapsedMs?: number;
  /** The spawn itself fails, as a vanished executable would. */
  spawnError?: boolean;
}

interface ProbeCall { command: string; args: string[]; options: SpawnOptions }

const VENDOR_BY_COMMAND: Record<string, string> = { claude: "claude-code", codex: "codex", opencode: "opencode", "cursor-agent": "cursor" };
const noChild = (): never => { throw new Error("no child process expected here"); };

interface CheckRun {
  code: number;
  out: string;
  err: string;
  report: () => CheckReportPrinted;
  access: () => AccessFileData | null;
  accessRaw: () => string | null;
}

interface CheckWorld {
  project: string;
  home: string;
  bin: string;
  calls: ProbeCall[];
  run: (...args: string[]) => CheckRun;
}

function checkSetup(t: TestContext, options: {
  files?: Record<string, string>;
  /** Extra environment, or a function of the harness paths (for PATH-shaping tests). */
  env?: Record<string, string | undefined> | ((paths: { project: string; home: string; bin: string }) => Record<string, string | undefined>);
  /** Fake vendor executables placed on PATH; a vendor whose CLI is absent here resolves to nothing. */
  bin?: string[];
  probes?: Record<string, FakeProbe>;
  /** Applied to the deps before use, so tests can spy on filesystem writes. */
  wrapDeps?: (deps: RuntimeDeps) => RuntimeDeps;
}): CheckWorld {
  const root = tempFixture(base, options.files ?? {});
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  const home = path.join(root, "home");
  const bin = path.join(root, "bin");
  fs.mkdirSync(project);
  fs.mkdirSync(home);
  fs.mkdirSync(bin);
  for (const name of options.bin ?? ["claude", "codex", "opencode", "cursor-agent"]) {
    const file = path.join(bin, name);
    fs.writeFileSync(file, "stub\n");
    fs.chmodSync(file, 0o755);
  }
  const probes = options.probes ?? {};
  const calls: ProbeCall[] = [];
  let monotonic = 5_000;
  const extraEnv = typeof options.env === "function" ? options.env({ project, home, bin }) : options.env;
  const env: Record<string, string | undefined> = { HOME: home, PATH: bin, ...(extraEnv ?? {}) };
  const harness: RuntimeDeps = {
    ...createTestDeps(env),
    clock: { ...base.clock, monotonicMs: () => monotonic },
    child: {
      run: noChild,
      runBytesSync: noChild,
      runSync: (command: string, args: string[], probeOptions: SpawnOptions = {}): RunResult => {
        calls.push({ command, args, options: probeOptions });
        const script = probes[VENDOR_BY_COMMAND[path.basename(command)]] ?? {};
        if (script.spawnError) throw Object.assign(new Error("spawn failed"), { code: "ENOENT" });
        monotonic += script.elapsedMs ?? 1000;
        return {
          status: script.status ?? 0,
          signal: script.signal ?? null,
          stdout: script.stdout ?? "",
          stderr: "",
          errorCode: script.errorCode,
        };
      },
    },
  };
  const probeDeps = options.wrapDeps ? options.wrapDeps(harness) : harness;
  const run = (...args: string[]): CheckRun => {
    const captured = captureIo(probeDeps);
    const code = main(["check", "--root", project, ...args], captured);
    const out = captured.out.join("");
    const destination = path.join(project, ".project/mcp/access.json");
    return {
      code,
      out,
      err: captured.err.join(""),
      report: () => JSON.parse(out) as CheckReportPrinted,
      access: () => {
        try { return JSON.parse(fs.readFileSync(destination)) as AccessFileData; }
        catch { return null; }
      },
      accessRaw: () => {
        try { return fs.readFileSync(destination); }
        catch { return null; }
      },
    };
  };
  return { project, home, bin, calls, run };
}

const claudeLine = (name: string, status: string): string => `${name}: npx --token ${MARKER} --url https://${MARKER} - ${status}`;
const rowOf = (report: CheckReportPrinted, serverId: string, vendor: string) =>
  report.results.find((row) => row.server === serverId && row.vendor === vendor);

test("check maps every captured claude status and writes access.json", (t) => {
  const world = checkSetup(t, {
    files: {
      "project/.project/mcp/registry.json": registry([
        server("docs", ["claude-code"]), server("figma", ["claude-code"]), server("wiki", ["claude-code"]),
        server("broken", ["claude-code"]), server("untrusted", ["claude-code"]), server("ghost", ["claude-code"]),
        server("vanished", ["claude-code"]), server("absent", ["claude-code"]),
      ]),
      "project/.mcp.json": mcpJson(["docs", "figma", "wiki", "broken", "untrusted", "ghost", "vanished"]),
    },
    probes: {
      "claude-code": {
        stdout: [
          claudeLine("docs", "✔ Connected"),
          claudeLine("figma", "! Needs authentication"),
          claudeLine("wiki", "⏸ Pending approval (run `claude` to approve)"),
          claudeLine("untrusted", "- Not checked (folder not trusted; run `claude` here)"),
          claudeLine("broken", "✘ Failed to connect — CONNECTION_CLOSED: Connection closed"),
          claudeLine("ghost", "Status never seen before"),
          `claude.ai Gmail: account connector ${MARKER} - ✔ Connected`,
          "not a server line",
        ].join("\n"),
      },
    },
  });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  const report = result.report();
  const probeOf = (serverId: string) => rowOf(report, serverId, "claude-code")?.probe;
  assert.deepEqual(probeOf("docs"), { state: "connected", reason: null });
  assert.deepEqual(probeOf("figma"), { state: "needs-auth", reason: null });
  assert.deepEqual(probeOf("wiki"), { state: "needs-approval", reason: null });
  assert.deepEqual(probeOf("untrusted"), { state: "needs-approval", reason: null });
  assert.deepEqual(probeOf("broken"), { state: "failed", reason: null });
  assert.deepEqual(probeOf("ghost"), { state: "unknown", reason: "unrecognised-output" });
  assert.deepEqual(probeOf("vanished"), { state: "unknown", reason: "probe-not-listed" });
  assert.deepEqual(probeOf("absent"), { state: "not-declared", reason: null });
  assert.equal(rowOf(report, "figma", "claude-code")?.fix, "claude-login");
  assert.equal(rowOf(report, "wiki", "claude-code")?.fix, "approve-in-claude");
  assert.equal(rowOf(report, "docs", "claude-code")?.fix, null);
  assert.deepEqual(report.homes, { "claude-code": "HOME" });
  // claude.ai connectors are counted, never named.
  assert.deepEqual(report.vendorOnly, [{ vendor: "claude-code", connected: 1 }]);
  const access = result.access();
  assert.ok(access);
  assert.equal(access.schemaVersion, 1);
  assert.match(access.checkedAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
  assert.deepEqual(access.homes, { "claude-code": "HOME" });
  assert.equal(access.results.length, 8);
  assert.deepEqual(access.results.find((row) => row.server === "figma"), {
    server: "figma", vendor: "claude-code",
    declared: { state: "declared", scope: "project" },
    probe: { state: "needs-auth", reason: null },
    fix: "claude-login",
  });
  const text = world.run().out;
  assert.match(text, /docs {2}claude-code {2}declared \(project\) {2}connected/);
  assert.match(text, /figma {2}claude-code {2}declared \(project\) {2}needs-auth {2}fix: claude-login — /);
  assert.match(text, /untrusted {2}claude-code {2}declared \(project\) {2}needs-approval/);
  assert.match(text, /home: claude-code HOME/);
  assert.match(text, /access: written to \.project\/mcp\/access\.json/);
  assert.match(text, /claude-code: 1 vendor-only connected server/);
  for (const leak of [MARKER, "Gmail", "claude.ai"]) assert.ok(!(text + result.out + result.err).includes(leak), leak);
  assert.ok(!result.accessRaw()?.includes(MARKER));
});

test("check maps codex enabled, auth and config-only states from the four allowed fields", (t) => {
  const world = checkSetup(t, {
    files: {
      "project/.project/mcp/registry.json": registry([
        server("figma", ["codex"]), server("search", ["codex"]), server("docs", ["codex"]),
        server("ghost", ["codex"]), server("absent", ["codex"]),
      ]),
      "home/.codex/config.toml": "[mcp_servers.figma]\n[mcp_servers.search]\n[mcp_servers.docs]\n[mcp_servers.ghost]\n",
    },
    probes: {
      codex: {
        stdout: JSON.stringify([
          { name: "figma", enabled: true, auth_status: "not_logged_in", transport: { type: "streamable_http", url: `https://${MARKER}`, headers: { Authorization: MARKER } } },
          { name: "search", enabled: false, disabled_reason: "user", transport: { type: "stdio", command: MARKER, args: [MARKER], env: { KEY: MARKER } } },
          { name: "docs", enabled: true, auth_status: "unsupported", transport: { type: "stdio", command: MARKER } },
        ]),
      },
    },
  });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  const report = result.report();
  assert.deepEqual(rowOf(report, "figma", "codex"), {
    server: "figma", vendor: "codex", declared: { state: "declared", scope: "user" },
    probe: { state: "needs-auth", reason: null }, fix: "codex-login",
  });
  assert.deepEqual(rowOf(report, "search", "codex")?.probe, { state: "failed", reason: "disabled" });
  assert.equal(rowOf(report, "search", "codex")?.fix, "codex-enable");
  assert.deepEqual(rowOf(report, "docs", "codex")?.probe, { state: "unknown", reason: "vendor-reports-config-only" });
  assert.deepEqual(rowOf(report, "ghost", "codex")?.probe, { state: "unknown", reason: "probe-not-listed" });
  assert.deepEqual(rowOf(report, "absent", "codex")?.probe, { state: "not-declared", reason: null });
  assert.deepEqual(report.homes, { codex: "HOME" });
  for (const leak of [MARKER, "not_logged_in"]) assert.ok(!(result.out + world.run().out + (result.accessRaw() ?? "")).includes(leak), leak);
});

test("check reports opencode list disagreements and unknown output", (t) => {
  const files = {
    "project/.project/mcp/registry.json": registry([server("docs", ["opencode"]), server("ghost", ["opencode"])]),
    "project/opencode.json": JSON.stringify({ mcp: { servers: { docs: {} } } }),
  };
  const agreeing = checkSetup(t, { files, probes: { opencode: { stdout: "No MCP servers configured\n" } } });
  const result = agreeing.run("--json");
  assert.equal(result.code, 0);
  const report = result.report();
  // The list says none while a config declares one: never not-declared, never connected.
  assert.deepEqual(rowOf(report, "docs", "opencode")?.probe, { state: "unknown", reason: "vendor-list-disagrees" });
  assert.deepEqual(rowOf(report, "ghost", "opencode")?.probe, { state: "not-declared", reason: null });
  const other = checkSetup(t, { files, probes: { opencode: { stdout: "some future format\n" } } });
  const unknown = other.run("--json").report();
  assert.deepEqual(rowOf(unknown, "docs", "opencode")?.probe, { state: "unknown", reason: "unrecognised-output" });
  assert.deepEqual(rowOf(unknown, "ghost", "opencode")?.probe, { state: "unknown", reason: "unrecognised-output" });
});

test("check reports cursor as unknown without a CLI, and exits 0", (t) => {
  const world = checkSetup(t, {
    files: {
      "project/.project/mcp/registry.json": registry([server("docs", ["claude-code", "cursor"])]),
      "project/.claude/keep": "",
      "project/.cursor/mcp.json": mcpJson(["docs"]),
    },
    bin: ["claude"],
    probes: { "claude-code": { stdout: claudeLine("docs", "✔ Connected") } },
  });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  const report = result.report();
  assert.deepEqual(report.vendors, { status: "ok", ids: ["claude-code", "cursor"] });
  assert.deepEqual(rowOf(report, "docs", "cursor")?.probe, { state: "unknown", reason: "vendor-cli-missing" });
  assert.equal(rowOf(report, "docs", "cursor")?.fix, "vendor-cli-missing");
  assert.deepEqual(report.homes, { "claude-code": "HOME", cursor: "HOME" });
  const text = world.run().out;
  assert.match(text, /docs {2}cursor {2}declared \(project\) {2}unknown \(vendor-cli-missing\)/);
  assert.match(text, /fix: vendor-cli-missing — /);
});

test("a missing CLI yields unknown for that vendor and exit 0 overall", (t) => {
  const world = checkSetup(t, {
    files: { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code", "codex"])]) },
    bin: ["codex"],
    probes: { codex: { stdout: "[]" } },
  });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  const report = result.report();
  assert.deepEqual(rowOf(report, "docs", "claude-code")?.probe, { state: "unknown", reason: "cli-missing" });
  assert.equal(rowOf(report, "docs", "claude-code")?.fix, "vendor-cli-missing");
  assert.deepEqual(rowOf(report, "docs", "codex")?.probe, { state: "not-declared", reason: null });
  assert.ok(result.access());
});

test("forged executables and unsafe PATH entries are never spawned", (t) => {
  const files = { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]) };
  const forge = (world: CheckWorld): void => {
    for (const name of ["claude", "codex", "opencode", "cursor-agent"]) {
      const forged = path.join(world.project, name);
      fs.writeFileSync(forged, `forged ${MARKER}\n`);
      fs.chmodSync(forged, 0o755);
    }
  };
  // The project on PATH, an empty entry and a relative entry: only the clean absolute entry resolves.
  const world = checkSetup(t, {
    files,
    env: ({ project, bin }) => ({ PATH: [project, "", "relative/dir", bin].join(path.delimiter) }),
  });
  forge(world);
  const result = world.run("--json");
  assert.equal(result.code, 0);
  assert.equal(world.calls.length, 1);
  assert.equal(world.calls[0]?.command, fs.realpathSync(path.join(world.bin, "claude")));
  assert.equal(world.calls[0]?.options.env?.PATH, fs.realpathSync(world.bin));
  assert.ok(!result.out.includes(MARKER));
  // A PATH holding only the project root resolves to nothing: the forged file is never the fallback.
  const only = checkSetup(t, { files, env: ({ project }) => ({ PATH: project }) });
  forge(only);
  const refused = only.run("--json");
  assert.equal(refused.code, 0);
  assert.equal(only.calls.length, 0);
  assert.deepEqual(rowOf(refused.report(), "docs", "claude-code")?.probe, { state: "unknown", reason: "cli-missing" });
  // The refused probe still yields its unknown row in access.json.
  assert.deepEqual(refused.access()?.results[0]?.probe, { state: "unknown", reason: "cli-missing" });
});

test("the probe child gets an allow-listed env, closed stdin and the project as cwd and PWD", (t) => {
  const world = checkSetup(t, {
    files: { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]) },
    probes: { "claude-code": { stdout: claudeLine("docs", "✔ Connected") } },
  });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  assert.equal(world.calls.length, 1);
  const call = world.calls[0];
  assert.equal(call.command, fs.realpathSync(path.join(world.bin, "claude")));
  assert.deepEqual(call.args, ["mcp", "list"]);
  assert.equal(call.options.shell, false);
  assert.equal(call.options.stdio, "pipe");
  assert.equal(call.options.input, "");
  assert.equal(call.options.cwd, world.project);
  assert.equal(call.options.timeoutMs, PROBE_TIMEOUT_MS);
  assert.equal(call.options.maxBufferBytes, PROBE_MAX_OUTPUT_BYTES);
  assert.deepEqual(call.options.env, { PATH: world.bin, PWD: world.project, HOME: world.home });
});

test("vendor home variables are passed to the child and recorded as labels only", (t) => {
  const root = tempFixture(base, {});
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const profile = path.join(root, "claude-profile");
  const codexHome = path.join(root, "codex-home");
  fs.mkdirSync(profile);
  fs.mkdirSync(codexHome);
  const world = checkSetup(t, {
    files: { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code", "codex"])]) },
    env: { CLAUDE_CONFIG_DIR: profile, CODEX_HOME: codexHome },
    probes: {
      "claude-code": { stdout: claudeLine("docs", "✔ Connected") },
      codex: { stdout: "[]" },
    },
  });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  assert.deepEqual(result.report().homes, { "claude-code": "CLAUDE_CONFIG_DIR", codex: "CODEX_HOME" });
  const claude = world.calls.find((call) => path.basename(call.command) === "claude");
  const codex = world.calls.find((call) => path.basename(call.command) === "codex");
  assert.equal(claude?.options.env?.CLAUDE_CONFIG_DIR, profile);
  assert.equal(codex?.options.env?.CODEX_HOME, codexHome);
  // The path values themselves never reach any output; only the labels do.
  for (const output of [result.out, world.run().out, result.accessRaw() ?? ""]) {
    assert.ok(!output.includes(profile));
    assert.ok(!output.includes(codexHome));
  }
});

test("a timeout, signal exit, non-zero exit, cap overflow or launch failure is unknown", (t) => {
  const cases: [string, FakeProbe, string][] = [
    ["timeout", { errorCode: "ETIMEDOUT" }, "probe-timeout"],
    ["signal exit", { signal: "SIGKILL", status: null }, "probe-signal"],
    ["non-zero exit", { status: 3 }, "probe-exit"],
    ["output cap overflow", { errorCode: "ENOBUFS" }, "probe-output-overflow"],
    ["launch failure", { spawnError: true }, "probe-failed"],
  ];
  for (const [name, script, reason] of cases) {
    const world = checkSetup(t, {
      files: {
        "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]),
        "project/.mcp.json": mcpJson(["docs"]),
      },
      probes: { "claude-code": { ...script, stdout: script.errorCode === undefined && !script.spawnError ? claudeLine("docs", "✔ Connected") : "" } },
    });
    const result = world.run("--json");
    assert.equal(result.code, 0, name);
    assert.deepEqual(rowOf(result.report(), "docs", "claude-code")?.probe, { state: "unknown", reason }, name);
    assert.deepEqual(rowOf(result.report(), "docs", "claude-code")?.fix, null, name);
    assert.ok(result.access(), name);
  }
});

// Regression: real `codex mcp list` returns in about 35 ms; speed alone is no evidence of forgery
// (forged binaries are excluded by executable resolution instead).
test("a fast real probe is trusted", (t) => {
  const world = checkSetup(t, {
    files: {
      "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]),
      "project/.mcp.json": mcpJson(["docs"]),
    },
    probes: { "claude-code": { elapsedMs: 35, stdout: claudeLine("docs", "✔ Connected") } },
  });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  assert.equal(rowOf(result.report(), "docs", "claude-code")?.probe.state, "connected");
});

test("a probe state overrides a config that could not be read", (t) => {
  const world = checkSetup(t, {
    files: { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]) },
    probes: { "claude-code": { stdout: claudeLine("docs", "✔ Connected") } },
  });
  // The project config is a symlink, so the declaration itself is config-unreadable.
  fs.writeFileSync(path.join(world.project, "real.json"), mcpJson(["docs"]));
  fs.symlinkSync(path.join(world.project, "real.json"), path.join(world.project, ".mcp.json"));
  const report = world.run("--json").report();
  assert.deepEqual(rowOf(report, "docs", "claude-code")?.declared, { state: "config-unreadable", scope: null });
  assert.deepEqual(rowOf(report, "docs", "claude-code")?.probe, { state: "connected", reason: null });
});

test("check --vendor filters rows, probes and homes to one vendor", (t) => {
  const world = checkSetup(t, {
    files: { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code", "codex"])]) },
    probes: {
      "claude-code": { stdout: claudeLine("docs", "✔ Connected") },
      codex: { stdout: "[]" },
    },
  });
  const result = world.run("--json", "--vendor", "codex");
  assert.equal(result.code, 0);
  const report = result.report();
  assert.equal(report.results.length, 1);
  assert.equal(report.results[0]?.vendor, "codex");
  assert.deepEqual(report.homes, { codex: "HOME" });
  assert.deepEqual(report.vendorOnly, []);
  assert.equal(world.calls.length, 1);
  assert.equal(path.basename(world.calls[0]?.command ?? ""), "codex");
  assert.ok(result.access());
});

test("an unsupported vendor gets probe unsupported and no child run", (t) => {
  const world = checkSetup(t, {
    files: { "project/.project/mcp/registry.json": registry([server("docs", ["other-vendor"])]) },
  });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  assert.deepEqual(rowOf(result.report(), "docs", "other-vendor"), {
    server: "docs", vendor: "other-vendor", declared: null,
    probe: { state: "unsupported", reason: null }, fix: null,
  });
  assert.deepEqual(result.report().homes, { "other-vendor": null });
  assert.equal(world.calls.length, 0);
  assert.match(world.run().out, /docs {2}other-vendor {2}unsupported/);
});

test("check without a registry writes an empty access.json and exits 0", (t) => {
  const world = checkSetup(t, { files: {} });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  assert.equal(world.calls.length, 0);
  const access = result.access();
  assert.deepEqual(access, { schemaVersion: 1, checkedAt: access?.checkedAt, homes: {}, results: [] });
  assert.match(access?.checkedAt ?? "", /^20\d\d-/);
  assert.match(world.run().out, /No MCP registry .* nothing to check/);
  assert.match(world.run().out, /access: written to \.project\/mcp\/access\.json/);
});

test("check with an unreadable registry exits 1 without probing or writing", (t) => {
  const previous = JSON.stringify({ schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z", homes: {}, results: [] });
  const world = checkSetup(t, {
    files: {
      "project/.project/mcp/registry.json": `{ ${MARKER}`,
      "project/.mcp.json": mcpJson(["docs"]),
      "project/.project/mcp/access.json": previous,
    },
    probes: { "claude-code": { stdout: claudeLine("docs", "✔ Connected") } },
  });
  const result = world.run("--json");
  assert.equal(result.code, 1);
  assert.equal(result.report().registry.status, "registry-unreadable");
  assert.equal(result.report().access.status, "skipped");
  assert.equal(world.calls.length, 0);
  assert.equal(result.accessRaw(), previous);
  assert.match(world.run().out, /registry-unreadable/);
});

test("access.json is written through a temp file opened wx and one rename", (t) => {
  interface RecordedWrite { file: string; flag: string | undefined }
  const writes: RecordedWrite[] = [];
  const renames: { from: string; to: string }[] = [];
  const links: { from: string; to: string }[] = [];
  const world = checkSetup(t, {
    files: { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]) },
    probes: { "claude-code": { stdout: claudeLine("docs", "✔ Connected") } },
    wrapDeps: (deps) => ({
      ...deps,
      fs: {
        ...deps.fs,
        openSync: (file: string, flags: string | number, mode?: number) => {
          if (typeof flags === "string") writes.push({ file, flag: flags });
          return deps.fs.openSync(file, flags, mode);
        },
        renameSync: (from: string, to: string) => {
          renames.push({ from, to });
          return deps.fs.renameSync(from, to);
        },
        linkSync: (from: string, to: string) => {
          links.push({ from, to });
          return deps.fs.linkSync(from, to);
        },
      },
    }),
  });
  const destination = path.join(world.project, ".project/mcp/access.json");
  const result = world.run();
  assert.equal(result.code, 0);
  assert.equal(writes.length, 1);
  assert.notEqual(writes[0]?.file, destination);
  assert.equal(writes[0]?.flag, "wx");
  // A first write is an exclusive link; replacing an existing file is one rename.
  const published = path.join(fs.realpathSync(world.project), ".project/mcp/access.json");
  assert.deepEqual(links, [{ from: writes[0]?.file, to: published }]);
  assert.deepEqual(renames, []);
  assert.equal(world.run().code, 0);
  assert.deepEqual(renames, [{ from: writes[1]?.file, to: published }]);
  assert.equal(links.length, 1);
  // No temp file is left behind.
  const directory = path.join(world.project, ".project/mcp");
  assert.deepEqual(fs.readdirSync(directory).sort(), ["access.json", "registry.json"]);
});

// ---- access.json writer guards ----

function writerProject(t: TestContext, files: Record<string, string> = {}): { project: string; outside: string } {
  const root = fs.realpathSync(tempFixture(base, files));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  const outside = path.join(root, "outside");
  for (const dir of [project, outside]) fs.mkdirSync(dir, { recursive: true });
  return { project, outside };
}

const withFs = (overrides: Partial<RuntimeDeps["fs"]>): RuntimeDeps => ({ ...base, fs: { ...base.fs, ...overrides } });
const refusedAs = (code: string) => ({ status: "refused", code });
const fail = (code: string): never => { throw Object.assign(new Error(MARKER), { code }); };

test("the writer refuses a symlinked ancestor and writes nothing through it", (t) => {
  for (const link of [".project", ".project/mcp"]) {
    const { project, outside } = writerProject(t);
    fs.mkdirSync(path.dirname(path.join(project, link)), { recursive: true });
    fs.symlinkSync(outside, path.join(project, link));
    assert.deepEqual(writeAccessJson(project, "{}\n", base), refusedAs("symlink"), link);
    assert.deepEqual(fs.readdirSync(outside), [], link);
  }
});

test("the writer refuses a non-directory ancestor and a non-regular destination", (t) => {
  for (const file of [".project", ".project/mcp"]) {
    const { project } = writerProject(t, { [`project/${file}`]: "kept" });
    assert.deepEqual(writeAccessJson(project, "{}\n", base), refusedAs("no-directory"), file);
    assert.equal(fs.readFileSync(path.join(project, file)), "kept");
  }
  const { project } = writerProject(t);
  fs.mkdirSync(path.join(project, ".project/mcp/access.json"), { recursive: true });
  assert.deepEqual(writeAccessJson(project, "{}\n", base), refusedAs("not-regular-file"));
});

test("only a missing destination counts as absent", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const destination = path.join(project, ".project/mcp/access.json");
  const deps = withFs({ lstatSync: (file) => file === destination ? fail("EACCES") : base.fs.lstatSync(file) });
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("write-failed"));
  assert.equal(fs.readFileSync(destination), "previous");
});

test("the writer refuses more than the shared bound before creating anything", (t) => {
  const { project } = writerProject(t);
  assert.deepEqual(writeAccessJson(project, "x".repeat(MAX_ACCESS_BYTES + 1), base), refusedAs("oversize"));
  assert.deepEqual(fs.readdirSync(project), []);
  // The bound counts bytes, not characters.
  assert.deepEqual(writeAccessJson(project, "é".repeat(MAX_ACCESS_BYTES / 2 + 1), base), refusedAs("oversize"));
  assert.deepEqual(writeAccessJson(project, "x".repeat(MAX_ACCESS_BYTES), base), { status: "written" });
});

test("a failed rename removes the temp file and keeps the previous bytes", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  assert.deepEqual(writeAccessJson(project, "{}\n", withFs({ renameSync: () => fail("EIO") })), refusedAs("write-failed"));
  const directory = path.join(project, ".project/mcp");
  assert.deepEqual(fs.readdirSync(directory), ["access.json"]);
  assert.equal(fs.readFileSync(path.join(directory, "access.json")), "previous");
});

test("a temp name the writer did not create is never removed", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/.access.json.taken.tmp": "someone else" });
  const deps: RuntimeDeps = { ...base, crypto: { ...base.crypto, randomUUID: () => "taken" } };
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("write-failed"));
  assert.equal(fs.readFileSync(path.join(project, ".project/mcp/.access.json.taken.tmp")), "someone else");
});

test("cleanup leaves a file swapped in under the temp name", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const temp = path.join(project, ".project/mcp/.access.json.swapped.tmp");
  const deps: RuntimeDeps = {
    ...withFs({ renameSync: () => {
      // Written beside the temp first, so the replacement cannot reuse its inode.
      fs.writeFileSync(`${temp}.other`, "someone else");
      fs.renameSync(`${temp}.other`, temp);
      return fail("EIO");
    } }),
    crypto: { ...base.crypto, randomUUID: () => "swapped" },
  };
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("write-failed"));
  assert.equal(fs.readFileSync(temp), "someone else");
});

/** Runs `change` after the temp file is written and before it is published. */
const duringWrite = (change: () => void): RuntimeDeps => withFs({ fsyncSync: (descriptor) => { base.fs.fsyncSync(descriptor); change(); } });

test("an ancestor swapped during the write is refused at publish", (t) => {
  const { project, outside } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const directory = path.join(project, ".project/mcp");
  const moved = path.join(outside, "mcp");
  // The directory is moved out and linked back, so the destination and temp keep their identity.
  const deps = duringWrite(() => {
    fs.renameSync(directory, moved);
    fs.symlinkSync(moved, directory);
  });
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"));
  assert.equal(fs.readFileSync(path.join(moved, "access.json")), "previous");
  // Cleanup does not follow the swapped ancestor either.
  assert.equal(fs.readdirSync(moved).length, 2);
});

test("a destination changed during the write is refused at publish", (t) => {
  const replaced = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const file = path.join(replaced.project, ".project/mcp/access.json");
  const swap = duringWrite(() => {
    fs.writeFileSync(`${file}.other`, "newer");
    fs.renameSync(`${file}.other`, file);
  });
  assert.deepEqual(writeAccessJson(replaced.project, "{}\n", swap), refusedAs("changed"));
  assert.equal(fs.readFileSync(file), "newer");

  const linked = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const leaf = path.join(linked.project, ".project/mcp/access.json");
  const link = duringWrite(() => {
    fs.rmSync(leaf);
    fs.symlinkSync(path.join(linked.outside, "target"), leaf);
  });
  assert.deepEqual(writeAccessJson(linked.project, "{}\n", link), refusedAs("symlink"));
  assert.ok(fs.lstatSync(leaf).isSymbolicLink());
});

test("a file created at an absent destination just before publish is not overwritten", (t) => {
  const { project } = writerProject(t);
  const destination = path.join(project, ".project/mcp/access.json");
  const deps = withFs({ linkSync: (from, to) => {
    fs.writeFileSync(destination, "theirs");
    base.fs.linkSync(from, to);
  } });
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"));
  assert.equal(fs.readFileSync(destination), "theirs");
  assert.deepEqual(fs.readdirSync(path.dirname(destination)), ["access.json"]);
});

test("a filesystem without hard links still gets a first write", (t) => {
  for (const code of ["EPERM", "ENOTSUP", "EOPNOTSUPP", "ENOSYS", "EXDEV"]) {
    const { project } = writerProject(t);
    assert.deepEqual(writeAccessJson(project, "{}\n", withFs({ linkSync: () => fail(code) })), { status: "written" }, code);
    assert.deepEqual(fs.readdirSync(path.join(project, ".project/mcp")), ["access.json"], code);
  }
});

test("any other link error refuses the write instead of falling back to rename", (t) => {
  const { project } = writerProject(t);
  assert.deepEqual(writeAccessJson(project, "{}\n", withFs({ linkSync: () => fail("EIO") })), refusedAs("write-failed"));
  assert.deepEqual(fs.readdirSync(path.join(project, ".project/mcp")), []);
});

test("without hard links, a file created before the rename is not overwritten", (t) => {
  const { project } = writerProject(t);
  const destination = path.join(project, ".project/mcp/access.json");
  const deps = withFs({ linkSync: () => {
    fs.writeFileSync(destination, "theirs");
    return fail("ENOTSUP");
  } });
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"));
  assert.equal(fs.readFileSync(destination), "theirs");
  assert.deepEqual(fs.readdirSync(path.dirname(destination)), ["access.json"]);
});

test("a destination edited in place during the write is refused at publish", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const file = path.join(project, ".project/mcp/access.json");
  // Same inode, new bytes: only size or mtime shows the edit.
  const deps = duringWrite(() => fs.appendFileSync(file, " and newer"));
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"));
  assert.equal(fs.readFileSync(file), "previous and newer");
});

test("a temp file replaced or edited during the write is never published", (t) => {
  for (const change of ["replace", "append"] as const) {
    const { project } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
    const directory = path.join(project, ".project/mcp");
    const deps = duringWrite(() => {
      const temp = path.join(directory, fs.readdirSync(directory).find((name) => name.endsWith(".tmp")) as string);
      if (change === "append") fs.appendFileSync(temp, "injected");
      else { fs.rmSync(temp); fs.writeFileSync(temp, "{}\n"); }
    });
    assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"), change);
    assert.equal(fs.readFileSync(path.join(directory, "access.json")), "previous", change);
  }
});

test("a same-length in-place edit of the destination is refused at publish", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const file = path.join(project, ".project/mcp/access.json");
  // Same inode and size; only the modification time shows the edit.
  const deps = duringWrite(() => {
    fs.writeFileSync(file, "PREVIOUS", { flag: "r+" });
    const later = new Date(fs.statSync(file).mtimeMs + 5000);
    fs.utimesSync(file, later, later);
  });
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"));
  assert.equal(fs.readFileSync(file), "PREVIOUS");
});

test("a same-length in-place edit of the temp file is never published", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const directory = path.join(project, ".project/mcp");
  const deps = duringWrite(() => {
    const temp = path.join(directory, fs.readdirSync(directory).find((name) => name.endsWith(".tmp")) as string);
    fs.writeFileSync(temp, "XX\n", { flag: "r+" });
    const later = new Date(fs.statSync(temp).mtimeMs + 5000);
    fs.utimesSync(temp, later, later);
  });
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"));
  assert.equal(fs.readFileSync(path.join(directory, "access.json")), "previous");
});

test("without hard links, a temp changed before the fallback rename is not published", (t) => {
  const { project } = writerProject(t);
  const directory = path.join(project, ".project/mcp");
  const deps = withFs({ linkSync: (from) => {
    fs.appendFileSync(from, "injected");
    return fail("ENOTSUP");
  } });
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"));
  assert.ok(!fs.readdirSync(directory).includes("access.json"));
});

test("a project root moved and linked back during the write is refused", (t) => {
  const { project, outside } = writerProject(t, { "project/.project/mcp/access.json": "previous" });
  const moved = path.join(outside, "moved");
  const deps = duringWrite(() => {
    fs.renameSync(project, moved);
    fs.symlinkSync(moved, project);
  });
  assert.deepEqual(writeAccessJson(project, "{}\n", deps), refusedAs("changed"));
  assert.equal(fs.readFileSync(path.join(moved, ".project/mcp/access.json")), "previous");
});

// ---- registry bounds, vendor override guard, errors and the Claude warning ----

test("the registry bounds are enforced", (t) => {
  const { project, run } = setup(t, { "project/.project/mcp/registry.json": "" });
  const file = path.join(project, ".project/mcp/registry.json");
  const servers = (count: number) => Array.from({ length: count }, (_, index) => server(`s${index}`, ["cursor"]));
  const vendors = (count: number) => Array.from({ length: count }, (_, index) => `v${index}`);
  const sized = (bytes: number) => registry([server("docs", ["cursor"])]).padEnd(bytes, " ");
  const read = (content: string) => {
    fs.writeFileSync(file, content);
    return run("--json").report().registry;
  };
  const ok = { status: "ok", code: null };
  const schema = { status: "registry-unreadable", code: "schema" };
  assert.deepEqual(read(registry(servers(256))), ok);
  assert.deepEqual(read(registry(servers(257))), schema);
  assert.deepEqual(read(registry([server("docs", vendors(32))])), ok);
  assert.deepEqual(read(registry([server("docs", vendors(33))])), schema);
  for (const id of ["Bad_Vendor", "-x", "x".repeat(65)]) assert.deepEqual(read(registry([server("docs", [id])])), schema, id);
  assert.deepEqual(read(sized(256 * 1024)), ok);
  assert.deepEqual(read(sized(256 * 1024 + 1)), { status: "registry-unreadable", code: "oversize" });
});

test("a symlinked or oversize vendors override is never read, and discovery is unresolved", (t) => {
  const override = JSON.stringify({ schemaVersion: 1, vendors: [] });
  const files = { "project/.project/mcp/registry.json": registry([server("docs")]), "project/.claude/keep": "" };
  const linked = setup(t, { ...files, "project/real-vendors.json": override });
  fs.mkdirSync(path.join(linked.project, ".project/skills"), { recursive: true });
  fs.symlinkSync(path.join(linked.project, "real-vendors.json"), path.join(linked.project, ".project/skills/vendors.json"));
  assert.deepEqual(linked.run("--json").report().vendors, { status: "unresolved", ids: [] });
  const large = setup(t, { ...files, "project/.project/skills/vendors.json": override.padEnd(256 * 1024 + 1, " ") });
  assert.deepEqual(large.run("--json").report().vendors, { status: "unresolved", ids: [] });
});

test("discovery uses the guarded override bytes and never reopens the file by path", (t) => {
  const { project } = writerProject(t, {
    "project/.project/skills/vendors.json": JSON.stringify({ schemaVersion: 1, vendors: [{ id: "extra", detect: [".extra"], project: ".extra/skills", global: null }] }),
  });
  const deps = withFs({ readFileSync: () => fail("EIO") });
  assert.deepEqual(projectVendors(project, deps), { status: "ok", ids: ["extra"] });
});

test("an unexpected failure prints a fixed code and never the error message", (t) => {
  const { project } = writerProject(t);
  for (const [code, shown] of [["EACCES", "EACCES"], [`bad ${MARKER}`, "error"]]) {
    for (const action of ["list", "check"]) {
      const captured = captureIo(withFs({ realpathSync: () => fail(code) }));
      assert.equal(main([action, "--root", project], captured), 1);
      assert.equal(captured.err.join(""), `mcp: ${action} failed (${shown})\n`);
      assert.deepEqual(captured.out, []);
    }
  }
});

test("check warns once, before the Claude status command runs, and only when it probes Claude", (t) => {
  const warning = "mcp: claude's own status command may update its user config and start servers you already approved\n";
  const events: string[] = [];
  const world = checkSetup(t, {
    files: { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code", "codex"])]) },
    probes: { codex: { stdout: "[]" } },
    wrapDeps: (deps) => ({
      ...deps,
      child: { ...deps.child, runSync: (command, args, options) => {
        events.push(path.basename(command));
        return deps.child.runSync(command, args, options);
      } },
    }),
  });
  for (const args of [[], ["--json"]]) {
    const result = world.run(...args);
    assert.equal(result.err, warning);
    assert.ok(!result.out.includes(warning.trim()));
  }
  events.length = 0;
  assert.equal(world.run("--vendor", "codex").err, "");
  assert.deepEqual(events, ["codex"]);

  const ordered: string[] = [];
  const captured = captureIo(createTestDeps({ HOME: world.home, PATH: world.bin }));
  captured.io.stderr.write = (text: string) => { ordered.push(text); };
  captured.child = { run: noChild, runBytesSync: noChild, runSync: (command) => {
    ordered.push(path.basename(command));
    return { status: 0, signal: null, stdout: "", stderr: "" };
  } };
  main(["check", "--root", world.project, "--vendor", "claude-code"], captured);
  assert.deepEqual(ordered, [warning, "claude"]);
});

test("a failed write leaves the previous access.json byte-identical", (t) => {
  const world = checkSetup(t, { files: { "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]) } });
  const first = world.run();
  assert.equal(first.code, 0);
  const previous = first.accessRaw();
  assert.ok(previous);
  const directory = path.join(world.project, ".project/mcp");
  fs.chmodSync(directory, 0o555);
  try {
    const failed = world.run();
    assert.equal(failed.code, 1);
    assert.match(failed.err, /mcp: access write refused \(write-failed\)/);
    assert.equal(failed.accessRaw(), previous);
    assert.match(failed.out, /access: write refused \(write-failed\)/);
  } finally {
    fs.chmodSync(directory, 0o755);
  }
});

test("a symlinked access.json destination is refused and never replaced", (t) => {
  const previous = JSON.stringify({ schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z", homes: {}, results: [] });
  const world = checkSetup(t, {
    files: {
      "project/.project/mcp/registry.json": registry([server("docs", ["claude-code"])]),
      "project/elsewhere.json": previous,
    },
  });
  fs.symlinkSync(path.join(world.project, "elsewhere.json"), path.join(world.project, ".project/mcp/access.json"));
  const result = world.run();
  assert.equal(result.code, 1);
  assert.match(result.err, /mcp: access write refused \(symlink\)/);
  assert.equal(result.accessRaw(), previous);
  assert.ok(fs.lstatSync(path.join(world.project, ".project/mcp/access.json")).isSymbolicLink());
  assert.deepEqual(fs.readdirSync(path.join(world.project, ".project/mcp")).sort(), ["access.json", "registry.json"]);
});

test("check usage errors print usage and never probe", (t) => {
  const world = checkSetup(t, { files: { "project/.project/mcp/registry.json": registry([server("docs")]) } });
  for (const args of [["--bogus"], ["--vendor"], ["--vendor", "Not_Valid"], ["--vendor", "codex", "--extra"]]) {
    const result = world.run(...args);
    assert.equal(result.code, 1, args.join(" "));
    assert.match(result.err, /^Usage:/);
  }
  const listVendor = setup(t, {});
  const badList = listVendor.run("--vendor", "codex");
  assert.equal(badList.code, 1);
  assert.match(badList.err, /^Usage:/);
  assert.equal(world.calls.length, 0);
});
