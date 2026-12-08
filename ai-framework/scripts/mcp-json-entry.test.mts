import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { NEW_FILE_MODE, addJsonEntry } from "./mcp-json-entry.mts";
import type { JsonAddResult } from "./mcp-json-entry.mts";
import { MCP_CONFIG_LOCATIONS, readVendorEntries } from "./mcp-vendors.mts";
import type { ConfigLocation } from "./mcp-vendors.mts";
import { createTestDeps, tempFixture } from "./runtime/test-helpers.mts";
import type { FsDeps, RuntimeDeps } from "./runtime/types.mts";

// An empty environment: a real XDG_CONFIG_HOME must never steer a test to real configs.
const base = createTestDeps({});
const { fs, path } = base;
const SECRET = "sk-SECRET-TOKEN-0042";
const ENTRY = { type: "local", command: ["npx", "-y", "docs@1.0.0"], environment: { TOKEN: "{env:TOKEN}" } };
const OPENCODE = { $schema: "https://opencode.ai/config.json", model: "x/y", mcp: { servers: { other: { type: "remote", url: "https://example.invalid/mcp" } }, extra: true } };

/** Locations by label: `opencode` project files, the OpenCode user file and both Cursor files. */
const at = (vendor: string, scope: string, file: string): ConfigLocation => {
  const found = MCP_CONFIG_LOCATIONS[vendor].find((location) => location.scope === scope && location.file === file);
  assert.ok(found);
  return found;
};
const OC = at("opencode", "project", "opencode.json");
const OC_DIR = at("opencode", "project", ".opencode/opencode.json");
const OC_JSONC = at("opencode", "project", "opencode.jsonc");
const OC_USER = at("opencode", "user", ".config/opencode/opencode.json");
const CURSOR = at("cursor", "project", ".cursor/mcp.json");
const CURSOR_USER = at("cursor", "user", ".cursor/mcp.json");

function world(t: TestContext, files: Record<string, string> = {}) {
  const root = tempFixture(base, files);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  const home = path.join(root, "home");
  const outside = path.join(root, "outside");
  for (const dir of [project, home, outside]) fs.mkdirSync(dir, { recursive: true });
  const roots = { project, home };
  const depsWith = (overrides: Partial<FsDeps> = {}, env: Record<string, string> = {}): RuntimeDeps => ({
    ...base, fs: { ...fs, ...overrides }, proc: { ...base.proc, env: { HOME: home, ...env } },
  });
  return { root, project, home, outside, roots, depsWith };
}

const read = (file: string): string => fs.readFileSync(file);
const json = (file: string): unknown => JSON.parse(read(file));
const temps = (directory: string): string[] => fs.readdirSync(directory).filter((name) => name.endsWith(".tmp"));
const mode = (file: string): number => fs.statSync(file).mode & 0o777;
const assertClean = (results: JsonAddResult[]): void => assert.doesNotMatch(JSON.stringify(results), /SECRET|\//);
const ADDED: JsonAddResult = { status: "added", code: null };

test("an add keeps every other key and the mode, and the readers then see exactly that entry", (t) => {
  const w = world(t, { "project/opencode.json": JSON.stringify(OPENCODE) });
  const file = path.join(w.project, "opencode.json");
  fs.chmodSync(file, 0o666);
  const deps = w.depsWith();
  assert.deepEqual(addJsonEntry(OC, "docs", ENTRY, w.roots, deps), ADDED);
  const expected = structuredClone(OPENCODE) as { mcp: { servers: Record<string, unknown> } };
  expected.mcp.servers.docs = ENTRY;
  assert.equal(read(file), `${JSON.stringify(expected, null, 2)}\n`);
  assert.equal(mode(file), 0o666);
  assert.deepEqual(temps(w.project), []);
  const reading = readVendorEntries("opencode", w.roots, deps).find((item) => item.config === "project:opencode.json");
  assert.ok(reading?.status === "read");
  assert.deepEqual([...reading.entries.keys()], ["docs", "other"]);
  assert.equal(reading.transports.get("docs"), "stdio");
});

test("the container follows the file: a flat OpenCode map stays flat, a missing one is mcp.servers, Cursor mcpServers", (t) => {
  const w = world(t, {
    "project/.opencode/opencode.json": JSON.stringify({ mcp: { keep: { command: "k" } } }),
    "project/opencode.json": JSON.stringify({ model: "m", mcp: {} }),
    "project/.cursor/mcp.json": JSON.stringify({ other: [1, 2] }),
  });
  const deps = w.depsWith();
  for (const location of [OC_DIR, OC, CURSOR]) assert.deepEqual(addJsonEntry(location, "docs", ENTRY, w.roots, deps), ADDED);
  assert.deepEqual(json(path.join(w.project, ".opencode", "opencode.json")), { mcp: { keep: { command: "k" }, docs: ENTRY } });
  assert.deepEqual(json(path.join(w.project, "opencode.json")), { model: "m", mcp: { servers: { docs: ENTRY } } });
  assert.deepEqual(json(path.join(w.project, ".cursor", "mcp.json")), { other: [1, 2], mcpServers: { docs: ENTRY } });
});

test("an existing key is never replaced, whatever its value", (t) => {
  const text = JSON.stringify({ mcpServers: { docs: { command: SECRET } } });
  const w = world(t, { "project/.cursor/mcp.json": text });
  const outcome = addJsonEntry(CURSOR, "docs", ENTRY, w.roots, w.depsWith());
  assert.deepEqual(outcome, { status: "refused", code: "exists" });
  assert.equal(read(path.join(w.project, ".cursor", "mcp.json")), text);
  assertClean([outcome]);
});

test("comments, a .jsonc location, a symlink and a non-regular config are refused and left as they are", (t) => {
  const w = world(t, { "project/opencode.json": "{}", "project/opencode.jsonc": "{}", "outside/real.json": "{}" });
  const file = path.join(w.project, "opencode.json");
  const commented = `// ${SECRET}\n{}`;
  fs.writeFileSync(file, commented);
  const results = [addJsonEntry(OC, "docs", ENTRY, w.roots, w.depsWith())];
  assert.deepEqual(results[0], { status: "refused", code: "unparseable" });
  assert.equal(read(file), commented);
  // A .jsonc file is refused even when it holds plain JSON: a later comment would be lost on the next write.
  results.push(addJsonEntry(OC_JSONC, "docs", ENTRY, w.roots, w.depsWith()));
  assert.deepEqual(results[1], { status: "refused", code: "unsupported-form" });
  assert.equal(read(path.join(w.project, "opencode.jsonc")), "{}");
  fs.rmSync(file);
  fs.symlinkSync(path.join(w.outside, "real.json"), file);
  results.push(addJsonEntry(OC, "docs", ENTRY, w.roots, w.depsWith()));
  assert.deepEqual(results[2], { status: "refused", code: "symlink" });
  assert.equal(read(path.join(w.outside, "real.json")), "{}");
  fs.rmSync(file);
  fs.mkdirSync(file);
  results.push(addJsonEntry(OC, "docs", ENTRY, w.roots, w.depsWith()));
  assert.deepEqual(results[3], { status: "refused", code: "not-regular-file" });
  assertClean(results);
});

test("an invalid id, entry or location, or an entry that cannot be emitted, is refused before anything is written", (t) => {
  const w = world(t, { "project/.cursor/mcp.json": "{}" });
  const deps = w.depsWith();
  const claudeLocal = MCP_CONFIG_LOCATIONS["claude-code"][2];
  const codex = MCP_CONFIG_LOCATIONS.codex[0];
  for (const [location, id, entry] of [
    [CURSOR, "__proto__", ENTRY], [CURSOR, "Docs; rm", ENTRY], [CURSOR, "docs", [] as unknown], [CURSOR, "docs", null],
    [claudeLocal, "docs", ENTRY], [codex, "docs", ENTRY],
  ] as Array<[ConfigLocation, string, Record<string, unknown>]>) {
    assert.deepEqual(addJsonEntry(location, id, entry, w.roots, deps), { status: "refused", code: "invalid-target" });
  }
  assert.deepEqual(addJsonEntry(CURSOR, "docs", { big: 1n }, w.roots, deps), { status: "refused", code: "unsupported-form" });
  assert.equal(read(path.join(w.project, ".cursor", "mcp.json")), "{}");
  assert.deepEqual(temps(path.join(w.project, ".cursor")), []);
});

test("a missing config is created with mode 0644 and only its own directory, under the project or the home", (t) => {
  const w = world(t);
  const deps = w.depsWith();
  for (const [location, file] of [[CURSOR, path.join(w.project, ".cursor", "mcp.json")], [OC, path.join(w.project, "opencode.json")], [CURSOR_USER, path.join(w.home, ".cursor", "mcp.json")]] as const) {
    assert.deepEqual(addJsonEntry(location, "docs", ENTRY, w.roots, deps), ADDED);
    assert.equal(read(file), `${JSON.stringify(location === OC ? { mcp: { servers: { docs: ENTRY } } } : { mcpServers: { docs: ENTRY } }, null, 2)}\n`);
    assert.equal(mode(file), NEW_FILE_MODE);
    assert.equal(fs.statSync(file).nlink, 1, "the temp link is gone");
    assert.deepEqual(temps(path.dirname(file)), []);
  }
  // `~/.config/opencode/` needs `~/.config` already there: nothing above the vendor's own directory is made.
  assert.deepEqual(addJsonEntry(OC_USER, "docs", ENTRY, w.roots, deps), { status: "refused", code: "unreadable" });
  assert.equal(fs.existsSync(path.join(w.home, ".config")), false);
  fs.mkdirSync(path.join(w.home, ".config"));
  assert.deepEqual(addJsonEntry(OC_USER, "docs", ENTRY, w.roots, deps), ADDED);
  assert.ok(fs.existsSync(path.join(w.home, ".config", "opencode", "opencode.json")));
  // The relocation variable is honored exactly as the readers resolve it.
  const xdg = path.join(w.root, "xdg");
  fs.mkdirSync(xdg);
  assert.deepEqual(addJsonEntry(OC_USER, "docs", ENTRY, w.roots, w.depsWith({}, { XDG_CONFIG_HOME: xdg })), ADDED);
  assert.ok(fs.existsSync(path.join(xdg, "opencode", "opencode.json")));
  assert.deepEqual(addJsonEntry(OC_USER, "docs", ENTRY, w.roots, w.depsWith({}, { XDG_CONFIG_HOME: "rel" })), { status: "refused", code: "bad-override" });
  assert.deepEqual(addJsonEntry(CURSOR_USER, "docs", ENTRY, { ...w.roots, home: null }, deps), { status: "refused", code: "no-home" });
});

test("a vendor directory that is a link out of the root is refused and nothing is written outside", (t) => {
  const w = world(t);
  fs.symlinkSync(w.outside, path.join(w.project, ".cursor"));
  const outcome = addJsonEntry(CURSOR, "docs", ENTRY, w.roots, w.depsWith());
  assert.deepEqual(outcome, { status: "refused", code: "outside-root" });
  assert.deepEqual(fs.readdirSync(w.outside), []);
  assertClean([outcome]);
});

test("an ancestor swapped for a link before or after the adder resolves it is refused", (t) => {
  for (const after of [false, true]) {
    const w = world(t, { "project/.opencode/opencode.json": "{}" });
    const directory = path.join(w.project, ".opencode");
    const moved = path.join(w.outside, "moved");
    const swap = (): void => {
      fs.renameSync(directory, moved);
      fs.symlinkSync(moved, directory);
    };
    const deps = w.depsWith({
      realpathSync(file: string) {
        if (file !== directory || fs.lstatSync(directory).isSymbolicLink()) return fs.realpathSync(file);
        if (!after) swap();
        const real = fs.realpathSync(file);
        if (after) swap();
        return real;
      },
    });
    assert.deepEqual(addJsonEntry(OC_DIR, "docs", ENTRY, w.roots, deps), { status: "refused", code: "outside-root" }, `after=${after}`);
    assert.equal(read(path.join(moved, "opencode.json")), "{}");
    assert.deepEqual(temps(moved), []);
  }
});

test("a directory that is a link while it is pinned is refused, even if it is restored before the read", (t) => {
  const w = world(t, { "project/.opencode/opencode.json": "{}" });
  const directory = path.join(w.project, ".opencode");
  const moved = path.join(w.outside, "moved");
  let seen = 0;
  const deps = w.depsWith({
    lstatSync(file: string) {
      // Call 1 is the pin, call 2 the guarded reader's walk.
      if (file === directory && ++seen === 1) { fs.renameSync(directory, moved); fs.symlinkSync(moved, directory); }
      if (file === directory && seen === 2) { fs.unlinkSync(directory); fs.renameSync(moved, directory); }
      return fs.lstatSync(file);
    },
  });
  assert.deepEqual(addJsonEntry(OC_DIR, "docs", ENTRY, w.roots, deps), { status: "refused", code: "outside-root" });
  assert.equal(read(path.join(directory, "opencode.json")), "{}");
});

test("a parent that is a link out of the home, or is swapped for one while the vendor directory is made, is refused", (t) => {
  const w = world(t);
  const config = path.join(w.home, ".config");
  fs.symlinkSync(w.outside, config);
  assert.deepEqual(addJsonEntry(OC_USER, "docs", ENTRY, w.roots, w.depsWith()), { status: "refused", code: "outside-root" });
  assert.deepEqual(fs.readdirSync(w.outside), [], "no directory is made outside");
  fs.unlinkSync(config);
  fs.mkdirSync(config);
  const moved = path.join(w.outside, "moved");
  const deps = w.depsWith({
    mkdirSync(dir: string, options?: { recursive?: boolean; mode?: number }) {
      fs.renameSync(config, moved);
      fs.symlinkSync(moved, config);
      fs.mkdirSync(dir, options);
    },
  });
  // The swap is seen right after the directory is made, before anything is written into it.
  assert.deepEqual(addJsonEntry(OC_USER, "docs", ENTRY, w.roots, deps), { status: "refused", code: "changed-during-write" });
  assert.deepEqual(fs.readdirSync(path.join(moved, "opencode")), []);
});

/** Runs a Cursor project add with a hook inside the write (after the temp file is written, before publish). */
function duringWrite(t: TestContext, files: Record<string, string>, hook: (destination: string) => void, overrides: Partial<FsDeps> = {}) {
  const w = world(t, files);
  const destination = path.join(w.project, ".cursor", "mcp.json");
  const deps = w.depsWith({ fsyncSync(fd: number) { fs.fsyncSync(fd); hook(destination); }, ...overrides });
  return { w, destination, outcome: addJsonEntry(CURSOR, "docs", ENTRY, w.roots, deps) };
}

test("a file edited between the read and the publish is refused, with the edit kept and no temp file", (t) => {
  const { w, destination, outcome } = duringWrite(t, { "project/.cursor/mcp.json": "{}" }, (file) => fs.appendFileSync(file, "\n "));
  assert.deepEqual(outcome, { status: "refused", code: "changed-during-write" });
  assert.equal(read(destination), "{}\n ");
  assert.deepEqual(temps(path.join(w.project, ".cursor")), []);
});

test("a directory swapped for a link out of the root during the write is refused and nothing lands outside", (t) => {
  const { w, outcome } = duringWrite(t, { "project/.cursor/.keep": "" }, (destination) => {
    const directory = path.dirname(destination);
    const moved = path.join(path.dirname(path.dirname(directory)), "outside", "moved");
    fs.renameSync(directory, moved);
    fs.symlinkSync(moved, directory);
  });
  assert.deepEqual(outcome, { status: "refused", code: "changed-during-write" });
  assert.deepEqual(fs.readdirSync(path.join(w.outside, "moved")), [".keep"]);
});

test("a config created by someone else while the adder writes is never replaced", (t) => {
  const foreign = JSON.stringify({ mcpServers: { mine: {} } });
  const early = duringWrite(t, { "project/.cursor/.keep": "" }, (file) => fs.writeFileSync(file, foreign));
  assert.deepEqual(early.outcome, { status: "refused", code: "changed-during-write" });
  assert.equal(read(early.destination), foreign);
  // Created after the last lookup, right before the link: the link fails instead of replacing it.
  const late = duringWrite(t, { "project/.cursor/.keep": "" }, () => {}, {
    linkSync(from: string, to: string) { fs.writeFileSync(to, foreign); fs.linkSync(from, to); },
  });
  assert.deepEqual(late.outcome, { status: "refused", code: "changed-during-write" });
  assert.equal(read(late.destination), foreign);
  assert.deepEqual(temps(path.join(late.w.project, ".cursor")), []);
});

test("a config that appears between the baseline and the read is refused", (t) => {
  const w = world(t, { "project/.cursor/.keep": "" });
  const destination = path.join(w.project, ".cursor", "mcp.json");
  let seen = 0;
  const deps = w.depsWith({
    lstatSync(file: string) {
      if (file === destination && ++seen === 2) fs.writeFileSync(destination, appeared);
      return fs.lstatSync(file);
    },
  });
  // Even a file that already holds the key is a race, not `exists`: the baseline said there was no file.
  const appeared = JSON.stringify({ mcpServers: { docs: {} } });
  assert.deepEqual(addJsonEntry(CURSOR, "docs", ENTRY, w.roots, deps), { status: "refused", code: "changed-during-write" });
  assert.equal(read(destination), appeared);
});

// ---- audit cycle 1: publish rechecks, pins and created directories ----

const tempIn = (directory: string): string => path.join(directory, temps(directory)[0]);

test("a short write to the temp file is refused before publishing", (t) => {
  const w = world(t, { "project/.cursor/.keep": "" });
  const deps = w.depsWith({
    writeFileSync(file: string | number, data: string | Uint8Array, options?: unknown) {
      if (typeof file === "number" && typeof data === "string") return fs.writeFileSync(file, data.slice(0, -1));
      return fs.writeFileSync(file as string, data, options as undefined);
    },
  });
  assert.deepEqual(addJsonEntry(CURSOR, "docs", ENTRY, w.roots, deps), { status: "refused", code: "write-failed" });
  assert.equal(fs.existsSync(path.join(w.project, ".cursor", "mcp.json")), false);
  assert.deepEqual(temps(path.join(w.project, ".cursor")), []);
});

test("a temp file changed after its write, or a destination whose mode changed, is refused", (t) => {
  const grown = duringWrite(t, { "project/.cursor/.keep": "" }, (destination) => fs.appendFileSync(tempIn(path.dirname(destination)), " "));
  assert.deepEqual(grown.outcome, { status: "refused", code: "changed-during-write" });
  assert.equal(fs.existsSync(grown.destination), false);
  const chmodded = duringWrite(t, { "project/.cursor/mcp.json": "{}" }, (destination) => fs.chmodSync(destination, 0o600));
  assert.deepEqual(chmodded.outcome, { status: "refused", code: "changed-during-write" });
  assert.equal(read(chmodded.destination), "{}");
});

test("a temp name taken over by another file during the write is left alone", (t) => {
  let foreign = "";
  const { outcome } = duringWrite(t, { "project/.cursor/.keep": "" }, (destination) => {
    foreign = tempIn(path.dirname(destination));
    fs.unlinkSync(foreign);
    fs.writeFileSync(foreign, "not ours");
  });
  assert.deepEqual(outcome, { status: "refused", code: "changed-during-write" });
  assert.equal(read(foreign), "not ours");
});

test("a pinned path component that is not a directory is refused", (t) => {
  const w = world(t, { "project/.cursor/.keep": "" });
  const vendorDirectory = path.join(w.project, ".cursor");
  const deps = w.depsWith({
    lstatSync(file: string) {
      const stat = fs.lstatSync(file);
      return file === vendorDirectory ? { ...stat, isDirectory: () => false, isFile: stat.isFile, isSymbolicLink: stat.isSymbolicLink } : stat;
    },
  });
  assert.deepEqual(addJsonEntry(CURSOR, "docs", ENTRY, w.roots, deps), { status: "refused", code: "outside-root" });
  assert.equal(fs.existsSync(path.join(vendorDirectory, "mcp.json")), false);
});

test("the vendor directory is made alone (never recursively) with mode 0755", (t) => {
  const w = world(t);
  const made: Array<[string, unknown]> = [];
  const deps = w.depsWith({ mkdirSync(directory: string, options?: { recursive?: boolean; mode?: number }) { made.push([directory, options]); fs.mkdirSync(directory, options); } });
  assert.deepEqual(addJsonEntry(CURSOR, "docs", ENTRY, w.roots, deps), ADDED);
  assert.deepEqual(made, [[path.join(w.project, ".cursor"), { recursive: false, mode: 0o755 }]]);
});

test("a server map that is null is refused, never replaced", (t) => {
  const w = world(t, { "project/.cursor/mcp.json": '{"mcpServers":null}' });
  assert.deepEqual(addJsonEntry(CURSOR, "docs", ENTRY, w.roots, w.depsWith()), { status: "refused", code: "unsupported-form" });
  assert.equal(read(path.join(w.project, ".cursor", "mcp.json")), '{"mcpServers":null}');
});
