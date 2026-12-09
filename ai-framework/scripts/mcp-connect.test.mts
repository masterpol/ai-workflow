import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { main } from "./mcp.mts";
import type { AccessFileData } from "./mcp.mts";
import { renderConnect } from "./mcp-connect.mts";
import type { ConnectReport } from "./mcp-connect.mts";
import { FIX_TEMPLATES, MAX_TOML_VALUE_LINES, scanTomlEnvNames } from "./mcp-vendors.mts";
import { captureIo, createTestDeps, tempFixture, toonFixtureText } from "./runtime/test-helpers.mts";
import type { RunResult, RuntimeDeps, SpawnOptions } from "./runtime/types.mts";

const base = createTestDeps();
const { fs, path } = base;
const MARKER = "SECRET-TOKEN-MARKER";
const VALUE = "SET_VALUE_MARKER";

const mcpToon = (entries: [string, string[]][]): string => toonFixtureText().replace("doctor:", `  mcp:\n    servers:\n${entries.flatMap(([id, vendors]) => [
  `      ${id}:`, "        transport: stdio", `        vendors[${vendors.length}]: ${vendors.join(",")}`,
]).join("\n")}\ndoctor:`);

const VENDOR_BY_COMMAND: Record<string, string> = { claude: "claude-code", codex: "codex", opencode: "opencode", "cursor-agent": "cursor" };
const noChild = (): never => { throw new Error("no child process expected here"); };
const claudeLine = (name: string, status: string): string => `${name}: npx --token ${MARKER} - ${status}`;

interface ConnectRun { code: number; out: string; err: string; report: () => ConnectReport; access: () => AccessFileData | null }
const USAGE = /Usage: .*mcp\.mts list/;

/** Temp project and home, fake CLIs on PATH and scripted probe output; nothing is executed and no real home is read. */
function setup(t: TestContext, files: Record<string, string>, probes: Record<string, string>, env: Record<string, string> = {}) {
  const root = tempFixture(base, files);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  const home = path.join(root, "home");
  const bin = path.join(root, "bin");
  for (const dir of [project, home, bin]) fs.mkdirSync(dir, { recursive: true });
  for (const name of Object.keys(VENDOR_BY_COMMAND)) {
    fs.writeFileSync(path.join(bin, name), "stub\n");
    fs.chmodSync(path.join(bin, name), 0o755);
  }
  const calls: string[] = [];
  const deps: RuntimeDeps = {
    ...createTestDeps({ HOME: home, PATH: bin, ...env }),
    child: {
      run: noChild,
      runBytesSync: noChild,
      runSync: (command: string, _args: string[], _options: SpawnOptions = {}): RunResult => {
        const vendor = VENDOR_BY_COMMAND[path.basename(command)];
        calls.push(vendor);
        return { status: 0, signal: null, stdout: probes[vendor] ?? "", stderr: "" };
      },
    },
  };
  const destination = path.join(project, ".project/mcp/access.json");
  /** Runs `connect` with exactly these arguments; `run` appends `--root <project>`. */
  const runRaw = (...args: string[]): ConnectRun => {
    const captured = captureIo(deps);
    const code = main(["connect", ...args], captured) as number;
    const out = captured.out.join("");
    return {
      code, out, err: captured.err.join(""),
      report: () => JSON.parse(out) as ConnectReport,
      access: () => {
        try { return JSON.parse(fs.readFileSync(destination)) as AccessFileData; }
        catch { return null; }
      },
    };
  };
  const run = (...args: string[]): ConnectRun => runRaw(...args, "--root", project);
  return { calls, run, runRaw, project, destination };
}

const row = (server: string, vendor: string, state = "connected", fix: string | null = null) => ({
  server, vendor, declared: { state: "declared", scope: "project" }, probe: { state, reason: null }, fix,
});

test("an unknown id, a missing list, an unreadable toon and bad arguments exit 2 without a probe", (t) => {
  const listed = setup(t, { "project/ai-workflow.toon": mcpToon([["docs", ["claude-code"]]]) }, {});
  for (const args of [["ghost"], ["Bad Name"], [], ["docs", "--bogus"], ["docs", "other"], ["docs", "--vendor", "codex"]]) {
    const result = listed.run(...args);
    assert.equal(result.code, 2, args.join(" "));
    assert.match(result.err, /Usage: .*mcp\.mts list/);
    assert.equal(result.out, "");
    assert.equal(result.access(), null);
  }
  assert.match(listed.run("ghost").err, /mcp: connect ghost: not in the server list .*\(unknown-id\)/);
  assert.match(listed.run("docs", "--vendor", "codex").err, /\(vendor-not-listed\)/);
  assert.deepEqual(listed.calls, []);
  const absent = setup(t, {}, {});
  assert.equal(absent.run("docs").code, 2);
  const broken = setup(t, { "project/ai-workflow.toon": "schemaVersion: [\n" }, {});
  const result = broken.run("docs");
  assert.equal(result.code, 2);
  assert.match(result.err, /\(registry-unreadable\)/);
  assert.deepEqual([...absent.calls, ...broken.calls], []);
});

test("only the named server is probed, and every other access.json row is kept", (t) => {
  const previous = {
    schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z", homes: { "claude-code": "HOME", opencode: "HOME" },
    results: [row("docs", "claude-code", "failed"), row("wiki", "claude-code"), row("search", "opencode"), row("docs", "opencode", "failed")],
  };
  const world = setup(t, {
    "project/ai-workflow.toon": mcpToon([["docs", ["claude-code", "opencode"]], ["wiki", ["claude-code"]], ["search", ["opencode"]]]),
    "project/.mcp.json": JSON.stringify({ mcpServers: { docs: {}, wiki: {} } }),
    "project/.project/mcp/access.json": JSON.stringify(previous),
  }, { "claude-code": [claudeLine("docs", "✔ Connected"), claudeLine("wiki", "✘ Failed to connect")].join("\n") });
  const result = world.run("docs", "--vendor", "claude-code", "--json");
  assert.equal(result.code, 0);
  assert.deepEqual(world.calls, ["claude-code"]);
  assert.deepEqual(result.report(), { schemaVersion: 1, server: "docs", rows: [{ vendor: "claude-code", status: "connected", fix: null, unsetVariables: [] }] });
  const access = result.access();
  assert.ok(access);
  // wiki's claude row is not re-probed even though Claude reported it, and docs' opencode row survives --vendor.
  assert.deepEqual(access.results, [previous.results[1], previous.results[2], previous.results[3], { ...row("docs", "claude-code"), probe: { state: "connected", reason: null } }]);
  assert.equal(access.checkedAt, previous.checkedAt);
  assert.deepEqual(access.homes, previous.homes);
  // Without --vendor, every row of the server is replaced, other servers' rows still kept.
  const all = world.run("docs", "--json");
  assert.equal(all.code, 1);
  assert.deepEqual(all.access()?.results.map((item) => `${item.server}/${item.vendor}`), ["wiki/claude-code", "search/opencode", "docs/claude-code", "docs/opencode"]);
});

test("fix lines are the constant texts and unset reference names are listed, never values", (t) => {
  const entry = {
    command: "npx", args: ["--token", MARKER, "${ARG_TOKEN}"],
    env: { LITERAL_KEY: MARKER, SET: "${SET_ONE}", EMPTY: "${EMPTY_ONE}", DEF: "${DEFAULTED:-fallback}", low: "${lower_name}" },
    url: "https://${env:URL_HOST}/x", headers: { Authorization: "Bearer ${HDR_TOKEN}" }, note: "${NOT_SCANNED}",
  };
  const world = setup(t, {
    "project/ai-workflow.toon": mcpToon([["figma", ["claude-code"]], ["other", ["claude-code"]]]),
    "project/.mcp.json": JSON.stringify({ mcpServers: { figma: entry, other: { env: { X: "${OTHER_SERVER_VAR}" } } } }),
  }, { "claude-code": claudeLine("figma", "! Needs authentication") }, { SET_ONE: VALUE, EMPTY_ONE: "" });
  const json = world.run("figma", "--json");
  assert.equal(json.code, 1);
  assert.deepEqual(json.report().rows, [{
    vendor: "claude-code", status: "needs-auth", fix: "claude-login",
    unsetVariables: ["ARG_TOKEN", "DEFAULTED", "EMPTY_ONE", "HDR_TOKEN", "URL_HOST"],
  }]);
  const text = world.run("figma");
  assert.equal(text.code, 1);
  assert.equal(text.out, [
    `claude-code  needs-auth  fix: claude-login — ${FIX_TEMPLATES["claude-login"]}`,
    "    unset: ARG_TOKEN, DEFAULTED, EMPTY_ONE, HDR_TOKEN, URL_HOST",
    "access: written to .project/mcp/access.json",
    "No login was run. After acting, run this command again to recheck.",
    "",
  ].join("\n"));
  assert.match(text.err, /claude's own status command/);
  for (const leak of [MARKER, VALUE, "fallback", "lower_name", "LITERAL_KEY", "NOT_SCANNED", "OTHER_SERVER_VAR", "Needs authentication"]) {
    assert.ok(!(json.out + text.out + text.err).includes(leak), leak);
  }
});

test("codex names come from env_vars, bearer_token_env_var and env_http_headers values only", (t) => {
  const toml = [
    "[mcp_servers.figma]",
    'url = "https://example.test/#frag"',
    'bearer_token_env_var = "CODEX_TOKEN" # "COMMENT_ONE"',
    "env_vars = [",
    '  "VAR_ONE",',
    '  "VAR_TWO", # "COMMENT_TWO"',
    "]",
    'env_http_headers = { "X-Key" = "HDR_ENV" }',
    'other_key = "NOT_A_REFERENCE"',
    "[mcp_servers.figma.env]",
    'LITERAL = "ENV_LITERAL"',
    "[mcp_servers.figma.env_http_headers]",
    '"X-Other" = "SUB_HDR"',
    "[mcp_servers.other]",
    'bearer_token_env_var = "OTHER_TOKEN"',
    "",
  ].join("\n");
  const world = setup(t, { "project/ai-workflow.toon": mcpToon([["figma", ["codex"]]]), "home/.codex/config.toml": toml },
    { codex: JSON.stringify([{ name: "figma", enabled: true, auth_status: "not_logged_in" }]) }, { VAR_ONE: VALUE });
  const result = world.run("figma", "--json");
  assert.equal(result.code, 1);
  assert.deepEqual(result.report().rows, [{ vendor: "codex", status: "needs-auth", fix: "codex-login", unsetVariables: ["CODEX_TOKEN", "HDR_ENV", "SUB_HDR", "VAR_TWO"] }]);
});

test("opencode {env:NAME} references are read from its nested entry", (t) => {
  const world = setup(t, {
    "project/ai-workflow.toon": mcpToon([["docs", ["opencode"]]]),
    "project/opencode.json": JSON.stringify({ mcp: { servers: { docs: { type: "remote", url: "{env:OC_URL}", headers: { Authorization: "Bearer {env:OC_TOKEN}" }, environment: { A: "$OC_PLAIN" } } } } }),
  }, { opencode: "No MCP servers configured\n" });
  const result = world.run("docs");
  assert.equal(result.code, 1);
  assert.match(result.out, /^opencode {2}unknown {2}fix: none\n {4}unset: OC_TOKEN, OC_URL\n/);
  assert.ok(!result.out.includes("OC_PLAIN"));
});

test("every listed vendor connected exits 0; a refused access write exits 1", (t) => {
  const files = {
    "project/ai-workflow.toon": mcpToon([["docs", ["claude-code"]]]),
    "project/.mcp.json": JSON.stringify({ mcpServers: { docs: { env: { A: "${UNSET_BUT_CONNECTED}" } } } }),
  };
  const probes = { "claude-code": claudeLine("docs", "✔ Connected") };
  const result = setup(t, files, probes).run("docs");
  assert.equal(result.code, 0);
  assert.equal(result.out, "claude-code  connected\naccess: written to .project/mcp/access.json\n");
  assert.deepEqual(setup(t, files, probes).run("docs", "--json").report().rows, [{ vendor: "claude-code", status: "connected", fix: null, unsetVariables: [] }]);
  // A directory where access.json goes: the write is refused, so the run cannot report success.
  const refused = setup(t, { ...files, "project/.project/mcp/access.json/keep": "" }, probes).run("docs");
  assert.equal(refused.code, 1);
  assert.match(refused.out, /access: write refused \(not-regular-file\)/);
  assert.match(refused.err, /mcp: access write refused/);
});

test("a repeated flag or a flag value that is itself a flag is a usage error", (t) => {
  const world = setup(t, { "project/ai-workflow.toon": mcpToon([["docs", ["claude-code"]]]) }, {});
  for (const args of [
    ["docs", "--root", "--json"],
    ["docs", "--json", "--json", "--root", world.project],
    ["docs", "--vendor", "claude-code", "--vendor", "claude-code", "--root", world.project],
    ["docs", "--root", world.project, "--root", world.project],
  ]) {
    const result = world.runRaw(...args);
    assert.equal(result.code, 2, args.join(" "));
    assert.match(result.err, USAGE, args.join(" "));
    assert.equal(result.out, "");
  }
  assert.deepEqual(world.calls, []);
});

test("when no vendor resolves for the server, nothing is probed and access.json is left as it was", (t) => {
  const previous = `${JSON.stringify({ schemaVersion: 1, checkedAt: "2020-01-01T00:00:00.000Z", homes: { "claude-code": "HOME" }, results: [row("docs", "claude-code")] }, null, 2)}\n`;
  const toon = toonFixtureText().replace("doctor:", "  mcp:\n    servers:\n      docs:\n        transport: stdio\n        vendors: all\ndoctor:");
  // `vendors: all` and no vendor directory in the project: the server expects no vendor.
  const world = setup(t, { "project/ai-workflow.toon": toon, "project/.project/mcp/access.json": previous }, {});
  const result = world.run("docs", "--json");
  assert.equal(result.code, 1);
  assert.deepEqual(result.report(), { schemaVersion: 1, server: "docs", rows: [] });
  assert.equal(fs.readFileSync(world.destination), previous);
  assert.deepEqual(world.calls, []);
  assert.equal(world.run("docs").out, "docs: no vendor could be resolved for this server; nothing was probed\n");
  assert.equal(fs.readFileSync(world.destination), previous);
});

test("JSON reference scanning stops past depth 8 and after 1024 strings", (t) => {
  /** `env` is depth 0 and its values depth 1, so the string inside `levels` nested objects sits at depth `levels + 1`. */
  const nested = (levels: number, name: string): unknown => {
    let value: unknown = `\${${name}}`;
    for (let level = 0; level < levels; level++) value = { k: value };
    return value;
  };
  const args = [...Array.from({ length: 1023 }, (_, index) => `plain-${index}`), "${AT_LIMIT}", "${PAST_LIMIT}"];
  const world = setup(t, {
    "project/ai-workflow.toon": mcpToon([["docs", ["claude-code"]], ["many", ["claude-code"]]]),
    "project/.mcp.json": JSON.stringify({ mcpServers: { docs: { env: { a: nested(7, "DEPTH_EIGHT"), b: nested(8, "DEPTH_NINE") } }, many: { args } } }),
  }, { "claude-code": [claudeLine("docs", "✘ Failed to connect"), claudeLine("many", "✘ Failed to connect")].join("\n") });
  assert.deepEqual(world.run("docs", "--json").report().rows[0]?.unsetVariables, ["DEPTH_EIGHT"]);
  assert.deepEqual(world.run("many", "--json").report().rows[0]?.unsetVariables, ["AT_LIMIT"]);
});

test("renderConnect prints invalid-name for a vendor or server name outside the grammar", () => {
  const rows = [{ vendor: "Bad Vendor\u001b[31m", status: "failed" as const, fix: null, unsetVariables: [] }];
  const text = renderConnect({ schemaVersion: 1, server: "docs", rows }, null);
  assert.equal(text.split("\n")[0], "invalid-name  failed  fix: none");
  assert.ok(!text.includes("Bad Vendor"));
  assert.equal(renderConnect({ schemaVersion: 1, server: "Bad Server", rows: [] }, null),
    "invalid-name: no vendor could be resolved for this server; nothing was probed\n");
});

test("codex text inside a multi-line string or a malformed env_vars array yields no names", (t) => {
  const toml = [
    "[mcp_servers.other]",
    'description = """',
    "[mcp_servers.figma]",
    'bearer_token_env_var = "SMUGGLED_FROM_STRING"',
    '"""',
    "[mcp_servers.figma]",
    'url = "https://example.test"',
    'env_http_headers = { "X-Key" = "BEFORE_HDR" }',
    'env_vars = ["A_OK",',
    'TOKEN = "SECRETINARRAYUPPER"',
    "]",
    "",
  ].join("\n");
  const world = setup(t, { "project/ai-workflow.toon": mcpToon([["figma", ["codex"]]]), "home/.codex/config.toml": toml },
    { codex: JSON.stringify([{ name: "figma", enabled: true, auth_status: "not_logged_in" }]) });
  const result = world.run("figma", "--json");
  assert.equal(result.code, 1);
  assert.deepEqual(result.report().rows, [{ vendor: "codex", status: "needs-auth", fix: "codex-login", unsetVariables: [] }]);
  for (const leak of ["SMUGGLED_FROM_STRING", "SECRETINARRAYUPPER", "BEFORE_HDR", "A_OK"]) assert.ok(!result.out.includes(leak), leak);
});

test("codex names from quoted keys, dotted env_http_headers keys and inline tables", () => {
  const names = (lines: string[]): string[] => scanTomlEnvNames(`${lines.join("\n")}\n`, "figma");
  assert.deepEqual(names([
    "[mcp_servers.figma]",
    '"bearer_token_env_var" = "QUOTED_KEY"',
    "env_http_headers.X-Api = 'DOTTED_HDR'",
    'env_http_headers."X-Two" = "DOTTED_TWO"',
    "env_vars = ['LITERAL_ONE', \"BASIC_TWO\",] # 'COMMENT'",
    'other.bearer_token_env_var = "NOT_OURS"',
    "[mcp_servers.figma.env]",
    'bearer_token_env_var = "IN_ENV_TABLE"',
  ]), ["QUOTED_KEY", "DOTTED_HDR", "DOTTED_TWO", "LITERAL_ONE", "BASIC_TWO"]);
  assert.deepEqual(names(["[mcp_servers.figma]", "env_http_headers = { a.b = \"INLINE_DOTTED\", 'c' = 'INLINE_LIT' }"]), ["INLINE_DOTTED", "INLINE_LIT"]);
  assert.deepEqual(names(["[mcp_servers.figma]", 'bearer_token_env_var = "ESC\\u0041PED"', 'env_vars = ["KEPT"]']), ["KEPT"]);
  // Not the expected shape: a number, a nested array, a bare word, an unclosed file.
  for (const bad of ['env_vars = ["A", 1]', 'env_vars = [["A"]]', "bearer_token_env_var = 1", 'env_http_headers = { a = ["X"] }']) {
    assert.deepEqual(names(["[mcp_servers.figma]", 'bearer_token_env_var = "FIRST"', bad]), [], bad);
  }
  assert.deepEqual(names(["[mcp_servers.figma]", 'env_vars = ["A",']), []);
  // A header and statement inside another server's multi-line string are text, not part of the figma table.
  assert.deepEqual(names(["[mcp_servers.other]", "description = '''", "[mcp_servers.figma]", 'env_vars = ["SMUGGLED"]', "'''",
    "[mcp_servers.figma]", 'bearer_token_env_var = "REAL_TOKEN"']), ["REAL_TOKEN"]);
  assert.deepEqual(names(["[mcp_servers.other]", 'env_vars = ["NOT_FIGMA"]', "[[mcp_servers.figma]]", 'env_vars = ["ARRAY_TABLE"]']), []);
});

test("a codex value spanning more than the line bound discards every name", () => {
  const array = (lines: number): string => ["[mcp_servers.figma]", 'bearer_token_env_var = "FIRST"', "env_vars = [",
    ...Array.from({ length: lines - 2 }, (_, index) => `  "NAME_${index}",`), "]", ""].join("\n");
  assert.equal(scanTomlEnvNames(array(MAX_TOML_VALUE_LINES), "figma").length, MAX_TOML_VALUE_LINES - 1);
  assert.deepEqual(scanTomlEnvNames(array(MAX_TOML_VALUE_LINES + 1), "figma"), []);
});
