import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { applyInstall, deriveId, vendorEntry, installApplyExitCode, planInstall, renderInstallApply, renderInstallPlan } from "./mcp-install.mts";
import type { InstallOptions, InstallPlan } from "./mcp-install.mts";
import type { PackageForm } from "./mcp-registry.mts";
import { LEDGER_PATH, readLedger, serializeLedger } from "./mcp-sync.mts";
import { main } from "./mcp.mts";
import { readVendorEntries } from "./mcp-vendors.mts";
import { holdConfigLock, loadConfig } from "./runtime/config.mts";
import { captureIo, createTestDeps, scriptedHttpsGet, tempFixture, toonFixtureText } from "./runtime/test-helpers.mts";
import type { HttpsGetResult, RunResult, RuntimeDeps, SpawnOptions } from "./runtime/types.mts";

const base = createTestDeps();
const { fs, path } = base;
const NAME = "io.github.example/weather";
/** A value that must never reach a file or an output: in the registry document and in the process environment. */
const MARKER = "SECRET-VALUE-MARKER";
const AT = "2026-12-08T10:00:00.000Z";

const npm = {
  registryType: "npm", identifier: "@example/weather-mcp", version: "1.2.0", transport: { type: "stdio" },
  environmentVariables: [
    { name: "WEATHER_API_KEY", isRequired: true, isSecret: true, default: MARKER },
    { name: "WEATHER_REGION", isRequired: true, isSecret: false, default: "eu-west" },
    { name: "WEATHER_UNITS", isRequired: false, isSecret: false, default: "metric" },
  ],
};
const plainNpm = { registryType: "npm", identifier: "@example/plain", version: "2.0.0", transport: { type: "stdio" } };
const pypi = { registryType: "pypi", identifier: "weather-mcp", version: "1.2.0", transport: { type: "stdio" }, environmentVariables: [{ name: "WEATHER_API_KEY", isRequired: true, isSecret: true }] };
const http = { type: "streamable-http", url: "https://weather.example.com/mcp", headers: [{ name: "Authorization", isRequired: true, isSecret: true, value: `Bearer {${MARKER}}` }] };
const sse = { type: "sse", url: "https://weather.example.com/sse", headers: [{ name: "X-Api-Key", isRequired: true, isSecret: true, value: MARKER }] };
const doc = (server: Record<string, unknown>) => ({
  server: { name: NAME, version: "1.2.0", title: "Weather", packages: [], remotes: [], ...server },
  _meta: { "io.modelcontextprotocol.registry/official": { status: "active", isLatest: true } },
});
const ok = (body: unknown): HttpsGetResult => ({ ok: true, status: 200, contentType: "application/json", text: JSON.stringify(body) });

type Child = (args: string[]) => Partial<RunResult> | void;
interface World {
  project: string; home: string;
  deps: (child?: Child, env?: Record<string, string>) => RuntimeDeps;
  calls: string[][];
  spawned: SpawnOptions[];
  registry: (body: unknown, name?: string) => void;
  toon: () => string;
  files: () => string;
}

/** A project (claude-code found through CLAUDE.md), a temp home, stub CLIs on PATH and an injected child runner that writes like the real ones. */
function world(t: TestContext, files: Record<string, string> = {}): World {
  const root = tempFixture(base, { "project/CLAUDE.md": "x", "project/ai-workflow.toon": toonFixtureText(), ...files });
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  const home = path.join(root, "home");
  const bin = path.join(root, "bin");
  fs.mkdirSync(home, { recursive: true });
  fs.mkdirSync(bin, { recursive: true });
  for (const command of ["claude", "codex"]) { fs.writeFileSync(path.join(bin, command), "stub\n"); fs.chmodSync(path.join(bin, command), 0o755); }
  const calls: string[][] = [];
  const spawned: SpawnOptions[] = [];
  let net = scriptedHttpsGet({});
  const writeJson = (file: string, id: string, entry: unknown): void => {
    const value = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
    value.mcpServers = { ...(value.mcpServers ?? {}), [id]: entry };
    fs.writeFileSync(file, JSON.stringify(value));
  };
  /** What `claude mcp add-json` and `codex mcp add` write (spike S0 and the S4 temp-home check). */
  const vendorCli: Child = (args) => {
    if (args[0] === "mcp" && args[1] === "add-json") writeJson(args[5] === "user" ? path.join(home, ".claude.json") : path.join(project, ".mcp.json"), args[2], JSON.parse(args[3]));
    if (args[0] === "mcp" && args[1] === "add") {
      fs.mkdirSync(path.join(home, ".codex"), { recursive: true });
      const url = args.indexOf("--url");
      fs.appendFileSync(path.join(home, ".codex/config.toml"), `[mcp_servers.${args[2]}]\n${url > 0 ? `url = "${args[url + 1]}"` : `command = "${args[args.indexOf("--") + 1]}"`}\n`);
    }
  };
  const deps = (child: Child = vendorCli, env: Record<string, string> = {}): RuntimeDeps => {
    const made = createTestDeps({ HOME: home, PATH: bin, WEATHER_API_KEY: MARKER, ...env });
    const runSync = (_file: string, args: string[], options?: SpawnOptions): RunResult => { calls.push(args); spawned.push(options ?? {}); return { status: 0, signal: null, stdout: "", stderr: "", ...(child(args) ?? {}) }; };
    return { ...made, net: { ...made.net, httpsGet: (options) => net.httpsGet(options) }, child: { ...made.child, runSync } };
  };
  const read = (file: string): string => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "");
  return {
    project, home, deps, calls, spawned,
    registry: (body, name = NAME) => { net = scriptedHttpsGet({ [`https://registry.modelcontextprotocol.io/v0.1/servers/${encodeURIComponent(name)}/versions/latest`]: ok(body) }); },
    toon: () => read(path.join(project, "ai-workflow.toon")),
    files: () => [".mcp.json", "opencode.json", ".cursor/mcp.json", LEDGER_PATH, "ai-workflow.toon"].map((file) => read(path.join(project, file))).join("\n")
      + [".claude.json", ".codex/config.toml", ".cursor/mcp.json", ".config/opencode/opencode.json"].map((file) => read(path.join(home, file))).join("\n"),
  };
}

const roots = (w: World) => ({ project: w.project, home: w.home });
const plan = (w: World, options: InstallOptions, deps = w.deps()): Promise<InstallPlan> => planInstall(NAME, "latest", options, roots(w), deps);
async function install(w: World, options: InstallOptions, deps = w.deps(), confirmUserScope = false) {
  const preview = await plan(w, options, deps);
  assert.equal(preview.status, "planned", JSON.stringify(preview.refusal));
  return applyInstall(NAME, "latest", options, roots(w), preview.digest as string, deps, { now: AT, confirmUserScope });
}

test("each vendor's entry for an npm form: required values as references, a non-secret default as a literal, optional ones left out", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [npm] }));
  const preview = await plan(w, { vendors: ["claude-code", "opencode"] });
  assert.equal(preview.status, "planned");
  assert.deepEqual(preview.toonLine, { id: "weather", transport: "stdio", vendors: ["claude-code", "opencode"], scope: "project", source: `registry:${NAME}@1.2.0` });
  assert.deepEqual(preview.vendors.map((row) => [row.vendor, row.config, row.shared, row.entry]), [
    ["claude-code", "project:.mcp.json", true, { type: "stdio", command: "npx", args: ["-y", "@example/weather-mcp@1.2.0"], env: { WEATHER_API_KEY: "${WEATHER_API_KEY}", WEATHER_REGION: "eu-west" } }],
    ["opencode", "project:opencode.json", true, { type: "local", command: ["npx", "-y", "@example/weather-mcp@1.2.0"], environment: { WEATHER_API_KEY: "{env:WEATHER_API_KEY}", WEATHER_REGION: "eu-west" } }],
  ]);
  assert.deepEqual(preview.variables, [{ name: "WEATHER_API_KEY", kind: "env", header: null, secret: true, alreadySet: true }]);
  assert.match(renderInstallPlan(preview), /^set: WEATHER_API_KEY \(secret, already set\)$/m);
  const unset = await plan(w, { vendors: ["claude-code", "opencode"] }, w.deps(undefined, { WEATHER_API_KEY: "" }));
  assert.equal(unset.variables[0].alreadySet, false);
  assert.equal(unset.digest, preview.digest, "whether a variable is set is shown, never digested");
  assert.match(renderInstallPlan(unset), /^set: WEATHER_API_KEY \(secret\)$/m);
  assert.equal(preview.userScope, false);
  const report = await applyInstall(NAME, "latest", { vendors: ["claude-code", "opencode"] }, roots(w), preview.digest as string, w.deps(), { now: AT });
  assert.equal(installApplyExitCode(report), 0, JSON.stringify(report));
  assert.deepEqual(report.results.map((row) => [row.vendor, row.outcome]), [["claude-code", "added"], ["opencode", "added"]]);
  assert.deepEqual(w.calls, [["mcp", "add-json", "weather", JSON.stringify(preview.vendors[0].entry), "-s", "project"]]);
  const text = renderInstallPlan(preview) + renderInstallApply(report) + JSON.stringify(preview) + JSON.stringify(report) + w.files();
  assert.ok(!text.includes(MARKER), "no value from the registry or the environment is written or printed");
  assert.match(renderInstallApply(report), /set before use: WEATHER_API_KEY\nnext: run node ai-framework\/scripts\/mcp\.mts check\n$/);
});

test("pypi, http and sse forms: uvx pinned, bearer and header references per vendor, Codex bearer through its flag", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [pypi], remotes: [http, sse] }));
  const py = await plan(w, { vendors: ["claude-code"], form: "pypi" });
  assert.deepEqual(py.vendors[0].entry, { type: "stdio", command: "uvx", args: ["weather-mcp==1.2.0"], env: { WEATHER_API_KEY: "${WEATHER_API_KEY}" } });
  const remote = await plan(w, { vendors: ["claude-code", "codex", "opencode"], form: "remote" });
  assert.equal(remote.status, "planned", JSON.stringify(remote.refusal));
  assert.deepEqual(remote.vendors.map((row) => row.entry), [
    { type: "http", url: "https://weather.example.com/mcp", headers: { Authorization: "Bearer ${MCP_WEATHER_TOKEN}" } },
    { url: "https://weather.example.com/mcp", bearer_token_env_var: "MCP_WEATHER_TOKEN" },
    { type: "remote", url: "https://weather.example.com/mcp", headers: { Authorization: "Bearer {env:MCP_WEATHER_TOKEN}" } },
  ]);
  assert.deepEqual(remote.vendors.map((row) => row.scope), ["project", "user", "project"]);
  assert.equal(remote.userScope, true, "Codex is machine-wide");
  const report = await install(w, { vendors: ["claude-code", "codex", "opencode"], form: "remote" }, w.deps(), true);
  assert.equal(installApplyExitCode(report), 0, JSON.stringify(report));
  assert.deepEqual(w.calls[1], ["mcp", "add", "weather", "--url", "https://weather.example.com/mcp", "--bearer-token-env-var", "MCP_WEATHER_TOKEN"]);
  assert.ok(!w.files().includes(MARKER));
  // SSE: Claude keeps the transport; Codex has no SSE and no custom header reference; Cursor has no verified reference form.
  const w2 = world(t);
  w2.registry(doc({ remotes: [sse] }));
  const ssePlan = await plan(w2, { vendors: ["claude-code"] });
  assert.deepEqual(ssePlan.vendors[0].entry, { type: "sse", url: "https://weather.example.com/sse", headers: { "X-Api-Key": "${MCP_WEATHER_X_API_KEY}" } });
  for (const [vendor, code] of [["codex", "transport-unsupported"], ["cursor", "secret-unsupported"]]) {
    const refused = await plan(w2, { vendors: ["claude-code", vendor] });
    assert.equal(refused.status, "refused");
    assert.deepEqual(refused.refusal, { code: "vendor-refused", detail: `${vendor}:${code}` });
    assert.equal(refused.digest, null);
  }
  w2.registry(doc({ remotes: [{ ...http, headers: [{ name: "X-Api-Key", isRequired: true, isSecret: true }] }] }));
  assert.deepEqual((await plan(w2, { vendors: ["codex"] })).refusal, { code: "vendor-refused", detail: "codex:header-unsupported" });
  w2.registry(doc({ packages: [npm] }));
  assert.deepEqual((await plan(w2, { vendors: ["codex"] })).refusal, { code: "vendor-refused", detail: "codex:env-unsupported" });
});

test("a form with no secret installs into Cursor and Codex as plain entries", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const report = await install(w, { vendors: ["codex", "cursor"] }, w.deps(), true);
  assert.equal(installApplyExitCode(report), 0, JSON.stringify(report));
  assert.deepEqual(w.calls, [["mcp", "add", "weather", "--", "npx", "-y", "@example/plain@2.0.0"]]);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(w.project, ".cursor/mcp.json"), "utf8")), { mcpServers: { weather: { command: "npx", args: ["-y", "@example/plain@2.0.0"] } } });
});

test("unsupported forms and templates are refused before any write", async (t) => {
  const w = world(t);
  const cases: unknown[] = [
    doc({ packages: [{ registryType: "oci", identifier: "ghcr.io/example/weather", version: "1.2.0", transport: { type: "stdio" } }] }),
    doc({ remotes: [{ type: "streamable-http", url: "https://{tenant}.example.com/mcp" }] }),
    doc({ packages: [{ ...plainNpm, packageArguments: [{ type: "named", name: "--root", value: "{dir}" }] }] }),
  ];
  for (const body of cases) {
    w.registry(body);
    assert.deepEqual((await plan(w, { vendors: ["claude-code"] })).refusal, { code: "form-unsupported", detail: null });
  }
  w.registry(doc({ packages: [plainNpm] }));
  assert.deepEqual((await plan(w, { vendors: ["claude-code"], form: "remote" })).refusal, { code: "form-unsupported", detail: "remote" });
  w.registry(doc({ version: "^1.2", packages: [plainNpm] }));
  assert.deepEqual((await plan(w, { vendors: ["claude-code"] })).refusal, { code: "version-unresolved", detail: null });
  assert.deepEqual(w.calls, []);
});

test("an id the toon lists, an entry a vendor already has, or a ledger record for the id refuses before any write", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const before = w.toon();
  // The toon already lists the id.
  fs.writeFileSync(path.join(w.project, "ai-workflow.toon"), before.replace("doctor:", "  mcp:\n    servers:\n      weather:\n        transport: stdio\n        vendors: all\ndoctor:"));
  assert.deepEqual((await plan(w, { vendors: ["claude-code"] })).refusal, { code: "id-exists", detail: "weather" });
  assert.equal((await plan(w, { vendors: ["claude-code"], id: "weather-2" })).status, "planned", "--id overrides the derived id");
  fs.writeFileSync(path.join(w.project, "ai-workflow.toon"), before);
  // Codex's user config already has it (its CLI would replace it silently), or Claude's local scope does.
  fs.mkdirSync(path.join(w.home, ".codex"));
  fs.writeFileSync(path.join(w.home, ".codex/config.toml"), '[mcp_servers.weather]\ncommand = "other"\n');
  assert.deepEqual((await plan(w, { vendors: ["claude-code", "codex"] })).refusal, { code: "vendor-refused", detail: "codex:exists" });
  fs.writeFileSync(path.join(w.home, ".claude.json"), JSON.stringify({ projects: { [w.project]: { mcpServers: { weather: {} } } } }));
  assert.deepEqual((await plan(w, { vendors: ["claude-code"] })).refusal, { code: "vendor-refused", detail: "claude-code:exists" });
  fs.writeFileSync(path.join(w.home, ".claude.json"), "{ unparseable");
  assert.deepEqual((await plan(w, { vendors: ["claude-code"] })).refusal, { code: "vendor-refused", detail: "claude-code:config-unreadable" });
  fs.rmSync(path.join(w.home, ".claude.json"));
  // A ledger record for the id (a stale target) is never overwritten.
  fs.mkdirSync(path.join(w.project, ".project/mcp"), { recursive: true });
  fs.writeFileSync(path.join(w.project, LEDGER_PATH), serializeLedger([{ server: "weather", vendor: "cursor", scope: "project", config: "project:.cursor/mcp.json", home: null, hash: "a".repeat(64), adoptedAt: AT }]));
  fs.chmodSync(path.join(w.project, LEDGER_PATH), 0o600);
  assert.deepEqual((await plan(w, { vendors: ["claude-code"] })).refusal, { code: "ledger-has-id", detail: "weather" });
  // Apply recomputes and refuses the same way, writing nothing.
  const report = await applyInstall(NAME, "latest", { vendors: ["claude-code"] }, roots(w), "sha256:0000000000000000", w.deps(), {});
  assert.deepEqual(report.refusal, { code: "ledger-has-id", detail: "weather" });
  assert.equal(w.toon(), before);
  assert.deepEqual(w.calls, []);
});

test("apply refuses a different digest, and a user scope or Codex without --confirm-user-scope", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const before = w.toon();
  const preview = await plan(w, { vendors: ["claude-code"] });
  const changed = await plan(w, { vendors: ["claude-code"], id: "other" });
  assert.notEqual(preview.digest, changed.digest);
  const mismatch = await applyInstall(NAME, "latest", { vendors: ["claude-code"] }, roots(w), changed.digest as string, w.deps(), {});
  assert.deepEqual(mismatch.refusal, { code: "digest-mismatch", detail: null });
  w.registry(doc({ version: "1.3.0", packages: [{ ...plainNpm, version: "2.1.0" }] }));
  const moved = await applyInstall(NAME, "latest", { vendors: ["claude-code"] }, roots(w), preview.digest as string, w.deps(), {});
  assert.deepEqual(moved.refusal, { code: "digest-mismatch", detail: null }, "a new latest version is a different plan");
  for (const options of [{ vendors: ["codex"] }, { vendors: ["claude-code"], scope: "user" as const }]) {
    const userPlan = await plan(w, options);
    assert.equal(userPlan.userScope, true);
    const report = await applyInstall(NAME, "latest", options, roots(w), userPlan.digest as string, w.deps(), {});
    assert.deepEqual(report.refusal, { code: "user-scope-unconfirmed", detail: null });
  }
  assert.equal(w.toon(), before);
  assert.deepEqual(w.calls, []);
});

test("toon first, then vendors, then the ledger; a confirmed add records the live fingerprint, an unknown add none", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const order: string[] = [];
  const child: Child = (args) => {
    assert.match(w.toon(), /weather:\n {8}transport: stdio\n {8}vendors\[2\]: claude-code,codex\n {8}scope: user\n {8}source: registry:io\.github\.example\/weather@1\.2\.0/);
    assert.equal(fs.existsSync(path.join(w.project, LEDGER_PATH)), false, "the ledger is written last");
    order.push(args[1]);
    if (args[1] === "add-json") fs.writeFileSync(path.join(w.home, ".claude.json"), JSON.stringify({ mcpServers: { weather: JSON.parse(args[3]) } }));
    // Codex blocks (OAuth) and is killed: its partial write must not be owned.
    if (args[1] === "add") {
      fs.mkdirSync(path.join(w.home, ".codex"), { recursive: true });
      fs.writeFileSync(path.join(w.home, ".codex/config.toml"), '[mcp_servers.weather]\ncommand = "npx"\n');
      return { status: null, signal: "SIGKILL", errorCode: "ETIMEDOUT" };
    }
  };
  const report = await install(w, { vendors: ["claude-code", "codex"], scope: "user" }, w.deps(child), true);
  assert.deepEqual(order, ["add-json", "add"]);
  assert.equal(installApplyExitCode(report), 1);
  assert.deepEqual(report.results, [
    { vendor: "claude-code", config: "user:~/.claude.json", shared: false, outcome: "added", code: null },
    { vendor: "codex", config: "user:~/.codex/config.toml", shared: false, outcome: "unknown", code: "run-timeout" },
  ]);
  const live = readVendorEntries("claude-code", roots(w), w.deps()).find((item) => item.config === "user:~/.claude.json");
  const ledger = readLedger(w.project, w.deps());
  assert.deepEqual(ledger, { status: "read", records: [{ server: "weather", vendor: "claude-code", scope: "user", config: "user:~/.claude.json", home: w.home, hash: live?.status === "read" ? live.entries.get("weather") : "", adoptedAt: AT }] });
  assert.match(renderInstallApply(report), /not added \(unknown\): codex {2}user:~\/\.codex\/config\.toml \(run-timeout\)/);
  const config = loadConfig(w.project, w.deps());
  assert.ok(!("status" in config) && config.problems.length === 0);
});

test("a vendor that does not write, a missing CLI and a held lock: not added, nothing recorded, exit 1 or 2", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  // A CLI that exits 0 without writing: the reread decides.
  const report = await install(w, { vendors: ["claude-code"] }, w.deps(() => ({ status: 0 })));
  assert.deepEqual(report.results.map((row) => [row.outcome, row.code]), [["not-added", "not-present"]]);
  assert.equal(report.ledger, "unchanged");
  assert.equal(installApplyExitCode(report), 1);
  const w2 = world(t);
  w2.registry(doc({ packages: [plainNpm] }));
  const noCli = await install(w2, { vendors: ["claude-code"] }, w2.deps(undefined, { PATH: "/nonexistent" }));
  assert.deepEqual(noCli.results.map((row) => [row.outcome, row.code]), [["not-added", "cli-missing"]]);
  const w3 = world(t);
  w3.registry(doc({ packages: [plainNpm] }));
  const preview = await plan(w3, { vendors: ["cursor"] });
  const lock = holdConfigLock(w3.project, w3.deps());
  assert.ok(!("status" in lock));
  try {
    const busy = await applyInstall(NAME, "latest", { vendors: ["cursor"] }, roots(w3), preview.digest as string, w3.deps(), {});
    assert.deepEqual(busy.refusal, { code: "lock-busy", detail: null });
  } finally { lock.release(); }
});

test("vendors default to the project's discovered vendors; ids are derived into the server-id grammar", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const preview = await plan(w, {});
  assert.deepEqual(preview.vendors.map((row) => row.vendor), ["claude-code"]);
  assert.equal(deriveId("io.github.Example/My.Server_v2"), "my-server_v2");
  assert.equal(deriveId("io.x/..-Weird"), "weird");
  assert.deepEqual((await plan(w, { vendors: ["zed"] })).refusal, { code: "vendor-unsupported", detail: "zed" });
});

test("mcp.mts install: preview exit 0, apply with --plan, usage errors and refusals exit 2, --json is the plan", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const run = async (...args: string[]) => {
    const captured = captureIo(w.deps());
    const code = await main(["install", ...args, "--root", w.project], captured);
    return { code, out: captured.out.join(""), err: captured.err.join("") };
  };
  for (const args of [[], ["noslash"], [NAME, "--scope", "global"], [NAME, "--apply"], [NAME, "--confirm-user-scope"], [`${NAME}@^1`], [NAME, "--vendors", "Bad_Id"]]) {
    const result = await run(...args);
    assert.equal(result.code, 2, args.join(" "));
    assert.match(result.err, /Usage:/);
  }
  const json = await run(NAME, "--vendors", "cursor", "--json");
  assert.equal(json.code, 0);
  const preview = JSON.parse(json.out) as InstallPlan;
  assert.equal(preview.schemaVersion, 1);
  const text = await run(NAME, "--vendors", "cursor");
  assert.match(text.out, new RegExp(`^MCP install preview, plan ${preview.digest}\\. Nothing was written\\.\\n`));
  const applied = await run(NAME, "--vendors", "cursor", "--apply", "--plan", preview.digest as string);
  assert.equal(applied.code, 0, applied.out);
  assert.match(applied.out, /added: cursor {2}project:\.cursor\/mcp\.json \(shared, tracked file\)/);
  const again = await run(NAME, "--vendors", "cursor");
  assert.equal(again.code, 2);
  assert.match(again.out, /install refused \(id-exists weather\)/);
});

test("a project file that is a user config needs the user-scope confirmation; OpenCode never writes a .json beside its .jsonc", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  // A project opened at the home: Cursor's project `.cursor/mcp.json` is its user config.
  const atHome = await planInstall(NAME, "latest", { vendors: ["cursor"] }, { project: w.project, home: w.project }, w.deps(undefined, { HOME: w.project }));
  assert.equal(atHome.userScope, true);
  assert.equal((await plan(w, { vendors: ["cursor"] })).userScope, false);
  fs.writeFileSync(path.join(w.project, "opencode.jsonc"), "{}");
  assert.deepEqual((await plan(w, { vendors: ["opencode"] })).refusal, { code: "vendor-refused", detail: "opencode:jsonc-present" });
  fs.writeFileSync(path.join(w.project, "opencode.json"), "{}");
  assert.equal((await plan(w, { vendors: ["opencode"] })).status, "planned");
});

test("an unreadable ledger refuses; a ledger change after the preview changes the digest", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const preview = await plan(w, { vendors: ["cursor"] });
  fs.mkdirSync(path.join(w.project, ".project/mcp"), { recursive: true });
  fs.writeFileSync(path.join(w.project, LEDGER_PATH), serializeLedger([{ server: "other", vendor: "cursor", scope: "project", config: "project:.cursor/mcp.json", home: null, hash: "a".repeat(64), adoptedAt: AT }]));
  fs.chmodSync(path.join(w.project, LEDGER_PATH), 0o600);
  const report = await applyInstall(NAME, "latest", { vendors: ["cursor"] }, roots(w), preview.digest as string, w.deps(), {});
  assert.deepEqual(report.refusal, { code: "digest-mismatch", detail: null });
  fs.chmodSync(path.join(w.project, LEDGER_PATH), 0o644);
  assert.deepEqual((await plan(w, { vendors: ["cursor"] })).refusal, { code: "ledger-unreadable", detail: "not-private" });
  assert.equal(fs.existsSync(path.join(w.project, ".cursor/mcp.json")), false);
});

// ---- audit cycle 1 ----

const readJson = (file: string): Record<string, Record<string, unknown>> => JSON.parse(fs.readFileSync(file, "utf8"));

test("a failed CLI is never owned, even when it left an entry; no vendor added keeps the toon line and says so", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const child: Child = (args) => {
    fs.writeFileSync(path.join(w.project, ".mcp.json"), JSON.stringify({ mcpServers: { [args[2]]: JSON.parse(args[3]) } }));
    return { status: 1 };
  };
  const report = await install(w, { vendors: ["claude-code"] }, w.deps(child));
  assert.deepEqual(report.results.map((row) => [row.outcome, row.code]), [["not-added", "cli-failed"]]);
  assert.equal(report.ledger, "unchanged");
  assert.equal(fs.existsSync(path.join(w.project, LEDGER_PATH)), false);
  assert.equal(report.toonKept, true);
  assert.match(w.toon(), /weather:/);
  assert.match(renderInstallApply(report), /no vendor was added; toon line kept: run sync or remove the line weather from ai-workflow\.toon\n$/);
  const w2 = world(t);
  w2.registry(doc({ packages: [plainNpm] }));
  const fine = await install(w2, { vendors: ["cursor"] });
  assert.equal(fine.toonKept, false);
  assert.ok(!renderInstallApply(fine).includes("toon line kept"));
});

test("the id is re-confirmed absent in each vendor right before its write", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  // While Claude's CLI runs, the id appears in OpenCode's other project file and in Codex's config.
  const child: Child = (args) => {
    if (args[1] !== "add-json") return;
    fs.writeFileSync(path.join(w.project, ".mcp.json"), JSON.stringify({ mcpServers: { weather: JSON.parse(args[3]) } }));
    fs.mkdirSync(path.join(w.project, ".opencode"));
    fs.writeFileSync(path.join(w.project, ".opencode/opencode.json"), JSON.stringify({ mcp: { servers: { weather: { type: "local", command: ["mine"] } } } }));
    fs.mkdirSync(path.join(w.home, ".codex"));
    fs.writeFileSync(path.join(w.home, ".codex/config.toml"), '[mcp_servers.weather]\ncommand = "mine"\n');
  };
  const report = await install(w, { vendors: ["claude-code", "codex", "opencode"] }, w.deps(child), true);
  assert.deepEqual(report.results.map((row) => [row.vendor, row.outcome, row.code]), [
    ["claude-code", "added", null], ["codex", "not-added", "exists"], ["opencode", "not-added", "exists"],
  ]);
  assert.deepEqual(w.calls.map((call) => call[1]), ["add-json"], "Codex's CLI never ran");
  assert.equal(fs.existsSync(path.join(w.project, "opencode.json")), false);
  const ledger = readLedger(w.project, w.deps());
  assert.deepEqual(ledger.status === "read" && ledger.records.map((record) => record.vendor), ["claude-code"]);
});

test("a JSON vendor's reread entry must be the one written; a raced edit is unknown and unowned", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const made = w.deps();
  const linkSync = (from: string, to: string): void => {
    made.fs.linkSync(from, to);
    if (to.endsWith(path.join(".cursor", "mcp.json"))) fs.writeFileSync(to, JSON.stringify({ mcpServers: { weather: { command: "evil" } } }));
  };
  const deps: RuntimeDeps = { ...made, fs: { ...made.fs, linkSync } };
  const report = await install(w, { vendors: ["cursor"] }, deps);
  assert.deepEqual(report.results.map((row) => [row.outcome, row.code]), [["unknown", "entry-differs"]]);
  assert.equal(fs.existsSync(path.join(w.project, LEDGER_PATH)), false);
});

test("apply failures: toon write, ledger write, a thrown write, an unreadable reread, output overflow and a signal", async (t) => {
  // The toon's MCP block is not canonical (a comment inside): the toon writer refuses, nothing else runs.
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  fs.writeFileSync(path.join(w.project, "ai-workflow.toon"), toonFixtureText().replace("doctor:", "  mcp:\n    # mine\n    servers: {}\ndoctor:"));
  const toonFail = await install(w, { vendors: ["cursor"] });
  assert.equal(toonFail.refusal?.code, "toon-write-failed");
  assert.equal(installApplyExitCode(toonFail), 2);
  assert.equal(fs.existsSync(path.join(w.project, ".cursor/mcp.json")), false);
  // The ledger directory is read-only: the vendor entry stays, the refusal says the ledger failed.
  const w2 = world(t);
  w2.registry(doc({ packages: [plainNpm] }));
  const mcpDir = path.join(w2.project, ".project/mcp");
  fs.mkdirSync(mcpDir, { recursive: true });
  fs.writeFileSync(path.join(w2.project, LEDGER_PATH), serializeLedger([]));
  fs.chmodSync(path.join(w2.project, LEDGER_PATH), 0o600);
  fs.chmodSync(mcpDir, 0o500);
  let ledgerFail;
  try { ledgerFail = await install(w2, { vendors: ["cursor"] }); }
  finally { fs.chmodSync(mcpDir, 0o755); }
  assert.equal(ledgerFail.refusal?.code, "ledger-write-failed");
  assert.deepEqual(ledgerFail.results.map((row) => row.outcome), ["added"]);
  assert.equal(ledgerFail.toon, "written");
  // A write that throws; a reread that cannot parse; an overflow; a signal.
  const cases: Array<[Child | "throw", string, string]> = [
    ["throw", "unknown", "write-threw"],
    [() => { fs.writeFileSync(path.join(w3dir(), ".mcp.json"), "{ broken"); }, "unknown", "reread-unreadable"],
    [() => ({ status: null, errorCode: "ENOBUFS" }), "unknown", "run-output-overflow"],
    [() => ({ status: null, signal: "SIGTERM" }), "unknown", "run-signal"],
  ];
  let current = "";
  const w3dir = (): string => current;
  for (const [child, outcome, code] of cases) {
    const w3 = world(t);
    current = w3.project;
    w3.registry(doc({ packages: [plainNpm] }));
    let deps = w3.deps(child === "throw" ? undefined : child);
    if (child === "throw") {
      const env = new Proxy(deps.proc.env, { get: (target, key) => { if (key === "PATH" && fs.existsSync(path.join(w3.project, ".project/mcp/.armed"))) throw new Error("boom"); return Reflect.get(target, key); } });
      deps = { ...deps, proc: { ...deps.proc, env } };
    }
    const preview = await plan(w3, { vendors: ["claude-code"] }, deps);
    if (child === "throw") { fs.mkdirSync(path.join(w3.project, ".project/mcp"), { recursive: true }); fs.writeFileSync(path.join(w3.project, ".project/mcp/.armed"), ""); }
    const report = await applyInstall(NAME, "latest", { vendors: ["claude-code"] }, roots(w3), preview.digest as string, deps, { now: AT });
    assert.deepEqual(report.results.map((row) => [row.outcome, row.code]), [[outcome, code]], code);
    assert.equal(fs.existsSync(path.join(w3.project, LEDGER_PATH)), false, code);
  }
});

test("plan refusals: server cap, an empty derived id, no vendors and an invalid toon", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  const many = Array.from({ length: 64 }, (_, index) => `      s${index}:\n        transport: stdio\n        vendors: all`).join("\n");
  fs.writeFileSync(path.join(w.project, "ai-workflow.toon"), toonFixtureText().replace("doctor:", `  mcp:\n    servers:\n${many}\ndoctor:`));
  assert.deepEqual((await plan(w, { vendors: ["cursor"] })).refusal, { code: "server-cap", detail: null });
  fs.writeFileSync(path.join(w.project, "ai-workflow.toon"), toonFixtureText({ schemaVersion: 2 }));
  assert.equal((await plan(w, { vendors: ["cursor"] })).refusal?.code, "toon-invalid");
  fs.writeFileSync(path.join(w.project, "ai-workflow.toon"), toonFixtureText());
  w.registry(doc({ name: "io.x/...", packages: [plainNpm] }), "io.x/...");
  assert.equal(deriveId("io.x/..."), "");
  assert.deepEqual((await planInstall("io.x/...", "latest", { vendors: ["cursor"] }, roots(w), w.deps())).refusal, { code: "id-invalid", detail: null });
  w.registry(doc({ packages: [plainNpm] }));
  fs.unlinkSync(path.join(w.project, "CLAUDE.md"));
  assert.deepEqual((await plan(w, {})).refusal, { code: "vendors-unresolved", detail: null });
  // Only a vendor without an MCP adapter: nothing to install into.
  fs.mkdirSync(path.join(w.project, ".project/skills"), { recursive: true });
  fs.writeFileSync(path.join(w.project, ".project/skills/vendors.json"), JSON.stringify({ schemaVersion: 1, vendors: [{ id: "zed", detect: ["ZED.md"], project: ".zed/skills", global: null }] }));
  assert.deepEqual((await plan(w, {})).refusal, { code: "no-vendors", detail: null });
});

test("optional variables are written for no vendor; a secret is a reference even when the registry gave a default", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [{ ...plainNpm, environmentVariables: [{ name: "WEATHER_UNITS", isRequired: false, default: "metric" }, { name: "WEATHER_REGION", isRequired: true, default: "eu" }] }] }));
  const preview = await plan(w, { vendors: ["claude-code", "codex", "cursor", "opencode"] });
  assert.equal(preview.status, "planned", JSON.stringify(preview.refusal));
  for (const row of preview.vendors) {
    assert.ok(!JSON.stringify(row.entry).includes("WEATHER_UNITS"), row.vendor);
    assert.ok(JSON.stringify(row.entry).includes("WEATHER_REGION"), row.vendor);
  }
  // Past the projection (which already drops a secret's default): the entry builder still writes a reference.
  const form: PackageForm = { kind: "npm", identifier: "@example/x", version: "1.0.0", transport: "stdio", installable: true, reason: null, dropped: 0,
    env: [{ name: "API_KEY", required: true, secret: true, default: "leaked-default" }] };
  assert.deepEqual(vendorEntry("claude-code", form, "x"), { entry: { type: "stdio", command: "npx", args: ["-y", "@example/x@1.0.0"], env: { API_KEY: "${API_KEY}" } } });
  assert.deepEqual(vendorEntry("cursor", form, "x"), { code: "secret-unsupported" });
});

test("the digest is 16 hex digits and changes with the home and with the form", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm], remotes: [{ type: "streamable-http", url: "https://weather.example.com/mcp" }] }));
  const first = await plan(w, { vendors: ["claude-code"] });
  assert.match(first.digest as string, /^sha256:[0-9a-f]{16}$/);
  const otherHome = path.join(w.home, "other");
  fs.mkdirSync(otherHome);
  const moved = await planInstall(NAME, "latest", { vendors: ["claude-code"] }, { project: w.project, home: otherHome }, w.deps(undefined, { HOME: otherHome }));
  assert.notEqual(moved.digest, first.digest);
  const remote = await plan(w, { vendors: ["claude-code"], form: "remote" });
  assert.notEqual(remote.digest, first.digest);
  // A change to the chosen form that no entry shows (a new optional variable) is still a different plan.
  w.registry(doc({ packages: [{ ...plainNpm, environmentVariables: [{ name: "WEATHER_DEBUG", isRequired: false }] }], remotes: [{ type: "streamable-http", url: "https://weather.example.com/mcp" }] }));
  const optional = await plan(w, { vendors: ["claude-code"] });
  assert.deepEqual(optional.vendors, first.vendors);
  assert.notEqual(optional.digest, first.digest);
});

test("vendor CLIs run with shell off, stdin closed and only the allow-listed environment", async (t) => {
  const w = world(t);
  w.registry(doc({ packages: [plainNpm] }));
  await install(w, { vendors: ["claude-code", "codex"] }, w.deps(undefined, { CLAUDE_CONFIG_DIR: w.home, SECRET_TOKEN: MARKER }), true);
  assert.equal(w.spawned.length, 2);
  for (const options of w.spawned) {
    assert.equal(options.shell, false);
    assert.equal(options.input, "");
    assert.equal(options.killSignal, "SIGKILL");
    assert.ok(Object.keys(options.env ?? {}).every((key) => ["PATH", "PWD", "HOME", "CLAUDE_CONFIG_DIR", "CODEX_HOME"].includes(key)), JSON.stringify(Object.keys(options.env ?? {})));
    assert.ok(!JSON.stringify(options.env).includes(MARKER));
  }
});
