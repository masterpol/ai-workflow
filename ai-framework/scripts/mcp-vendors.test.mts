import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { MAX_CONFIG_BYTES, MCP_CONFIG_LOCATIONS, FIX_TEMPLATES, homeLabel, parseClaudeList, parseCodexList, probeEnvironment, readGuarded, readVendorConfigs, resolveProbeExecutable, runVendorProbe, scanJsonNames, scanJsonProjectNames, scanOpenCodeNames, scanTomlNames, userHome } from "./mcp-vendors.mts";
import type { ConfigReading } from "./mcp-vendors.mts";
import { createTestDeps, execFileSync, tempFixture } from "./runtime/test-helpers.mts";
import type { SpawnOptions } from "./runtime/types.mts";

// An empty environment: a real CODEX_HOME or CLAUDE_CONFIG_DIR must never steer a test to real configs.
const deps = createTestDeps({});
const { fs, path } = deps;
const SERVERS = JSON.stringify({ mcpServers: { docs: {} } });

function fixture(t: TestContext, files: Record<string, string> = {}): { project: string; home: string; outside: string } {
  const root = tempFixture(deps, files);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dirs = { project: path.join(root, "project"), home: path.join(root, "home"), outside: path.join(root, "outside") };
  for (const dir of Object.values(dirs)) fs.mkdirSync(dir, { recursive: true });
  return dirs;
}

function projectConfig(vendor: string, dirs: { project: string; home: string }): ConfigReading {
  const reading = readVendorConfigs(vendor, dirs, deps).find((item) => item.scope === "project");
  assert.ok(reading);
  return reading;
}

function assertUnreadable(reading: ConfigReading, code: string): void {
  assert.equal(reading.status, "config-unreadable");
  assert.equal(reading.status === "config-unreadable" && reading.code, code);
}

test("a symlinked config is refused", (t) => {
  const dirs = fixture(t, { "project/real.json": SERVERS });
  fs.symlinkSync(path.join(dirs.project, "real.json"), path.join(dirs.project, ".mcp.json"));
  assertUnreadable(projectConfig("claude-code", dirs), "symlink");
});

test("a FIFO config is refused without blocking", { skip: deps.proc.platform === "win32" }, (t) => {
  const dirs = fixture(t);
  execFileSync("mkfifo", [path.join(dirs.project, ".mcp.json")]);
  assertUnreadable(projectConfig("claude-code", dirs), "not-regular-file");
});

test("an oversize config is refused", (t) => {
  const dirs = fixture(t, { "project/.mcp.json": " ".repeat(MAX_CONFIG_BYTES + 1) });
  assertUnreadable(projectConfig("claude-code", dirs), "oversize");
});

test("a config whose realpath leaves its root is refused", (t) => {
  const dirs = fixture(t, { "outside/mcp.json": SERVERS });
  fs.symlinkSync(dirs.outside, path.join(dirs.project, ".cursor"));
  assertUnreadable(projectConfig("cursor", dirs), "outside-root");
});

test("a dangling parent link is refused, not absent", (t) => {
  const dirs = fixture(t);
  fs.symlinkSync(path.join(dirs.outside, "missing"), path.join(dirs.project, ".cursor"));
  assertUnreadable(projectConfig("cursor", dirs), "symlink");
});

test("a parent link that stays inside the root is followed", (t) => {
  const dirs = fixture(t, { "project/shared/mcp.json": SERVERS });
  fs.symlinkSync(path.join(dirs.project, "shared"), path.join(dirs.project, ".cursor"));
  const reading = projectConfig("cursor", dirs);
  assert.deepEqual(reading.status === "read" && reading.names, ["docs"]);
});

test("only ENOENT at root or file lookup counts as absent", (t) => {
  const dirs = fixture(t);
  assert.deepEqual(readGuarded(dirs.project, ".mcp.json", 10, deps), { status: "absent" });
  assert.deepEqual(readGuarded(path.join(dirs.project, "missing"), ".mcp.json", 10, deps), { status: "absent" });
  const denied = () => { throw Object.assign(new Error("denied"), { code: "EACCES" }); };
  for (const operation of ["realpathSync", "lstatSync"] as const) {
    const deniedDeps = { ...deps, fs: { ...fs, [operation]: denied } };
    assert.deepEqual(readGuarded(dirs.project, ".mcp.json", 10, deniedDeps), { status: "refused", code: "unreadable" }, operation);
  }
});

test("readGuarded refuses an opened file with a changed device or inode", (t) => {
  const dirs = fixture(t, { "project/.mcp.json": SERVERS });
  for (const identity of ["dev", "ino"] as const) {
    const swapped = {
      ...deps,
      fs: {
        ...fs,
        fstatSync(fd: number) {
          const stat = fs.fstatSync(fd);
          return Object.assign(stat, { [identity]: stat[identity] + 1 });
        },
      },
    };
    assert.deepEqual(readGuarded(dirs.project, ".mcp.json", MAX_CONFIG_BYTES, swapped), { status: "refused", code: "changed" }, identity);
  }
});

test("readGuarded refuses a file that grows after fstat", (t) => {
  const dirs = fixture(t, { "project/.mcp.json": SERVERS });
  const grown = {
    ...deps,
    fs: {
      ...fs,
      fstatSync(fd: number) {
        const stat = fs.fstatSync(fd);
        fs.appendFileSync(path.join(dirs.project, ".mcp.json"), "x");
        return stat;
      },
    },
  };
  assert.deepEqual(readGuarded(dirs.project, ".mcp.json", MAX_CONFIG_BYTES, grown), { status: "refused", code: "changed" });
});

test("readGuarded opens with the available no-follow and nonblocking flags", (t) => {
  const dirs = fixture(t, { "project/.mcp.json": SERVERS });
  const checked = {
    ...deps,
    fs: {
      ...fs,
      openSync(file: string, flags: string | number) {
        assert.equal(flags, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0));
        return fs.openSync(file, flags);
      },
    },
  };
  assert.deepEqual(readGuarded(dirs.project, ".mcp.json", MAX_CONFIG_BYTES, checked), { status: "read", text: SERVERS });
});

test("an unparseable or non-UTF-8 config is config-unreadable", (t) => {
  const dirs = fixture(t, { "project/.mcp.json": "{ nope" });
  assertUnreadable(projectConfig("claude-code", dirs), "unparseable");
  fs.writeFileSync(path.join(dirs.project, ".mcp.json"), new Uint8Array([0xff, 0xfe, 0x00]));
  assertUnreadable(projectConfig("claude-code", dirs), "encoding");
});

test("JSON readers return key names of the MCP map only", () => {
  const text = JSON.stringify({ mcp: { docs: { command: "TOKEN-VALUE", env: { A: "TOKEN-VALUE" } } }, other: "TOKEN-VALUE" });
  assert.deepEqual(scanJsonNames(text, "mcp"), { ok: true, names: ["docs"], invalid: 0 });
  assert.deepEqual(scanJsonNames("{}", "mcp"), { ok: true, names: [], invalid: 0 });
  assert.deepEqual(scanJsonNames("[]", "mcp"), { ok: false, code: "unparseable" });
  assert.deepEqual(scanJsonNames('{"mcp":[]}', "mcp"), { ok: false, code: "unsupported-form" });
});

test("hostile names are counted and never returned", () => {
  const map = { "bad\u001b[31m": 1, ["a".repeat(300)]: 1, "../": 1, __proto: 1, ok: 1 };
  assert.deepEqual(scanJsonNames(JSON.stringify({ mcpServers: map }), "mcpServers"), { ok: true, names: ["ok"], invalid: 4 });
  const toml = `[mcp_servers."../"]\n[mcp_servers.${"a".repeat(300)}]\n[mcp_servers.ok]\n`;
  assert.deepEqual(scanTomlNames(toml), { ok: true, names: ["ok"], invalid: 2 });
});

test("the TOML scan reads headers and sub-tables, and ignores strings, comments and arrays", () => {
  const text = [
    'note = """', "[mcp_servers.in-string]", '"""',
    "# [mcp_servers.commented]",
    "matrix = [", '  ["a"],', "]",
    "[mcp_servers.docs] # trailing", 'command = "x"', 'args = [', '  "[mcp_servers.in-array]",', "]",
    "[mcp_servers.docs.env]", 'KEY = "[mcp_servers.in-value]"',
    '[ mcp_servers . "quoted" ]',
    "[mcp_servers.only-sub.env]",
    "[other]", 'mcp_servers = "unrelated"',
  ].join("\r\n");
  assert.deepEqual(scanTomlNames(text), { ok: true, names: ["docs", "only-sub", "quoted"], invalid: 0 });
});

test("TOML server forms the scan cannot name are never reported as empty", () => {
  for (const text of ['mcp_servers = { docs = { command = "x" } }', 'mcp_servers.docs.command = "x"', '[mcp_servers]\ndocs = { command = "x" }']) {
    assert.deepEqual(scanTomlNames(text), { ok: false, code: "unsupported-form" }, text);
  }
  assert.deepEqual(scanTomlNames("[[mcp_servers.docs]]"), { ok: false, code: "unsupported-form" });
  for (const text of ['a = """\nopen', 'a = "open', "a = [", "a = ]"]) {
    assert.deepEqual(scanTomlNames(text), { ok: false, code: "unparseable" }, text);
  }
});

test("overlong and malformed MCP TOML statements make the config unreadable", (t) => {
  const dirs = fixture(t);
  fs.mkdirSync(path.join(dirs.project, ".codex"), { recursive: true });
  const statements = [
    `[mcp_servers.${"a".repeat(4096)}]`,
    "[mcp_servers.docs] trailing text",
    "[mcp_servers.docs] = true",
    "[mcp_servers.../x]",
    "[mcp_servers.docs",
    "mcp_servers",
    "mcp_servers true",
    "[mcp_servers.docs]\ncommand",
    "[mcp_servers.docs]\ncommand = # missing value",
  ];
  for (const statement of statements) {
    fs.writeFileSync(path.join(dirs.project, ".codex", "config.toml"), statement);
    assert.equal(projectConfig("codex", dirs).status, "config-unreadable", statement.slice(0, 60));
  }
});

test("escaped TOML basic keys that affect MCP discovery are refused", () => {
  for (const text of [
    String.raw`[mcp_servers."do\u0063s"]`,
    String.raw`["mcp\u005fservers".docs]`,
    String.raw`"mcp\u005fservers".docs = {}`,
  ]) {
    assert.deepEqual(scanTomlNames(text), { ok: false, code: "unsupported-form" }, text);
  }
  const value = String.raw`note = "an escaped \" followed by [mcp_servers.hidden]"`;
  assert.deepEqual(scanTomlNames(value + "\n[mcp_servers.docs]"), { ok: true, names: ["docs"], invalid: 0 });
});

test("every vendor has a project and a user location, read from its own root", (t) => {
  const dirs = fixture(t, { "home/.codex/config.toml": "[mcp_servers.docs]\n" });
  for (const [vendor, locations] of Object.entries(MCP_CONFIG_LOCATIONS)) {
    const scopes = [...new Set(locations.map((item) => item.scope))];
    // Claude Code also has the per-project "local" scope inside the user config (S1 real capture).
    assert.deepEqual(scopes, vendor === "claude-code" ? ["project", "user", "local"] : ["project", "user"], vendor);
  }
  const user = readVendorConfigs("codex", dirs, deps).find((item) => item.scope === "user");
  assert.equal(user?.config, "user:~/.codex/config.toml");
  assert.deepEqual(user?.status === "read" && user.names, ["docs"]);
  assert.deepEqual(readVendorConfigs("unknown-vendor", dirs, deps), []);
});

// ---- S2 fixes from the real capture ----

test("OpenCode servers nested under mcp.servers are read; the flat map stays the fallback", (t) => {
  const dirs = fixture(t, { "project/opencode.json": JSON.stringify({ mcp: { servers: { docs: { type: "remote" }, search: {} } } }) });
  const reading = readVendorConfigs("opencode", dirs, deps).find((item) => item.scope === "project");
  assert.equal(reading?.config, "project:opencode.json");
  assert.deepEqual(reading?.status === "read" && reading.names, ["docs", "search"]);
  // A `servers` key that is not an object never reads as a server named `servers`.
  assert.deepEqual(scanOpenCodeNames(JSON.stringify({ mcp: { servers: "TOKEN-VALUE" } })), { ok: false, code: "unsupported-form" });
  // The older flat form is read only when `mcp` has no `servers` object.
  assert.deepEqual(scanOpenCodeNames(JSON.stringify({ mcp: { docs: { command: "TOKEN-VALUE" } } })), { ok: true, names: ["docs"], invalid: 0 });
  assert.deepEqual(scanOpenCodeNames(JSON.stringify({ mcp: [] })), { ok: false, code: "unsupported-form" });
  assert.deepEqual(scanOpenCodeNames("{}"), { ok: true, names: [], invalid: 0 });
  assert.deepEqual(scanOpenCodeNames("{ nope"), { ok: false, code: "unparseable" });
});

test("Claude Code local scope is read as names from the user config's project entry", (t) => {
  const dirs = fixture(t);
  const claude = JSON.stringify({ mcpServers: { global: {} }, projects: { [dirs.project]: { mcpServers: { docs: {}, "bad\u001b[31m": {} } } } });
  fs.writeFileSync(path.join(dirs.home, ".claude.json"), claude);
  const readings = readVendorConfigs("claude-code", dirs, deps);
  const local = readings.find((item) => item.scope === "local");
  assert.ok(local);
  assert.equal(local.config, "local:~/.claude.json");
  assert.deepEqual(local.status === "read" && local.names, ["docs"]);
  assert.equal(local.status === "read" && local.invalid, 1);
  // The user scope read of the same file is unaffected.
  const user = readings.find((item) => item.scope === "user");
  assert.deepEqual(user?.status === "read" && user.names, ["global"]);
  // A project with no entry, or a config without a projects map, declares nothing at local scope.
  fs.writeFileSync(path.join(dirs.home, ".claude.json"), JSON.stringify({ mcpServers: {}, projects: {} }));
  const absentEntry = readVendorConfigs("claude-code", dirs, deps).find((item) => item.scope === "local");
  assert.deepEqual(absentEntry?.status === "read" && absentEntry.names, []);
  fs.writeFileSync(path.join(dirs.home, ".claude.json"), JSON.stringify({ projects: "not-a-map" }));
  assertUnreadable(readVendorConfigs("claude-code", dirs, deps).find((item) => item.scope === "local")!, "unsupported-form");
});

test("Claude Code local scope follows CLAUDE_CONFIG_DIR with a local: label", (t) => {
  const dirs = fixture(t, { "outside/.claude.json": "{}" });
  const moved = readVendorConfigs("claude-code", dirs, createTestDeps({ CLAUDE_CONFIG_DIR: dirs.outside })).find((item) => item.scope === "local");
  assert.ok(moved);
  assert.equal(moved.config, "local:$CLAUDE_CONFIG_DIR/.claude.json");
  assert.deepEqual(moved.status === "read" && moved.names, []);
  assert.deepEqual(scanJsonProjectNames(JSON.stringify({ projects: { "/proj": { mcpServers: { docs: {} } } } }), "/proj"), { ok: true, names: ["docs"], invalid: 0 });
  assert.deepEqual(scanJsonProjectNames('{"projects":{"/other":{"mcpServers":{"docs":{}}}}}', "/proj"), { ok: true, names: [], invalid: 0 });
});

test("Claude Code local scope refuses non-object configs, project entries and server maps", (t) => {
  const dirs = fixture(t);
  const malformed = [
    [[], "unparseable"],
    [{ projects: { [dirs.project]: true } }, "unsupported-form"],
    [{ projects: { [dirs.project]: { mcpServers: [] } } }, "unsupported-form"],
  ] as const;
  for (const [config, code] of malformed) {
    fs.writeFileSync(path.join(dirs.home, ".claude.json"), JSON.stringify(config));
    const local = readVendorConfigs("claude-code", dirs, deps).find((item) => item.scope === "local");
    assert.ok(local);
    assertUnreadable(local, code);
  }
});

// ---- probe parsing ----

test("every captured claude mcp list line maps to its state; the middle is never kept", () => {
  const middle = "npx --token TOKEN-VALUE --url https://TOKEN-VALUE";
  const text = [
    `docs: ${middle} - ✔ Connected`,
    `figma: https://TOKEN-VALUE (HTTP) - ! Needs authentication`,
    `wiki: ${middle} - ⏸ Pending approval (run \`claude\` to approve)`,
    `untrusted: ${middle} - - Not checked (folder not trusted; run \`claude\` here)`,
    `broken: ${middle} - ✘ Failed to connect — CONNECTION_CLOSED: Connection closed`,
    `down: https://TOKEN-VALUE (HTTP) - ✘ Failed to connect — ECONNREFUSED: Connect ECONNREFUSED`,
    `odd: ${middle} - Status never seen before`,
    `claude.ai Gmail: account connector TOKEN-VALUE - ✔ Connected`,
    `not a server line`,
    "",
  ].join("\n");
  const probe = parseClaudeList(text);
  const states = [...probe.entries.entries()].map(([name, entry]) => [name, entry.state] as const).sort();
  assert.deepEqual(states, [
    ["broken", "failed"], ["docs", "connected"], ["down", "failed"], ["figma", "needs-auth"],
    ["odd", "unknown"], ["untrusted", "needs-approval"], ["wiki", "needs-approval"],
  ]);
  assert.equal(probe.entries.get("odd")?.reason, "unrecognised-output");
  // Connected lines whose name fails the allow-list (claude.ai connectors) are counted, never named.
  assert.equal(probe.vendorOnlyConnected, 1);
  assert.ok(!JSON.stringify([...probe.entries.keys()]).includes("claude.ai"));
});

test("a Claude status marker matches only as a whole word", () => {
  const probe = parseClaudeList("docs: command - ✔ Connectedness lost\nwiki: command - ✔ Connected (2 tools)");
  assert.deepEqual(probe.entries.get("docs"), { state: "unknown", reason: "unrecognised-output" });
  for (const tail of ["2", "_x", "\u0301ness"]) {
    assert.equal(parseClaudeList(`docs: command - ✔ Connected${tail}`).entries.get("docs")?.state, "unknown", tail);
  }
  assert.deepEqual(probe.entries.get("wiki"), { state: "connected", reason: null });
});

test("a malformed TOML statement in any table makes the config unreadable", () => {
  for (const text of ["not an assignment", "root = [}", "key =", "[other]\njust words", "[mcp_servers.docs]\ncommand",
    "model = defaults", "[mcp_servers.docs]\ncommand = false false", "root == true", 'a = "x" "y"']) {
    assert.deepEqual(scanTomlNames(text), { ok: false, code: "unparseable" }, text);
  }
  assert.deepEqual(scanTomlNames('model = "x"\n[mcp_servers.docs]\ncommand = "y"'), { ok: true, names: ["docs"], invalid: 0 });
  const values = ["true", "1_000", "0x1F", "-inf", "3.14e-2", "1979-05-27T07:32:00Z", "07:32:00", '"q" # note', "[1,\n2]", "{ b = 1 }"];
  for (const value of values) assert.deepEqual(scanTomlNames(`a = ${value}\n[mcp_servers.docs]`), { ok: true, names: ["docs"], invalid: 0 }, value);
});

test("a closing bracket with nothing open makes the config unreadable", () => {
  assert.deepEqual(scanTomlNames('a = ["x"]]\n[mcp_servers.docs]'), { ok: false, code: "unparseable" });
  // A stray closer on a continuation line, where no statement rule applies.
  assert.deepEqual(scanTomlNames('a = [\n"x"]]\n[mcp_servers.docs]'), { ok: false, code: "unparseable" });
});

test("the first Claude server record wins over a later duplicate", () => {
  const probe = parseClaudeList("docs: command - ! Needs authentication\ndocs: command - ✔ Connected");
  assert.deepEqual(probe.entries.get("docs"), { state: "needs-auth", reason: null });
});

test("parseCodexList reads name, enabled, auth_status and transport.type only", () => {
  const codexJson = JSON.stringify([
    { name: "figma", enabled: true, auth_status: "not_logged_in", transport: { type: "streamable_http", url: "TOKEN-VALUE", headers: { Authorization: "TOKEN-VALUE" } } },
    { name: "search", enabled: false, disabled_reason: "user", transport: { type: "stdio", command: "TOKEN-VALUE", args: ["TOKEN-VALUE"], env: { KEY: "TOKEN-VALUE" } } },
  ]);
  const parsed = parseCodexList(codexJson);
  assert.ok(parsed.ok);
  assert.deepEqual(parsed.entries, [
    { name: "figma", enabled: true, authStatus: "not_logged_in", transportType: "streamable_http" },
    { name: "search", enabled: false, authStatus: null, transportType: "stdio" },
  ]);
  assert.ok(!JSON.stringify(parsed.entries).includes("TOKEN-VALUE"));
  assert.deepEqual(parseCodexList("[]"), { ok: true, entries: [] });
  for (const bad of ["", "{ nope", "{}", '[{"enabled":true}]', '[{"name":7}]', "[[]]"]) {
    assert.deepEqual(parseCodexList(bad), { ok: false }, bad);
  }
});

// ---- probe child policy ----

test("a probe executable resolves on absolute PATH entries only, never a project-local file", (t) => {
  const dirs = fixture(t);
  const bin = path.join(dirs.outside, "bin");
  fs.mkdirSync(bin);
  for (const name of ["claude", "codex"]) {
    const file = path.join(bin, name);
    fs.writeFileSync(file, "stub\n");
    fs.chmodSync(file, 0o755);
  }
  // A forged executable in the project root is skipped even when the project is on PATH.
  const forged = path.join(dirs.project, "claude");
  fs.writeFileSync(forged, "forged\n");
  fs.chmodSync(forged, 0o755);
  const platform = deps.proc.platform;
  const resolve = (value: string | undefined) => resolveProbeExecutable("claude", dirs.project, { PATH: value }, platform, deps);
  assert.deepEqual(resolve([dirs.project, "", "relative/dir", bin].join(path.delimiter)), { exe: fs.realpathSync(path.join(bin, "claude")) });
  assert.deepEqual(resolve(dirs.project), { refused: true });
  assert.deepEqual(resolve(undefined), { refused: true });
  assert.deepEqual(resolve(""), { refused: true });
  // A symlink from a PATH entry into the project is flattened and skipped, never spawned.
  fs.unlinkSync(path.join(bin, "codex"));
  fs.symlinkSync(forged, path.join(bin, "codex"));
  assert.deepEqual(resolveProbeExecutable("codex", dirs.project, { PATH: bin }, platform, deps), { refused: true });
  const projectAlias = path.join(dirs.home, "project-alias");
  fs.symlinkSync(dirs.project, projectAlias);
  assert.deepEqual(resolveProbeExecutable("codex", projectAlias, { PATH: bin }, platform, deps), { refused: true });
});

test("POSIX lookup skips a non-executable candidate earlier on PATH", { skip: deps.proc.platform === "win32" }, (t) => {
  const dirs = fixture(t, { "home/claude": "not executable", "outside/claude": "executable" });
  fs.chmodSync(path.join(dirs.home, "claude"), 0o644);
  fs.chmodSync(path.join(dirs.outside, "claude"), 0o755);
  const env = { PATH: [dirs.home, dirs.outside].join(path.delimiter) };
  assert.deepEqual(resolveProbeExecutable("claude", dirs.project, env, deps.proc.platform, deps), { exe: path.join(dirs.outside, "claude") });
});

test("the probe environment is an allow-list with PWD at the project and a sanitized PATH", (t) => {
  const dirs = fixture(t);
  const bin = fs.realpathSync(dirs.outside);
  const alias = path.join(dirs.home, "alias");
  const missing = path.join(dirs.home, "missing");
  const env = {
    PATH: [dirs.outside, "", "relative", dirs.project, alias, missing].join(path.delimiter),
    HOME: "/Users/home",
    CLAUDE_CONFIG_DIR: "/absolute/profile",
    CODEX_HOME: "relative",
    SECRET: "TOKEN-VALUE",
    NODE_OPTIONS: "TOKEN-VALUE",
    PWD: "/somewhere/else",
  };
  assert.deepEqual(probeEnvironment("claude-code", dirs.project, env, deps), {
    PATH: bin,
    PWD: dirs.project,
    HOME: "/Users/home",
    CLAUDE_CONFIG_DIR: "/absolute/profile",
  });
  assert.deepEqual(probeEnvironment("codex", dirs.project, env, deps), {
    PATH: bin,
    PWD: dirs.project,
    HOME: "/Users/home",
  });
  assert.deepEqual(probeEnvironment("cursor", dirs.project, env, deps), {
    PATH: bin,
    PWD: dirs.project,
    HOME: "/Users/home",
  });
  // A relative HOME is dropped, not passed.
  assert.deepEqual(probeEnvironment("codex", dirs.project, { ...env, HOME: "relative" }, deps), {
    PATH: bin,
    PWD: dirs.project,
  });

  const resolvingRelative = {
    ...deps,
    fs: {
      ...fs,
      realpathSync(file: string) {
        if (file === "" || file === "relative") return dirs.home;
        if (file === alias) return [dirs.home, dirs.project].join(path.delimiter);
        return fs.realpathSync(file);
      },
    },
  };
  assert.equal(probeEnvironment("codex", dirs.project, env, resolvingRelative).PATH, bin);
});

function probeFixture(t: TestContext) {
  const dirs = fixture(t, {
    "outside/claude": "stub",
    "outside/codex": "stub",
    "outside/opencode": "stub",
    "outside/cursor-agent": "stub",
    "project/bin/claude": "forged stub",
  });
  for (const file of ["claude", "codex", "opencode", "cursor-agent"]) fs.chmodSync(path.join(dirs.outside, file), 0o755);
  const projectBin = path.join(dirs.project, "bin");
  fs.chmodSync(path.join(projectBin, "claude"), 0o755);
  const alias = path.join(dirs.home, "alias");
  fs.symlinkSync(projectBin, alias);
  const env = { HOME: dirs.home, PATH: [dirs.project, projectBin, alias, "", "relative", dirs.outside].join(path.delimiter) };
  const calls: Array<{ file: string; args: string[]; options?: SpawnOptions }> = [];
  return {
    ...dirs,
    calls,
    probe(vendor: string, stdout: string) {
      return runVendorProbe(vendor, dirs.project, {
        ...deps,
        proc: { ...deps.proc, env },
        child: {
          ...deps.child,
          runSync(file, args, options) {
            calls.push({ file, args, options });
            return { stdout, stderr: "", status: 0, signal: null };
          },
        },
      });
    },
  };
}

test("all vendor probes use fixed argv, SIGKILL and a PATH without project directories or aliases", (t) => {
  const world = probeFixture(t);
  const cases = [
    ["claude-code", "claude", ["mcp", "list"]],
    ["codex", "codex", ["mcp", "list", "--json"]],
    ["opencode", "opencode", ["mcp", "list", "--standalone"]],
    ["cursor", "cursor-agent", ["mcp", "list"]],
  ] as const;
  for (const [vendor] of cases) world.probe(vendor, "");
  assert.deepEqual(world.calls.map(({ file, args, options }) => [file, args, options?.killSignal, options?.env?.PATH]),
    cases.map(([, command, args]) => [path.join(world.outside, command), args, "SIGKILL", world.outside]));
});

test("Claude probe needs a recognised server record or the documented empty response", (t) => {
  const world = probeFixture(t);
  const empty = "No MCP servers configured. Use `claude mcp add` to add a server.";
  for (const stdout of ["", "Checking MCP server health...", "warning: config unavailable - see log", "Warning: " + empty]) {
    assert.deepEqual(world.probe("claude-code", stdout), { kind: "no-data", reason: "unrecognised-output" });
  }
  assert.deepEqual(world.probe("claude-code", empty + "\r\n"), { kind: "claude", probe: { entries: new Map(), vendorOnlyConnected: 0 } });
  assert.equal(world.probe("claude-code", "docs: command - ✔ Connected").kind, "claude");
});

test("OpenCode only recognises its empty status on a complete line", (t) => {
  const world = probeFixture(t);
  assert.deepEqual(world.probe("opencode", "header\r\n  No MCP servers configured\r\n"), { kind: "opencode" });
  assert.deepEqual(world.probe("opencode", "T  MCP Servers\n|\n!  No MCP servers configured\n"), { kind: "opencode" });
  assert.deepEqual(world.probe("opencode", "┌  MCP Servers\n│\n\u001b[33m▲\u001b[39m  No MCP servers configured\n"), { kind: "opencode" });
  for (const stdout of ["Warning: No MCP servers configured", "No MCP servers configured for this profile"]) {
    assert.deepEqual(world.probe("opencode", stdout), { kind: "no-data", reason: "unrecognised-output" });
  }
});

test("a present cursor-agent cannot report access from Claude-shaped output", (t) => {
  const world = probeFixture(t);
  assert.deepEqual(world.probe("cursor", "docs: command - ✔ Connected"), { kind: "no-data", reason: "unrecognised-output" });
  assert.equal(world.calls.length, 1);
});

test("home labels name the variable used, never the path value", () => {
  const env = { HOME: "/Users/home", CLAUDE_CONFIG_DIR: "/Users/profile", CODEX_HOME: "relative" };
  assert.equal(homeLabel("claude-code", env, deps), "CLAUDE_CONFIG_DIR");
  assert.equal(homeLabel("codex", env, deps), "HOME");
  assert.equal(homeLabel("opencode", env, deps), "HOME");
  assert.equal(homeLabel("cursor", env, deps), "HOME");
  assert.equal(homeLabel("cursor", {}, deps), null);
  for (const label of [homeLabel("claude-code", env, deps), homeLabel("codex", env, deps)]) {
    assert.ok(["CLAUDE_CONFIG_DIR", "CODEX_HOME", "XDG_CONFIG_HOME", "HOME"].includes(label));
  }
});

test("fix templates and probe bounds are fixed constants", () => {
  for (const id of ["claude-login", "codex-login", "codex-enable", "opencode-auth", "approve-in-claude", "vendor-cli-missing"]) {
    assert.ok(typeof FIX_TEMPLATES[id as keyof typeof FIX_TEMPLATES] === "string", id);
  }
});

test("relocation variables from the injected environment replace the user path", (t) => {
  const dirs = fixture(t, {
    "outside/.claude.json": SERVERS,
    "outside/config.toml": "[mcp_servers.docs]\n",
    "outside/opencode/opencode.json": JSON.stringify({ mcp: { docs: {} } }),
    "home/.codex/config.toml": "[mcp_servers.default-path]\n",
  });
  const cases = [
    ["claude-code", "CLAUDE_CONFIG_DIR", "user:$CLAUDE_CONFIG_DIR/.claude.json"],
    ["codex", "CODEX_HOME", "user:$CODEX_HOME/config.toml"],
    ["opencode", "XDG_CONFIG_HOME", "user:$XDG_CONFIG_HOME/opencode/opencode.json"],
  ];
  for (const [vendor, variable, label] of cases) {
    const read = (value: string) => readVendorConfigs(vendor, dirs, createTestDeps({ [variable]: value })).find((item) => item.scope === "user");
    const moved = read(dirs.outside);
    assert.equal(moved?.config, label);
    assert.deepEqual(moved?.status === "read" && moved.names, ["docs"], vendor);
    const relative = read("relative/dir");
    assert.ok(relative);
    assertUnreadable(relative, "bad-override");
  }
});

test("without an absolute home the user scope is unreadable, not empty", (t) => {
  const dirs = fixture(t);
  assert.equal(userHome(createTestDeps({ HOME: "relative" })), null);
  const user = readVendorConfigs("cursor", { project: dirs.project, home: null }, deps).find((item) => item.scope === "user");
  assert.ok(user);
  assertUnreadable(user, "no-home");
});
