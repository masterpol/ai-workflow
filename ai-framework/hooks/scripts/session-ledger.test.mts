import assert from "node:assert/strict";
import { test } from "node:test";

import { createTestDeps, tempFixture } from "../../scripts/runtime/test-helpers.mts";
import { LEDGER_FILE, LEDGER_MAX_BYTES, appendLedgerRow, readSessionLedger, recordSessionActivity } from "./session-ledger.mts";

import type { TestContext } from "node:test";
import type { LedgerRow } from "./session-ledger.mts";

const T0 = "2026-10-20T12:00:00.000Z", T1 = "2026-10-20T12:01:00.000Z", T2 = "2026-10-20T12:02:00.000Z";
const row = (fields: Partial<LedgerRow> = {}): LedgerRow =>
  ({ schema: 1, vendor: "claude", sessionId: "sess-One_1", pitch: "pitch-a", phase: "build", scope: "S4", start: T0, end: T0, ...fields });
function fixture(t: TestContext) {
  const deps = createTestDeps(), root = tempFixture(deps, { ".project/pitches/pitch-a/pitch.md": "# P\n" });
  t.after(() => deps.fs.rmSync(root, { recursive: true, force: true }));
  const file = deps.path.join(deps.fs.realpathSync(root), ".project/metrics", LEDGER_FILE);
  return { deps, root, file, text: () => deps.fs.readFileSync(file) };
}

test("appends raw ids with context and folds consecutive rows of one context into one span", t => {
  const h = fixture(t);
  assert.equal(appendLedgerRow(row(), h.root, h.deps), true);
  assert.equal(appendLedgerRow(row({ start: T1, end: T1 }), h.root, h.deps), true);
  assert.equal(appendLedgerRow(row({ scope: "S5", start: T2, end: T2 }), h.root, h.deps), true);
  assert.equal(appendLedgerRow(row({ vendor: "opencode", sessionId: "oc_1" }), h.root, h.deps), true);
  assert.equal(h.text().trim().split("\n").length, 4);
  assert.match(h.text(), /"sessionId":"sess-One_1"/);
  const spans = readSessionLedger(h.root, h.deps);
  assert.deepEqual(spans, [row({ start: T0, end: T1 }), row({ scope: "S5", start: T2, end: T2 }), row({ vendor: "opencode", sessionId: "oc_1" })]);
});

test("is append-only: earlier bytes are never rewritten", t => {
  const h = fixture(t);
  appendLedgerRow(row(), h.root, h.deps);
  const before = h.text();
  appendLedgerRow(row({ end: T1, start: T1 }), h.root, h.deps);
  assert.ok(h.text().startsWith(before));
});

test("allow-lists ids and labels: invalid rows are never written", t => {
  const h = fixture(t);
  const bad: Partial<LedgerRow>[] = [{ sessionId: "has space" }, { sessionId: "a/b" }, { sessionId: "" }, { sessionId: "x".repeat(97) },
    { sessionId: "../etc" }, { sessionId: "a\nb" }, { pitch: "Bad Pitch" }, { phase: "BUILD" }, { scope: "scope1" }, { start: "yesterday" },
    { vendor: "codex" as never }, { end: "2026-10-19T00:00:00.000Z" }];
  for (const fields of bad) assert.equal(appendLedgerRow(row(fields), h.root, h.deps), false, JSON.stringify(fields));
  assert.equal(h.deps.fs.existsSync(h.file), false);
  assert.equal(appendLedgerRow(row({ sessionId: "x".repeat(96), pitch: "(unattributed)", scope: "(none)" }), h.root, h.deps), true);
});

test("creates the file mode 0600 and tightens a wider existing mode", t => {
  const h = fixture(t);
  appendLedgerRow(row(), h.root, h.deps);
  assert.equal(h.deps.fs.statSync(h.file).mode & 0o777, 0o600);
  h.deps.fs.chmodSync(h.file, 0o644);
  appendLedgerRow(row({ start: T1, end: T1 }), h.root, h.deps);
  assert.equal(h.deps.fs.statSync(h.file).mode & 0o777, 0o600);
});

test("refuses to write or read through a symlink", t => {
  const h = fixture(t);
  const target = h.deps.path.join(h.root, "elsewhere.txt");
  h.deps.fs.mkdirSync(h.deps.path.dirname(h.file), { recursive: true });
  h.deps.fs.writeFileSync(target, "KEEP\n" + JSON.stringify(row()) + "\n");
  h.deps.fs.symlinkSync(target, h.file);
  assert.equal(appendLedgerRow(row(), h.root, h.deps), false);
  assert.equal(h.deps.fs.readFileSync(target).split("\n").length, 3);
  assert.deepEqual(readSessionLedger(h.root, h.deps), []);
  h.deps.fs.unlinkSync(h.file);
  h.deps.fs.symlinkSync(target, `${h.file}.1`);
  assert.equal(appendLedgerRow(row(), h.root, h.deps), false);
});

test("rotates to a single .1 over the cap, replacing the older .1", t => {
  const h = fixture(t);
  const big = row({ sessionId: "s".repeat(96) });
  const perLine = JSON.stringify(big).length + 1, need = Math.floor(LEDGER_MAX_BYTES / perLine) + 3;
  for (let i = 0; i < need; i++) assert.equal(appendLedgerRow(big, h.root, h.deps), true);
  assert.ok(h.deps.fs.existsSync(`${h.file}.1`));
  assert.ok(h.deps.fs.statSync(h.file).size <= LEDGER_MAX_BYTES);
  assert.ok(h.deps.fs.statSync(`${h.file}.1`).size <= LEDGER_MAX_BYTES);
  h.deps.fs.writeFileSync(`${h.file}.1`, "OLD\n");
  h.deps.fs.writeFileSync(h.file, "x".repeat(LEDGER_MAX_BYTES));
  appendLedgerRow(row(), h.root, h.deps);
  assert.equal(h.deps.fs.readFileSync(`${h.file}.1`), "x".repeat(LEDGER_MAX_BYTES));
  assert.equal(h.deps.fs.readdirSync(h.deps.path.dirname(h.file)).filter(n => n.startsWith(LEDGER_FILE)).length, 2);
  assert.equal(h.text().trim().split("\n").length, 1);
});

test("reader skips malformed, oversized and invalid lines without throwing", t => {
  const h = fixture(t);
  h.deps.fs.mkdirSync(h.deps.path.dirname(h.file), { recursive: true });
  const lines = ["{", "null", "[]", JSON.stringify({ ...row(), sessionId: "bad id" }), JSON.stringify({ ...row(), extra: 1, prompt: "SECRET" }),
    JSON.stringify({ ...row(), pad: "x".repeat(2000) }), "", JSON.stringify(row({ start: T1, end: T1 }))];
  h.deps.fs.writeFileSync(h.file, lines.join("\n") + "\n");
  const spans = readSessionLedger(h.root, h.deps);
  assert.equal(spans.length, 1);
  assert.equal(spans[0].start, T0); assert.equal(spans[0].end, T1);
  assert.doesNotMatch(JSON.stringify(spans), /SECRET/);
});

test("reads a large hostile file linearly", t => {
  const h = fixture(t);
  h.deps.fs.mkdirSync(h.deps.path.dirname(h.file), { recursive: true });
  h.deps.fs.writeFileSync(h.file, "a".repeat(LEDGER_MAX_BYTES * 3));
  const started = Date.now();
  assert.deepEqual(readSessionLedger(h.root, h.deps), []);
  assert.ok(Date.now() - started < 2000);
});

test("recordSessionActivity: phase start opens a span, finishes extend it, unknown sessions write nothing", t => {
  const h = fixture(t);
  const ev = (kind: string, at: string, extra: object = {}) => ({ vendor: "claude", sessionId: "sess-1", occurredAt: at, kind, ...extra });
  recordSessionActivity([ev("agent.finished", T0), ev("session.started", T0), ev("agent.started", T0)], h.root, h.deps);
  assert.equal(h.deps.fs.existsSync(h.file), false);
  recordSessionActivity([ev("phase.started", T0, { pitch: "pitch-a", phase: "build", scope: "S4" })], h.root, h.deps);
  recordSessionActivity([ev("agent.finished", T1)], h.root, h.deps);
  recordSessionActivity([ev("phase.started", T2, { pitch: "pitch-a", phase: "audit", scope: "(none)" }), ev("phase.finished", T2)], h.root, h.deps);
  recordSessionActivity([ev("phase.started", T2, { pitch: "BAD PITCH", phase: "build", scope: "S1" })], h.root, h.deps);
  const spans = readSessionLedger(h.root, h.deps).map(s => [s.sessionId, s.phase, s.scope, s.start, s.end]);
  assert.deepEqual(spans, [["sess-1", "build", "S4", T0, T1], ["sess-1", "audit", "(none)", T2, T2]]);
});

test("audit: a link swapped in between the check and the open, or a hard link, is never written or re-moded", { skip: process.platform === "win32" }, t => {
  const h = fixture(t);
  assert.equal(appendLedgerRow(row(), h.root, h.deps), true);
  const victim = h.deps.path.join(h.root, "victim.txt");
  h.deps.fs.writeFileSync(victim, "KEEP\n");
  h.deps.fs.chmodSync(victim, 0o644);
  // The open itself races: the ledger is replaced by a link after appendLedgerRow's lstat.
  const racing = { ...h.deps, fs: { ...h.deps.fs, openSync: ((target: string, flags: string | number, mode?: number) => {
    if (target === h.file) { h.deps.fs.unlinkSync(h.file); h.deps.fs.symlinkSync(victim, h.file); }
    return h.deps.fs.openSync(target, flags, mode);
  }) as typeof h.deps.fs.openSync } };
  assert.equal(appendLedgerRow(row({ end: T1 }), h.root, racing), false);
  assert.equal(h.deps.fs.readFileSync(victim), "KEEP\n");
  assert.equal(h.deps.fs.statSync(victim).mode & 0o777, 0o644);
  // A hard link to another file is refused too.
  h.deps.fs.unlinkSync(h.file);
  h.deps.fs.linkSync(victim, h.file);
  assert.equal(appendLedgerRow(row({ end: T2 }), h.root, h.deps), false);
  assert.equal(h.deps.fs.readFileSync(victim), "KEEP\n");
});
