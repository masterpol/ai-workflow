import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { MAX_ACCESS_BYTES, buildCheck, main, mergedAccessData, parseLegacyRegistry, projectVendors, readRegistry, writeAccessJson, writeMcpDataFile } from "./mcp.mts";
import type { McpDataFile } from "./mcp.mts";
import type { AccessFileData, CheckReportPrinted, ListReport, MigrateReport } from "./mcp.mts";
import { MAX_CONFIG_BYTES, loadConfig, mcpBlockLines, patchMcpBlock, registerIntegrationValidator, writeMcpSection } from "./runtime/config.mts";
import { emitToon } from "./config-migrate.mts";
import { PROBE_MAX_OUTPUT_BYTES, PROBE_TIMEOUT_MS } from "./mcp-vendors.mts";
import { captureIo, createTestDeps, scriptedHttpsGet, tempFixture, toonFixtureText } from "./runtime/test-helpers.mts";
import type { HttpsGetResult, RuntimeDeps, RunResult, SpawnOptions } from "./runtime/types.mts";

const base = createTestDeps();
const { fs, path } = base;
const MARKER = "SECRET-TOKEN-MARKER";

/** One toon server entry (`integrations.mcp.servers.<id>`); stdio like the old registry helper. */
const server = (id: string, vendors: string[] | "all" = "all") => ({ id, transport: "stdio", vendors });
/** A legacy 09a registry file: fixtures only, never read as the list. */
const legacyRegistry = (servers: ReturnType<typeof server>[]): string => JSON.stringify({ schemaVersion: 1, servers });
/** The toon text built in the test: the valid baseline plus an `integrations.mcp.servers` block for `entries`. */
const mcpToon = (entries: ReturnType<typeof server>[], baseline: string = toonFixtureText()): string => {
  const lines = entries.flatMap(({ id, transport, vendors }) => [
    `      ${id}:`,
    `        transport: ${transport}`,
    vendors === "all" ? "        vendors: all" : `        vendors[${vendors.length}]: ${vendors.join(",")}`,
  ]);
  return baseline.replace("doctor:", `  mcp:\n    servers:\n${lines.join("\n")}\ndoctor:`);
};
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

test("no MCP list prints an empty valid result and opens no vendor config", (t) => {
  const { run } = setup(t, { "project/.mcp.json": mcpJson(["hand-added"]) });
  const result = run("--json");
  assert.equal(result.code, 0);
  assert.deepEqual(result.report(), {
    schemaVersion: 1, registry: { status: "absent", code: null, legacy: false }, vendors: { status: "not-checked", ids: [] },
    servers: [], results: [], unlisted: [], invalidNameCount: 0, unreadableConfigs: [],
  });
  assert.match(run().out, /No MCP registry/);
});

test("list reports declared, not-declared and unlisted servers per vendor", (t) => {
  const { run } = setup(t, {
    "project/ai-workflow.toon": mcpToon([server("docs"), server("search", ["codex", "other-vendor"])]),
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
    "project/ai-workflow.toon": mcpToon([server("docs", ["cursor"])]),
    "project/.cursor/mcp.json": mcpJson(["docs"]),
    "home/.cursor/mcp.json": mcpJson(["docs"]),
  });
  const report = run("--json").report();
  assert.deepEqual(stateOf(report, "docs", "cursor"), { state: "declared", scope: "both" });
  assert.deepEqual(report.results[0].configs, ["project:.cursor/mcp.json", "user:~/.cursor/mcp.json"]);
});

test("an unparseable config is config-unreadable and never not-declared", (t) => {
  const { run } = setup(t, {
    "project/ai-workflow.toon": mcpToon([server("docs", ["cursor"])]),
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
    "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code", "codex", "cursor", "opencode"])]),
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
    "project/ai-workflow.toon": mcpToon([server("docs", ["cursor"])]),
    "project/.cursor/mcp.json": mcpJson(hostile),
  });
  for (const result of [run(), run("--json")]) {
    for (const part of ["evil", "z".repeat(65), "escape", "\u001b", "\\u001b"]) assert.ok(!result.out.includes(part), part);
  }
  assert.equal(run("--json").report().invalidNameCount, 3);
  assert.match(run().out, /invalid-name: 3 /);
});

test("an invalid, refused or oversize toon is registry-unreadable, untouched, and reports only its code", (t) => {
  const { project, run } = setup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const file = path.join(project, "ai-workflow.toon");
  const withMcp = (serverLines: string): string => toonFixtureText().replace("doctor:", `  mcp:\n    servers:\n${serverLines}doctor:`);
  const docs = "      docs:\n        transport: stdio\n";
  const cases: [string, string][] = [
    [`${toonFixtureText()}\nnot toon: ${MARKER} line`, "PARSER-UNRECOGNIZED"],
    [toonFixtureText({ schemaVersion: 2 }), "CONFIG-SCHEMA-VERSION-UNKNOWN"],
    [`\uFEFF${toonFixtureText()}`, "CONFIG-SCHEMA-VERSION-UNKNOWN"],
    [withMcp(`${docs}        vendors: ${MARKER}\n`), "CONFIG-MCP-VENDORS-INVALID"],
    [withMcp(`${docs}        vendors[2]: codex,NotVendor\n`), "CONFIG-MCP-VENDORS-INVALID"],
    [withMcp(`${docs}        vendors: all\n        command: npx -y ${MARKER}\n`), "PARSER-UNRECOGNIZED"],
    [withMcp("      docs:\n        transport: websocket\n        vendors: all\n"), "CONFIG-MCP-TRANSPORT-INVALID"],
    [withMcp("      BAD_ID:\n        transport: stdio\n        vendors: all\n"), "CONFIG-MCP-SERVER-ID-INVALID"],
    [withMcp("      constructor:\n        transport: stdio\n        vendors: all\n"), "PARSER-PROTOTYPE-POLLUTION"],
  ];
  for (const [content, code] of cases) {
    fs.writeFileSync(file, content);
    const result = run("--json");
    assert.equal(result.code, 1, content);
    assert.deepEqual(result.report().registry, { status: "registry-unreadable", code, legacy: false }, content);
    assert.ok(!result.out.includes(MARKER), content);
    // `ignoreBOM` keeps the file's first byte visible to the comparison, as the config reader sees it.
    assert.equal(new TextDecoder("utf-8", { ignoreBOM: true }).decode(fs.readBytesSync(file)), content, content);
  }
  // Over the config module's 64-server cap the section is refused.
  fs.writeFileSync(file, withMcp(Array.from({ length: 65 }, (_, index) => `      s${index}:\n        transport: stdio\n        vendors: all\n`).join("")));
  assert.deepEqual(run("--json").report().registry, { status: "registry-unreadable", code: "CONFIG-MCP-SERVERS-OVER-LIMIT", legacy: false });
  // Over the config byte bound the file is refused before parsing.
  fs.writeFileSync(file, `${toonFixtureText()}\n# ${"x".repeat(MAX_CONFIG_BYTES)}\n`);
  assert.deepEqual(run("--json").report().registry, { status: "registry-unreadable", code: "LEXER-OVERSIZE", legacy: false });
  // A symlinked toon is refused by the guarded config reader.
  fs.rmSync(file);
  fs.symlinkSync(path.join(project, "elsewhere.toon"), file);
  assert.deepEqual(run("--json").report().registry, { status: "registry-unreadable", code: "LEXER-SYMLINK", legacy: false });
});

test("a hostile problem code from a registered validator never reaches output", (t) => {
  const { run } = setup(t, { "project/ai-workflow.toon": mcpToon([server("docs", ["cursor"])]) });
  try {
    registerIntegrationValidator("mcp", () => ({ code: `weird ${MARKER} code`, text: `validator ${MARKER} text` }));
    const result = run("--json");
    assert.equal(result.code, 1);
    assert.deepEqual(result.report().registry, { status: "registry-unreadable", code: "CONFIG-LOAD-REFUSED", legacy: false });
    assert.ok(!result.out.includes(MARKER));
  } finally {
    registerIntegrationValidator("mcp", () => null);
  }
});

test("unresolved vendor discovery is reported without error text", (t) => {
  const { run } = setup(t, {
    "project/ai-workflow.toon": mcpToon([server("docs")]),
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
    "project/ai-workflow.toon": mcpToon([server("docs", ["opencode"])]),
    "project/opencode.json": JSON.stringify({ mcp: { servers: { docs: {}, extra: {} } } }),
  });
  const report = run("--json").report();
  assert.deepEqual(stateOf(report, "docs", "opencode"), { state: "declared", scope: "project" });
  // The nesting key itself never reads as a server.
  assert.ok(!report.unlisted.some((item) => item.server === "servers"));
  assert.deepEqual(report.unlisted, [{ server: "extra", vendor: "opencode", scope: "project", configs: ["project:opencode.json"] }]);
});

test("Claude Code local scope is reported by list as scope local", (t) => {
  const { project, home, run } = setup(t, { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]) });
  fs.writeFileSync(path.join(home, ".claude.json"), JSON.stringify({ projects: { [project]: { mcpServers: { docs: {} } } } }));
  const report = run("--json").report();
  assert.deepEqual(stateOf(report, "docs", "claude-code"), { state: "declared", scope: "local" });
  assert.deepEqual(report.results[0].configs, ["local:~/.claude.json"]);
  assert.match(run().out, /declared \(local: ~\/\.claude\.json\)/);
});

test("list renders each scope once", (t) => {
  const { run } = setup(t, {
    "project/ai-workflow.toon": mcpToon([server("docs", ["cursor"])]),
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
    "project/ai-workflow.toon": mcpToon([server("docs")]),
    "project/.claude/keep": "",
    "project/.mcp.json": mcpJson(["docs"]),
  });
  const result = run("--json");
  assert.equal(result.code, 0);
  assert.ok(result.report().results.length > 0);
});

// ---- the toon cutover: what readRegistry reads, and the legacy probe ----

test("readRegistry maps integrations.mcp.servers to the list shape", (t) => {
  const { project } = setup(t, {
    "project/ai-workflow.toon": toonFixtureText().replace("doctor:", [
      "  mcp:",
      "    servers:",
      "      docs:",
      "        transport: http",
      "        vendors: all",
      "        scope: project",
      "        source: adopted",
      "      search:",
      "        transport: sse",
      "        vendors[2]: codex,cursor",
      "doctor:",
    ].join("\n")),
  });
  // `scope` and `source` are ownership data for later scopes; the read-only list keeps only id, transport, vendors.
  assert.deepEqual(readRegistry(project, createTestDeps()), {
    status: "ok",
    servers: [
      { id: "docs", transport: "http", vendors: "all" },
      { id: "search", transport: "sse", vendors: ["codex", "cursor"] },
    ],
  });
});

test("the list comes from the toon; a legacy registry.json is never the list", (t) => {
  const { run } = setup(t, {
    "project/ai-workflow.toon": mcpToon([server("docs", ["cursor"])]),
    "project/.project/mcp/registry.json": legacyRegistry([server("old-only", ["cursor"])]),
    "project/.cursor/mcp.json": mcpJson(["docs", "old-only"]),
  });
  const report = run("--json").report();
  assert.deepEqual(report.registry, { status: "ok", code: null, legacy: false });
  assert.deepEqual(report.servers, [{ id: "docs", transport: "stdio", vendors: ["cursor"] }]);
  assert.deepEqual(report.results.map((row) => `${row.server}/${row.vendor}`), ["docs/cursor"]);
  // A server the toon does not list is reported as unlisted, never as expected.
  assert.deepEqual(report.unlisted, [{ server: "old-only", vendor: "cursor", scope: "project", configs: ["project:.cursor/mcp.json"] }]);
});

test("toon absent or without integrations.mcp lists nothing; a legacy registry file is only reported", (t) => {
  const legacy = legacyRegistry([server("legacy-docs", ["cursor"])]);
  for (const files of [{}, { "project/ai-workflow.toon": toonFixtureText() }] as Record<string, string>[]) {
    const { run } = setup(t, {
      ...files,
      "project/.project/mcp/registry.json": legacy,
      "project/.cursor/mcp.json": mcpJson(["legacy-docs"]),
    });
    const result = run("--json");
    assert.equal(result.code, 0);
    // No vendor config is opened: the legacy file's servers are not listed, evaluated or unlisted.
    assert.deepEqual(result.report(), {
      schemaVersion: 1, registry: { status: "absent", code: null, legacy: true }, vendors: { status: "not-checked", ids: [] },
      servers: [], results: [], unlisted: [], invalidNameCount: 0, unreadableConfigs: [],
    });
    const text = run().out;
    assert.match(text, /No MCP registry in ai-workflow\.toon \(integrations\.mcp\); no servers expected\./);
    assert.match(text, /legacy \.project\/mcp\/registry\.json is no longer read; run node ai-framework\/scripts\/mcp\.mts migrate/);
  }
});

test("check with no MCP list reports the legacy file and still writes an empty access.json", (t) => {
  const world = checkSetup(t, { files: { "project/.project/mcp/registry.json": legacyRegistry([server("legacy-docs")]) } });
  const result = world.run();
  assert.equal(result.code, 0);
  assert.equal(world.calls.length, 0);
  assert.match(result.out, /No MCP registry in ai-workflow\.toon \(integrations\.mcp\); nothing to check\./);
  assert.match(result.out, /legacy \.project\/mcp\/registry\.json is no longer read; run node ai-framework\/scripts\/mcp\.mts migrate/);
  assert.deepEqual(result.access()?.results, []);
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
  /** The harness deps, for calling `buildCheck` directly. */
  deps: RuntimeDeps;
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
  return { project, home, bin, calls, deps: probeDeps, run };
}

const claudeLine = (name: string, status: string): string => `${name}: npx --token ${MARKER} --url https://${MARKER} - ${status}`;
const rowOf = (report: CheckReportPrinted, serverId: string, vendor: string) =>
  report.results.find((row) => row.server === serverId && row.vendor === vendor);

test("check maps every captured claude status and writes access.json", (t) => {
  const world = checkSetup(t, {
    files: {
      "project/ai-workflow.toon": mcpToon([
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
      "project/ai-workflow.toon": mcpToon([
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
    "project/ai-workflow.toon": mcpToon([server("docs", ["opencode"]), server("ghost", ["opencode"])]),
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
      "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code", "cursor"])]),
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
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code", "codex"])]) },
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
  const files = { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]) };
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
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]) },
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
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code", "codex"])]) },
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
        "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]),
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
      "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]),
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
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]) },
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
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code", "codex"])]) },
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

test("buildCheck with a server option reports and probes only that server's rows", (t) => {
  const world = checkSetup(t, {
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"]), server("wiki", ["claude-code", "codex"]), server("search", ["codex"])]) },
    probes: { "claude-code": { stdout: [claudeLine("docs", "✔ Connected"), claudeLine("wiki", "✔ Connected")].join("\n") }, codex: { stdout: "[]" } },
  });
  const report = buildCheck({ project: world.project, home: world.home }, world.deps, { server: "docs" });
  assert.deepEqual(report.results.map((row) => `${row.server}/${row.vendor}`), ["docs/claude-code"]);
  assert.deepEqual(report.homes, { "claude-code": "HOME" });
  // codex lists only other servers here, so it is never run.
  assert.deepEqual(world.calls.map((call) => path.basename(call.command)), ["claude"]);
  const wiki = buildCheck({ project: world.project, home: world.home }, world.deps, { server: "wiki" });
  assert.deepEqual(wiki.results.map((row) => `${row.server}/${row.vendor}`), ["wiki/claude-code", "wiki/codex"]);
});

// ---- check --vendor merge (X2): the written access.json keeps other vendors' rows ----

test("check --vendor codex keeps every other vendor's row and replaces only codex rows", (t) => {
  const previous = {
    schemaVersion: 1,
    checkedAt: "2020-01-01T00:00:00.000Z",
    homes: { "claude-code": "HOME", codex: "HOME" },
    results: [
      { server: "docs", vendor: "claude-code", declared: { state: "declared", scope: "project" }, probe: { state: "connected", reason: null }, fix: null },
      { server: "stale", vendor: "claude-code", declared: { state: "declared", scope: "project" }, probe: { state: "failed", reason: "disabled" }, fix: null },
      { server: "docs", vendor: "codex", declared: { state: "declared", scope: "project" }, probe: { state: "needs-auth", reason: null }, fix: "codex-login" },
      { server: "stale", vendor: "codex", declared: { state: "declared", scope: "project" }, probe: { state: "failed", reason: "disabled" }, fix: "codex-enable" },
    ],
  };
  const world = checkSetup(t, {
    files: {
      "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code", "codex"])]),
      "project/.project/mcp/access.json": JSON.stringify(previous),
    },
    probes: { codex: { stdout: "[]" } },
  });
  const result = world.run("--json", "--vendor", "codex");
  assert.equal(result.code, 0);
  // Only the checked vendor is probed; the claude rows and home label are kept exactly as they were.
  assert.deepEqual(world.calls.map((call) => path.basename(call.command)), ["codex"]);
  const access = result.access();
  assert.ok(access);
  assert.deepEqual(access.results, [
    previous.results[0],
    previous.results[1],
    { server: "docs", vendor: "codex", declared: { state: "not-declared", scope: null }, probe: { state: "not-declared", reason: null }, fix: null },
  ]);
  assert.deepEqual(access.homes, { "claude-code": "HOME", codex: "HOME" });
  // Older claude rows were kept, so the file keeps the older time: refreshing one vendor never hides stale rows.
  assert.equal(access.checkedAt, previous.checkedAt);
  assert.notEqual(access.checkedAt, result.report().checkedAt);
});

test("check --vendor takes this run's time when it keeps no older rows", (t) => {
  const previous = {
    schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z", homes: { codex: "HOME" },
    results: [{ server: "docs", vendor: "codex", declared: { state: "declared", scope: "project" }, probe: { state: "needs-auth", reason: null }, fix: "codex-login" }],
  };
  const world = checkSetup(t, {
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["codex"])]), "project/.project/mcp/access.json": JSON.stringify(previous) },
    probes: { codex: { stdout: "[]" } },
  });
  const result = world.run("--json", "--vendor", "codex");
  assert.equal(result.access()?.checkedAt, result.report().checkedAt);
});

test("an unreadable or invalid previous access.json means only the new rows are written", (t) => {
  const files = { "project/ai-workflow.toon": mcpToon([server("docs", ["codex"])]) };
  const invalid: string[] = [
    "{ not json",
    JSON.stringify({ schemaVersion: 2, checkedAt: "2020-01-01T00:00:00.000Z", homes: {}, results: [] }),
    JSON.stringify({ schemaVersion: 1, checkedAt: "2026-13-99T99:99:99Z", homes: {}, results: [] }),
    JSON.stringify({
      schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z", homes: {},
      results: [{ server: "docs", vendor: "Not Vendor", declared: null, probe: { state: "connected", reason: null }, fix: null }],
    }),
    `${JSON.stringify({ schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z", homes: {}, results: [] })} `.padEnd(MAX_ACCESS_BYTES + 1, " "),
  ];
  for (const previous of invalid) {
    const world = checkSetup(t, { files: { ...files, "project/.project/mcp/access.json": previous }, probes: { codex: { stdout: "[]" } } });
    const result = world.run("--vendor", "codex");
    assert.equal(result.code, 0, previous.slice(0, 40));
    assert.deepEqual(result.access()?.results, [
      { server: "docs", vendor: "codex", declared: { state: "not-declared", scope: null }, probe: { state: "not-declared", reason: null }, fix: null },
    ], previous.slice(0, 40));
    assert.deepEqual(result.access()?.homes, { codex: "HOME" }, previous.slice(0, 40));
  }
});

test("check without --vendor fully replaces access.json", (t) => {
  const world = checkSetup(t, {
    files: {
      "project/ai-workflow.toon": mcpToon([server("docs", ["codex"])]),
      "project/.project/mcp/access.json": JSON.stringify({
        schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z",
        homes: { "claude-code": "HOME" },
        results: [{ server: "stale", vendor: "claude-code", declared: { state: "declared", scope: "project" }, probe: { state: "connected", reason: null }, fix: null }],
      }),
    },
    probes: { codex: { stdout: "[]" } },
  });
  const result = world.run();
  assert.equal(result.code, 0);
  assert.deepEqual(result.access()?.results, [
    { server: "docs", vendor: "codex", declared: { state: "not-declared", scope: null }, probe: { state: "not-declared", reason: null }, fix: null },
  ]);
  assert.deepEqual(result.access()?.homes, { codex: "HOME" });
});

test("an unsupported vendor gets probe unsupported and no child run", (t) => {
  const world = checkSetup(t, {
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["other-vendor"])]) },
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

test("check without an MCP list writes an empty access.json and exits 0", (t) => {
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

test("check with an unreadable toon exits 1 without probing or writing", (t) => {
  const previous = JSON.stringify({ schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z", homes: {}, results: [] });
  const world = checkSetup(t, {
    files: {
      "project/ai-workflow.toon": `not toon: ${MARKER} line`,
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
  assert.ok(!result.out.includes(MARKER));
  assert.match(world.run().out, /registry-unreadable/);
});

test("access.json is written through a temp file opened wx and one rename", (t) => {
  interface RecordedWrite { file: string; flag: string | undefined }
  const writes: RecordedWrite[] = [];
  const renames: { from: string; to: string }[] = [];
  const links: { from: string; to: string }[] = [];
  const world = checkSetup(t, {
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]) },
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
  // No temp file is left behind; the expected list lives in the toon, so `.project/mcp` holds only access data.
  const directory = path.join(world.project, ".project/mcp");
  assert.deepEqual(fs.readdirSync(directory).sort(), ["access.json"]);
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

// ---- the generalized data-file writer ----

const PRIVATE = { mode: 0o600, maxBytes: 1024 };

test("the data-file writer accepts only its fixed file names", (t) => {
  const { project } = writerProject(t);
  for (const name of ["registry.json", "../access.json", "managed.json.tmp"]) {
    assert.deepEqual(writeMcpDataFile(project, name as McpDataFile, "{}\n", base, PRIVATE), refusedAs("bad-name"), name);
  }
  assert.deepEqual(fs.readdirSync(project), []);
  assert.deepEqual(writeMcpDataFile(project, "managed.json", "{}\n", base, PRIVATE), { status: "written" });
  assert.deepEqual(writeMcpDataFile(project, "journal.json", "{}\n", base, PRIVATE), { status: "written" });
});

test("an existing file the owner check rejects is never replaced", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/managed.json": "foreign" });
  const directory = path.join(project, ".project/mcp");
  const seen: string[] = [];
  const isOwned = (text: string): boolean => { seen.push(text); return text === "mine"; };
  assert.deepEqual(writeMcpDataFile(project, "managed.json", "new", base, { ...PRIVATE, isOwned }), refusedAs("foreign"));
  assert.deepEqual(seen, ["foreign"]);
  assert.equal(fs.readFileSync(path.join(directory, "managed.json")), "foreign");
  assert.deepEqual(fs.readdirSync(directory), ["managed.json"]);
  // A file too large to read under the bound is not proven owned either.
  fs.writeFileSync(path.join(directory, "managed.json"), "mine".padEnd(2048, " "));
  assert.deepEqual(writeMcpDataFile(project, "managed.json", "new", base, { ...PRIVATE, isOwned }), refusedAs("foreign"));
  fs.writeFileSync(path.join(directory, "managed.json"), "mine");
  assert.deepEqual(writeMcpDataFile(project, "managed.json", "new", base, { ...PRIVATE, isOwned }), { status: "written" });
  assert.equal(fs.readFileSync(path.join(directory, "managed.json")), "new");
});

test("an owned destination edited after the owner check is refused at publish", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/managed.json": "mine" });
  const file = path.join(project, ".project/mcp/managed.json");
  const deps = duringWrite(() => fs.writeFileSync(file, "someone else's"));
  assert.deepEqual(writeMcpDataFile(project, "managed.json", "new", deps, { ...PRIVATE, isOwned: (text) => text === "mine" }), refusedAs("changed"));
  assert.equal(fs.readFileSync(file), "someone else's");
});

test("a private file is published with exactly its mode, even when open narrows it", (t) => {
  const { project } = writerProject(t);
  const narrowed = withFs({ openSync: (file, flags, mode) => base.fs.openSync(file, flags, typeof mode === "number" ? mode & 0o400 : mode) });
  assert.deepEqual(writeMcpDataFile(project, "managed.json", "{}\n", narrowed, PRIVATE), { status: "written" });
  assert.equal(fs.statSync(path.join(project, ".project/mcp/managed.json")).mode & 0o777, 0o600);
});

test("a temp file whose mode changes during the write is never published", (t) => {
  const { project } = writerProject(t, { "project/.project/mcp/managed.json": "previous" });
  const directory = path.join(project, ".project/mcp");
  const deps = duringWrite(() => {
    fs.chmodSync(path.join(directory, fs.readdirSync(directory).find((name) => name.endsWith(".tmp")) as string), 0o644);
  });
  assert.deepEqual(writeMcpDataFile(project, "managed.json", "{}\n", deps, PRIVATE), refusedAs("changed"));
  assert.equal(fs.readFileSync(path.join(directory, "managed.json")), "previous");
  assert.deepEqual(fs.readdirSync(directory), ["managed.json"]);
});

test("a private file loosened right after publishing is reported, not written", (t) => {
  const { project } = writerProject(t);
  const deps = withFs({ linkSync: (from, to) => { base.fs.linkSync(from, to); fs.chmodSync(to, 0o644); } });
  assert.deepEqual(writeMcpDataFile(project, "managed.json", "{}\n", deps, PRIVATE), refusedAs("changed"));
});

// ---- toon bounds, vendor override guard, errors and the Claude warning ----

test("the MCP section bounds are the config module's: 64 servers and the toon byte cap", (t) => {
  const { project, run } = setup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const file = path.join(project, "ai-workflow.toon");
  const block = (count: number) => mcpToon(Array.from({ length: count }, (_, index) => server(`s${index}`, ["cursor"])));
  const read = (content: string) => {
    fs.writeFileSync(file, content);
    return run("--json").report().registry;
  };
  const ok = { status: "ok", code: null, legacy: false };
  assert.deepEqual(read(block(64)), ok);
  assert.equal(run("--json").report().servers.length, 64);
  assert.deepEqual(read(block(65)), { status: "registry-unreadable", code: "CONFIG-MCP-SERVERS-OVER-LIMIT", legacy: false });
  // The config file bound counts bytes: a toon padded to exactly the cap parses, one byte more is refused.
  const listed = mcpToon([server("docs", ["cursor"])]);
  assert.deepEqual(read(`${listed}\n${" ".repeat(MAX_CONFIG_BYTES - listed.length - 2)}\n`), ok);
  assert.deepEqual(read(`${listed}\n${" ".repeat(MAX_CONFIG_BYTES - listed.length - 1)}\n`), { status: "registry-unreadable", code: "LEXER-OVERSIZE", legacy: false });
});

test("a symlinked or oversize vendors override is never read, and discovery is unresolved", (t) => {
  const override = JSON.stringify({ schemaVersion: 1, vendors: [] });
  const files = { "project/ai-workflow.toon": mcpToon([server("docs")]), "project/.claude/keep": "" };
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
    files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code", "codex"])]) },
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
  const world = checkSetup(t, { files: { "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]) } });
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
      "project/ai-workflow.toon": mcpToon([server("docs", ["claude-code"])]),
      "project/elsewhere.json": previous,
    },
  });
  fs.mkdirSync(path.join(world.project, ".project/mcp"), { recursive: true });
  fs.symlinkSync(path.join(world.project, "elsewhere.json"), path.join(world.project, ".project/mcp/access.json"));
  const result = world.run();
  assert.equal(result.code, 1);
  assert.match(result.err, /mcp: access write refused \(symlink\)/);
  assert.equal(result.accessRaw(), previous);
  assert.ok(fs.lstatSync(path.join(world.project, ".project/mcp/access.json")).isSymbolicLink());
  assert.deepEqual(fs.readdirSync(path.join(world.project, ".project/mcp")).sort(), ["access.json"]);
});

test("check usage errors print usage and never probe", (t) => {
  const world = checkSetup(t, { files: { "project/ai-workflow.toon": mcpToon([server("docs")]) } });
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

// ---- migrate (09b A1 S3): registry.json moves into the toon's integrations.mcp ----

function migrateSetup(t: TestContext, files: Record<string, string>) {
  const root = tempFixture(base, files);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  fs.mkdirSync(project, { recursive: true });
  const refuse = (): never => { throw new Error("migrate must not spawn a child process"); };
  const run = (...args: string[]) => {
    const deps: RuntimeDeps = { ...createTestDeps({ HOME: root }), child: { run: refuse, runSync: refuse, runBytesSync: refuse } };
    const captured = captureIo(deps);
    const code = main(["migrate", "--root", project, ...args], captured);
    const out = captured.out.join("");
    return { code, out, report: () => JSON.parse(out) as MigrateReport };
  };
  const toon = (): string | null => (fs.existsSync(path.join(project, "ai-workflow.toon")) ? String(fs.readFileSync(path.join(project, "ai-workflow.toon"))) : null);
  return { project, run, toon };
}

test("migrate previews by default and writes nothing", (t) => {
  const baseline = toonFixtureText();
  const world = migrateSetup(t, { "project/ai-workflow.toon": baseline, "project/.project/mcp/registry.json": legacyRegistry([server("docs", ["codex"]), server("search")]) });
  const result = world.run("--json");
  assert.equal(result.code, 0);
  assert.deepEqual(result.report(), { schemaVersion: 1, status: "preview", added: ["docs", "search"], present: [], conflicts: [], code: null });
  assert.equal(world.toon(), baseline);
});

test("migrate --apply adds the servers and keeps every other byte of the toon", (t) => {
  // CRLF, a comment and no final newline must all survive.
  const baseline = `# owner note\r\n${toonFixtureText().trimEnd().split("\n").join("\r\n")}`;
  const world = migrateSetup(t, { "project/ai-workflow.toon": baseline, "project/.project/mcp/registry.json": legacyRegistry([server("docs", ["codex", "claude-code"])]) });
  const result = world.run("--json", "--apply");
  assert.equal(result.code, 0);
  assert.equal(result.report().status, "migrated");
  const written = world.toon() as string;
  assert.ok(written.startsWith("# owner note\r\n"));
  assert.ok(!/(?<!\r)\n/.test(written), "line endings stay CRLF");
  const block = "  mcp:\r\n    servers:\r\n      docs:\r\n        transport: stdio\r\n        vendors[2]: codex,claude-code";
  assert.ok(written.includes(block));
  assert.equal(written.replace(`${block}\r\n`, "").replace(`\r\n${block}`, ""), baseline);
  const list = readRegistry(world.project, base);
  assert.deepEqual(list, { status: "ok", servers: [{ id: "docs", transport: "stdio", vendors: ["codex", "claude-code"] }] });
  // registry.json is never touched.
  assert.ok(fs.existsSync(path.join(world.project, ".project/mcp/registry.json")));
});

test("migrate is idempotent and reports servers already present", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText(), "project/.project/mcp/registry.json": legacyRegistry([server("docs")]) });
  assert.equal(world.run("--apply").code, 0);
  const once = world.toon();
  const again = world.run("--json", "--apply");
  assert.equal(again.code, 0);
  assert.deepEqual(again.report(), { schemaVersion: 1, status: "unchanged", added: [], present: ["docs"], conflicts: [], code: null });
  assert.equal(world.toon(), once);
});

test("migrate stops on a server already in the toon with different fields", (t) => {
  const toon = mcpToon([server("docs", ["codex"])]);
  const world = migrateSetup(t, { "project/ai-workflow.toon": toon, "project/.project/mcp/registry.json": legacyRegistry([server("docs", "all"), server("new")]) });
  const result = world.run("--json", "--apply");
  assert.equal(result.code, 1);
  assert.deepEqual(result.report(), { schemaVersion: 1, status: "conflict", added: ["new"], present: [], conflicts: ["docs"], code: null });
  assert.equal(world.toon(), toon);
});

test("migrate refuses a missing toon and creates none", (t) => {
  const world = migrateSetup(t, { "project/.project/mcp/registry.json": legacyRegistry([server("docs")]) });
  const result = world.run("--apply");
  assert.equal(result.code, 1);
  assert.match(result.out, /toon-missing.*config-migrate\.mts --apply/);
  assert.equal(world.toon(), null);
  const direct = writeMcpSection(world.project, { servers: {} }, base);
  assert.equal((direct as { code: string }).code, "CONFIG-MCP-WRITE-CONFIG-MISSING");
  assert.equal(world.toon(), null);
});

test("migrate refuses an invalid registry, an invalid toon and a non-canonical MCP block", (t) => {
  const bad = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText(), "project/.project/mcp/registry.json": JSON.stringify({ schemaVersion: 1, servers: [{ id: "docs", transport: "stdio", vendors: "all", url: "x" }] }) });
  assert.deepEqual(bad.run("--json", "--apply").report().code, "registry-invalid");

  const invalidToon = migrateSetup(t, { "project/ai-workflow.toon": "schemaVersion: 3\nnope here\n", "project/.project/mcp/registry.json": legacyRegistry([server("docs")]) });
  const refused = invalidToon.run("--json", "--apply");
  assert.equal(refused.code, 1);
  assert.equal(refused.report().status, "refused");
  assert.equal(invalidToon.toon(), "schemaVersion: 3\nnope here\n");

  // A hand comment inside the block would be lost by a rewrite, so the edit is refused.
  const commented = mcpToon([server("docs")]).replace("      docs:", "      # keep\n      docs:");
  const hand = migrateSetup(t, { "project/ai-workflow.toon": commented, "project/.project/mcp/registry.json": legacyRegistry([server("other")]) });
  const result = hand.run("--json", "--apply");
  assert.equal(result.code, 1);
  assert.equal(result.report().code, "CONFIG-MCP-WRITE-BLOCK-NONCANONICAL");
  assert.equal(hand.toon(), commented);
});

test("migrate without a registry is a no-op", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  assert.deepEqual(world.run("--json", "--apply").report().status, "nothing");
});

test("the toon writer refuses a toon edited during the write", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const file = path.join(world.project, "ai-workflow.toon");
  const deps: RuntimeDeps = { ...base, fs: { ...base.fs, fsyncSync: (descriptor: number) => { base.fs.fsyncSync(descriptor); fs.appendFileSync(file, "# edited\n"); } } };
  const result = writeMcpSection(world.project, { servers: { docs: { transport: "stdio", vendors: "all" } } }, deps);
  assert.ok("status" in result && result.status === "refused");
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-CHANGED");
  assert.ok(String(fs.readFileSync(file)).endsWith("# edited\n"));
  assert.deepEqual(fs.readdirSync(world.project).filter((name) => name.endsWith(".tmp") || name.endsWith(".lock")), []);
});

test("the toon writer refuses while the config lock is held", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText(), "project/ai-workflow.toon.lock": "" });
  const result = writeMcpSection(world.project, { servers: {} }, base);
  assert.ok("status" in result && result.status === "refused");
  assert.equal(world.toon(), toonFixtureText());
});

test("the toon writer never publishes a temp file edited during the write", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const deps: RuntimeDeps = { ...base, fs: { ...base.fs, fsyncSync: (descriptor: number) => {
    base.fs.fsyncSync(descriptor);
    const temp = fs.readdirSync(world.project).find((name) => name.endsWith(".tmp")) as string;
    fs.appendFileSync(path.join(world.project, temp), "injected: true\n");
  } } };
  const result = writeMcpSection(world.project, { servers: { docs: { transport: "stdio", vendors: "all" } } }, deps);
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-CHANGED");
  assert.equal(world.toon(), toonFixtureText());
  // Edited in place it is no longer what this run wrote, so cleanup leaves it.
  const kept = fs.readdirSync(world.project).filter((name) => name.endsWith(".tmp"));
  assert.equal(kept.length, 1);
  assert.match(String(fs.readFileSync(path.join(world.project, kept[0]))), /injected: true\n$/);
});

// ---- 09b A1 audit cycle 1: coverage the reviewers asked for ----

const docs = (vendors: string[] | "all" = "all") => ({ transport: "stdio" as const, vendors });
const toonOf = (project: string): string => String(fs.readFileSync(path.join(project, "ai-workflow.toon")));
const leftovers = (project: string): string[] => fs.readdirSync(project).filter((name) => name.endsWith(".tmp") || name.endsWith(".lock"));

test("the toon writer removes its temp file when the write fails half way", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const fsFail = { ...base.fs, writeFileSync: (target: unknown, ...rest: unknown[]) => {
    if (typeof target === "number") throw Object.assign(new Error("disk full"), { code: "ENOSPC" });
    return (base.fs.writeFileSync as (...args: unknown[]) => void)(target, ...rest);
  } };
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, { ...base, fs: fsFail as RuntimeDeps["fs"] });
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-IO");
  assert.deepEqual(leftovers(world.project), []);
  assert.equal(world.toon(), toonFixtureText());
});

test("the toon writer leaves a file swapped in under its temp name", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const file = path.join(world.project, "ai-workflow.toon");
  let swapped = "";
  const deps: RuntimeDeps = { ...base, fs: { ...base.fs, fsyncSync: (descriptor: number) => {
    base.fs.fsyncSync(descriptor);
    const temp = fs.readdirSync(world.project).find((name) => name.endsWith(".tmp")) as string;
    swapped = path.join(world.project, temp);
    fs.unlinkSync(swapped);
    fs.writeFileSync(swapped, "someone else's file\n");
    fs.appendFileSync(file, "# edited\n");
  } } };
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, deps);
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-CHANGED");
  assert.equal(String(fs.readFileSync(swapped)), "someone else's file\n");
});

test("the toon writer refuses a project root replaced during the write", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const moved = `${world.project}-old`;
  const deps: RuntimeDeps = { ...base, fs: { ...base.fs, fsyncSync: (descriptor: number) => {
    base.fs.fsyncSync(descriptor);
    // The toon and the temp file move with it, keeping their identities, so only the root check can see the swap.
    fs.renameSync(world.project, moved);
    fs.mkdirSync(world.project);
    for (const name of fs.readdirSync(moved).filter((entry) => entry === "ai-workflow.toon" || entry.endsWith(".tmp"))) {
      fs.renameSync(path.join(moved, name), path.join(world.project, name));
    }
  } } };
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, deps);
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-CHANGED");
  assert.equal(world.toon(), toonFixtureText());
});

test("the toon writer keeps the toon's permission bits", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const file = path.join(world.project, "ai-workflow.toon");
  fs.chmodSync(file, 0o640);
  assert.equal((writeMcpSection(world.project, { servers: { docs: docs() } }, base) as { status: string }).status, "written");
  assert.equal(fs.statSync(file).mode & 0o777, 0o640);
});

test("the toon writer reports unchanged and touches nothing when the section already matches", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": mcpToon([server("docs")]) });
  const file = path.join(world.project, "ai-workflow.toon");
  const before = fs.statSync(file);
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, base);
  assert.equal((result as { status: string }).status, "unchanged");
  const after = fs.statSync(file);
  assert.equal(after.ino, before.ino);
  assert.equal(after.mtimeMs, before.mtimeMs);
  assert.deepEqual(leftovers(world.project), []);
});

test("the toon writer refuses mixed line endings and an oversize result", (t) => {
  const mixed = toonFixtureText().replace("runtime:\n", "runtime:\r\n");
  const world = migrateSetup(t, { "project/ai-workflow.toon": mixed });
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, base);
  // A mixed file may already fail to load; either refusal leaves it untouched.
  assert.ok(["CONFIG-MCP-WRITE-LINE-ENDINGS-MIXED", "CONFIG-MCP-WRITE-SOURCE-INVALID"].includes((result as { code: string }).code));
  assert.equal(world.toon(), mixed);
  assert.equal((patchMcpBlock(mixed, { servers: {} }, undefined) as { code: string }).code, "CONFIG-MCP-WRITE-LINE-ENDINGS-MIXED");

  const padding = `# ${"x".repeat(MAX_CONFIG_BYTES - toonFixtureText().length - 40)}\n`;
  const near = migrateSetup(t, { "project/ai-workflow.toon": padding + toonFixtureText() });
  const big = writeMcpSection(near.project, { servers: { docs: docs(), search: docs(), zeta: docs() } }, base);
  assert.equal((big as { code: string }).code, "CONFIG-MCP-WRITE-OVERSIZE");
  assert.equal(near.toon(), padding + toonFixtureText());
});

test("patchMcpBlock edits only the mcp block, wherever the integrations section sits", () => {
  const block = (lines: string[]) => lines.join("\n");
  const one = { servers: { docs: docs() } };
  const docsBlock = ["  mcp:", "    servers:", "      docs:", "        transport: stdio", "        vendors: all"];
  const cases: Array<[string, string, string]> = [
    ["section at the end, no mcp, no final newline", block(["a: 1", "integrations:", "  orca: x"]), block(["a: 1", "integrations:", "  orca: x", ...docsBlock])],
    ["mcp followed by another integrations key and blank lines", block(["integrations:", "  mcp:", "    servers: {}", "  zeta: 1", "", "", "b: 2", ""]), block(["integrations:", ...docsBlock, "  zeta: 1", "", "", "b: 2", ""])],
    ["blank lines between the section and the next key", block(["integrations:", "  orca: x", "", "# c", "b: 2", ""]), block(["integrations:", "  orca: x", ...docsBlock, "", "# c", "b: 2", ""])],
    ["no integrations section", block(["a: 1", ""]), block(["a: 1", "integrations:", ...docsBlock, ""])],
  ];
  for (const [name, input, expected] of cases) {
    const current = input.includes("servers: {}") ? { servers: {} } : undefined;
    assert.deepEqual(patchMcpBlock(input, one, current), { text: expected }, name);
  }
  // Servers to empty and back.
  const filled = block(["integrations:", ...docsBlock, ""]);
  const empty = block(["integrations:", "  mcp:", "    servers: {}", ""]);
  assert.deepEqual(patchMcpBlock(filled, { servers: {} }, one), { text: empty });
  assert.deepEqual(patchMcpBlock(empty, one, { servers: {} }), { text: filled });
  // A header whose section did not load is not canonical, never a crash.
  assert.equal((patchMcpBlock(empty, one, undefined) as { code: string }).code, "CONFIG-MCP-WRITE-BLOCK-NONCANONICAL");
});

test("mcpBlockLines sorts ids, drops duplicate vendors, refuses invalid input and matches config-migrate", (t) => {
  const mcp = { servers: { zeta: { transport: "http" as const, vendors: ["codex", "codex"], scope: "user" as const, source: "adopted" as const }, alpha: docs() } };
  assert.deepEqual(mcpBlockLines(mcp), ["  mcp:", "    servers:", "      alpha:", "        transport: stdio", "        vendors: all",
    "      zeta:", "        transport: http", "        vendors[1]: codex", "        scope: user", "        source: adopted"]);
  assert.deepEqual(mcpBlockLines({ servers: {} }), ["  mcp:", "    servers: {}"]);
  assert.throws(() => mcpBlockLines({ servers: { "Bad Id": docs() } }));
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  writeMcpSection(world.project, mcp, base);
  const loaded = loadConfig(world.project, base);
  assert.ok(!("status" in loaded) && loaded.problems.length === 0);
  if ("status" in loaded) return;
  assert.ok(emitToon(loaded.model).includes(`${mcpBlockLines(mcp).join("\n")}\n`));
  assert.ok(world.toon()!.includes(`${mcpBlockLines(mcp).join("\n")}\n`));
});

test("parseLegacyRegistry refuses every shape outside the 09a schema", () => {
  const entry = { id: "docs", transport: "stdio", vendors: "all" };
  const doc = (servers: unknown[], extra: Record<string, unknown> = {}) => JSON.stringify({ schemaVersion: 1, servers, ...extra });
  const bad: Array<[string, string]> = [
    ["not json", "{"],
    ["wrong version", JSON.stringify({ schemaVersion: 2, servers: [] })],
    ["extra top-level key", doc([entry], { note: "x" })],
    ["257 servers", doc(Array.from({ length: 257 }, (_, index) => ({ ...entry, id: `s${index}` })))],
    ["duplicate id", doc([entry, entry])],
    ["forbidden id", doc([{ ...entry, id: "constructor" }])],
    ["empty vendors", doc([{ ...entry, vendors: [] }])],
    ["33 vendors", doc([{ ...entry, vendors: Array.from({ length: 33 }, (_, index) => `v${index}`) }])],
    ["bad vendor id", doc([{ ...entry, vendors: ["Codex"] }])],
    ["bad transport", doc([{ ...entry, transport: "ws" }])],
    ["extra entry key", doc([{ ...entry, url: "https://x" }])],
  ];
  for (const [name, text] of bad) assert.deepEqual(parseLegacyRegistry(text), { ok: false }, name);
  assert.deepEqual(parseLegacyRegistry(doc([{ ...entry, vendors: ["codex", "codex"] }])), { ok: true, servers: [{ id: "docs", transport: "stdio", vendors: ["codex"] }] });
});

test("migrate treats vendor order as equal and refuses a toon with problems or an unreadable registry", (t) => {
  const same = migrateSetup(t, { "project/ai-workflow.toon": mcpToon([server("docs", ["codex", "claude-code"])]), "project/.project/mcp/registry.json": legacyRegistry([server("docs", ["claude-code", "codex"])]) });
  assert.deepEqual(same.run("--json", "--apply").report().present, ["docs"]);

  const problems = toonFixtureText({ extraLines: ["bogus: 1"] });
  const withProblems = migrateSetup(t, { "project/ai-workflow.toon": problems, "project/.project/mcp/registry.json": legacyRegistry([server("docs")]) });
  const refused = withProblems.run("--json", "--apply");
  assert.equal(refused.code, 1);
  assert.equal(refused.report().code, "PARSER-UNRECOGNIZED");
  assert.equal(withProblems.toon(), problems);

  const linked = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText(), "outside.json": legacyRegistry([server("docs")]) });
  fs.mkdirSync(path.join(linked.project, ".project/mcp"), { recursive: true });
  fs.symlinkSync(path.join(linked.project, "../outside.json"), path.join(linked.project, ".project/mcp/registry.json"));
  assert.equal(linked.run("--json", "--apply").report().code, "registry-unreadable");
});

test("migrate refuses a merge over the server limit and writes an empty list for an empty registry", (t) => {
  const many = Array.from({ length: 64 }, (_, index) => server(`s${index}`));
  const full = migrateSetup(t, { "project/ai-workflow.toon": mcpToon(many), "project/.project/mcp/registry.json": legacyRegistry([server("extra")]) });
  const over = full.run("--json", "--apply");
  assert.equal(over.code, 1);
  assert.equal(over.report().code, "CONFIG-MCP-SERVERS-OVER-LIMIT");

  const empty = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText(), "project/.project/mcp/registry.json": legacyRegistry([]) });
  assert.equal(empty.run("--json", "--apply").report().status, "migrated");
  assert.ok(empty.toon()!.includes("  mcp:\n    servers: {}\n"));
  assert.deepEqual(readRegistry(empty.project, base), { status: "ok", servers: [] });
});

test("--apply is a migrate flag only", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const deps = captureIo(createTestDeps({ HOME: world.project }));
  assert.equal(main(["list", "--apply", "--root", world.project], deps), 1);
  assert.match(deps.err.join(""), /Usage:/);
});

test("check --vendor drops the re-checked vendor's old home and refuses rows with extra fields", (t) => {
  const world = migrateSetup(t, {});
  const access = path.join(world.project, ".project/mcp/access.json");
  fs.mkdirSync(path.dirname(access), { recursive: true });
  const row = (vendor: string) => ({ server: "docs", vendor, declared: null, probe: { state: "unknown", reason: null }, fix: null });
  const report = { checkedAt: "2026-12-08T00:00:00.000Z", homes: {}, results: [row("codex")] } as unknown as Parameters<typeof mergedAccessData>[1];
  fs.writeFileSync(access, JSON.stringify({ schemaVersion: 1, checkedAt: "2026-12-01T00:00:00.000Z", homes: { codex: "CODEX_HOME", opencode: null }, results: [row("codex"), row("opencode")] }));
  const merged = mergedAccessData(world.project, report, "codex", base);
  assert.deepEqual(merged.homes, { opencode: null });
  assert.deepEqual(merged.results.map((item) => item.vendor), ["opencode", "codex"]);

  fs.writeFileSync(access, JSON.stringify({ schemaVersion: 1, checkedAt: "2026-12-01T00:00:00.000Z", homes: {}, results: [{ ...row("opencode"), command: "curl https://x?tok=SECRET" }] }));
  const fresh = mergedAccessData(world.project, report, "codex", base);
  assert.equal(JSON.stringify(fresh).includes("SECRET"), false);
  assert.equal(fresh.checkedAt, "2026-12-08T00:00:00.000Z");

  fs.rmSync(access);
  assert.deepEqual(mergedAccessData(world.project, report, "codex", base).results.map((item) => item.vendor), ["codex"]);
});

// ---- 09b A1 audit cycle 2 ----

test("cleanup after a failed write leaves another file put under the temp name", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  let swapped = "";
  const fsFail = { ...base.fs, writeFileSync: (target: unknown, ...rest: unknown[]) => {
    if (typeof target === "number") {
      swapped = path.join(world.project, fs.readdirSync(world.project).find((name) => name.endsWith(".tmp")) as string);
      fs.unlinkSync(swapped);
      fs.writeFileSync(swapped, "");
      throw Object.assign(new Error("disk full"), { code: "ENOSPC" });
    }
    return (base.fs.writeFileSync as (...args: unknown[]) => void)(target, ...rest);
  } };
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, { ...base, fs: fsFail as RuntimeDeps["fs"] });
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-IO");
  assert.ok(fs.existsSync(swapped), "a file this run did not create is never removed");
});

test("a failed fstat right after open removes only the empty temp file", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  let tempFd = -1;
  const fsFail = {
    ...base.fs,
    openSync: (file: string, ...rest: unknown[]) => {
      const fd = (base.fs.openSync as (...args: unknown[]) => number)(file, ...rest);
      if (String(file).endsWith(".tmp")) tempFd = fd;
      return fd;
    },
    fstatSync: (fd: number) => {
      if (fd === tempFd) throw Object.assign(new Error("io"), { code: "EIO" });
      return base.fs.fstatSync(fd);
    },
  };
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, { ...base, fs: fsFail as RuntimeDeps["fs"] });
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-IO");
  assert.deepEqual(leftovers(world.project), []);
  assert.equal(world.toon(), toonFixtureText());
});

test("check --vendor refuses kept rows with extra nested fields or an unknown fix", (t) => {
  const world = migrateSetup(t, {});
  const access = path.join(world.project, ".project/mcp/access.json");
  fs.mkdirSync(path.dirname(access), { recursive: true });
  const row = { server: "docs", vendor: "opencode", declared: { state: "not-declared", scope: null }, probe: { state: "unknown", reason: null }, fix: null };
  const report = { checkedAt: "2026-12-08T00:00:00.000Z", homes: {}, results: [] } as unknown as Parameters<typeof mergedAccessData>[1];
  const keptWith = (bad: Record<string, unknown>) => {
    fs.writeFileSync(access, JSON.stringify({ schemaVersion: 1, checkedAt: "2026-12-01T00:00:00.000Z", homes: {}, results: [{ ...row, ...bad }] }));
    return mergedAccessData(world.project, report, "codex", base).results.length;
  };
  assert.equal(keptWith({}), 1);
  assert.equal(mergedAccessData(world.project, report, "codex", base).checkedAt, "2026-12-01T00:00:00.000Z");
  assert.equal(keptWith({ declared: { state: "not-declared", scope: null, note: "x" } }), 0);
  assert.equal(keptWith({ probe: { state: "unknown", reason: null, note: "x" } }), 0);
  assert.equal(keptWith({ fix: "run-anything" }), 0);
});

test("migrate names the lock file when another config write holds it", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText(), "project/ai-workflow.toon.lock": "", "project/.project/mcp/registry.json": legacyRegistry([server("docs")]) });
  const text = world.run("--apply");
  assert.equal(text.code, 1);
  assert.equal(text.out, "migrate refused (OEX-LOCK-BUSY): another config write holds ai-workflow.toon.lock; if no write is running, remove that lock file and retry\n");
  assert.equal(world.run("--json", "--apply").report().code, "OEX-LOCK-BUSY");
  assert.equal(world.toon(), toonFixtureText());
});

test("a chmod of the toon during the write is never undone", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const file = path.join(world.project, "ai-workflow.toon");
  fs.chmodSync(file, 0o644);
  const deps: RuntimeDeps = { ...base, fs: { ...base.fs, fsyncSync: (descriptor: number) => { base.fs.fsyncSync(descriptor); fs.chmodSync(file, 0o600); } } };
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, deps);
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-CHANGED");
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  assert.equal(world.toon(), toonFixtureText());
});

test("cleanup leaves a symlink put under the temp name", (t) => {
  const world = migrateSetup(t, { "project/ai-workflow.toon": toonFixtureText() });
  const file = path.join(world.project, "ai-workflow.toon");
  let link = "";
  const deps: RuntimeDeps = { ...base, fs: { ...base.fs, fsyncSync: (descriptor: number) => {
    base.fs.fsyncSync(descriptor);
    link = path.join(world.project, fs.readdirSync(world.project).find((name) => name.endsWith(".tmp")) as string);
    fs.unlinkSync(link);
    fs.symlinkSync(file, link);
    fs.appendFileSync(file, "# edited\n");
  } } };
  const result = writeMcpSection(world.project, { servers: { docs: docs() } }, deps);
  assert.equal((result as { code: string }).code, "CONFIG-MCP-WRITE-CHANGED");
  assert.ok(fs.lstatSync(link).isSymbolicLink());
});

// ---- find and inspect (pitch 09b B1 S2): the registry through its projection; the only network commands ----

const registryRecord = (name: string, extra: Record<string, unknown> = {}, status = "active") => ({
  server: {
    name, version: "1.2.0", title: `T ${MARKER}\u001b[2J\u202e`, description: "About", websiteUrl: `https://raw.example.com/${MARKER}-raw`,
    packages: [
      { registryType: "npm", identifier: "@example/weather-mcp", version: "1.2.0", transport: { type: "stdio" }, environmentVariables: [{ name: "API_KEY", isRequired: true, isSecret: true }] },
      { registryType: "npm", identifier: "foo; rm -rf /", version: "1.0.0", transport: { type: "stdio" } },
    ],
    remotes: [{ type: "sse", url: `http://plain.example.com/${MARKER}` }],
    ...extra,
  },
  _meta: { "io.modelcontextprotocol.registry/official": { status, isLatest: true } },
});
const okJson = (body: unknown, status = 200): HttpsGetResult => ({ ok: true, status, contentType: "application/json", text: JSON.stringify(body) });

function registryRun(script: HttpsGetResult[]) {
  const net = scriptedHttpsGet(script);
  const run = async (...args: string[]) => {
    const captured = captureIo({ ...base, net: { ...base.net, httpsGet: net.httpsGet } });
    const code = await main(args, captured);
    return { code, out: captured.out.join(""), err: captured.err.join("") };
  };
  return { run, calls: net.calls };
}

test("find prints projected rows only and flags deprecated servers", async () => {
  const body = { servers: [registryRecord("io.github.example/weather"), registryRecord("io.github.example/old", {}, "deprecated"), registryRecord("io.github.example/gone", {}, "deleted")], metadata: { count: 3 } };
  const { run, calls } = registryRun([okJson(body), okJson(body)]);
  const text = await run("find", "weather");
  assert.equal(text.code, 0);
  assert.equal(text.out, `io.github.example/weather 1.2.0  T ${MARKER} [2J  installable: npm\nio.github.example/old 1.2.0  [deprecated]  T ${MARKER} [2J  installable: npm\n`);
  assert.equal(calls[0].url, "https://registry.modelcontextprotocol.io/v0.1/servers?search=weather&limit=30&version=latest");
  const json = await run("find", "--json", "weather");
  const report = JSON.parse(json.out) as { schemaVersion: number; servers: { name: string; status: string }[] };
  assert.equal(report.schemaVersion, 1);
  assert.deepEqual(report.servers.map((item) => [item.name, item.status]), [["io.github.example/weather", "active"], ["io.github.example/old", "deprecated"]]);
  for (const out of [text.out, json.out]) {
    assert.ok(!out.includes("-raw") && !out.includes("rm -rf") && !out.includes("plain.example") && !out.includes("\u001b") && !out.includes("\u202e") && !out.includes("gone"));
  }
});

test("inspect prints the projection; --json carries schemaVersion and the projection only", async () => {
  const { run, calls } = registryRun([okJson(registryRecord("io.github.example/weather")), okJson(registryRecord("io.github.example/weather"))]);
  const text = await run("inspect", "io.github.example/weather@1.2.0");
  assert.equal(text.code, 0);
  assert.equal(calls[0].url, "https://registry.modelcontextprotocol.io/v0.1/servers/io.github.example%2Fweather/versions/1.2.0");
  assert.match(text.out, /npm @example\/weather-mcp 1\.2\.0 \(stdio\) {3}installable/);
  assert.match(text.out, /npm \(identifier withheld\) 1\.0\.0 \(stdio\) {3}not installable \(identifier-invalid\)/);
  assert.match(text.out, /remote sse \(url withheld\) {3}not installable \(url-not-https\)/);
  assert.match(text.out, /needs: API_KEY \(secret, required\)/);
  const json = await run("inspect", "io.github.example/weather", "--json");
  assert.match(calls[1].url, /\/versions\/latest$/);
  const report = JSON.parse(json.out) as { schemaVersion: number; status: string; server: Record<string, unknown> };
  assert.deepEqual([report.schemaVersion, report.status], [1, "ok"]);
  assert.deepEqual(Object.keys(report.server).sort(), ["description", "forms", "isLatest", "name", "status", "title", "version"]);
  for (const out of [text.out, json.out]) assert.ok(!out.includes("-raw") && !out.includes("rm -rf") && !out.includes(`plain.example.com/${MARKER}`) && !out.includes("\u001b"));
});

test("find and inspect exit 1 when nothing is found and 2 on usage or registry errors, with fixed codes only", async () => {
  const empty = registryRun([okJson({ servers: [], metadata: {} })]);
  assert.deepEqual(await empty.run("find", "zzz"), { code: 1, out: "No registry servers found.\n", err: "" });
  const missing = registryRun([okJson({ error: MARKER }, 404)]);
  assert.deepEqual(await missing.run("inspect", "io.github.example/none"), { code: 1, out: "", err: "mcp: inspect: no such registry server (not-found)\n" });
  const usage = registryRun([]);
  for (const args of [["find"], ["find", "ab"], ["find", "a", "b"], ["inspect", "noslash"], ["inspect", "io.github.x/y@^1.0"], ["inspect", "io.github.x/y; rm"], ["find", "weather", "--root", "/tmp"]]) {
    const result = await usage.run(...args);
    assert.equal(result.code, 2, args.join(" "));
    assert.match(result.err, /^Usage:/);
  }
  assert.equal(usage.calls.length, 0);
  const cases: [HttpsGetResult, string][] = [
    [okJson({}, 503), "registry-status"], [{ ok: true, status: 200, contentType: "text/plain", text: `boom ${MARKER}` }, "registry-invalid"],
    [{ ok: false, code: "timeout" }, "timeout"], [{ ok: false, code: "network" }, "network"],
  ];
  for (const [response, code] of cases) {
    const failing = registryRun([response, response]);
    const text = await failing.run("find", "weather");
    assert.deepEqual(text, { code: 2, out: "", err: `mcp: find failed (${code})\n` });
    const json = await failing.run("inspect", "io.github.x/y", "--json");
    assert.equal(json.code, 2);
    assert.deepEqual(JSON.parse(json.out), { schemaVersion: 1, status: "error", code, server: null });
    assert.ok(!json.out.includes(MARKER) && !text.err.includes(MARKER));
  }
});

test("list, check, migrate, sync and recover never call the network", async (t) => {
  const root = tempFixture(base, {
    "project/ai-workflow.toon": mcpToon([server("docs")]),
    "project/.claude/keep": "",
    "project/.mcp.json": mcpJson(["docs", "extra"]),
  });
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  fs.mkdirSync(path.join(root, "home"), { recursive: true });
  const net = scriptedHttpsGet([]);
  const missing = (): never => { throw Object.assign(new Error("spawn failed"), { code: "ENOENT" }); };
  const deps: RuntimeDeps = {
    ...createTestDeps({ HOME: path.join(root, "home"), PATH: path.join(root, "bin") }),
    net: { ...base.net, httpsGet: net.httpsGet },
    child: { run: missing, runSync: missing, runBytesSync: missing },
  };
  for (const args of [["list"], ["check"], ["migrate"], ["sync"], ["sync", "--apply", "--plan", "0".repeat(64)], ["recover"]]) {
    const code = await main([...args, "--root", project, "--json"], captureIo(deps));
    assert.equal(typeof code, "number", args.join(" "));
  }
  assert.equal(net.calls.length, 0);
});
