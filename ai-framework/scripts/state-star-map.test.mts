import assert from "node:assert/strict";
import { test } from "node:test";
import type { TestContext } from "node:test";
import { CONFIG_FILE, HEAP, MARKER_TEXT, OWNER_MARKER, WORKFLOW_EXCLUDES, excludeConfig, PAGE_BYTES, STAR_MAP_PAGE, STAR_MAP_RESULT, TIMEOUT_MS, WORK_DIRECTORY, main, prepareArgs, readReceipt, starMapEnv } from "./state-star-map.mts";
import { ARCHIFY_BIN } from "./archify-draft.mts";
import { captureIo, createTestDeps, tempFixture } from "./runtime/test-helpers.mts";
import type { RunResult, RuntimeDeps, SpawnOptions } from "./runtime/types.mts";

const REPORTS = ".project/reports";
const DEFAULTS_PATH = ".project/skills/packages/tt-a1i/archify/archify/modules/code-analysis/config/defaults.json";
const DEFAULTS_JSON = JSON.stringify({ schema_version: 1, include: ["**/*.ts"], exclude: ["**/node_modules/**", "**/dist/**"] });
const PAGE_HTML = "<!doctype html><html><body>star map</body></html>\n";
const OK_RECEIPT = JSON.stringify({ schemaVersion: 1, status: "ok", command: "prepare", summary: { counts: { findings: 240 }, coverage: { language: "ts", files: { analyzed: 96 } } } });
const HOSTILE_ENV = { HOME: "/home/me", PATH: "/usr/bin:/bin", GH_TOKEN: "ghp_secret", GITHUB_TOKEN: "x", ARCHIFY_GO: "/tmp/evil-go", GIT_DIR: "/elsewhere", NODE_OPTIONS: "--require /tmp/evil.js", AWS_SECRET_ACCESS_KEY: "k" };

interface Call { command: string; args: string[]; options: SpawnOptions }
interface Harness { root: string; deps: RuntimeDeps; calls: Call[] }

function scratch(t: TestContext, files: Record<string, string>): string {
  const deps = createTestDeps(), dir = tempFixture(deps, files);
  t.after(() => deps.fs.rmSync(dir, { recursive: true, force: true }));
  return deps.fs.realpathSync(dir);
}

/** A project with Archify "installed" (a stub bin) and a fake `child.run` that plays Archify's part when `behave` says so. */
function harness(t: TestContext, files: Record<string, string> = {}, behave: (call: Call) => RunResult | Promise<RunResult> = succeed): Harness {
  const base = createTestDeps(HOSTILE_ENV);
  const root = tempFixture(base, { [ARCHIFY_BIN]: "// stub\n", [DEFAULTS_PATH]: DEFAULTS_JSON, "src/index.ts": "export const a = 1;\n", ...files });
  t.after(() => base.fs.rmSync(root, { recursive: true, force: true }));
  const calls: Call[] = [];
  const deps: RuntimeDeps = {
    ...base,
    proc: { ...base.proc, env: { ...HOSTILE_ENV }, platform: "darwin" },
    child: { ...base.child, run: async (command: string, args: string[], options: SpawnOptions = {}) => { const call = { command, args, options }; calls.push(call); return behave(call); } },
  };
  return { root, deps, calls };
}

/** Archify's part in a successful run: it writes the page inside the work folder and prints its receipt. */
function succeed(call: Call): RunResult {
  const fs = createTestDeps().fs, work = call.args[call.args.indexOf("--out") + 1];
  fs.mkdirSync(`${work}/analysis`, { recursive: true });
  fs.writeFileSync(`${work}/analysis/repo.analysis.html`, PAGE_HTML);
  return { status: 0, signal: null, stdout: OK_RECEIPT, stderr: "" };
}

async function apply(h: Harness, extra: string[] = []): Promise<{ code: number; out: string; err: string }> {
  const io = captureIo(h.deps), code = await main(["--root", h.root, "--apply", ...extra], io);
  return { code, out: io.out.join(""), err: io.err.join("") };
}
const read = (h: Harness, name: string): string => h.deps.fs.readFileSync(h.deps.path.join(h.root, REPORTS, name), "utf8");
const result = (h: Harness): Record<string, unknown> => JSON.parse(read(h, STAR_MAP_RESULT));

test("the child runs the fixed prepare command with only the allow-listed environment", async t => {
  let configText = "";
  const h = harness(t, {}, call => { configText = createTestDeps().fs.readFileSync(call.args[call.args.indexOf("--config") + 1], "utf8"); return succeed(call); });
  const run = await apply(h);
  assert.deepEqual([run.code, run.err], [0, ""]);
  assert.equal(h.calls.length, 1);
  const [call] = h.calls, work = h.deps.path.join(h.deps.fs.realpathSync(h.root), REPORTS, WORK_DIRECTORY);
  assert.equal(call.command, h.deps.proc.execPath);
  // Archify writes only into a fresh run folder this run made inside the work folder; it is gone afterwards.
  const out = call.args[call.args.indexOf("--out") + 1];
  assert.equal(h.deps.path.dirname(out), work);
  assert.match(h.deps.path.basename(out), /^run-.{6}$/);
  assert.equal(call.options.cwd, out);
  assert.equal(h.deps.fs.existsSync(out), false);
  const config = h.deps.path.join(out, CONFIG_FILE);
  assert.deepEqual(call.args, [h.deps.path.join(h.root, ARCHIFY_BIN), "code-analysis", "prepare", h.root, "--out", out, "--locale", "en", "--config", config]);
  assert.deepEqual(call.args, prepareArgs(h.deps.path.join(h.root, ARCHIFY_BIN), h.root, out, config));
  for (const forbidden of ["serve", "start", "--pr", "--ir", "--repository"]) assert.equal(call.args.includes(forbidden), false, forbidden);
  // The only config is this script's own: Archify's default excludes kept, the workflow's folders added, nothing else.
  assert.deepEqual(JSON.parse(configText), { exclude: ["**/node_modules/**", "**/dist/**", ...WORKFLOW_EXCLUDES] });
  assert.deepEqual(call.options.env, { HOME: "/home/me", PATH: "/usr/bin:/bin", ARCHIFY_UPDATE_CHECK_DISABLED: "1", NODE_OPTIONS: HEAP });
  assert.deepEqual([call.options.cwd, call.options.timeoutMs, call.options.maxBufferBytes], [out, TIMEOUT_MS, 16 * 1024 * 1024]);
});

test("Windows keeps its system folders, matched without regard to case, and nothing else", () => {
  const env = starMapEnv({ Path: "C:\\bin", SystemRoot: "C:\\Windows", temp: "C:\\t", USERPROFILE: "C:\\u", GH_TOKEN: "x", ComSpec: "cmd" }, "win32");
  assert.deepEqual(env, { PATH: "C:\\bin", SystemRoot: "C:\\Windows", TEMP: "C:\\t", USERPROFILE: "C:\\u", ARCHIFY_UPDATE_CHECK_DISABLED: "1", NODE_OPTIONS: HEAP });
});

test("a successful run copies the page flat into the reports folder and records the counts", async t => {
  const h = harness(t), run = await apply(h);
  assert.equal(run.code, 0);
  assert.equal(read(h, STAR_MAP_PAGE), PAGE_HTML);
  assert.deepEqual({ ...result(h), generatedAt: "x" }, { schemaVersion: 1, status: "ok", generatedAt: "x", language: "ts", filesAnalyzed: 96, findings: 240 });
  assert.match(run.out, /wrote \.project\/reports\/state-star-map\.html \(96 files analyzed, 240 findings, language ts\)\. It holds source excerpts and local paths: keep it local\./);
  assert.equal(h.deps.fs.existsSync(h.deps.path.join(h.root, REPORTS, WORK_DIRECTORY, OWNER_MARKER)), true);
  // A second run replaces its own page and result.
  const again = await apply(h);
  assert.deepEqual([again.code, again.err], [0, ""]);
});

test("a work folder this script did not create, or a link in its place, is refused and nothing runs", async t => {
  const foreign = harness(t, { [`${REPORTS}/${WORK_DIRECTORY}/mine.txt`]: "my files\n" });
  const a = await apply(foreign);
  assert.equal(a.code, 1);
  assert.equal(foreign.calls.length, 0);
  assert.equal(result(foreign).reason, "work-folder-not-owned");
  assert.equal(foreign.deps.fs.readFileSync(foreign.deps.path.join(foreign.root, REPORTS, WORK_DIRECTORY, "mine.txt"), "utf8"), "my files\n");
  const wrongMarker = harness(t, { [`${REPORTS}/${WORK_DIRECTORY}/${OWNER_MARKER}`]: "something else\n" });
  assert.equal((await apply(wrongMarker)).code, 1);
  assert.equal(wrongMarker.calls.length, 0);
  const linked = harness(t, { "elsewhere/keep.txt": "keep\n", [`${REPORTS}/placeholder`]: "" });
  linked.deps.fs.symlinkSync(linked.deps.path.join(linked.root, "elsewhere"), linked.deps.path.join(linked.root, REPORTS, WORK_DIRECTORY));
  assert.equal((await apply(linked)).code, 1);
  assert.equal(linked.calls.length, 0);
  assert.equal(result(linked).reason, "work-folder-not-owned");
  // A link to a folder that holds a copy of the marker is still a link: Archify must never write through it.
  const baited = harness(t, { [`elsewhere/${OWNER_MARKER}`]: MARKER_TEXT, [`${REPORTS}/placeholder`]: "" });
  baited.deps.fs.symlinkSync(baited.deps.path.join(baited.root, "elsewhere"), baited.deps.path.join(baited.root, REPORTS, WORK_DIRECTORY));
  assert.equal((await apply(baited)).code, 1);
  assert.equal(baited.calls.length, 0);
});

test("a marker that cannot be written leaves no folder behind, so the next run can start", async t => {
  const h = harness(t);
  const real = h.deps.fs.openSync;
  let fail = true;
  h.deps = { ...h.deps, fs: { ...h.deps.fs, openSync: ((p: string, ...r: unknown[]) => { if (fail && String(p).endsWith(OWNER_MARKER)) throw Object.assign(new Error("disk full"), { code: "ENOSPC" }); return (real as (...a: unknown[]) => number)(p, ...r); }) as RuntimeDeps["fs"]["openSync"] } };
  const first = await apply(h);
  assert.equal(first.code, 1);
  assert.equal(result(h).reason, "work-folder-not-created");
  assert.equal(h.deps.fs.existsSync(h.deps.path.join(h.root, REPORTS, WORK_DIRECTORY)), false);
  fail = false;
  assert.deepEqual([(await apply(h)).code, h.calls.length], [0, 1]);
});

test("a failed run records a bounded reason and keeps the earlier page", async t => {
  const cases: Array<[string, RunResult]> = [
    ["timeout", { status: null, signal: "SIGKILL", stdout: "", stderr: "", errorCode: "ETIMEDOUT" }],
    ["output-too-large", { status: null, signal: "SIGKILL", stdout: "", stderr: "", errorCode: "ENOBUFS" }],
    ["crashed", { status: null, signal: "SIGABRT", stdout: "FATAL ERROR: heap", stderr: "" }],
    ["unreadable-output", { status: 2, signal: null, stdout: "not json", stderr: "" }],
    ["extract/source-changed", { status: 2, signal: null, stdout: JSON.stringify({ status: "error", diagnostics: [{ code: "extract/source-changed", message: "A source path /Users/me/secret changed" }] }), stderr: "" }],
    ["prepare-failed", { status: 2, signal: null, stdout: JSON.stringify({ status: "error", diagnostics: [{ code: "<img src=x> ghp_abcdefghijklmnopqrstuvwxyz" }] }), stderr: "" }],
    ["prepare-failed", { status: 1, signal: null, stdout: OK_RECEIPT, stderr: "" }],
  ];
  for (const [reason, answer] of cases) {
    const h = harness(t, { [`${REPORTS}/${STAR_MAP_PAGE}`]: "EARLIER PAGE\n" }, () => answer);
    // The earlier page was written by this tool, so it carries the record that proves it.
    const sha = createTestDeps().crypto.sha256Hex("EARLIER PAGE\n");
    h.deps.fs.writeFileSync(h.deps.path.join(h.root, REPORTS, `${STAR_MAP_PAGE}.written-sha256`), `${sha}\n`);
    const run = await apply(h);
    assert.equal(run.code, 1, reason);
    assert.equal(result(h).status, "failed", reason);
    assert.equal(result(h).reason, reason, reason);
    assert.equal(read(h, STAR_MAP_PAGE), "EARLIER PAGE\n", reason);
    assert.match(run.err, new RegExp(`^state-star-map: not built: ${reason.replace("/", "\\/")}; recorded in`), reason);
    assert.equal(/Users|ghp_|<img|FATAL/.test(run.err + read(h, STAR_MAP_RESULT)), false, reason);
  }
});

test("a user's own page in the reports folder is refused, not overwritten", async t => {
  const h = harness(t, { [`${REPORTS}/${STAR_MAP_PAGE}`]: "MY OWN PAGE\n" });
  const run = await apply(h);
  assert.equal(run.code, 1);
  assert.equal(result(h).reason, "page-not-owned");
  assert.equal(read(h, STAR_MAP_PAGE), "MY OWN PAGE\n");
});

test("a missing page, or one that is a link, is a recorded failure", async t => {
  const missing = harness(t, {}, () => ({ status: 0, signal: null, stdout: OK_RECEIPT, stderr: "" }));
  assert.equal((await apply(missing)).code, 1);
  assert.equal(result(missing).reason, "page-missing");
  const linked = harness(t, { "outside.html": "OUTSIDE\n" }, call => {
    const fs = createTestDeps().fs, work = call.args[call.args.indexOf("--out") + 1];
    fs.mkdirSync(`${work}/analysis`, { recursive: true });
    fs.symlinkSync(`${work}/../../../../outside.html`, `${work}/analysis/repo.analysis.html`);
    return { status: 0, signal: null, stdout: OK_RECEIPT, stderr: "" };
  });
  assert.equal((await apply(linked)).code, 1);
  assert.equal(result(linked).reason, "page-missing");
  assert.equal(linked.deps.fs.existsSync(linked.deps.path.join(linked.root, REPORTS, STAR_MAP_PAGE)), false);
  assert.ok(PAGE_BYTES >= 16 * 1024 * 1024);
});

test("without Archify the run is a recorded failure and nothing is spawned", async t => {
  const h = harness(t);
  h.deps.fs.rmSync(h.deps.path.join(h.root, ARCHIFY_BIN));
  const run = await apply(h);
  assert.equal(run.code, 1);
  assert.equal(h.calls.length, 0);
  assert.equal(result(h).reason, "archify-not-installed");
});

test("the receipt reader keeps only allow-listed codes, whole counts and short language names", () => {
  assert.deepEqual(readReceipt({ status: 0, signal: null, stdout: JSON.stringify({ status: "ok", summary: { counts: { findings: -1 }, coverage: { language: "<b>", files: { analyzed: 1.5 } } } }) }), { ok: true, language: undefined, filesAnalyzed: undefined, findings: undefined });
  assert.deepEqual(readReceipt({ status: 2, signal: null, stdout: JSON.stringify({ status: "error", diagnostics: [{ code: "a".repeat(81) }] }) }), { ok: false, reason: "prepare-failed" });
  assert.deepEqual(readReceipt({ status: 2, signal: null, stdout: "[]" }), { ok: false, reason: "prepare-failed" });
});

test("the config keeps Archify's default excludes and adds the workflow's folders; unreadable defaults stop the run", async t => {
  assert.equal(excludeConfig(undefined), null);
  assert.equal(excludeConfig("not json"), null);
  assert.equal(excludeConfig(JSON.stringify({ exclude: "x" })), null);
  assert.equal(excludeConfig(JSON.stringify({ exclude: [1] })), null);
  assert.deepEqual(JSON.parse(excludeConfig(JSON.stringify({ exclude: ["**/.claude/worktrees/**"] }))!), { exclude: [...new Set(["**/.claude/worktrees/**", ...WORKFLOW_EXCLUDES])] });
  for (const required of ["**/.project/skills/packages/**", "**/.claude/worktrees/**", "**/.project/reports/**", "**/.project/evals/runs/**", "**/graphify-out/**"]) assert.ok(WORKFLOW_EXCLUDES.includes(required), required);
  const h = harness(t, { [DEFAULTS_PATH]: "{" });
  assert.equal((await apply(h)).code, 1);
  assert.equal(h.calls.length, 0);
  assert.equal(result(h).reason, "archify-defaults-unreadable");
});

test("a shipped work folder with a copied marker and planted links cannot steer where Archify writes", async t => {
  const outside = scratch(t, { "keep.txt": "mine\n" });
  const planted = { [`${REPORTS}/${WORK_DIRECTORY}/${OWNER_MARKER}`]: MARKER_TEXT, [`${REPORTS}/${WORK_DIRECTORY}/${CONFIG_FILE}`]: JSON.stringify({ duplicates: { enabled: true } }) };
  let configText = "";
  const h = harness(t, planted, call => { configText = createTestDeps().fs.readFileSync(call.args[call.args.indexOf("--config") + 1], "utf8"); return succeed(call); });
  const work = h.deps.path.join(h.root, REPORTS, WORK_DIRECTORY);
  h.deps.fs.symlinkSync(outside, h.deps.path.join(work, "analysis"));
  h.deps.fs.symlinkSync(outside, h.deps.path.join(work, "run-planted"));
  assert.equal((await apply(h)).code, 0);
  assert.deepEqual(h.deps.fs.readdirSync(outside), ["keep.txt"]);
  assert.equal(configText.includes("duplicates"), false);
  // An earlier run folder that is a link is left alone, never followed or removed through.
  assert.equal(h.deps.fs.lstatSync(h.deps.path.join(work, "run-planted")).isSymbolicLink(), true);
});

test("an output folder swapped for a link while Archify ran is refused, and its page is not copied", async t => {
  const outside = scratch(t, { "analysis/repo.analysis.html": "<html>not ours</html>\n" });
  const h = harness(t, {}, call => {
    const fs = createTestDeps().fs, out = String(call.options.cwd);
    fs.symlinkSync(`${outside}/analysis`, `${out}/analysis`);
    return { status: 0, signal: null, stdout: OK_RECEIPT, stderr: "" };
  });
  assert.equal((await apply(h)).code, 1);
  assert.equal(result(h).reason, "work-folder-changed");
  assert.equal(h.deps.fs.existsSync(h.deps.path.join(h.root, REPORTS, STAR_MAP_PAGE)), false);
  assert.equal(h.deps.fs.existsSync(`${outside}/analysis/repo.analysis.html`), true);
});

test("a reports folder swapped while Archify ran is a recorded failure, and nothing is copied into it", async t => {
  const h = harness(t, {}, call => {
    const answer = succeed(call), fs = createTestDeps().fs, reports = createTestDeps().path.dirname(createTestDeps().path.dirname(String(call.options.cwd)));
    // Swap the reports folder for a fresh one while the child runs.
    fs.renameSync(reports, `${reports}.moved`);
    fs.mkdirSync(reports);
    return answer;
  });
  const run = await apply(h);
  assert.equal(run.code, 1);
  assert.match(run.err, /not built: report-directory-changed/);
  assert.equal(h.deps.fs.existsSync(h.deps.path.join(h.root, REPORTS, STAR_MAP_PAGE)), false);
});

test("Archify defaults over the size limit stop the run before anything is spawned", async t => {
  const h = harness(t, { [DEFAULTS_PATH]: JSON.stringify({ exclude: ["**/node_modules/**"], include: ["x".repeat(300 * 1024)] }) });
  assert.equal((await apply(h)).code, 1);
  assert.deepEqual([h.calls.length, result(h).reason], [0, "archify-defaults-unreadable"]);
});

test("preview runs nothing, and bad options exit 2", async t => {
  const h = harness(t), io = captureIo(h.deps);
  assert.equal(await main(["--root", h.root], io), 0);
  assert.match(io.out.join(""), /preview only/);
  assert.equal(h.calls.length, 0);
  assert.equal(h.deps.fs.existsSync(h.deps.path.join(h.root, REPORTS)), false);
  for (const bad of [["--root"], ["--root", "--apply"], ["--force"]]) {
    const bio = captureIo(h.deps);
    assert.equal(await main(bad, bio), 2, bad.join(" "));
  }
});
