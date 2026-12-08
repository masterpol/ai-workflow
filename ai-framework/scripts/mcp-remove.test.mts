import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { removeEntry } from "./mcp-remove.mts";
import type { RemoveResult, RemoveTarget } from "./mcp-remove.mts";
import { PROBE_MAX_OUTPUT_BYTES, PROBE_TIMEOUT_MS, probeEnvironment, readVendorEntries } from "./mcp-vendors.mts";
import type { ConfigScope } from "./mcp-vendors.mts";
import { createTestDeps, tempFixture } from "./runtime/test-helpers.mts";
import type { FsDeps, RunResult, RuntimeDeps, SpawnOptions } from "./runtime/types.mts";

// An empty environment: a real CODEX_HOME or CLAUDE_CONFIG_DIR must never steer a test to real configs.
const base = createTestDeps({});
const { fs, path } = base;
const SECRET = "sk-SECRET-TOKEN-0042";
const ENTRY = { command: "npx", args: ["docs"], env: { TOKEN: SECRET } };

interface Call { file: string; args: string[]; options?: SpawnOptions }
type Child = (call: Call) => Partial<RunResult>;

function world(t: TestContext, files: Record<string, string> = {}) {
  const root = tempFixture(base, files);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  const home = path.join(root, "home");
  const outside = path.join(root, "outside");
  const bin = path.join(root, "bin");
  for (const dir of [project, home, outside, bin]) fs.mkdirSync(dir, { recursive: true });
  for (const command of ["claude", "codex"]) {
    fs.writeFileSync(path.join(bin, command), "stub\n");
    fs.chmodSync(path.join(bin, command), 0o755);
  }
  const roots = { project, home };
  const calls: Call[] = [];
  const env: Record<string, string> = { HOME: home, PATH: bin, SECRET_VAR: SECRET };
  const depsWith = (child: Child = () => ({}), overrides: Partial<FsDeps> = {}, extraEnv: Record<string, string> = {}): RuntimeDeps => ({
    ...base,
    fs: { ...fs, ...overrides },
    proc: { ...base.proc, env: { ...env, ...extraEnv } },
    child: {
      ...base.child,
      runSync(file, args, options) {
        calls.push({ file, args, options });
        return { status: 0, signal: null, stdout: "", stderr: "", ...child({ file, args, options }) };
      },
    },
  });
  /** The ledger record a sync run would have written for this server and location. */
  const targetFor = (vendor: string, scope: ConfigScope, config: string, server = "docs", deps = depsWith()): RemoveTarget => {
    const reading = readVendorEntries(vendor, roots, deps).find((item) => item.scope === scope && item.config === config);
    assert.ok(reading && reading.status === "read", `fixture ${config} must be readable`);
    const hash = reading.entries.get(server);
    assert.ok(hash);
    return { server, vendor, scope, config, home: reading.home, ...(reading.projectKey ? { projectKey: reading.projectKey } : {}), hash };
  };
  return { root, project, home, outside, bin, roots, calls, env, depsWith, targetFor };
}

const read = (file: string): string => fs.readFileSync(file);
const json = (file: string): unknown => JSON.parse(read(file));
const strip = (file: string, server = "docs", keyPath: string[] = ["mcpServers"]): void => {
  const value = json(file) as Record<string, Record<string, unknown>>;
  let map: Record<string, unknown> = value;
  for (const key of keyPath) map = map[key] as Record<string, unknown>;
  delete map[server];
  fs.writeFileSync(file, JSON.stringify(value));
};
const temps = (directory: string): string[] => fs.readdirSync(directory).filter((name) => name.endsWith(".tmp"));
const assertClean = (results: RemoveResult[]): void => assert.doesNotMatch(JSON.stringify(results), /SECRET|stub|\//);

// ---- Claude Code and Codex: the vendor CLI, decided by rereading ----

test("Claude project removal runs the exact argv with the probe policy and ignores a failing exit", (t) => {
  const w = world(t, { "project/.mcp.json": JSON.stringify({ mcpServers: { docs: ENTRY, other: { command: "x" } } }) });
  const file = path.join(w.project, ".mcp.json");
  const deps = w.depsWith(() => { strip(file); return { status: 1, stderr: `boom ${SECRET}` }; });
  const outcome = removeEntry(w.targetFor("claude-code", "project", "project:.mcp.json"), w.roots, deps);
  assert.deepEqual(outcome, { status: "removed", code: null });
  assert.deepEqual(w.calls, [{
    file: fs.realpathSync(path.join(w.bin, "claude")),
    args: ["mcp", "remove", "docs", "-s", "project"],
    options: {
      cwd: w.project, env: probeEnvironment("claude-code", w.project, w.env, deps), input: "", shell: false, stdio: "pipe",
      timeoutMs: PROBE_TIMEOUT_MS, maxBufferBytes: PROBE_MAX_OUTPUT_BYTES, killSignal: "SIGKILL",
    },
  }]);
  assert.equal(w.calls[0].options?.env?.SECRET_VAR, undefined);
  assertClean([outcome]);
});

test("Claude exit 0 with the entry still there is still-present, and CLI text never reaches the result", (t) => {
  const w = world(t, { "project/.mcp.json": JSON.stringify({ mcpServers: { docs: ENTRY } }) });
  const deps = w.depsWith(() => ({ status: 0, stdout: `Removed ${SECRET}`, stderr: SECRET }));
  const outcome = removeEntry(w.targetFor("claude-code", "project", "project:.mcp.json"), w.roots, deps);
  assert.deepEqual(outcome, { status: "still-present", code: null });
  assertClean([outcome]);
});

test("Claude user and local scopes pass -s; local needs the recorded project key", (t) => {
  const w = world(t);
  const config = path.join(w.home, ".claude.json");
  fs.writeFileSync(config, JSON.stringify({ mcpServers: { docs: ENTRY }, projects: { [w.project]: { mcpServers: { docs: ENTRY } } } }));
  const deps = w.depsWith();
  const user = w.targetFor("claude-code", "user", "user:~/.claude.json");
  const local = w.targetFor("claude-code", "local", "local:~/.claude.json");
  assert.equal(removeEntry(user, w.roots, deps).status, "still-present");
  assert.equal(removeEntry(local, w.roots, deps).status, "still-present");
  assert.deepEqual(w.calls.map((call) => call.args), [["mcp", "remove", "docs", "-s", "user"], ["mcp", "remove", "docs", "-s", "local"]]);
  assert.deepEqual(removeEntry({ ...local, projectKey: "/elsewhere" }, w.roots, deps), { status: "refused", code: "other-home" });
  assert.equal(w.calls.length, 2);
});

test("a killed, timed-out or overflowing CLI is unknown even when the entry is gone", (t) => {
  const w = world(t, { "project/.mcp.json": JSON.stringify({ mcpServers: { docs: ENTRY } }) });
  const file = path.join(w.project, ".mcp.json");
  const target = w.targetFor("claude-code", "project", "project:.mcp.json");
  const cases: Array<[Partial<RunResult>, string]> = [
    [{ status: null, signal: "SIGKILL", errorCode: "ETIMEDOUT" }, "run-timeout"],
    [{ status: null, signal: "SIGKILL", errorCode: "ENOBUFS" }, "run-output-overflow"],
    [{ status: null, signal: "SIGTERM" }, "run-signal"],
  ];
  for (const [run, code] of cases) {
    fs.writeFileSync(file, JSON.stringify({ mcpServers: { docs: ENTRY } }));
    const outcome = removeEntry(target, w.roots, w.depsWith(() => { strip(file); return run; }));
    assert.deepEqual(outcome, { status: "unknown", code });
  }
});

test("an unreadable reread is unknown; a spawn that throws is settled by the reread", (t) => {
  const w = world(t, { "project/.mcp.json": JSON.stringify({ mcpServers: { docs: ENTRY } }) });
  const file = path.join(w.project, ".mcp.json");
  const target = w.targetFor("claude-code", "project", "project:.mcp.json");
  const garbled = removeEntry(target, w.roots, w.depsWith(() => { fs.writeFileSync(file, `{ ${SECRET}`); return {}; }));
  assert.deepEqual(garbled, { status: "unknown", code: "reread-unreadable" });
  fs.writeFileSync(file, JSON.stringify({ mcpServers: { docs: ENTRY } }));
  const thrown = removeEntry(target, w.roots, w.depsWith(() => { throw new Error(SECRET); }));
  assert.deepEqual(thrown, { status: "still-present", code: null });
  assertClean([garbled, thrown]);
});

test("Codex removes user scope only, without -s, under the recorded CODEX_HOME", (t) => {
  const w = world(t, { "home/codex/config.toml": `[mcp_servers.docs]\ncommand = "npx"\nenv = { TOKEN = "${SECRET}" }\n` });
  const file = path.join(w.home, "codex", "config.toml");
  const extra = { CODEX_HOME: path.join(w.home, "codex") };
  const target = w.targetFor("codex", "user", "user:$CODEX_HOME/config.toml", "docs", w.depsWith(undefined, {}, extra));
  const noop = removeEntry(target, w.roots, w.depsWith(() => ({ status: 0, stdout: "No MCP server named docs" }), {}, extra));
  assert.deepEqual(noop, { status: "still-present", code: null });
  const done = removeEntry(target, w.roots, w.depsWith(() => { fs.writeFileSync(file, ""); return {}; }, {}, extra));
  assert.deepEqual(done, { status: "removed", code: null });
  assert.deepEqual(w.calls.map((call) => [call.args, call.options?.env?.CODEX_HOME]), [
    [["mcp", "remove", "docs"], extra.CODEX_HOME], [["mcp", "remove", "docs"], extra.CODEX_HOME],
  ]);
  // Without CODEX_HOME the location resolves under another label: another home, never touched.
  assert.deepEqual(removeEntry(target, w.roots, w.depsWith()), { status: "refused", code: "other-home" });
  assert.equal(w.calls.length, 2);
  assertClean([noop, done]);
});

test("a project-scope Codex target is refused before anything is read or run", (t) => {
  const w = world(t, { "project/.codex/config.toml": "[mcp_servers.docs]\ncommand = \"npx\"\n" });
  const target = w.targetFor("codex", "project", "project:.codex/config.toml");
  assert.deepEqual(removeEntry(target, w.roots, w.depsWith()), { status: "refused", code: "no-cli-scope" });
  assert.equal(w.calls.length, 0);
});

test("a changed fingerprint, another home, an absent entry or a missing CLI never runs the CLI", (t) => {
  const w = world(t, { "project/.mcp.json": JSON.stringify({ mcpServers: { docs: ENTRY } }) });
  const file = path.join(w.project, ".mcp.json");
  const deps = w.depsWith();
  const project = w.targetFor("claude-code", "project", "project:.mcp.json");
  fs.writeFileSync(path.join(w.home, ".claude.json"), JSON.stringify({ mcpServers: { docs: ENTRY } }));
  const user = w.targetFor("claude-code", "user", "user:~/.claude.json");
  const before = read(file);
  assert.deepEqual(removeEntry({ ...project, hash: "0".repeat(64) }, w.roots, deps), { status: "changed", code: null });
  assert.deepEqual(removeEntry({ ...user, home: "/other/home" }, w.roots, deps), { status: "refused", code: "other-home" });
  assert.deepEqual(removeEntry({ ...project, server: "gone" }, w.roots, deps), { status: "removed", code: "already-absent" });
  // A relocated Claude home moves the user label: the `~` record is another home.
  assert.deepEqual(removeEntry(user, w.roots, w.depsWith(undefined, {}, { CLAUDE_CONFIG_DIR: w.outside })), { status: "refused", code: "other-home" });
  assert.equal(w.calls.length, 0);
  assert.equal(read(file), before);
  const noCli = { ...deps, proc: { ...deps.proc, env: { HOME: w.home, PATH: w.outside } } };
  assert.deepEqual(removeEntry(project, w.roots, noCli), { status: "refused", code: "cli-missing" });
  fs.rmSync(file);
  assert.deepEqual(removeEntry(project, w.roots, deps), { status: "removed", code: "already-absent" });
  assert.equal(w.calls.length, 0);
});

test("an invalid target is refused before anything is read", (t) => {
  const w = world(t, { "project/.mcp.json": JSON.stringify({ mcpServers: { docs: ENTRY } }) });
  const target = w.targetFor("claude-code", "project", "project:.mcp.json");
  const deps = w.depsWith(undefined, { lstatSync() { throw new Error("read"); } });
  for (const bad of [{ server: "Docs; rm -rf" }, { server: "__proto__" }, { vendor: "other" }, { vendor: "constructor" }, { config: "project:../x" }, { scope: "user" as ConfigScope }]) {
    assert.deepEqual(removeEntry({ ...target, ...bad }, w.roots, deps), { status: "refused", code: "invalid-target" });
  }
  assert.equal(w.calls.length, 0);
});

// ---- OpenCode and Cursor: the guarded JSON entry remover ----

const OPENCODE = {
  $schema: "https://opencode.ai/config.json",
  model: "x/y",
  mcp: { servers: { docs: ENTRY, other: { type: "remote", url: "https://example.invalid/mcp" } }, extra: true },
};

test("the JSON remover deletes only the target key, keeps every other key and the file mode", (t) => {
  const w = world(t, { "project/opencode.json": JSON.stringify(OPENCODE) });
  const file = path.join(w.project, "opencode.json");
  fs.chmodSync(file, 0o666);
  const outcome = removeEntry(w.targetFor("opencode", "project", "project:opencode.json"), w.roots, w.depsWith());
  assert.deepEqual(outcome, { status: "removed", code: null });
  const expected = structuredClone(OPENCODE) as { mcp: { servers: Record<string, unknown> } };
  delete expected.mcp.servers.docs;
  assert.deepEqual(json(file), expected);
  assert.equal(read(file), `${JSON.stringify(expected, null, 2)}\n`, "formatting is normalized");
  assert.equal(fs.statSync(file).mode & 0o777, 0o666);
  assert.deepEqual(temps(w.project), []);
  assert.equal(w.calls.length, 0);
  assertClean([outcome]);
});

test("the JSON remover handles the flat OpenCode map and Cursor's user config", (t) => {
  const w = world(t, {
    "project/.opencode/opencode.json": JSON.stringify({ mcp: { docs: ENTRY, keep: { command: "k" } } }),
    "home/.cursor/mcp.json": JSON.stringify({ mcpServers: { docs: ENTRY, keep: {} }, other: [1, 2] }),
  });
  const deps = w.depsWith();
  assert.equal(removeEntry(w.targetFor("opencode", "project", "project:.opencode/opencode.json"), w.roots, deps).status, "removed");
  assert.deepEqual(json(path.join(w.project, ".opencode", "opencode.json")), { mcp: { keep: { command: "k" } } });
  assert.equal(removeEntry(w.targetFor("cursor", "user", "user:~/.cursor/mcp.json"), w.roots, deps).status, "removed");
  assert.deepEqual(json(path.join(w.home, ".cursor", "mcp.json")), { mcpServers: { keep: {} }, other: [1, 2] });
});

test("comments, a symlink or a non-regular config are refused and left as they are", (t) => {
  const w = world(t, { "project/opencode.json": JSON.stringify(OPENCODE), "outside/real.json": JSON.stringify(OPENCODE) });
  const target = w.targetFor("opencode", "project", "project:opencode.json");
  const file = path.join(w.project, "opencode.json");
  const commented = `// ${SECRET}\n${JSON.stringify(OPENCODE)}`;
  fs.writeFileSync(file, commented);
  const results = [removeEntry(target, w.roots, w.depsWith())];
  assert.deepEqual(results[0], { status: "refused", code: "unparseable" });
  assert.equal(read(file), commented);
  fs.rmSync(file);
  fs.symlinkSync(path.join(w.outside, "real.json"), file);
  results.push(removeEntry(target, w.roots, w.depsWith()));
  assert.deepEqual(results[1], { status: "refused", code: "symlink" });
  assert.deepEqual(json(path.join(w.outside, "real.json")), OPENCODE);
  fs.rmSync(file);
  fs.mkdirSync(file);
  results.push(removeEntry(target, w.roots, w.depsWith()));
  assert.deepEqual(results[2], { status: "refused", code: "not-regular-file" });
  assertClean(results);
});

/** Runs the OpenCode project removal with a hook inside the write (after the temp file is written, before publish). */
function duringWrite(t: TestContext, hook: (w: ReturnType<typeof world>, temp: string) => void, file = "opencode.json") {
  const w = world(t, { [`project/${file}`]: JSON.stringify(OPENCODE) });
  const target = w.targetFor("opencode", "project", `project:${file}`);
  const destination = path.join(w.project, file);
  const deps = w.depsWith(undefined, {
    fsyncSync(fd: number) {
      fs.fsyncSync(fd);
      const directory = path.dirname(destination);
      hook(w, path.join(directory, temps(directory)[0]));
    },
  });
  return { w, destination, outcome: removeEntry(target, w.roots, deps) };
}

test("a file edited between the read and the publish is refused, with the edit kept and no temp file", (t) => {
  const { w, destination, outcome } = duringWrite(t, (world) => fs.appendFileSync(path.join(world.project, "opencode.json"), "\n "));
  assert.deepEqual(outcome, { status: "refused", code: "changed-during-write" });
  assert.ok(read(destination).endsWith("\n "));
  assert.deepEqual(temps(w.project), []);
});

test("a permission change during the write is not undone", (t) => {
  const { destination, outcome } = duringWrite(t, (w) => fs.chmodSync(path.join(w.project, "opencode.json"), 0o600));
  assert.deepEqual(outcome, { status: "refused", code: "changed-during-write" });
  assert.equal(fs.statSync(destination).mode & 0o777, 0o600);
  assert.ok("docs" in (json(destination) as typeof OPENCODE).mcp.servers);
});

test("a temp file changed or removed by someone else is never published", (t) => {
  const { destination, outcome } = duringWrite(t, (_w, temp) => fs.appendFileSync(temp, "tampered"));
  assert.deepEqual(outcome, { status: "refused", code: "changed-during-write" });
  assert.deepEqual(json(destination), OPENCODE);
  assert.deepEqual(duringWrite(t, (_w, temp) => fs.rmSync(temp)).outcome, { status: "refused", code: "changed-during-write" });
});

test("a config deleted during the write is not recreated", (t) => {
  const { w, destination, outcome } = duringWrite(t, (world) => fs.rmSync(path.join(world.project, "opencode.json")));
  assert.deepEqual(outcome, { status: "refused", code: "changed-during-write" });
  assert.equal(fs.existsSync(destination), false);
  assert.deepEqual(temps(w.project), []);
});

test("a directory swapped for a link out of the root is refused and the outside file is untouched", (t) => {
  const { w, outcome } = duringWrite(t, (world, temp) => {
    const moved = path.join(world.outside, "moved");
    fs.mkdirSync(moved);
    const directory = path.dirname(temp);
    for (const name of fs.readdirSync(directory)) fs.renameSync(path.join(directory, name), path.join(moved, name));
    fs.rmdirSync(directory);
    fs.symlinkSync(moved, directory);
  }, ".opencode/opencode.json");
  assert.deepEqual(outcome, { status: "refused", code: "changed-during-write" });
  assert.deepEqual(json(path.join(w.outside, "moved", "opencode.json")), OPENCODE);
});

test("a change between the pre-check and the remover's own read is never written over", (t) => {
  const w = world(t, { "project/opencode.json": JSON.stringify(OPENCODE) });
  const target = w.targetFor("opencode", "project", "project:opencode.json");
  const destination = path.join(w.project, "opencode.json");
  const edited = JSON.stringify({ ...OPENCODE, mcp: { servers: { docs: { command: "edited" } } } });
  const gone = JSON.stringify({ ...OPENCODE, mcp: { servers: {} } });
  const enoent = (): never => { throw Object.assign(new Error("gone"), { code: "ENOENT" }); };
  // Calls on the config: lstat 1 and open 1 are the pre-check, lstat 2 is the remover's baseline, lstat 3 and open 2 its read.
  const garbled = `{ ${SECRET}`;
  const outsideFile = path.join(w.outside, "real.json");
  fs.writeFileSync(outsideFile, "OUT");
  // Each case: the hooked call, which call, what happens there, the result, and the file left behind (null: none).
  const cases: Array<[keyof FsDeps, number, () => void, RemoveResult, string | null]> = [
    ["openSync", 2, () => fs.writeFileSync(destination, edited), { status: "changed", code: null }, edited],
    ["openSync", 2, () => fs.writeFileSync(destination, gone), { status: "removed", code: "already-absent" }, gone],
    ["openSync", 2, () => fs.writeFileSync(destination, garbled), { status: "refused", code: "unparseable" }, garbled],
    ["lstatSync", 2, enoent, { status: "refused", code: "changed-during-write" }, JSON.stringify(OPENCODE)],
    ["lstatSync", 3, () => fs.rmSync(destination), { status: "refused", code: "changed-during-write" }, null],
    ["lstatSync", 3, () => { fs.rmSync(destination); fs.symlinkSync(outsideFile, destination); }, { status: "refused", code: "symlink" }, "OUT"],
  ];
  for (const [method, nth, action, expected, left] of cases) {
    fs.rmSync(destination, { force: true });
    fs.writeFileSync(destination, JSON.stringify(OPENCODE));
    let seen = 0;
    const original = fs[method] as (...args: unknown[]) => unknown;
    const hooked = (...args: unknown[]): unknown => {
      if (args[0] === destination && (method !== "openSync" || typeof args[1] === "number") && ++seen === nth) action();
      return original(...args);
    };
    const outcome = removeEntry(target, w.roots, w.depsWith(undefined, { [method]: hooked }));
    assert.deepEqual(outcome, expected, `${method} ${nth}`);
    assert.equal(fs.existsSync(destination) ? read(destination) : null, left);
    assert.deepEqual(temps(w.project), []);
    assertClean([outcome]);
  }
});

test("an ancestor swapped for a link before or after the remover resolves it is refused", (t) => {
  for (const after of [false, true]) {
    const w = world(t, { "project/.opencode/opencode.json": JSON.stringify(OPENCODE) });
    const target = w.targetFor("opencode", "project", "project:.opencode/opencode.json");
    const directory = path.join(w.project, ".opencode");
    const moved = path.join(w.outside, "moved");
    const swap = (): void => {
      fs.renameSync(directory, moved);
      fs.symlinkSync(moved, directory);
    };
    const deps = w.depsWith(undefined, {
      realpathSync(file: string) {
        if (file !== directory || fs.lstatSync(directory).isSymbolicLink()) return fs.realpathSync(file);
        if (!after) swap();
        const real = fs.realpathSync(file);
        if (after) swap();
        return real;
      },
    });
    assert.deepEqual(removeEntry(target, w.roots, deps), { status: "refused", code: "changed-during-write" }, `after=${after}`);
    assert.deepEqual(json(path.join(moved, "opencode.json")), OPENCODE);
  }
});

test("a short write, a failed write or a failed rename leaves the file and no temp behind", (t) => {
  const w = world(t, { "project/opencode.json": JSON.stringify(OPENCODE) });
  const target = w.targetFor("opencode", "project", "project:opencode.json");
  const destination = path.join(w.project, "opencode.json");
  const failures: Array<Partial<FsDeps>> = [
    { writeFileSync(file, data, options) { fs.writeFileSync(file, typeof data === "string" ? data.slice(0, 10) : data, options); } },
    { writeFileSync() { throw Object.assign(new Error(SECRET), { code: "ENOSPC" }); } },
    { renameSync() { throw Object.assign(new Error(SECRET), { code: "EIO" }); } },
  ];
  for (const overrides of failures) {
    const outcome = removeEntry(target, w.roots, w.depsWith(undefined, overrides));
    assert.deepEqual(outcome, { status: "refused", code: "write-failed" });
    assert.deepEqual(json(destination), OPENCODE);
    assert.deepEqual(temps(w.project), []);
    assertClean([outcome]);
  }
});

test("cleanup leaves a file under the temp name that this call did not create", (t) => {
  const w = world(t, { "project/opencode.json": JSON.stringify(OPENCODE) });
  const target = w.targetFor("opencode", "project", "project:opencode.json");
  const deps = w.depsWith(undefined, {
    renameSync(from: string) {
      fs.unlinkSync(from);
      fs.writeFileSync(from, "foreign");
      throw Object.assign(new Error("rename"), { code: "EIO" });
    },
  });
  assert.deepEqual(removeEntry(target, w.roots, deps), { status: "refused", code: "write-failed" });
  const [left] = temps(w.project);
  assert.equal(read(path.join(w.project, left)), "foreign");
});

test("a JSON config that parses but cannot be re-emitted is refused as unsupported-form and left as it was", (t) => {
  // Deep nesting: JSON.parse copes, JSON.stringify overflows the stack.
  const depth = 50000;
  const text = `{"mcpServers":{"docs":${JSON.stringify(ENTRY)}},"deep":${"[".repeat(depth)}${"]".repeat(depth)}}`;
  const w = world(t, { "project/.cursor/mcp.json": text });
  const outcome = removeEntry(w.targetFor("cursor", "project", "project:.cursor/mcp.json"), w.roots, w.depsWith());
  assert.deepEqual(outcome, { status: "refused", code: "unsupported-form" });
  assert.equal(read(path.join(w.project, ".cursor/mcp.json")), text);
  assert.deepEqual(temps(path.join(w.project, ".cursor")), []);
});
