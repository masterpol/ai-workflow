import { SERVER_NAME } from "./mcp-vendors.mts";
import { VENDORS } from "./orca-policy.mts";
import type { RuntimeDeps, StatLike } from "./runtime/types.mts";

/**
 * Ownership ledger for supervised Orca worker attempts. One JSON file per attempt under
 * `<root>/.project/metrics/orca-ledger/` (Git-ignored local data). The ledger answers "does this attempt already
 * have an owner", so a read outcome must never collapse: `missing` (nothing there), `refused` (a symlink,
 * FIFO, non-regular or oversize entry), `corrupt` (unparseable or wrong shape) and `ok` are four distinct results,
 * and no writer ever treats `refused` or `corrupt` as `missing`.
 */

export const LEDGER_DIR_PARTS: readonly string[] = Object.freeze([".project", "metrics", "orca-ledger"]);
export const MAX_RECORD_BYTES = 64 * 1024;
/** On-disk schema version for ledger records. Absent/missing means version 1 (legacy). */
export const SCHEMA_VERSION = 1;
export const ATTEMPT_PREFIX = "attempt:";
export const TASK_PREFIX = "task:";
export const STATES = Object.freeze(["claimed", "launched", "unknown-liveness", "completed", "failed", "settled"] as const);
export type LedgerState = (typeof STATES)[number];

export interface LedgerRecord {
  attemptKey: string;
  taskKey: string;
  vendor: string;
  state: LedgerState;
  createdAt: number;
  /** On-disk schema version; absent means version 1 (legacy). */
  schemaVersion?: number;
  /** Immutable coordinator authority: exact repo-relative files or prefixes ending in `/`. Absent only on legacy records. */
  authorizedPaths?: readonly string[];
  /** An unconfirmed local child lifetime blocks reconciliation until its owner is manually reconciled. */
  processOwnerPid?: number;
  dispatchId?: string;
  /** Immutable Orca request identity, when known. */
  requestId?: string;
  /** SHA-256 binding the brief, agent id and exact authorized-path arguments. */
  argsDigest?: string;
  /** Present once a worker's authoritative report completed the attempt. */
  reportId?: string;
  /** The Run this claim belongs to. Set once at claim; a patch can never change it. */
  runId?: string;
  /** Set once at claim, never patched: the coordinator itself ran this attempt (MCP fallback). Absent means an Orca worker. */
  runner?: "coordinator";
  /** Servers the worker reported unreachable (1-8 ids, no duplicates), a subset of `needs`. Only a `failed` patch sets it, once. */
  mcpUnavailable?: readonly string[];
  /** The MCP server ids the dispatch needed (1-8 ids). Set once at claim, never patched; absent on a scope without needs. */
  needs?: readonly string[];
}
export interface LedgerPatch { state?: LedgerState; dispatchId?: string; requestId?: string; argsDigest?: string; reportId?: string; processOwnerPid?: number; mcpUnavailable?: readonly string[] }

/** The claiming transaction's task-owned set (`reserve`): everything but failed/settled, plus any unconfirmed child. */
export const ownsTask = (record: LedgerRecord): boolean => record.processOwnerPid !== undefined || ["claimed", "launched", "unknown-liveness", "completed"].includes(record.state);
/** A live attempt: it can still write, so it counts for path overlap. */
export const isLiveAttempt = (record: LedgerRecord): boolean => record.processOwnerPid !== undefined || ["claimed", "launched", "unknown-liveness"].includes(record.state);
/** Only a live Orca worker uses a `maxConcurrentWorkers` slot; a coordinator attempt is not a worker. */
export const countsTowardCapacity = (record: LedgerRecord): boolean => isLiveAttempt(record) && record.runner !== "coordinator";

export type ReadResult =
  | { status: "missing" | "refused" | "corrupt" }
  | { status: "ok"; record: LedgerRecord };
export type ClaimResult =
  | { outcome: "claimed" | "replayed"; record: LedgerRecord }
  | { outcome: "conflict"; record: LedgerRecord }
  | { outcome: "refused" | "corrupt" | "invalid" | "failed" | "busy" };
export type ReserveResult = ClaimResult
  | { outcome: "task-owned" | "path-overlap"; record: LedgerRecord }
  | { outcome: "at-capacity" | "load-changed" };
export type UpdateResult =
  | { status: "ok"; record: LedgerRecord }
  | { status: "missing" | "refused" | "corrupt" | "invalid" | "rejected" | "busy" };
export type ListResult =
  | { status: "ok"; entries: Array<{ attemptKey: string; result: ReadResult }> }
  | { status: "missing" | "refused"; entries: [] };

export type LedgerLease =
  | { status: "acquired"; release(): void; retain(): void }
  | { status: "missing" | "refused" | "busy" };

export interface Ledger {
  /** One checkout-wide reconciliation from admission through rollback/settlement. Retain when child cleanup is unconfirmed. */
  acquireIntegration(): LedgerLease;
  /** Reads one attempt. Takes the prefixed key (`attempt:<id>`). */
  read(attemptKey: string): ReadResult;
  /** Atomic exclusive create. Identical replay returns the existing record; a different record for the same key is `conflict`. */
  claim(record: LedgerRecord): ClaimResult;
  /** Launch admission: atomically check task ownership/capacity and create the claim. Use this for every dispatch. */
  reserve(record: LedgerRecord, maxConcurrentWorkers: number, admit?: (records: readonly LedgerRecord[]) => boolean): ReserveResult;
  /** Applies a patch along an allowed transition. Never touches a refused, corrupt or missing slot. */
  update(attemptKey: string, patch: LedgerPatch): UpdateResult;
  /** Reads every slot; refused and corrupt slots are listed as such, never skipped. */
  list(): ListResult;
}

/** Strict allow-list grammar for the identifier part of a key: it becomes a file name. */
const ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
const FILE = /^attempt-([A-Za-z0-9][A-Za-z0-9._-]{0,63})\.json$/;
const TRANSITIONS: Readonly<Record<LedgerState, readonly LedgerState[]>> = Object.freeze({
  claimed: ["launched", "unknown-liveness", "failed"],
  launched: ["unknown-liveness", "completed", "failed", "settled"],
  "unknown-liveness": ["launched", "completed", "failed", "settled"],
  completed: ["settled"],
  failed: ["settled"],
  settled: [],
});
/** A coordinator attempt never launches: it goes claimed to settled (with its report) or to failed. */
const COORDINATOR_FROM_CLAIMED: readonly LedgerState[] = ["settled", "failed"];
const RECORD_KEYS = ["attemptKey", "taskKey", "vendor", "state", "createdAt", "schemaVersion", "authorizedPaths", "processOwnerPid", "dispatchId", "requestId", "argsDigest", "reportId", "runId", "runner", "mcpUnavailable", "needs"];
const PATCH_KEYS = ["state", "dispatchId", "requestId", "argsDigest", "reportId", "processOwnerPid", "mcpUnavailable"];
/** 1-8 distinct server ids under the server-name grammar: the one bound for `needs`, `mcpUnavailable` and the CLI's `needs` input. */
export const validServerIds = (value: unknown): value is string[] => Array.isArray(value) && value.length >= 1 && value.length <= 8
  && new Set(value).size === value.length && value.every((id) => typeof id === "string" && SERVER_NAME.test(id));

const validRequestId = (value: unknown): value is string => typeof value === "string"
  && value.length >= 4 && value.length <= 80 && !/[^A-Za-z0-9_-]/.test(value);
const validArgsDigest = (value: unknown): value is string => typeof value === "string"
  && value.length === 64 && !/[^0-9a-f]/.test(value);
/** The one grammar for a Run id: the ledger, dispatch and the run CLI all import it. */
export const RUN_ID_PATTERN = /^run_[a-z0-9]{6,32}$/;
const RUN_ID = RUN_ID_PATTERN;

/** Pure with the runtime SHA-256 primitive supplied; JSON framing preserves boundaries and path order. */
export function computeArgsDigest(brief: string, agentId: string, authorizedPaths: readonly string[], crypto: Pick<RuntimeDeps["crypto"], "sha256Hex">): string {
  return crypto.sha256Hex(JSON.stringify([brief, agentId, authorizedPaths]));
}

const validId = (id: unknown): id is string => typeof id === "string" && ID.test(id) && !id.includes("..");
export const attemptKeyOf = (id: string): string => ATTEMPT_PREFIX + id;
export const taskKeyOf = (id: string): string => TASK_PREFIX + id;
/** The identifier after a fixed prefix, or undefined when the key is not `<prefix><valid id>`. */
export function idOf(key: unknown, prefix: string): string | undefined {
  if (typeof key !== "string" || !key.startsWith(prefix)) return undefined;
  const id = key.slice(prefix.length);
  return validId(id) ? id : undefined;
}
const fileFor = (id: string): string => `attempt-${id}.json`;
const errorCode = (error: unknown): unknown => (error !== null && typeof error === "object" ? (error as { code?: unknown }).code : undefined);
const isPlain = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === "object" && !Array.isArray(value)
  && [Object.prototype, null].includes(Object.getPrototypeOf(value));

/** No globs, aliases, traversal or platform-dependent separators. A directory needs its trailing slash. */
export function validAuthorizedPaths(value: unknown): value is readonly string[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > 128) return false;
  if (new Set(value).size !== value.length) return false;
  let length = 0;
  for (const entry of value) {
    if (typeof entry !== "string" || entry.length === 0 || entry.length > 2048 || entry.normalize("NFC") !== entry) return false;
    length += entry.length;
    if (length > 16384 || /[\\:*?"<>|\u0000-\u001f\u007f-\u009f]/.test(entry)) return false;
    const parts = (entry.endsWith("/") ? entry.slice(0, -1) : entry).split("/");
    if (parts.some((part) => !part || part === "." || part === ".." || /[ .]$/.test(part)
      || part.toLowerCase() === ".git" || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(part))) return false;
  }
  return true;
}

/** Two authorized-path lists overlap when any entry equals, or sits under, an entry of the other (directory prefixes end `/`). */
export function authorizedPathsOverlap(a: readonly string[], b: readonly string[]): boolean {
  const covers = (outer: string, inner: string): boolean => outer === inner || (outer.endsWith("/") && inner.startsWith(outer));
  return a.some((left) => b.some((right) => covers(left, right) || covers(right, left)));
}

export function pathAuthorized(file: string, authorizedPaths: readonly string[]): boolean {
  return validAuthorizedPaths([file]) && !file.endsWith("/")
    && authorizedPaths.some((entry) => entry.endsWith("/") ? file.startsWith(entry) : file === entry);
}

/** Retained after a crash: inspect this owner and all attempt records before manual removal. Never steal by age/PID. */
export const MUTATION_LOCK = ".mutation-lock";
export const INTEGRATION_LOCK = ".integration-lock";

/** Shape check shared by read and claim. A record that fails it is `corrupt` on disk and `invalid` as input. */
export function validateRecord(value: unknown): value is LedgerRecord {
  if (!isPlain(value) || !Object.keys(value).every((key) => RECORD_KEYS.includes(key))) return false;
  if (idOf(value.attemptKey, ATTEMPT_PREFIX) === undefined || idOf(value.taskKey, TASK_PREFIX) === undefined) return false;
  if (!VENDORS.includes(value.vendor as string) || !STATES.includes(value.state as LedgerState)) return false;
  if (!Number.isSafeInteger(value.createdAt) || (value.createdAt as number) < 0) return false;
  if (Object.hasOwn(value, "schemaVersion") && (!Number.isSafeInteger(value.schemaVersion) || (value.schemaVersion as number) !== SCHEMA_VERSION)) return false;
  if (Object.hasOwn(value, "authorizedPaths") && !validAuthorizedPaths(value.authorizedPaths)) return false;
  if (Object.hasOwn(value, "processOwnerPid") && (!Number.isSafeInteger(value.processOwnerPid) || (value.processOwnerPid as number) < 1)) return false;
  if (Object.hasOwn(value, "dispatchId") && !validId(value.dispatchId)) return false;
  if (Object.hasOwn(value, "requestId") && !validRequestId(value.requestId)) return false;
  if (Object.hasOwn(value, "argsDigest") && !validArgsDigest(value.argsDigest)) return false;
  if (Object.hasOwn(value, "reportId") && !validId(value.reportId)) return false;
  if (Object.hasOwn(value, "runId") && (typeof value.runId !== "string" || !RUN_ID.test(value.runId))) return false;
  if (Object.hasOwn(value, "runner") && value.runner !== "coordinator") return false;
  if (Object.hasOwn(value, "mcpUnavailable") && (!validServerIds(value.mcpUnavailable) || (value.state !== "failed" && value.state !== "settled"))) return false;
  if (Object.hasOwn(value, "needs") && !validServerIds(value.needs)) return false;
  const hasReport = Object.hasOwn(value, "reportId");
  if (value.state === "completed" && !hasReport) return false;
  if ((value.state === "claimed" || value.state === "launched" || value.state === "unknown-liveness" || value.state === "failed") && hasReport) return false;
  return true;
}
const canonical = (record: LedgerRecord): string => JSON.stringify(RECORD_KEYS.filter((key) => key === "schemaVersion" || Object.hasOwn(record, key)).map((key) => [key, key === "schemaVersion" ? (record.schemaVersion ?? SCHEMA_VERSION) : (record as unknown as Record<string, unknown>)[key]]));
const serialize = (record: LedgerRecord): string => JSON.stringify(Object.fromEntries(RECORD_KEYS.filter((key) => Object.hasOwn(record, key)).map((key) => [key, (record as unknown as Record<string, unknown>)[key]])));

type Dir = { kind: "dir"; dir: string } | { kind: "missing" } | { kind: "refused" };

export function createLedger(root: string, deps: RuntimeDeps): Ledger {
  const { fs, path } = deps;

  /** Walks `.project/metrics/orca-ledger` below the real project root, lstat-checking every component. */
  function walkDir(create: boolean): Dir {
    let current: string;
    try { current = fs.realpathSync(root); } catch { return { kind: "refused" }; }
    for (const part of LEDGER_DIR_PARTS) {
      current = path.join(current, part);
      let stat: StatLike | undefined;
      try { stat = fs.lstatSync(current); } catch (error) {
        if (errorCode(error) !== "ENOENT") return { kind: "refused" };
      }
      if (!stat) {
        if (!create) return { kind: "missing" };
        try {
          try { fs.mkdirSync(current, { recursive: false, mode: 0o700 }); } catch (error) { if (errorCode(error) !== "EEXIST") throw error; }
          stat = fs.lstatSync(current);
        } catch { return { kind: "refused" }; }
      }
      if (stat.isSymbolicLink() || !stat.isDirectory()) return { kind: "refused" };
    }
    return { kind: "dir", dir: current };
  }

  function inspectFile(dir: string, id: string): { kind: "file"; file: string; stat: StatLike } | { kind: "missing" } | { kind: "refused" } {
    const file = path.join(dir, fileFor(id));
    let stat: StatLike;
    try { stat = fs.lstatSync(file); } catch (error) { return errorCode(error) === "ENOENT" ? { kind: "missing" } : { kind: "refused" }; }
    if (stat.isSymbolicLink()) return { kind: "refused" };
    if (!stat.isFile()) return { kind: "refused" };
    if (stat.size > MAX_RECORD_BYTES) return { kind: "refused" };
    return { kind: "file", file, stat };
  }

  function readSlot(dir: string, id: string): ReadResult {
    const located = inspectFile(dir, id);
    if (located.kind !== "file") return { status: located.kind };
    let text: string;
    let descriptor: number | undefined;
    try {
      // O_NONBLOCK keeps a FIFO swapped in after lstat from blocking; O_NOFOLLOW refuses a swapped-in leaf symlink.
      descriptor = fs.openSync(located.file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0));
      const opened = fs.fstatSync(descriptor);
      if (!opened.isFile() || opened.size > MAX_RECORD_BYTES || opened.dev !== located.stat.dev || opened.ino !== located.stat.ino) return { status: "refused" };
      const buffer = new Uint8Array(MAX_RECORD_BYTES + 1);
      let size = 0;
      while (size < buffer.length) {
        const count = fs.readSync(descriptor, buffer, size, buffer.length - size, null);
        if (!count) break;
        size += count;
      }
      if (size > MAX_RECORD_BYTES) return { status: "refused" };
      text = new TextDecoder("utf-8", { ignoreBOM: true }).decode(buffer.subarray(0, size));
    } catch { return { status: "refused" }; } finally { if (descriptor !== undefined) { try { fs.closeSync(descriptor); } catch { /* read-only descriptor */ } } }
    let value: unknown;
    try { value = JSON.parse(text); } catch { return { status: "corrupt" }; }
    if (!validateRecord(value) || idOf(value.attemptKey, ATTEMPT_PREFIX) !== id) return { status: "corrupt" };
    return { status: "ok", record: value };
  }

  function read(attemptKey: string): ReadResult {
    const id = idOf(attemptKey, ATTEMPT_PREFIX);
    if (id === undefined) return { status: "refused" };
    const dir = walkDir(false);
    if (dir.kind !== "dir") return { status: dir.kind };
    return readSlot(dir.dir, id);
  }

  function acquireLock(name: string, create: boolean): LedgerLease {
    const located = walkDir(create);
    if (located.kind !== "dir") return { status: located.kind };
    const lock = path.join(located.dir, name);
    let fd: number;
    try { fd = fs.openSync(lock, "wx", 0o600); } catch (error) {
      if (errorCode(error) !== "EEXIST") return { status: "refused" };
      try {
        const existing = fs.lstatSync(lock);
        return { status: existing.isFile() && !existing.isSymbolicLink() && existing.nlink === 1 ? "busy" : "refused" };
      } catch { return { status: "refused" }; }
    }
    let owner: StatLike | undefined;
    let closed = false;
    const close = (remove: boolean): void => {
      if (closed) return;
      closed = true;
      try { fs.closeSync(fd); } catch { return; /* an uncertain descriptor retains the ownership marker */ }
      if (!remove) return;
      // Remove only the inode this lease created. Redirected/replaced paths are never touched.
      try {
        const again = walkDir(false);
        const leaf = fs.lstatSync(lock);
        if (owner && again.kind === "dir" && again.dir === located.dir && leaf.isFile() && !leaf.isSymbolicLink()
          && leaf.dev === owner.dev && leaf.ino === owner.ino) fs.unlinkSync(lock);
      } catch { /* retained for explicit owner reconciliation, never stolen by age or PID */ }
    };
    try {
      owner = fs.fstatSync(fd);
      if (!owner.isFile() || owner.nlink !== 1) { close(true); return { status: "refused" }; }
      fs.writeSync(fd, JSON.stringify({ pid: deps.proc.pid, token: deps.crypto.randomUUID(), createdAt: Math.trunc(deps.clock.now()) }));
      fs.fsyncSync(fd);
      const again = walkDir(false);
      const leaf = fs.lstatSync(lock);
      if (again.kind !== "dir" || again.dir !== located.dir || leaf.isSymbolicLink() || !leaf.isFile()
        || leaf.dev !== owner.dev || leaf.ino !== owner.ino) { close(true); return { status: "refused" }; }
      return { status: "acquired", release: () => close(true), retain: () => close(false) };
    } catch { close(true); return { status: "refused" }; }
  }

  function withMutationLock<T>(create: boolean, action: () => T, denied: (reason: "missing" | "refused" | "busy") => T): T {
    const lease = acquireLock(MUTATION_LOCK, create);
    if (lease.status !== "acquired") return denied(lease.status);
    try { return action(); } catch { return denied("refused"); } finally { lease.release(); }
  }

  function acquireIntegration(): LedgerLease { return acquireLock(INTEGRATION_LOCK, false); }

  const withSchema = (record: LedgerRecord): LedgerRecord => ({ ...record, schemaVersion: record.schemaVersion ?? SCHEMA_VERSION });

  function claim(record: LedgerRecord): ClaimResult {
    if (!validateRecord(record) || record.state !== "claimed") return { outcome: "invalid" };
    const normalized = withSchema(record);
    return withMutationLock<ClaimResult>(true, () => claimUnlocked(normalized), (reason) => ({ outcome: reason === "missing" ? "refused" : reason }));
  }

  function reserve(record: LedgerRecord, maxConcurrentWorkers: number, admit?: (records: readonly LedgerRecord[]) => boolean): ReserveResult {
    if (!validateRecord(record) || record.state !== "claimed" || !validAuthorizedPaths(record.authorizedPaths)
      || !Number.isSafeInteger(maxConcurrentWorkers) || maxConcurrentWorkers < 1) return { outcome: "invalid" };
    const normalized = withSchema(record);
    return withMutationLock<ReserveResult>(true, () => {
      const current = read(normalized.attemptKey);
      if (current.status === "ok") return canonical(current.record) === canonical(record)
        ? { outcome: "replayed", record: current.record } : { outcome: "conflict", record: current.record };
      if (current.status !== "missing") return { outcome: current.status };
      const all = list();
      if (all.status !== "ok") return { outcome: "refused" };
      let running = 0;
      let overlap: LedgerRecord | undefined;
      for (const entry of all.entries) {
        if (entry.result.status !== "ok") return { outcome: entry.result.status === "corrupt" ? "corrupt" : "refused" };
        const other = entry.result.record;
        const live = isLiveAttempt(other);
        if (countsTowardCapacity(other)) running++;
        if (other.taskKey === record.taskKey && ownsTask(other)) {
          return { outcome: "task-owned", record: other };
        }
        // Two live writers on overlapping paths would only be refused later, at integration. A completed attempt is not live:
        // its reviewer legitimately names the same files, and the integration step still refuses true overlap.
        if (live && !overlap && other.authorizedPaths && authorizedPathsOverlap(other.authorizedPaths, record.authorizedPaths ?? [])) overlap = other;
      }
      if (overlap) return { outcome: "path-overlap", record: overlap };
      if (running >= maxConcurrentWorkers) return { outcome: "at-capacity" };
      const records = all.entries.flatMap((entry) => entry.result.status === "ok" ? [entry.result.record] : []);
      if (admit && !admit(records)) return { outcome: "load-changed" };
      return claimUnlocked(record);
    }, (reason) => ({ outcome: reason === "missing" ? "refused" : reason }));
  }

  function update(attemptKey: string, patch: LedgerPatch): UpdateResult {
    if (idOf(attemptKey, ATTEMPT_PREFIX) === undefined || !isPlain(patch) || !Object.keys(patch).every((key) => PATCH_KEYS.includes(key))) return { status: "invalid" };
    return withMutationLock<UpdateResult>(false, () => updateUnlocked(attemptKey, patch), (reason) => ({ status: reason }));
  }

  function claimUnlocked(record: LedgerRecord): ClaimResult {
    if (!validateRecord(record) || record.state !== "claimed") return { outcome: "invalid" };
    const id = idOf(record.attemptKey, ATTEMPT_PREFIX) as string;
    const dir = walkDir(true);
    if (dir.kind !== "dir") return { outcome: "refused" };
    for (let attempt = 0; attempt < 2; attempt++) {
      const existing = readSlot(dir.dir, id);
      if (existing.status === "ok") {
        return canonical(existing.record) === canonical(record) ? { outcome: "replayed", record: existing.record } : { outcome: "conflict", record: existing.record };
      }
      // A refused or corrupt slot is occupied by something we do not understand: never create over it.
      if (existing.status !== "missing") return { outcome: existing.status };
      const file = path.join(dir.dir, fileFor(id));
      let descriptor: number;
      try { descriptor = fs.openSync(file, "wx", 0o600); } catch (error) {
        if (errorCode(error) === "EEXIST") continue; // lost a race: re-read and classify what the winner left
        return { outcome: "failed" };
      }
      try {
        fs.writeSync(descriptor, serialize(record));
        fs.fsyncSync(descriptor);
      } catch {
        try { fs.closeSync(descriptor); } catch { /* best effort */ }
        try { fs.unlinkSync(file); } catch { /* we created it, leave nothing half-written if possible */ }
        return { outcome: "failed" };
      }
      fs.closeSync(descriptor);
      return { outcome: "claimed", record: { ...record } };
    }
    return { outcome: "failed" };
  }

  function updateUnlocked(attemptKey: string, patch: LedgerPatch): UpdateResult {
    const id = idOf(attemptKey, ATTEMPT_PREFIX);
    if (id === undefined || !isPlain(patch) || !Object.keys(patch).every((key) => PATCH_KEYS.includes(key))) return { status: "invalid" };
    if ((Object.hasOwn(patch, "requestId") && !validRequestId(patch.requestId))
      || (Object.hasOwn(patch, "argsDigest") && !validArgsDigest(patch.argsDigest))) return { status: "invalid" };
    const dir = walkDir(false);
    if (dir.kind !== "dir") return { status: dir.kind };
    const current = readSlot(dir.dir, id);
    if (current.status !== "ok") return { status: current.status };
    const next: LedgerRecord = { ...current.record };
    if (patch.state !== undefined) {
      const allowed = current.record.runner === "coordinator" && current.record.state === "claimed" ? COORDINATOR_FROM_CLAIMED : TRANSITIONS[current.record.state];
      if (!STATES.includes(patch.state) || !allowed.includes(patch.state)) return { status: "rejected" };
      next.state = patch.state;
    }
    if (patch.processOwnerPid !== undefined) {
      if (current.record.processOwnerPid !== undefined && current.record.processOwnerPid !== patch.processOwnerPid) return { status: "rejected" };
      next.processOwnerPid = patch.processOwnerPid;
    }
    // Launch identity and arguments can be set once and never replaced.
    for (const field of ["dispatchId", "requestId", "argsDigest"] as const) {
      if (patch[field] !== undefined) {
        if (current.record[field] !== undefined && current.record[field] !== patch[field]) return { status: "rejected" };
        next[field] = patch[field];
      }
    }
    if (patch.mcpUnavailable !== undefined) {
      if (!validServerIds(patch.mcpUnavailable)) return { status: "invalid" };
      if (patch.state !== "failed" || current.record.mcpUnavailable !== undefined) return { status: "rejected" };
      // Only servers the attempt was dispatched to need: a worker cannot exclude its vendor for a server it was never asked about.
      const needs = current.record.needs;
      if (needs === undefined || !patch.mcpUnavailable.every((server) => needs.includes(server))) return { status: "rejected" };
      next.mcpUnavailable = patch.mcpUnavailable;
    }
    // A coordinator attempt settles straight from claimed, and only with its report.
    const coordinatorSettle = current.record.runner === "coordinator" && current.record.state === "claimed" && next.state === "settled";
    if (coordinatorSettle && patch.reportId === undefined) return { status: "rejected" };
    // Completion is a worker's word, not ours: only an update carrying that worker's reportId may complete an attempt.
    if (next.state === "completed" && current.record.state !== "completed" && patch.reportId === undefined) return { status: "rejected" };
    if (patch.reportId !== undefined) {
      if (!coordinatorSettle && (next.state !== "completed" || current.record.state === "completed")) return { status: "rejected" };
      next.reportId = patch.reportId;
    }
    if (!validateRecord(next)) return { status: "invalid" };
    const file = path.join(dir.dir, fileFor(id));
    const temp = path.join(dir.dir, `.tmp-${deps.crypto.randomUUID()}`);
    try {
      fs.writeFileSync(temp, serialize(next), { flag: "wx", mode: 0o600 });
      // Re-check just before replacing: the slot must still be the regular file we validated.
      const again = inspectFile(dir.dir, id);
      if (again.kind !== "file") throw new Error("slot-changed");
      // Compare-before-replace narrows the lost-update window: a record changed since we read it is not overwritten.
      const reread = readSlot(dir.dir, id);
      if (reread.status !== "ok" || serialize(reread.record) !== serialize(current.record)) throw new Error("slot-changed");
      fs.renameSync(temp, file);
    } catch {
      try { fs.unlinkSync(temp); } catch { /* temp may not exist */ }
      return { status: "refused" };
    }
    return { status: "ok", record: next };
  }

  function list(): ListResult {
    const dir = walkDir(false);
    if (dir.kind !== "dir") return { status: dir.kind, entries: [] };
    let names: string[];
    try { names = fs.readdirSync(dir.dir).sort(); } catch { return { status: "refused", entries: [] }; }
    const entries: Array<{ attemptKey: string; result: ReadResult }> = [];
    for (const name of names) {
      const match = FILE.exec(name);
      if (!match || match[1].includes("..")) continue;
      entries.push({ attemptKey: attemptKeyOf(match[1]), result: readSlot(dir.dir, match[1]) });
    }
    return { status: "ok", entries };
  }

  return { read, claim, reserve, update, list, acquireIntegration };
}
