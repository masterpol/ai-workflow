/*
 * Session ledger: which RAW vendor session id worked on which pitch, phase and scope, and when.
 *
 * workflow-usage keeps only hashed session ids, so a vendor-side usage report keyed by the raw id (ccusage) cannot
 * be joined to a pitch from it. This file keeps the raw id next to the workflow context so a report can join on the
 * exact (vendor, session id) and on nothing else (no time-window guess).
 *
 * Storage choice: APPEND-ONLY "touch" rows, never rewritten. Every row is one observation of a session in a context:
 *   {"schema":1,"vendor","sessionId","pitch","phase","scope","start","end"}   (start and end are ISO instants)
 * A phase start appends a row with start === end. A later turn end or segment close in the same session repeats the
 * session's last known context with its own instant. `readSessionLedger` folds consecutive rows of one
 * (vendor, sessionId) that share pitch, phase and scope into one span (start = earliest, end = latest); a change of
 * context begins a new span. Hooks run as separate short processes, so nothing is held open and nothing is updated.
 *
 * Safety: the file is `.project/metrics/session-ledger.jsonl` (the directory is Git-ignored), mode 0600, never
 * written through a symlink, bounded (over MAX_BYTES the file moves to a single `.1`, replacing any older `.1`).
 * Only allow-listed ids, labels and instants are written; no prompt, response, path or argument text ever is.
 * Every function here swallows failure: an observational hook must never block or print.
 * Codex rows stay (unattributed) in the report until a Codex capture hook exists (Codex is not captured today).
 */

import { metricsDirectory } from "../../scripts/workflow-metrics-state.mts";

import type { RuntimeDeps } from "../../scripts/runtime/types.mts";

export const LEDGER_FILE = "session-ledger.jsonl";
export const LEDGER_MAX_BYTES = 1024 * 1024;
const MAX_LINE = 1024;
const VENDORS = ["claude", "opencode"] as const;

export interface LedgerRow {
  schema: 1;
  vendor: "claude" | "opencode";
  sessionId: string;
  pitch: string;
  phase: string;
  scope: string;
  start: string;
  end: string;
}
/** One folded span: consecutive rows of a session with the same context. */
export type LedgerSpan = LedgerRow;
/** The subset of a capture event the ledger needs (structural, so this module never imports the capture module). */
export interface LedgerEvent {
  vendor: string;
  sessionId: string;
  occurredAt: string;
  kind: string;
  pitch?: string;
  phase?: string;
  scope?: string;
}

const text = (v: unknown, max: number): v is string => typeof v === "string" && v.length > 0 && v.length <= max;
// Anchored and linear: no nested quantifiers, length checked first.
const exact = (v: unknown, max: number, pattern: RegExp): v is string => text(v, max) && pattern.test(v);
export const validId = (v: unknown): v is string => exact(v, 96, /^[A-Za-z0-9_-]+$/);
const validPitch = (v: unknown): v is string => exact(v, 80, /^(?:[a-z0-9][a-z0-9-]*|\(unattributed\))$/);
const validPhase = (v: unknown): v is string => exact(v, 24, /^[a-z][a-z-]*$/);
const validScope = (v: unknown): v is string => exact(v, 8, /^(?:S\d{1,3}|\(none\))$/);
const validInstant = (v: unknown): v is string => {
  if (!exact(v, 24, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/)) return false;
  const ms = Date.parse(v);
  return Number.isFinite(ms) && new Date(ms).toISOString() === v;
};
const isVendor = (v: unknown): v is LedgerRow["vendor"] => (VENDORS as readonly unknown[]).includes(v);

/** Strict re-validation of a parsed line; returns a fresh object holding only the allow-listed fields. */
function parseRow(value: unknown): LedgerRow | null {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return null;
  const r = value as Record<string, unknown>;
  if (r.schema !== 1 || !isVendor(r.vendor) || !validId(r.sessionId) || !validPitch(r.pitch) || !validPhase(r.phase) ||
    !validScope(r.scope) || !validInstant(r.start) || !validInstant(r.end) || r.end < r.start) return null;
  return { schema: 1, vendor: r.vendor, sessionId: r.sessionId, pitch: r.pitch, phase: r.phase, scope: r.scope, start: r.start, end: r.end };
}

function code(error: unknown): string | undefined {
  const c = (error as { code?: unknown } | null)?.code;
  return typeof c === "string" ? c : undefined;
}
function lstatOrNull(file: string, deps: RuntimeDeps) {
  try { return deps.fs.lstatSync(file); } catch (error) { if (code(error) === "ENOENT") return null; throw error; }
}

/**
 * Appends one validated row. Returns false (and writes nothing) for any invalid field, an unsafe path or any failure.
 * Never throws.
 */
export function appendLedgerRow(row: LedgerRow, root: string, deps: RuntimeDeps): boolean {
  try {
    const checked = parseRow(row);
    if (checked === null) return false;
    const line = `${JSON.stringify(checked)}\n`;
    const directory = metricsDirectory(root, true, deps);
    if (directory === null) return false;
    const file = deps.path.join(directory, LEDGER_FILE), old = `${file}.1`;
    const stat = lstatOrNull(file, deps);
    if (stat && (stat.isSymbolicLink() || !stat.isFile())) return false;
    const oldStat = lstatOrNull(old, deps);
    if (oldStat && (oldStat.isSymbolicLink() || !oldStat.isFile())) return false;
    // Rotate before the write that would cross the cap; rename replaces the old `.1` itself, never a link target.
    const rotate = stat !== null && stat.size + line.length > LEDGER_MAX_BYTES;
    if (rotate) deps.fs.renameSync(file, old);
    const fd = deps.fs.openSync(file, "a", 0o600);
    try {
      // The open follows a link swapped in after the lstat, so the opened file itself is checked before the mode
      // change and the write: a regular file with one name, and the same file the lstat saw when it existed.
      const opened = deps.fs.fstatSync(fd);
      if (!opened.isFile() || opened.nlink !== 1) return false;
      if (stat && !rotate && (opened.dev !== stat.dev || opened.ino !== stat.ino)) return false;
      deps.fs.fchmodSync(fd, 0o600);
      deps.fs.writeSync(fd, line);
    } finally { deps.fs.closeSync(fd); }
    return true;
  } catch { return false; }
}

/** Reads at most the last `max` bytes of a regular, non-symlink file, dropping a leading partial line. */
function readBounded(file: string, deps: RuntimeDeps, max: number): string {
  const stat = lstatOrNull(file, deps);
  if (!stat || stat.isSymbolicLink() || !stat.isFile()) return "";
  const length = Math.min(stat.size, max), buffer = new Uint8Array(length);
  const c = deps.fs.constants;
  const fd = deps.fs.openSync(file, (c.O_RDONLY ?? 0) | (c.O_NOFOLLOW ?? 0));
  try {
    const position = stat.size - length;
    let got = 0;
    while (got < length) {
      const n = deps.fs.readSync(fd, buffer, got, length - got, position + got);
      if (n <= 0) break;
      got += n;
    }
    const decoded = new TextDecoder().decode(buffer.subarray(0, got));
    if (position === 0) return decoded;
    const cut = decoded.indexOf("\n");
    return cut < 0 ? "" : decoded.slice(cut + 1);
  } finally { deps.fs.closeSync(fd); }
}

function rowsOf(content: string): LedgerRow[] {
  const rows: LedgerRow[] = [];
  let from = 0;
  while (from < content.length) {
    let to = content.indexOf("\n", from);
    if (to < 0) to = content.length;
    if (to - from > 0 && to - from <= MAX_LINE) {
      try {
        const row = parseRow(JSON.parse(content.slice(from, to)));
        if (row) rows.push(row);
      } catch { /* malformed line: skipped */ }
    }
    from = to + 1;
  }
  return rows;
}

/**
 * Folds the ledger (rotated `.1` first, then the live file) into spans, in file order. Consecutive rows of one
 * (vendor, sessionId) with equal pitch, phase and scope merge; anything else starts a new span. Never throws;
 * a missing, unsafe or unreadable file yields no rows.
 */
export function readSessionLedger(root: string, deps: RuntimeDeps): LedgerSpan[] {
  try {
    const directory = metricsDirectory(root, false, deps);
    if (directory === null) return [];
    const file = deps.path.join(directory, LEDGER_FILE);
    const rows = [...rowsOf(readBounded(`${file}.1`, deps, LEDGER_MAX_BYTES * 2)), ...rowsOf(readBounded(file, deps, LEDGER_MAX_BYTES * 2))];
    const spans: LedgerSpan[] = [];
    const last = new Map<string, LedgerSpan>();
    for (const row of rows) {
      const key = `${row.vendor}\u0000${row.sessionId}`, prev = last.get(key);
      if (prev && prev.pitch === row.pitch && prev.phase === row.phase && prev.scope === row.scope) {
        if (row.start < prev.start) prev.start = row.start;
        if (row.end > prev.end) prev.end = row.end;
      } else {
        const span = { ...row };
        spans.push(span);
        last.set(key, span);
      }
    }
    return spans;
  } catch { return []; }
}

/** The session's most recent span, or null. */
export function lastContext(spans: readonly LedgerSpan[], vendor: string, sessionId: string): LedgerSpan | null {
  for (let i = spans.length - 1; i >= 0; i--) if (spans[i].vendor === vendor && spans[i].sessionId === sessionId) return spans[i];
  return null;
}

/**
 * Turns capture events into ledger rows. A phase start records its own context at its instant; a turn or segment
 * finish extends the session's last known context (read from the ledger) to the finish instant. Events of a session
 * with no known context and every other kind write nothing.
 */
export function recordSessionActivity(events: readonly LedgerEvent[], root: string, deps: RuntimeDeps): void {
  try {
    let spans: LedgerSpan[] | undefined;
    for (const event of events) {
      if (!isVendor(event.vendor) || !validId(event.sessionId) || !validInstant(event.occurredAt)) continue;
      let context: { pitch: string; phase: string; scope: string } | null = null;
      if (event.kind === "phase.started") {
        if (validPitch(event.pitch) && validPhase(event.phase) && validScope(event.scope)) context = { pitch: event.pitch, phase: event.phase, scope: event.scope };
      } else if (event.kind === "agent.finished" || event.kind === "phase.finished") {
        spans = readSessionLedger(root, deps);
        context = lastContext(spans, event.vendor, event.sessionId);
      }
      if (context === null) continue;
      appendLedgerRow({ schema: 1, vendor: event.vendor, sessionId: event.sessionId, pitch: context.pitch, phase: context.phase,
        scope: context.scope, start: event.occurredAt, end: event.occurredAt }, root, deps);
    }
  } catch { /* observational: never block or print */ }
}
