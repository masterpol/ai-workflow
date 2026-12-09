import assert from "node:assert/strict";
import { test } from "node:test";
import type { TestContext } from "node:test";

import { authorizedPathsOverlap, countsTowardCapacity, isLiveAttempt, ownsTask, STATES, ATTEMPT_PREFIX, MAX_RECORD_BYTES, TASK_PREFIX, SCHEMA_VERSION, MUTATION_LOCK, INTEGRATION_LOCK, pathAuthorized, validAuthorizedPaths, attemptKeyOf, computeArgsDigest, createLedger, idOf, taskKeyOf, validateRecord } from "./orca-ledger.mts";
import type { LedgerRecord } from "./orca-ledger.mts";
import { createNodeDeps } from "./runtime/node.mts";
import { createTestDeps, listTree, orcaPolicyToonText } from "./runtime/test-helpers.mts";
import type { FsDeps, RuntimeDeps } from "./runtime/types.mts";
const testDeps = createTestDeps();
const fs = testDeps.fs;
const os = testDeps.os;
const path = testDeps.path;

const deps = createNodeDeps();
const LEDGER = [".project", "metrics", "orca-ledger"];

/** Canonical (realpath) temp root: on macOS os.tmpdir() sits behind the /var -> /private/var alias. */
function fixture(t: TestContext): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "orca-ledger-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}
const ledgerDir = (root: string): string => path.join(root, ...LEDGER);
const slot = (root: string, id: string): string => path.join(ledgerDir(root), `attempt-${id}.json`);
const mkLedgerDir = (root: string): void => fs.mkdirSync(ledgerDir(root), { recursive: true });
function rec(id = "a1", extra: Partial<LedgerRecord> = {}): LedgerRecord {
  return { attemptKey: attemptKeyOf(id), taskKey: taskKeyOf("t1"), vendor: "codex", state: "claimed", createdAt: 1000, schemaVersion: SCHEMA_VERSION, ...extra };
}
const withFs = (overrides: Partial<FsDeps>): RuntimeDeps => ({ ...deps, fs: { ...deps.fs, ...overrides } });
const tree = (dir: string): string[] => (fs.existsSync(dir) ? listTree(testDeps, dir) : []);
const fifoOk = (): boolean => process.platform !== "win32" && deps.child.runSync("mkfifo", ["--help"], { timeoutMs: 2000 }).status !== null;

test("read reports missing, refused, corrupt and ok as four distinct outcomes", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.read(attemptKeyOf("a1")), { status: "missing" }); // no ledger dir at all
  assert.equal(fs.existsSync(path.join(root, ".project")), false, "a read creates nothing");
  mkLedgerDir(root);
  assert.deepEqual(ledger.read(attemptKeyOf("a1")), { status: "missing" });
  fs.writeFileSync(slot(root, "bad"), "{not json");
  fs.writeFileSync(slot(root, "shape"), JSON.stringify({ attemptKey: "attempt:shape" }));
  fs.writeFileSync(slot(root, "other"), serializeFor(rec("different")));
  fs.writeFileSync(path.join(root, "victim"), "x");
  fs.symlinkSync(path.join(root, "victim"), slot(root, "link"));
  assert.deepEqual(ledger.read(attemptKeyOf("bad")), { status: "corrupt" });
  assert.deepEqual(ledger.read(attemptKeyOf("shape")), { status: "corrupt" });
  assert.deepEqual(ledger.read(attemptKeyOf("other")), { status: "corrupt" }); // file name must match the record's own key
  assert.deepEqual(ledger.read(attemptKeyOf("link")), { status: "refused" });
  assert.equal(ledger.claim(rec("ok1")).outcome, "claimed");
  assert.deepEqual(ledger.read(attemptKeyOf("ok1")), { status: "ok", record: rec("ok1") });
});
const serializeFor = (record: LedgerRecord): string => JSON.stringify(record);

test("claim is idempotent for the identical record, conflicts for a different one, and survives a restart", (t) => {
  const root = fixture(t);
  const first = createLedger(root, deps).claim(rec());
  assert.deepEqual(first, { outcome: "claimed", record: rec() });
  const restarted = createLedger(root, deps);
  assert.deepEqual(restarted.claim(rec()), { outcome: "replayed", record: rec() });
  const other = restarted.claim(rec("a1", { vendor: "claude" }));
  assert.equal(other.outcome, "conflict");
  assert.deepEqual((other as { record: LedgerRecord }).record, rec(), "the existing owner is returned untouched");
  assert.equal(restarted.claim(rec("a1", { taskKey: taskKeyOf("t2") })).outcome, "conflict");
  assert.deepEqual(restarted.read(attemptKeyOf("a1")), { status: "ok", record: rec() });
  assert.deepEqual(tree(ledgerDir(root)), ["attempt-a1.json"]);
});

test("a lost create race is re-read and classified, never overwritten", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  let raced = false;
  const racing = withFs({
    openSync(file, flags, mode) {
      if (!raced && flags === "wx" && file.endsWith("attempt-a1.json")) {
        raced = true;
        fs.writeFileSync(file, serializeFor(rec("a1", { vendor: "claude" })));
        throw Object.assign(new Error("exists"), { code: "EEXIST" });
      }
      return deps.fs.openSync(file, flags, mode);
    },
  });
  assert.equal(createLedger(root, racing).claim(rec()).outcome, "conflict");
  assert.equal(JSON.parse(fs.readFileSync(slot(root, "a1"), "utf8")).vendor, "claude");
});

test("claim over a corrupt slot fails and leaves the bytes alone (shared reader must not make the writer destructive)", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  const garbage = "{ torn write — valuable evidence of an unknown owner";
  fs.writeFileSync(slot(root, "a1"), garbage);
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.claim(rec()), { outcome: "corrupt" });
  assert.equal(fs.readFileSync(slot(root, "a1"), "utf8"), garbage);
  assert.equal(ledger.update(attemptKeyOf("a1"), { state: "launched" }).status, "corrupt");
  assert.equal(fs.readFileSync(slot(root, "a1"), "utf8"), garbage);
});

test("claim over an oversize slot is refused and the bytes stay identical", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  const big = JSON.stringify({ ...rec(), pad: "x".repeat(MAX_RECORD_BYTES) });
  fs.writeFileSync(slot(root, "a1"), big);
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.read(attemptKeyOf("a1")), { status: "refused" });
  assert.deepEqual(ledger.claim(rec()), { outcome: "refused" });
  assert.equal(ledger.update(attemptKeyOf("a1"), { state: "launched" }).status, "refused");
  assert.equal(fs.readFileSync(slot(root, "a1"), "utf8"), big);
});

test("a leaf symlink to a victim file is refused by read, claim and update and the victim stays byte-identical", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  const victim = path.join(root, "victim.txt");
  const bytes = "precious victim bytes\n";
  fs.writeFileSync(victim, bytes);
  fs.symlinkSync(victim, slot(root, "a1"));
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.read(attemptKeyOf("a1")), { status: "refused" });
  assert.deepEqual(ledger.claim(rec()), { outcome: "refused" });
  assert.equal(ledger.update(attemptKeyOf("a1"), { state: "launched" }).status, "refused");
  assert.equal(fs.readFileSync(victim, "utf8"), bytes);
  assert.equal(fs.lstatSync(slot(root, "a1")).isSymbolicLink(), true);
  // dangling symlink: also not "missing", and the create must not follow it to make the target.
  fs.symlinkSync(path.join(root, "not-yet"), slot(root, "a2"));
  assert.deepEqual(ledger.claim(rec("a2")), { outcome: "refused" });
  assert.equal(fs.existsSync(path.join(root, "not-yet")), false);
});

test("a symlink on any directory component is refused and nothing is written through it", (t) => {
  for (const depth of [1, 2, 3]) {
    const root = fixture(t);
    const target = path.join(root, `elsewhere-${depth}`);
    fs.mkdirSync(path.join(target, ...LEDGER.slice(depth)), { recursive: true });
    const marker = path.join(target, "marker");
    fs.writeFileSync(marker, "m");
    const parent = path.join(root, ...LEDGER.slice(0, depth - 1));
    fs.mkdirSync(parent, { recursive: true });
    fs.symlinkSync(target, path.join(root, ...LEDGER.slice(0, depth)));
    const ledger = createLedger(root, deps);
    assert.equal(ledger.claim(rec()).outcome, "refused", `component ${depth}`);
    assert.equal(ledger.read(attemptKeyOf("a1")).status, "refused");
    assert.equal(ledger.update(attemptKeyOf("a1"), { state: "launched" }).status, "refused");
    assert.equal(ledger.list().status, "refused");
    assert.deepEqual(tree(target), tree(target).filter((entry) => !entry.endsWith("json")), "nothing written through the link");
    assert.equal(fs.readFileSync(marker, "utf8"), "m");
  }
});

test("a non-directory in the ledger path is refused", (t) => {
  const root = fixture(t);
  fs.mkdirSync(path.join(root, ".project"));
  fs.writeFileSync(path.join(root, ".project", "metrics"), "i am a file");
  const ledger = createLedger(root, deps);
  assert.equal(ledger.read(attemptKeyOf("a1")).status, "refused");
  assert.equal(ledger.claim(rec()).outcome, "refused");
  assert.equal(fs.readFileSync(path.join(root, ".project", "metrics"), "utf8"), "i am a file");
});

test("a FIFO slot is refused without blocking and is not replaced", { skip: !fifoOk() && "mkfifo unavailable" }, (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  assert.equal(deps.child.runSync("mkfifo", [slot(root, "a1")]).status, 0);
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.read(attemptKeyOf("a1")), { status: "refused" });
  assert.deepEqual(ledger.claim(rec()), { outcome: "refused" });
  assert.equal(ledger.update(attemptKeyOf("a1"), { state: "launched" }).status, "refused");
  assert.equal(fs.lstatSync(slot(root, "a1")).isFIFO(), true);
});

test("a directory in a slot is a non-regular file and is refused", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  fs.mkdirSync(slot(root, "a1"));
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.read(attemptKeyOf("a1")), { status: "refused" });
  assert.deepEqual(ledger.claim(rec()), { outcome: "refused" });
});

test("join keys carry fixed prefixes and bare or swapped keys are rejected", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  assert.equal(ATTEMPT_PREFIX, "attempt:");
  assert.equal(TASK_PREFIX, "task:");
  assert.equal(attemptKeyOf("7"), "attempt:7");
  assert.notEqual(attemptKeyOf("7"), taskKeyOf("7"));
  assert.equal(idOf("attempt:7", ATTEMPT_PREFIX), "7");
  assert.equal(idOf("task:7", ATTEMPT_PREFIX), undefined);
  // Integer-like ids as bare keys would be reordered by an insertion-ordered map; the prefix keeps them string-keyed.
  assert.deepEqual(Object.keys({ [attemptKeyOf("2")]: 1, [attemptKeyOf("1")]: 1 }), ["attempt:2", "attempt:1"]);
  assert.equal(ledger.claim({ ...rec(), attemptKey: "a1" }).outcome, "invalid");
  assert.equal(ledger.claim({ ...rec(), taskKey: "t1" }).outcome, "invalid");
  assert.equal(ledger.claim({ ...rec(), attemptKey: taskKeyOf("a1") }).outcome, "invalid");
  assert.equal(ledger.claim({ ...rec(), taskKey: attemptKeyOf("t1") }).outcome, "invalid");
  assert.equal(ledger.read("a1").status, "refused");
  assert.equal(ledger.claim(rec("7")).outcome, "claimed");
  assert.equal(ledger.claim(rec("7", { taskKey: taskKeyOf("7") })).outcome, "conflict");
});

test("keys outside the allow-list grammar are rejected and never touch the filesystem", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const bad = ["", "../escape", "a/b", "a\\b", "..", "a..b", ".hidden", "-lead", "a b", "a\0b", "x".repeat(65), "é", "a:b", "a%2fb", "a\n"];
  for (const id of bad) {
    assert.equal(ledger.claim(rec("ok", { attemptKey: attemptKeyOf(id) })).outcome, "invalid", JSON.stringify(id));
    assert.equal(ledger.claim(rec("ok", { taskKey: taskKeyOf(id) })).outcome, "invalid", JSON.stringify(id));
    assert.equal(ledger.read(attemptKeyOf(id)).status, "refused", JSON.stringify(id));
    assert.equal(ledger.update(attemptKeyOf(id), { state: "launched" }).status, "invalid", JSON.stringify(id));
  }
  assert.equal(ledger.claim(rec("ok", { dispatchId: "../x" })).outcome, "invalid");
  assert.equal(ledger.claim(rec("ok", { vendor: "gemini" })).outcome, "invalid");
  assert.equal(ledger.claim(rec("ok", { state: "launched" })).outcome, "invalid", "a claim starts in claimed");
  assert.equal(ledger.claim({ ...rec("ok"), extra: 1 } as LedgerRecord).outcome, "invalid");
  assert.equal(ledger.claim(rec("x".repeat(64))).outcome, "claimed");
  assert.deepEqual(tree(root), [".project", ".project/metrics", ".project/metrics/orca-ledger", `.project/metrics/orca-ledger/attempt-${"x".repeat(64)}.json`]);
});

test("completion needs a reportId; a launch acknowledgement never completes an attempt", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const key = attemptKeyOf("a1");
  ledger.claim(rec());
  assert.equal(ledger.update(key, { state: "completed" }).status, "rejected", "claimed -> completed is not a transition");
  assert.equal(ledger.update(key, { state: "launched", dispatchId: "d1" }).status, "ok");
  assert.equal(ledger.update(key, { dispatchId: "d1" }).status, "ok", "repeating the same dispatch id is a no-op");
  assert.equal(ledger.update(key, { dispatchId: "d2" }).status, "rejected", "a recorded dispatch id is never replaced");
  assert.equal(ledger.update(key, { state: "completed" }).status, "rejected");
  assert.equal(ledger.update(key, { state: "completed", reportId: "" }).status, "invalid");
  assert.equal(ledger.update(key, { state: "completed", reportId: "../r" }).status, "invalid");
  assert.equal((ledger.read(key) as { record: LedgerRecord }).record.state, "launched");
  assert.equal(ledger.update(key, { reportId: "r1" }).status, "rejected", "a report id cannot ride an unrelated update");
  assert.equal(ledger.update(key, { state: "failed", reportId: "r1" }).status, "rejected");
  const done = ledger.update(key, { state: "completed", reportId: "r1" });
  assert.deepEqual(done, { status: "ok", record: rec("a1", { state: "completed", dispatchId: "d1", reportId: "r1" }) });
  assert.equal(ledger.update(key, { reportId: "r2" }).status, "rejected", "the report is write-once");
  // A hand-written completed record without a reportId is corrupt, not trusted.
  mkLedgerDir(root);
  fs.writeFileSync(slot(root, "forged"), serializeFor(rec("forged", { state: "completed" })));
  assert.deepEqual(ledger.read(attemptKeyOf("forged")), { status: "corrupt" });
  assert.equal(ledger.claim(rec("c1", { state: "completed", reportId: "r" })).outcome, "invalid");
});

test("update follows the allowed transitions only and never mutates identity fields", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const key = attemptKeyOf("a1");
  assert.equal(ledger.update(key, { state: "launched" }).status, "missing");
  assert.deepEqual(tree(root), []);
  ledger.claim(rec());
  assert.equal(ledger.update(key, { state: "settled" }).status, "rejected");
  assert.equal(ledger.update(key, { state: "claimed" }).status, "rejected");
  assert.equal(ledger.update(key, { state: "bogus" as never }).status, "rejected");
  for (const field of ["attemptKey", "taskKey", "vendor", "createdAt", "authorizedPaths"]) {
    assert.equal(ledger.update(key, { [field]: "x" } as never).status, "invalid", field);
  }
  assert.equal(ledger.update(key, { state: "unknown-liveness" }).status, "ok");
  assert.equal(ledger.update(key, { state: "launched" }).status, "ok");
  assert.equal(ledger.update(key, { state: "failed" }).status, "ok");
  assert.equal(ledger.update(key, { state: "launched" }).status, "rejected");
  assert.equal(ledger.update(key, { state: "settled" }).status, "ok");
  assert.equal(ledger.update(key, { state: "failed" }).status, "rejected");
  assert.deepEqual(tree(ledgerDir(root)), ["attempt-a1.json"], "no temp files left behind");
  const final = (ledger.read(key) as { record: LedgerRecord }).record;
  assert.deepEqual([final.attemptKey, final.taskKey, final.vendor, final.createdAt], [key, "task:t1", "codex", 1000]);
});

test("update refuses when the slot is swapped for a symlink before the replace", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  ledger.claim(rec());
  const victim = path.join(root, "victim");
  fs.writeFileSync(victim, "v");
  const swapping = withFs({
    renameSync(from, to) {
      fs.rmSync(to);
      fs.symlinkSync(victim, to);
      deps.fs.renameSync(from, to);
    },
  });
  // The pre-rename inspection passes; the swap happens inside rename, so the contract here is the victim is not written.
  createLedger(root, swapping).update(attemptKeyOf("a1"), { state: "launched" });
  assert.equal(fs.readFileSync(victim, "utf8"), "v");
  assert.deepEqual(tree(ledgerDir(root)).filter((name) => name.startsWith(".tmp-")), []);
});

test("list reports refused and corrupt slots instead of skipping them and ignores foreign names", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.list(), { status: "missing", entries: [] });
  ledger.claim(rec("a1"));
  ledger.claim(rec("a2"));
  fs.writeFileSync(slot(root, "a3"), "garbage");
  fs.symlinkSync(path.join(root, "nowhere"), slot(root, "a4"));
  fs.writeFileSync(path.join(ledgerDir(root), "notes.txt"), "x");
  fs.writeFileSync(path.join(ledgerDir(root), ".tmp-leftover"), "x");
  const listed = ledger.list();
  assert.equal(listed.status, "ok");
  assert.deepEqual(listed.entries.map((entry) => [entry.attemptKey, entry.result.status]),
    [["attempt:a1", "ok"], ["attempt:a2", "ok"], ["attempt:a3", "corrupt"], ["attempt:a4", "refused"]]);
});

test("a root reached through a symlink alias works and writes land under its realpath", (t) => {
  const root = fixture(t);
  const alias = path.join(os.tmpdir(), `orca-ledger-alias-${process.pid}-${Date.now()}`);
  fs.symlinkSync(root, alias);
  t.after(() => fs.rmSync(alias, { force: true }));
  const ledger = createLedger(alias, deps);
  assert.equal(ledger.claim(rec()).outcome, "claimed");
  assert.equal(fs.existsSync(slot(root, "a1")), true);
  assert.equal(fs.realpathSync(ledgerDir(alias)), ledgerDir(root));
  assert.equal(ledger.read(attemptKeyOf("a1")).status, "ok");
  // The raw os.tmpdir() spelling (the /var alias on macOS) is accepted too.
  const raw = fs.mkdtempSync(path.join(os.tmpdir(), "orca-ledger-raw-"));
  t.after(() => fs.rmSync(raw, { recursive: true, force: true }));
  assert.equal(createLedger(raw, deps).claim(rec()).outcome, "claimed");
  assert.equal(fs.existsSync(path.join(fs.realpathSync(raw), ...LEDGER, "attempt-a1.json")), true);
});

test("the module imports no node: builtin", () => {
  const source = fs.readFileSync(path.join(import.meta.dirname, "orca-ledger.mts"), "utf8");
  assert.equal(/node:/.test(source), false);
});


test("reserve serializes task ownership and worker capacity; completed work still owns its task", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const a = rec("first", { authorizedPaths: ["src/a.mts", "docs/"] });
  assert.equal(ledger.reserve(a, 1).outcome, "claimed");
  assert.equal(ledger.reserve(a, 1).outcome, "replayed");
  assert.equal(ledger.reserve(rec("other", { authorizedPaths: ["other.mts"] }), 2).outcome, "task-owned");
  const b = rec("different-task", { taskKey: taskKeyOf("t2"), authorizedPaths: ["src/b.mts"] });
  assert.equal(ledger.reserve(b, 1).outcome, "at-capacity");
  assert.equal(ledger.update(a.attemptKey, { state: "launched", dispatchId: "dispatch" }).status, "ok");
  assert.equal(ledger.update(a.attemptKey, { state: "completed", reportId: "report" }).status, "ok");
  assert.equal(ledger.reserve(b, 1).outcome, "claimed", "completed does not consume a running slot");
  assert.equal(ledger.reserve(rec("same-task", { authorizedPaths: ["src/a.mts"] }), 2).outcome, "task-owned", "completed keeps task ownership until settled");
  assert.deepEqual((ledger.read(a.attemptKey) as { record: LedgerRecord }).record.authorizedPaths, a.authorizedPaths);
  assert.equal(ledger.update(a.attemptKey, { authorizedPaths: ["other/"] } as never).status, "invalid");
  assert.equal(fs.existsSync(path.join(ledgerDir(root), MUTATION_LOCK)), false);
});

test("reservation refuses absent/malformed authority and corrupt occupied slots", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  assert.equal(ledger.reserve(rec(), 1).outcome, "invalid");
  for (const authorizedPaths of [[], ["../x"], ["src/*"], ["/x"], ["src\\x"], ["x", "x"], [".git/config"], ["src/NUL.txt"]]) {
    assert.equal(ledger.reserve(rec("invalid", { authorizedPaths }), 1).outcome, "invalid");
  }
  for (const cap of [0, -1, 1.2, NaN]) assert.equal(ledger.reserve(rec("a1", { authorizedPaths: ["a"] }), cap).outcome, "invalid");
  assert.equal(fs.existsSync(path.join(root, ".project")), false, "invalid input has no write side effect");
  mkLedgerDir(root);
  fs.writeFileSync(slot(root, "broken"), "{torn-owner");
  assert.equal(ledger.reserve(rec("new", { authorizedPaths: ["a"] }), 1).outcome, "corrupt");
  assert.equal(fs.readFileSync(slot(root, "broken"), "utf8"), "{torn-owner");
  assert.equal(fs.existsSync(slot(root, "new")), false);
});

test("mutation lock contention is bounded, leaves owner metadata and never follows links", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  const lock = path.join(ledgerDir(root), MUTATION_LOCK);
  const metadata = JSON.stringify({ pid: 999999, token: "unknown-owner", createdAt: 0 });
  fs.writeFileSync(lock, metadata);
  const ledger = createLedger(root, deps);
  assert.equal(ledger.reserve(rec("a", { authorizedPaths: ["a"] }), 1).outcome, "busy");
  assert.equal(ledger.claim(rec()).outcome, "busy");
  assert.equal(ledger.update(attemptKeyOf("a1"), { state: "launched" }).status, "busy");
  assert.equal(fs.readFileSync(lock, "utf8"), metadata);
  fs.unlinkSync(lock);
  const victim = path.join(root, "victim");
  fs.writeFileSync(victim, "untouched");
  fs.symlinkSync(victim, lock);
  assert.equal(ledger.reserve(rec("a", { authorizedPaths: ["a"] }), 1).outcome, "refused");
  assert.equal(fs.readFileSync(victim, "utf8"), "untouched");
  assert.equal(fs.lstatSync(lock).isSymbolicLink(), true);
});

test("scope paths have literal portable semantics: prefixes never include siblings or traversal", () => {
  assert.equal(validAuthorizedPaths(["src/a.mts", "docs/"]), true);
  for (const file of ["src/a.mts", "docs/intro.md", "docs/sub/page.md"]) assert.equal(pathAuthorized(file, ["src/a.mts", "docs/"]), true);
  for (const file of ["src/a.mts.backup", "docs-elsewhere/page.md", "docs", "docs/../private", "docs//a", "docs\\a", "/docs/a"]) {
    assert.equal(pathAuthorized(file, ["src/a.mts", "docs/"]), false, file);
  }
  for (const value of [undefined, [], [""], ["./a"], ["a//b"], ["a/../b"], ["a/./b"], ["a."], ["a "], ["C:/a"], ["a?b"], ["a\0b"], ["../"], ["/"], [".git/"], ["CON"], ["a", "a"]]) {
    assert.equal(validAuthorizedPaths(value), false, JSON.stringify(value));
  }
});


test("unconfirmed process ownership accepts only positive integer PIDs, is immutable and retains capacity", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const a = rec("owner", { authorizedPaths: ["a.txt"] });
  assert.equal(ledger.reserve(a, 1).outcome, "claimed");
  for (const processOwnerPid of [0, -1, 1.5, NaN, Infinity, "7"]) {
    assert.equal(ledger.update(a.attemptKey, { processOwnerPid } as never).status, "invalid");
  }
  assert.equal(ledger.update(a.attemptKey, { processOwnerPid: 4242, state: "unknown-liveness" }).status, "ok");
  assert.equal(ledger.update(a.attemptKey, { processOwnerPid: 9999 }).status, "rejected");
  assert.equal(ledger.update(a.attemptKey, { state: "failed" }).status, "ok");
  assert.equal(ledger.reserve(rec("replacement", { authorizedPaths: ["a.txt"] }), 2).outcome, "task-owned", "failed worker receipt does not prove its local launcher exited");
  assert.equal(ledger.reserve(rec("other", { taskKey: taskKeyOf("other"), authorizedPaths: ["b.txt"] }), 1).outcome, "at-capacity");
});


test("checkout integration lease is independent of short ledger mutations and only its owner releases it", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  assert.equal(ledger.acquireIntegration().status, "missing");
  assert.deepEqual(tree(root), []);
  ledger.claim(rec());
  const lease = ledger.acquireIntegration();
  assert.equal(lease.status, "acquired");
  assert.equal(createLedger(root, deps).acquireIntegration().status, "busy");
  assert.equal(ledger.update(attemptKeyOf("a1"), { state: "launched" }).status, "ok", "integration owns the checkout while its ledger updates still work");
  if (lease.status !== "acquired") return;
  lease.release();
  lease.release();
  assert.equal(fs.existsSync(path.join(ledgerDir(root), INTEGRATION_LOCK)), false);
  const retained = ledger.acquireIntegration();
  assert.equal(retained.status, "acquired");
  if (retained.status !== "acquired") return;
  retained.retain();
  retained.release();
  const marker = fs.readFileSync(path.join(ledgerDir(root), INTEGRATION_LOCK), "utf8");
  assert.equal(JSON.parse(marker).pid, process.pid);
  assert.equal(createLedger(root, deps).acquireIntegration().status, "busy", "an uncertain transaction is never reopened automatically");
  assert.equal(fs.readFileSync(path.join(ledgerDir(root), INTEGRATION_LOCK), "utf8"), marker);
});

test("legacy schemaVersion-less records still read without silent drop", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  const legacy: Record<string, unknown> = { attemptKey: attemptKeyOf("legacy"), taskKey: taskKeyOf("t1"), vendor: "codex", state: "claimed", createdAt: 1000 };
  fs.writeFileSync(slot(root, "legacy"), JSON.stringify(legacy));
  const ledger = createLedger(root, deps);
  const read = ledger.read(attemptKeyOf("legacy"));
  assert.equal(read.status, "ok");
  if (read.status === "ok") {
    assert.equal(read.record.schemaVersion, undefined);
    assert.equal(read.record.authorizedPaths, undefined);
    assert.equal(read.record.processOwnerPid, undefined);
  }
  // A new claim identical under the normalized schema replays; the legacy record is never overwritten.
  assert.equal(ledger.claim(rec("legacy")).outcome, "replayed");
});

test("loadConfig branch: the ledger needs no config reader; claim/read beside ai-workflow.toon leaves it byte-identical and adds no legacy policy", (t) => {
  const root = fixture(t);
  const toon = path.join(root, "ai-workflow.toon");
  fs.writeFileSync(toon, orcaPolicyToonText(true));
  const before = fs.readFileSync(toon);
  const ledger = createLedger(root, deps);
  assert.equal(ledger.claim(rec("a1")).outcome, "claimed");
  assert.equal(ledger.read(attemptKeyOf("a1")).status, "ok");
  assert.deepEqual(fs.readFileSync(toon), before);
  assert.deepEqual(tree(path.join(root, ".project")).filter((entry) => !entry.startsWith("metrics")), [], "no policy or env file is created");
  assert.equal(fs.existsSync(path.join(root, "ai_workflow_env.json")), false);
});

test("authorizedPathsOverlap: equal files and directory prefixes overlap; siblings and look-alike prefixes do not", () => {
  assert.equal(authorizedPathsOverlap(["src/a.mts"], ["src/a.mts"]), true);
  assert.equal(authorizedPathsOverlap(["src/"], ["src/a.mts"]), true);
  assert.equal(authorizedPathsOverlap(["src/a.mts"], ["src/"]), true);
  assert.equal(authorizedPathsOverlap(["src/", "docs/"], ["docs/x.md"]), true);
  assert.equal(authorizedPathsOverlap(["src/a.mts"], ["src/b.mts"]), false);
  assert.equal(authorizedPathsOverlap(["src/"], ["srcs/a.mts"]), false);
  assert.equal(authorizedPathsOverlap(["src/a"], ["src/ab"]), false);
  assert.equal(authorizedPathsOverlap([], ["src/"]), false);
});

test("reserve refuses a live attempt of another task whose authorized paths overlap, and leaves the ledger unchanged", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const a = rec("first", { taskKey: taskKeyOf("t1"), authorizedPaths: ["src/"] });
  assert.equal(ledger.reserve(a, 4).outcome, "claimed");
  const clash = ledger.reserve(rec("second", { taskKey: taskKeyOf("t2"), authorizedPaths: ["src/b.mts"] }), 4);
  assert.deepEqual([clash.outcome, clash.outcome === "path-overlap" && clash.record.attemptKey], ["path-overlap", a.attemptKey]);
  assert.equal(ledger.read(attemptKeyOf("second")).status, "missing");
  assert.equal(ledger.reserve(rec("third", { taskKey: taskKeyOf("t3"), authorizedPaths: ["docs/"] }), 4).outcome, "claimed");
  assert.equal(ledger.update(a.attemptKey, { state: "launched", dispatchId: "d1" }).status, "ok");
  assert.equal(ledger.reserve(rec("fourth", { taskKey: taskKeyOf("t4"), authorizedPaths: ["src/c.mts"] }), 4).outcome, "path-overlap", "launched still blocks");
  assert.equal(ledger.update(a.attemptKey, { state: "completed", reportId: "r1" }).status, "ok");
  assert.equal(ledger.reserve(rec("fifth", { taskKey: taskKeyOf("t5"), authorizedPaths: ["src/d.mts"] }), 4).outcome, "claimed", "completed does not block");
});

test("optional launch metadata preserves schema version 1 and keeps vendor role pools out of records", () => {
  assert.equal(validateRecord(rec("a1", { requestId: "req_abc123", argsDigest: "a".repeat(64) })), true);
  assert.equal(validateRecord({ ...rec(), role: "builder" }), false);
  assert.equal(validateRecord(rec("a1", { vendor: "opencode2" })), false);
  assert.equal(SCHEMA_VERSION, 1);
});

test("captured old-shape record reads without launch metadata; an unknown key still corrupts it", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  // Captured verbatim from .project/metrics/orca-ledger/attempt-r4a-1.json on 2026-11-23,
  // before R4a edits; this is the real coordinator's launch of this worker (no schemaVersion).
  const oldShape = { attemptKey: "attempt:r4a-1", taskKey: "task:R4a", vendor: "codex", state: "launched", createdAt: 1795462605262,
    authorizedPaths: ["ai-framework/scripts/orca-ledger.mts", "ai-framework/scripts/orca-ledger.test.mts", "ai-framework/scripts/orca-reconcile.mts", "ai-framework/scripts/orca-reconcile.test.mts"], dispatchId: "ctx_54649d06cc70" };
  const file = slot(root, "r4a-1");
  const before = JSON.stringify(oldShape);
  fs.writeFileSync(file, before);
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.read(oldShape.attemptKey), { status: "ok", record: oldShape });
  assert.equal(fs.readFileSync(file), before);
  fs.writeFileSync(file, JSON.stringify({ ...oldShape, unknownLaunchField: "untrusted" }));
  assert.equal(ledger.read(oldShape.attemptKey).status, "corrupt");
  assert.equal(ledger.update(oldShape.attemptKey, { requestId: "req_abc123" }).status, "corrupt");
});

test("requestId rejects hostile values in claims, updates and disk records", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  ledger.claim(rec());
  const before = fs.readFileSync(slot(root, "a1"));
  const hostile: unknown[] = [undefined, null, 1234, {}, [], true, "", "abc", "x".repeat(81), "req abc", " req_abc", "req_abc ", "req_abc\n", "req_abc\r", "req_abc\t", "req_abc\0", "req_abc\x7f", "req_abc\x85", "req_éabc", "req/abc", "req.abc", "req_abc\u2028"];
  for (const requestId of hostile) {
    const record = { ...rec("hostile"), requestId } as LedgerRecord;
    assert.equal(validateRecord(record), false, JSON.stringify(requestId));
    assert.equal(ledger.claim(record).outcome, "invalid");
    assert.equal(ledger.update(attemptKeyOf("a1"), { requestId } as never).status, "invalid");
    if (requestId !== undefined) {
      fs.writeFileSync(slot(root, "hostile"), JSON.stringify(record));
      assert.equal(ledger.read(record.attemptKey).status, "corrupt");
    }
  }
  assert.equal(fs.readFileSync(slot(root, "a1")), before);
  for (const requestId of ["req_abc123", "Ab_-", "x".repeat(80)]) {
    assert.equal(validateRecord(rec("valid", { requestId })), true, requestId);
  }
});

test("argsDigest accepts only 64 lowercase hex characters on every input boundary", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  ledger.claim(rec());
  for (const argsDigest of [undefined, null, 1234, {}, "", "a".repeat(63), "a".repeat(65), "A".repeat(64), "g".repeat(64), "a".repeat(64) + "\n", " " + "a".repeat(63)]) {
    const record = { ...rec("digest"), argsDigest } as LedgerRecord;
    assert.equal(validateRecord(record), false);
    assert.equal(ledger.claim(record).outcome, "invalid");
    assert.equal(ledger.update(attemptKeyOf("a1"), { argsDigest } as never).status, "invalid");
    if (argsDigest !== undefined) {
      fs.writeFileSync(slot(root, "digest"), JSON.stringify(record));
      assert.equal(ledger.read(record.attemptKey).status, "corrupt");
    }
  }
});

test("launch metadata is persisted, replayed and set once, including across restarts", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const metadata = { requestId: "req_abc123", argsDigest: computeArgsDigest("brief", "codex", ["src/"], deps.crypto) };
  const claimed = rec("with-meta", metadata);
  assert.equal(ledger.claim(claimed).outcome, "claimed");
  const restarted = createLedger(root, deps);
  assert.deepEqual(restarted.read(claimed.attemptKey), { status: "ok", record: claimed });
  assert.equal(restarted.claim(claimed).outcome, "replayed");
  for (const field of ["requestId", "argsDigest"] as const) {
    const different = field === "requestId" ? "req_other" : "b".repeat(64);
    assert.equal(restarted.claim({ ...claimed, [field]: different }).outcome, "conflict");
    assert.equal(restarted.update(claimed.attemptKey, { [field]: different, state: "launched" }).status, "rejected");
    assert.deepEqual(restarted.read(claimed.attemptKey), { status: "ok", record: claimed });
  }
  assert.equal(restarted.update(claimed.attemptKey, metadata).status, "ok");
  ledger.claim(rec());
  assert.equal(ledger.update(attemptKeyOf("a1"), { requestId: metadata.requestId }).status, "ok");
  assert.equal(ledger.update(attemptKeyOf("a1"), { argsDigest: metadata.argsDigest, state: "launched" }).status, "ok");
  assert.equal(restarted.update(attemptKeyOf("a1"), metadata).status, "ok");
  assert.equal(restarted.update(attemptKeyOf("a1"), { requestId: "req_other" }).status, "rejected");
  assert.equal(restarted.update(attemptKeyOf("a1"), { argsDigest: "b".repeat(64) }).status, "rejected");
  assert.deepEqual(restarted.read(attemptKeyOf("a1")), { status: "ok", record: rec("a1", { ...metadata, state: "launched" }) });
});

test("computeArgsDigest binds each exact launch argument with unambiguous framing", () => {
  const paths = Object.freeze(["src/a.mts", "docs/"]);
  const digest = computeArgsDigest("brief", "codex", paths, deps.crypto);
  assert.match(digest, /^[0-9a-f]{64}$/);
  assert.equal(digest, deps.crypto.sha256Hex(JSON.stringify(["brief", "codex", paths])));
  assert.equal(computeArgsDigest("brief", "codex", [...paths], deps.crypto), digest);
  assert.notEqual(computeArgsDigest("other brief", "codex", paths, deps.crypto), digest);
  assert.notEqual(computeArgsDigest("brief", "opencode2", paths, deps.crypto), digest);
  assert.notEqual(computeArgsDigest("brief", "codex", ["src/b.mts", "docs/"], deps.crypto), digest);
  assert.notEqual(computeArgsDigest("brief", "codex", [...paths].reverse(), deps.crypto), digest);
  assert.notEqual(computeArgsDigest("ab", "c", paths, deps.crypto), computeArgsDigest("a", "bc", paths, deps.crypto));
  assert.notEqual(computeArgsDigest("brief", "codex", ["a", "b"], deps.crypto), computeArgsDigest("brief", "codex", ["a,b"], deps.crypto));
  assert.deepEqual(paths, ["src/a.mts", "docs/"]);
});

test("reserve overlap: settled and failed attempts never block, and a legacy record without authorizedPaths is ignored", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const settled = rec("old-settled", { taskKey: taskKeyOf("t1"), authorizedPaths: ["src/"] });
  assert.equal(ledger.reserve(settled, 9).outcome, "claimed");
  for (const patch of [{ state: "launched", dispatchId: "d" }, { state: "completed", reportId: "r" }, { state: "settled" }] as const) assert.equal(ledger.update(settled.attemptKey, patch).status, "ok");
  const failed = rec("old-failed", { taskKey: taskKeyOf("t2"), authorizedPaths: ["src/"] });
  assert.equal(ledger.reserve(failed, 9).outcome, "claimed");
  assert.equal(ledger.update(failed.attemptKey, { state: "failed" }).status, "ok");
  const legacy: LedgerRecord = { attemptKey: attemptKeyOf("legacy"), taskKey: taskKeyOf("t3"), vendor: "codex", state: "claimed", createdAt: 1790000000000 };
  fs.writeFileSync(path.join(ledgerDir(root), "attempt-legacy.json"), JSON.stringify(legacy));
  assert.equal(ledger.read(legacy.attemptKey).status, "ok");
  assert.equal(ledger.reserve(rec("fresh", { taskKey: taskKeyOf("t4"), authorizedPaths: ["src/a.mts"] }), 9).outcome, "claimed");
});

// ---- Run id and optimistic admission (orca-balanced-role-pools P2) ----

test("runId is validated at every input boundary and stored set-once at claim", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const badRunIds = ["run_", "run_abc12", `run_${"a".repeat(33)}`, "run_ABC123", "run_abc/def", "run_abc-123", 123, null, true];
  for (const runId of badRunIds) {
    assert.equal(validateRecord(rec("x", { runId } as never)), false, JSON.stringify(runId));
    assert.equal(ledger.claim(rec("x", { runId } as never)).outcome, "invalid", JSON.stringify(runId));
  }
  const good = rec("with-run", { runId: "run_abc123" });
  assert.deepEqual(ledger.claim(good), { outcome: "claimed", record: good });
  assert.equal(ledger.claim(good).outcome, "replayed");
  assert.equal(ledger.claim(rec("with-run", { runId: "run_def456" })).outcome, "conflict", "a different runId for the same attempt conflicts");
  assert.equal(ledger.update(good.attemptKey, { runId: "run_def456" } as never).status, "invalid", "patches can never mention runId");
});

test("records without a runId stay valid and replay with the normalized record", (t) => {
  const root = fixture(t);
  mkLedgerDir(root);
  const legacy: LedgerRecord = { attemptKey: attemptKeyOf("legacy"), taskKey: taskKeyOf("t1"), vendor: "codex", state: "claimed", createdAt: 1000 };
  fs.writeFileSync(slot(root, "legacy"), JSON.stringify(legacy));
  const ledger = createLedger(root, deps);
  assert.deepEqual(ledger.read(legacy.attemptKey), { status: "ok", record: legacy });
  assert.equal(ledger.claim(rec("legacy")).outcome, "replayed");
});

test("reserve runs admit inside the mutation lock on the same list and writes nothing on load-changed", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  const first = rec("first", { authorizedPaths: ["first.mjs"] });
  assert.equal(ledger.reserve(first, 2).outcome, "claimed");
  let seen: readonly LedgerRecord[] = [];
  const admit = (records: readonly LedgerRecord[]) => { seen = records; return false; };
  const second = rec("second", { taskKey: taskKeyOf("t2"), authorizedPaths: ["second.mjs"] });
  assert.deepEqual(ledger.reserve(second, 2, admit), { outcome: "load-changed" });
  assert.equal(ledger.read(second.attemptKey).status, "missing", "load-changed writes no record");
  assert.equal(seen.length, 1, "admit saw the same list as the overlap/capacity checks");
  assert.equal(seen[0].attemptKey, first.attemptKey);
});

test("mutant: dropping the admit callback from reserve claims instead of returning load-changed", async (t) => {
  const source = fs.readFileSync(path.join(import.meta.dirname, "orca-ledger.mts"), "utf8");
  const guard = 'if (admit && !admit(records)) return { outcome: "load-changed" };';
  assert.ok(source.includes(guard), "the guard under test is present in the source");
  const absoluteImports = source.replace(/from "(\.\/[^\"]+)"/g, (_match, relative: string) => `from "${new URL(relative, import.meta.url).href}"`);
  const mutated = absoluteImports.replace(guard, "");
  assert.notEqual(mutated, absoluteImports, "the mutant actually removes the guard");
  const mutant = await importMutant<typeof import("./orca-ledger.mts")>(mutated);
  const root = fixture(t);
  const ledger = mutant.createLedger(root, deps);
  assert.equal(ledger.reserve(rec("a", { authorizedPaths: ["a.mjs"] }), 2).outcome, "claimed");
  // The intact reserve returns "load-changed" here (see the test above); the mutant claims instead, which is what that test would catch.
  const outcome = ledger.reserve(rec("b", { taskKey: taskKeyOf("t2"), authorizedPaths: ["b.mjs"] }), 2, () => false);
  assert.equal(outcome.outcome, "claimed", "without the guard, admit is ignored and the second attempt is claimed");
});

test("mcpUnavailable is valid only on failed/settled, 1-8 unique server ids, set once by a failed patch", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  for (const bad of [[], ["Up"], ["a", "a"], ["-x"], ["x".repeat(65)], Array.from({ length: 9 }, (_, i) => `s${i}`), "gh" as never])
    assert.equal(validateRecord(rec("a1", { state: "failed", mcpUnavailable: bad as never })), false, JSON.stringify(bad));
  assert.equal(validateRecord(rec("a1", { state: "failed", mcpUnavailable: Array.from({ length: 8 }, (_, i) => `s${i}`) })), true);
  for (const state of ["claimed", "launched", "unknown-liveness"] as const) assert.equal(validateRecord(rec("a1", { state, mcpUnavailable: ["gh"] })), false, state);
  assert.equal(validateRecord(rec("a1", { state: "completed", reportId: "r", mcpUnavailable: ["gh"] })), false, "completed");
  assert.equal(ledger.claim(rec("a1", { mcpUnavailable: ["gh"] } as never)).outcome, "invalid");
  assert.equal(ledger.claim(rec("a1", { needs: ["gh", "db"] })).outcome, "claimed");
  assert.equal(ledger.update("attempt:a1", { mcpUnavailable: ["gh"] }).status, "rejected", "needs a failed state in the same patch");
  assert.equal(ledger.update("attempt:a1", { mcpUnavailable: [] }).status, "invalid", "a bad shape is invalid before any transition rule");
  assert.equal(ledger.update("attempt:a1", { state: "failed", mcpUnavailable: ["Bad"] }).status, "invalid");
  assert.equal(ledger.update("attempt:a1", { state: "failed", mcpUnavailable: ["gh", "db"] }).status, "ok");
  assert.equal(ledger.update("attempt:a1", { mcpUnavailable: ["gh"] }).status, "rejected", "once");
  assert.equal(ledger.update("attempt:a1", { state: "settled" }).status, "ok");
  assert.deepEqual((ledger.read("attempt:a1") as { record: LedgerRecord }).record.mcpUnavailable, ["gh", "db"], "settled keeps it");
  assert.equal(ledger.claim(rec("a2", { needs: ["gh"] })).outcome, "claimed");
  assert.equal(ledger.update("attempt:a2", { state: "launched", dispatchId: "d" }).status, "ok");
  assert.equal(ledger.update("attempt:a2", { state: "completed", reportId: "r", mcpUnavailable: ["gh"] }).status, "rejected", "not on completed");
});

test("needs is 1-8 unique server ids, set once at claim, never patched; mcpUnavailable must be a subset of it", (t) => {
  const ledger = createLedger(fixture(t), deps);
  for (const bad of [[], ["Up"], ["a", "a"], Array.from({ length: 9 }, (_, i) => `s${i}`), "gh" as never])
    assert.equal(validateRecord(rec("a1", { needs: bad as never })), false, JSON.stringify(bad));
  assert.equal(ledger.claim(rec("n1", { needs: ["docs", "db"] })).outcome, "claimed");
  assert.equal(ledger.update("attempt:n1", { needs: ["gh"] } as never).status, "invalid", "never patched");
  assert.equal(ledger.update("attempt:n1", { state: "failed", mcpUnavailable: ["docs", "gh"] }).status, "rejected", "gh was not needed");
  assert.equal(ledger.update("attempt:n1", { state: "failed", mcpUnavailable: ["db"] }).status, "ok");
  assert.deepEqual((ledger.read("attempt:n1") as { record: LedgerRecord }).record.needs, ["docs", "db"]);
  assert.equal(ledger.claim(rec("n2")).outcome, "claimed");
  assert.equal(ledger.update("attempt:n2", { state: "failed", mcpUnavailable: ["docs"] }).status, "rejected", "an attempt without needs records no unavailable server");
  assert.equal((ledger.read("attempt:n2") as { record: LedgerRecord }).record.state, "claimed");
});

test("runner accepts only coordinator, is set at claim and can never be patched", (t) => {
  const ledger = createLedger(fixture(t), deps);
  assert.equal(validateRecord(rec("a1", { runner: "worker" as never })), false);
  assert.equal(ledger.claim(rec("a1", { runner: "coordinator" })).outcome, "claimed");
  assert.equal(ledger.update("attempt:a1", { runner: "coordinator" } as never).status, "invalid");
  assert.equal(ledger.claim(rec("a2")).outcome, "claimed");
  assert.equal(ledger.update("attempt:a2", { runner: "coordinator" } as never).status, "invalid");
  assert.equal((ledger.read("attempt:a2") as { record: LedgerRecord }).record.runner, undefined);
});

test("a coordinator attempt goes claimed to settled (with reportId) or failed, never launched; a worker never claimed to settled", (t) => {
  const ledger = createLedger(fixture(t), deps);
  const make = (id: string, extra: Partial<LedgerRecord> = {}): void => { assert.equal(ledger.claim(rec(id, extra)).outcome, "claimed"); };
  make("c1", { runner: "coordinator" });
  for (const state of ["launched", "unknown-liveness"] as const) assert.equal(ledger.update("attempt:c1", { state }).status, "rejected", state);
  assert.equal(ledger.update("attempt:c1", { state: "completed", reportId: "r" }).status, "rejected");
  assert.equal(ledger.update("attempt:c1", { state: "settled" }).status, "rejected", "settling needs the report");
  assert.equal(ledger.update("attempt:c1", { state: "settled", reportId: "r1" }).status, "ok");
  make("c2", { runner: "coordinator" });
  assert.equal(ledger.update("attempt:c2", { state: "failed" }).status, "ok");
  make("w1");
  assert.equal(ledger.update("attempt:w1", { state: "settled", reportId: "r" }).status, "rejected");
  assert.equal(ledger.update("attempt:w1", { state: "settled" }).status, "rejected");
  assert.equal(ledger.update("attempt:w1", { state: "launched", dispatchId: "d" }).status, "ok");
  assert.equal(ledger.update("attempt:w1", { state: "settled" }).status, "ok", "a launched worker may still settle as before");
});

test("a live coordinator attempt owns its task and blocks overlapping paths but takes no worker slot", (t) => {
  const ledger = createLedger(fixture(t), deps);
  const coordinator = rec("c", { runner: "coordinator", authorizedPaths: ["src/"] });
  assert.equal(ledger.reserve(coordinator, 1).outcome, "claimed");
  assert.equal(ledger.reserve(rec("same", { authorizedPaths: ["x.mts"] }), 1).outcome, "task-owned");
  assert.equal(ledger.reserve(rec("clash", { taskKey: taskKeyOf("t2"), authorizedPaths: ["src/b.mts"] }), 1).outcome, "path-overlap");
  assert.equal(ledger.reserve(rec("w", { taskKey: taskKeyOf("t3"), authorizedPaths: ["docs/"] }), 1).outcome, "claimed", "capacity 1 is still free for a worker");
  assert.equal(ledger.reserve(rec("w2", { taskKey: taskKeyOf("t4"), authorizedPaths: ["lib/"] }), 1).outcome, "at-capacity", "the worker does count");
});

test("ownership, liveness and capacity predicates agree with reserve for every state", () => {
  const owning: readonly string[] = ["claimed", "launched", "unknown-liveness", "completed"];
  const live: readonly string[] = ["claimed", "launched", "unknown-liveness"];
  for (const state of STATES) {
    const extra: Partial<LedgerRecord> = state === "completed" ? { reportId: "r" } : {};
    const worker = rec("a1", { state, ...extra });
    assert.equal(ownsTask(worker), owning.includes(state), state);
    assert.equal(isLiveAttempt(worker), live.includes(state), state);
    assert.equal(countsTowardCapacity(worker), live.includes(state), state);
    assert.equal(countsTowardCapacity({ ...worker, runner: "coordinator" }), false, `coordinator ${state}`);
    assert.equal(isLiveAttempt({ ...worker, runner: "coordinator" }), live.includes(state), `coordinator ${state}`);
  }
  assert.equal(ownsTask(rec("a1", { state: "failed", processOwnerPid: 42 })), true, "an unconfirmed child owns");
});

test("records without runner, needs or mcpUnavailable read unchanged and serialize without the new keys", (t) => {
  const root = fixture(t);
  const ledger = createLedger(root, deps);
  assert.equal(ledger.claim(rec("old")).outcome, "claimed");
  assert.equal(Object.keys(JSON.parse(fs.readFileSync(slot(root, "old"), "utf8"))).some((key) => ["runner", "needs", "mcpUnavailable"].includes(key)), false);
  assert.deepEqual(ledger.read("attempt:old"), { status: "ok", record: rec("old") });
  assert.equal(ledger.update("attempt:old", { state: "failed" }).status, "ok");
  assert.equal((ledger.read("attempt:old") as { record: LedgerRecord }).record.schemaVersion, SCHEMA_VERSION);
});

/** Imports mutated module source on Bun and Node alike: written as a temporary .mts (Node strips types natively). */
async function importMutant<T>(source: string): Promise<T> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "orca-mutant-"));
  const file = path.join(dir, `mutant-${Math.random().toString(36).slice(2)}.mts`);
  fs.writeFileSync(file, source);
  try { return await import(new URL(`file://${file}`).href) as T; } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
