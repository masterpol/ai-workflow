/**
 * MCP sync (09b track A2). This part holds the ownership ledger `.project/mcp/managed.json`: which
 * vendor config entries the workflow added or adopted, so a later sync may remove only those. The
 * file is Git-ignored and private (0600); it stores entry fingerprints, never entry values.
 * The `sync` preview (`buildSyncPlan`) compares the toon's list, the vendor entries and the ledger
 * and writes nothing. Contract: `ai-framework/integrations/mcp.md`.
 */
import { CONFIG_FILE, errorCodes, holdConfigLock, isHeldConfigLock, loadConfig, oexLock, writeMcpSectionHeld } from "./runtime/config.mts";
import type { HeldConfigLock, McpServer } from "./runtime/config.mts";
import type { RuntimeDeps } from "./runtime/types.mts";
import { MCP_CONFIG_LOCATIONS, SERVER_NAME, hasMcpAdapter, readGuarded, readVendorEntries } from "./mcp-vendors.mts";
import type { ConfigLocation, ConfigScope, EntryReading, EntryTransport, McpRoots, RefusalCode } from "./mcp-vendors.mts";
import { removeEntry } from "./mcp-remove.mts";
import type { RemoveCode, RemoveStatus } from "./mcp-remove.mts";
import { expectedVendors, isAccessCheckedAt, projectVendors, stableConfigCode, writeMcpDataFile } from "./mcp.mts";
import type { McpDataRefusal, RegistryServer } from "./mcp.mts";

export const LEDGER_PATH = ".project/mcp/managed.json";
export const MAX_LEDGER_BYTES = 256 * 1024;
/** 64 servers × 4 vendors × 5 config locations (OpenCode has the most). */
export const MAX_LEDGER_RECORDS = 64 * 4 * 5;
const MAX_PATH_LENGTH = 4096;
const HASH = /^[0-9a-f]{64}$/;
const LEDGER_KEYS = ["schemaVersion", "records"];
const RECORD_KEYS = ["server", "vendor", "scope", "config", "home", "projectKey", "hash", "adoptedAt"];

export interface LedgerRecord {
  server: string;
  vendor: string;
  scope: ConfigScope;
  /** The constant config label `readVendorEntries` reports, such as `user:~/.claude.json`. */
  config: string;
  /** The resolved home the user or local config was read under; `null` exactly for project scope. */
  home: string | null;
  /** Claude Code local scope only: the real project path the entry lives under. */
  projectKey?: string;
  /** Full SHA-256 of the canonical entry, as `readVendorEntries` computes it. */
  hash: string;
  adoptedAt: string;
}

export type LedgerUnreadableCode = RefusalCode | "unparseable" | "invalid" | "not-private";
/**
 * `unreadable` never means "nothing is managed" (R1): every caller treats it as blocking every
 * vendor, which `ledgerRecordsFor` does for them.
 */
export type LedgerRead =
  | { status: "absent"; records: [] }
  | { status: "read"; records: LedgerRecord[] }
  | { status: "unreadable"; code: LedgerUnreadableCode };

export type LedgerWriteRefusal = McpDataRefusal | "invalid-records" | "lock-busy" | "lock-failed" | "lock-not-held";
export type LedgerWrite = { status: "written" } | { status: "refused"; code: LedgerWriteRefusal };

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const hasOnlyKeys = (value: Record<string, unknown>, keys: string[]): boolean => Object.keys(value).every((key) => keys.includes(key));

/** Every label a location can carry, built the same way `readVendorEntries` builds it. */
function labelsOf(location: ConfigLocation): string[] {
  if (location.scope === "project") return [`project:${location.file}`];
  const prefix = location.scope === "local" ? "local" : "user";
  const labels = [`${prefix}:~/${location.file}`];
  if (location.relocation) labels.push(`${prefix}:$${location.relocation.variable}/${location.relocation.file}`);
  return labels;
}

const isLedgerLabel = (vendor: string, scope: ConfigScope, config: string): boolean =>
  Object.hasOwn(MCP_CONFIG_LOCATIONS, vendor)
  && MCP_CONFIG_LOCATIONS[vendor].some((location) => location.scope === scope && labelsOf(location).includes(config));

/** An absolute path of bounded length with no control characters. */
const isAbsolutePath = (value: unknown, deps: RuntimeDeps): value is string =>
  typeof value === "string" && value.length <= MAX_PATH_LENGTH && !/[\u0000-\u001f\u007f]/.test(value) && deps.path.isAbsolute(value);

export function isLedgerRecord(value: unknown, deps: RuntimeDeps): value is LedgerRecord {
  if (!isRecord(value) || !hasOnlyKeys(value, RECORD_KEYS)) return false;
  const { server, vendor, scope, config, home, projectKey, hash, adoptedAt } = value;
  if (typeof server !== "string" || !SERVER_NAME.test(server)) return false;
  // The label allow-list also fixes the vendor (an adapter id, all of which match mcp.mts' vendor-id grammar) and the scope.
  if (typeof vendor !== "string" || typeof config !== "string" || !isLedgerLabel(vendor, scope as ConfigScope, config)) return false;
  if (scope === "project" ? home !== null : !isAbsolutePath(home, deps)) return false;
  if (scope === "local" ? !isAbsolutePath(projectKey, deps) : Object.hasOwn(value, "projectKey")) return false;
  return typeof hash === "string" && HASH.test(hash) && isAccessCheckedAt(adoptedAt);
}

const targetKey = (record: JournalEntry): string =>
  JSON.stringify([record.server, record.vendor, record.scope, record.config, record.projectKey ?? null]);

/** A valid record list: each record valid, at most `MAX_LEDGER_RECORDS`, no two for the same target. */
export function isLedgerRecords(value: unknown, deps: RuntimeDeps): value is LedgerRecord[] {
  if (!Array.isArray(value) || value.length > MAX_LEDGER_RECORDS) return false;
  if (!value.every((record) => isLedgerRecord(record, deps))) return false;
  return new Set(value.map(targetKey)).size === value.length;
}

export function isLedgerData(value: unknown, deps: RuntimeDeps): value is { schemaVersion: 1; records: LedgerRecord[] } {
  return isRecord(value) && hasOnlyKeys(value, LEDGER_KEYS) && value.schemaVersion === 1 && isLedgerRecords(value.records, deps);
}

/** Parses ledger text; a fixed code for anything that is not exactly a valid ledger. */
function parseLedger(text: string, deps: RuntimeDeps): LedgerRecord[] | "unparseable" | "invalid" {
  let value: unknown;
  try { value = JSON.parse(text); }
  catch { return "unparseable"; }
  return isLedgerData(value, deps) ? value.records : "invalid";
}

/**
 * The writer keeps the ledger 0600. A file with group or other permission bits did not come from it:
 * a Git checkout, for one, never produces 0600, so a ledger committed to a repository cannot claim
 * ownership of the user's own config entries. Windows reports no POSIX bits, so the check is skipped there.
 */
function isPrivateFile(project: string, relative: string, deps: RuntimeDeps): boolean {
  if (deps.proc.platform === "win32") return true;
  try { return (deps.fs.lstatSync(deps.path.join(deps.fs.realpathSync(project), relative)).mode & 0o077) === 0; }
  catch { return false; }
}

/** Reads the ledger through the guarded reader. Codes are fixed; parser text never leaves this function. */
export function readLedger(project: string, deps: RuntimeDeps): LedgerRead {
  const read = readGuarded(project, LEDGER_PATH, MAX_LEDGER_BYTES, deps);
  if (read.status === "absent") return { status: "absent", records: [] };
  if (read.status === "refused") return { status: "unreadable", code: read.code };
  if (!isPrivateFile(project, LEDGER_PATH, deps)) return { status: "unreadable", code: "not-private" };
  const records = parseLedger(read.text, deps);
  return typeof records === "string" ? { status: "unreadable", code: records } : { status: "read", records };
}

/** One vendor's records, or `blocked` when the ledger is unreadable: R1, never "nothing is managed". */
export function ledgerRecordsFor(ledger: LedgerRead, vendor: string): LedgerRecord[] | "blocked" {
  if (ledger.status === "unreadable") return "blocked";
  return ledger.records.filter((record) => record.vendor === vendor);
}

const compareRecords = (left: LedgerRecord, right: LedgerRecord): number => {
  const a = targetKey(left);
  const b = targetKey(right);
  return a < b ? -1 : a > b ? 1 : 0;
};

/** Deterministic text: records sorted by target, keys in schema order, one compact record per line. */
export function serializeLedger(records: LedgerRecord[]): string {
  const lines = [...records].sort(compareRecords).map((record) => JSON.stringify({
    server: record.server, vendor: record.vendor, scope: record.scope, config: record.config, home: record.home,
    ...(record.projectKey === undefined ? {} : { projectKey: record.projectKey }),
    hash: record.hash, adoptedAt: record.adoptedAt,
  }));
  return lines.length === 0 ? '{"schemaVersion":1,"records":[]}\n' : `{"schemaVersion":1,"records":[\n${lines.join(",\n")}\n]}\n`;
}

/**
 * Replaces the ledger with `records`, under the project's config lock (the one `writeMcpSection`
 * takes). An existing file that is not a valid ledger is never replaced (`foreign`); the file is
 * written 0600 and checked after publishing; a failed write leaves no temp file.
 */
export function writeLedger(project: string, records: LedgerRecord[], deps: RuntimeDeps): LedgerWrite {
  if (!isLedgerRecords(records, deps)) return { status: "refused", code: "invalid-records" };
  let base: string;
  try { base = deps.fs.realpathSync(project); }
  catch { return { status: "refused", code: "no-directory" }; }
  const lock = oexLock(deps.path.join(base, CONFIG_FILE), deps);
  if ("refused" in lock) return { status: "refused", code: lock.refused.code === errorCodes.oexLockBusy ? "lock-busy" : "lock-failed" };
  try { return writeLedgerUnderLock(base, records, deps); } finally { lock.release(); }
}

/** `writeLedger` under a toon lock the caller already holds (`holdConfigLock`); the lock stays held. */
export function writeLedgerHeld(lock: HeldConfigLock, records: LedgerRecord[], deps: RuntimeDeps): LedgerWrite {
  if (!isLedgerRecords(records, deps)) return { status: "refused", code: "invalid-records" };
  if (!isHeldConfigLock(lock)) return { status: "refused", code: "lock-not-held" };
  return writeLedgerUnderLock(lock.base, records, deps);
}

function writeLedgerUnderLock(base: string, records: LedgerRecord[], deps: RuntimeDeps): LedgerWrite {
  return writeMcpDataFile(base, "managed.json", serializeLedger(records), deps, {
    mode: 0o600,
    maxBytes: MAX_LEDGER_BYTES,
    isOwned: (text) => Array.isArray(parseLedger(text, deps)),
  });
}

/*
 * The removal journal `.project/mcp/journal.json` (A2b R3): intent only. Before each removal it lists
 * the target and its recorded fingerprint (a ledger record without `adoptedAt`), never the entry.
 * Private (0600) and mode-checked at read like the ledger; written only under the held toon lock.
 */
export const JOURNAL_PATH = ".project/mcp/journal.json";
export type JournalEntry = Omit<LedgerRecord, "adoptedAt">;
const journalEntryOf = ({ adoptedAt: _at, ...entry }: LedgerRecord): JournalEntry => entry;
const isJournalEntry = (value: unknown, deps: RuntimeDeps): value is JournalEntry =>
  isRecord(value) && !Object.hasOwn(value, "adoptedAt") && isLedgerRecord({ ...value, adoptedAt: "1970-01-01T00:00:00Z" }, deps);

function parseJournal(text: string, deps: RuntimeDeps): JournalEntry[] | null {
  let value: unknown;
  try { value = JSON.parse(text); }
  catch { return null; }
  if (!isRecord(value) || !hasOnlyKeys(value, ["schemaVersion", "pending"]) || value.schemaVersion !== 1) return null;
  const { pending } = value;
  if (!Array.isArray(pending) || pending.length > MAX_LEDGER_RECORDS || !pending.every((entry) => isJournalEntry(entry, deps))) return null;
  return new Set(pending.map(targetKey)).size === pending.length ? pending as JournalEntry[] : null;
}

/** The pending entries; absent is none. Anything not read, private and valid is `unreadable`, never "none". */
export function readJournal(project: string, deps: RuntimeDeps): JournalEntry[] | "unreadable" {
  const read = readGuarded(project, JOURNAL_PATH, MAX_LEDGER_BYTES, deps);
  if (read.status === "absent") return [];
  if (read.status === "refused" || !isPrivateFile(project, JOURNAL_PATH, deps)) return "unreadable";
  return parseJournal(read.text, deps) ?? "unreadable";
}

/** Like `writeLedgerHeld`: only under a held toon lock, and only valid, distinct entries. */
export function writeJournalHeld(lock: HeldConfigLock, pending: JournalEntry[], deps: RuntimeDeps): LedgerWrite {
  const valid = pending.length <= MAX_LEDGER_RECORDS && pending.every((entry) => isJournalEntry(entry, deps)) && new Set(pending.map(targetKey)).size === pending.length;
  if (!valid) return { status: "refused", code: "invalid-records" };
  if (!isHeldConfigLock(lock)) return { status: "refused", code: "lock-not-held" };
  return writeMcpDataFile(lock.base, "journal.json", `${JSON.stringify({ schemaVersion: 1, pending })}\n`, deps, {
    mode: 0o600,
    maxBytes: MAX_LEDGER_BYTES,
    isOwned: (text) => parseJournal(text, deps) !== null,
  });
}

/*
 * `sync` preview. Groups, per target (vendor, config label, server):
 * - adopt: a vendor entry the ledger does not own, for a server the toon does not list for that vendor;
 * - own: the same, for a server the toon lists for that vendor (only the ledger record is missing);
 * - remove: a ledger-owned entry, present with the recorded hash or already gone, whose server the toon
 *   no longer lists for that vendor;
 * - missing: the toon lists the server for the vendor and no location of it has the entry, or a
 *   ledger-owned entry is gone while the toon still lists it (ownership stays; A2b decides cleanup);
 * - changed: a ledger-owned entry that exists with a different hash (never removed);
 * - blocked: an input of the vendor is unreadable (a location, or the ledger for every vendor, R1);
 *   a blocked vendor gets only blocked rows;
 * - skipped-other-home: a ledger record for a target this run did not resolve (another home, another
 *   relocation variable, another Claude project key); never removed;
 * - unchanged: owned, present with the recorded hash and still listed.
 */

export const SYNC_GROUPS = ["adopt", "own", "remove", "missing", "changed", "blocked", "skipped-other-home", "unchanged"] as const;
export type SyncGroup = (typeof SYNC_GROUPS)[number];
const QUIET_GROUPS: readonly SyncGroup[] = ["skipped-other-home", "unchanged"];

export type SyncRefusalCode = "toon-missing" | "toon-invalid" | "no-mcp-section" | "vendors-unresolved";
export const SYNC_FIX_LINES: Readonly<Record<SyncRefusalCode, string>> = {
  "toon-missing": `create ${CONFIG_FILE} first with node ai-framework/scripts/config-migrate.mts --apply`,
  "toon-invalid": `fix ${CONFIG_FILE}; node ai-framework/scripts/config-migrate.mts --verify --root <project> lists its problems`,
  "no-mcp-section": `add integrations.mcp to ${CONFIG_FILE}; node ai-framework/scripts/mcp.mts migrate --apply moves a legacy registry.json into it`,
  "vendors-unresolved": "fix .project/skills/vendors.json so the project's vendors resolve",
};

export interface SyncRow {
  group: SyncGroup;
  /** Null only on blocked rows, which concern a whole location or the ledger. */
  server: string | null;
  vendor: string;
  scope: ConfigScope | null;
  /** A constant config label, the ledger path for a blocked ledger, or null when no location has the entry. */
  config: string | null;
  /** True for a project-scope config: a tracked file shared with everyone on the project. */
  shared: boolean;
  /** The fixed reason of a blocked row; null otherwise. */
  code: string | null;
}

export interface SyncPlan {
  schemaVersion: 1;
  status: "planned" | "refused";
  refusal: { code: SyncRefusalCode; configCode: string | null } | null;
  /** `sha256:` and 16 hex digits over the rows, the hashes they depend on and the toon's list; null when refused. */
  digest: string | null;
  rows: SyncRow[];
  invalidNameCount: number;
  /** Vendors the toon or discovery names that have no MCP adapter, so nothing is planned for them. */
  unsupportedVendors: string[];
}

/**
 * A row plus the live and ledger hashes it depends on (digested) and, for a live entry, the home and
 * Claude project key it was read under (`applySync` records them). Never returned or printed.
 */
interface DraftRow extends SyncRow { live: string | null; owned: string | null; home: string | null; projectKey: string | null; transport: EntryTransport | null }

function refusedPlan(code: SyncRefusalCode, configCode: string | null = null): SyncPlan {
  return { schemaVersion: 1, status: "refused", refusal: { code, configCode }, digest: null, rows: [], invalidNameCount: 0, unsupportedVendors: [] };
}

interface VendorInputs {
  vendor: string;
  readings: EntryReading[];
  owned: LedgerRecord[] | "blocked";
  ledgerCode: string | null;
  wanted: Set<string>;
  toon: Map<string, RegistryServer & { scope?: ConfigScope }>;
  projectKey: string | null;
}

function planVendor(inputs: VendorInputs): DraftRow[] {
  const { vendor, readings, owned, wanted } = inputs;
  const row = (group: SyncGroup, server: string | null, scope: ConfigScope | null, config: string | null, live: string | null = null, ownedHash: string | null = null, code: string | null = null, reading?: EntryReading): DraftRow =>
    ({ group, server, vendor, scope, config, shared: scope === "project" && config !== null, code, live, owned: ownedHash, home: reading?.home ?? null, projectKey: reading?.projectKey ?? null,
      transport: reading?.status === "read" && server !== null ? reading.transports.get(server) ?? null : null });
  const problems = readings.flatMap((reading) => reading.status === "config-unreadable" ? [row("blocked", null, reading.scope, reading.config, null, null, reading.code)] : []);
  if (owned === "blocked") problems.push(row("blocked", null, null, LEDGER_PATH, null, null, inputs.ledgerCode));
  if (problems.length) return problems;
  const rows: DraftRow[] = [];
  const records = new Map<string, LedgerRecord>();
  for (const record of owned) {
    const reading = readings.find((item) => item.config === record.config && item.scope === record.scope);
    const sameTarget = reading !== undefined && reading.home === record.home && (record.scope !== "local" || record.projectKey === inputs.projectKey);
    if (sameTarget) records.set(JSON.stringify([record.config, record.server]), record);
    else rows.push(row("skipped-other-home", record.server, record.scope, record.config, null, record.hash));
  }
  const present = new Set<string>();
  for (const reading of readings) {
    if (reading.status !== "read") continue;
    for (const [server, hash] of reading.entries) {
      present.add(server);
      const key = JSON.stringify([reading.config, server]);
      const record = records.get(key);
      records.delete(key);
      const group: SyncGroup = !record ? (wanted.has(server) ? "own" : "adopt")
        : record.hash !== hash ? "changed" : wanted.has(server) ? "unchanged" : "remove";
      rows.push(row(group, server, reading.scope, reading.config, hash, record?.hash ?? null, null, reading));
    }
  }
  // Owned entries no longer in their config: still wanted → missing (ownership kept); unwanted → remove (nothing left to delete).
  const gone = new Set<string>();
  for (const record of records.values()) {
    if (wanted.has(record.server)) gone.add(record.server);
    rows.push(row(wanted.has(record.server) ? "missing" : "remove", record.server, record.scope, record.config, null, record.hash));
  }
  for (const server of wanted) {
    if (!present.has(server) && !gone.has(server)) rows.push(row("missing", server, inputs.toon.get(server)?.scope ?? null, null));
  }
  return rows;
}

const compareText = (left: string, right: string): number => (left < right ? -1 : left > right ? 1 : 0);
const strip = ({ live: _live, owned: _owned, home: _home, projectKey: _key, transport: _transport, ...row }: DraftRow): SyncRow => row;

/** The ledger record an adopt or own row (always a live entry, so server, scope, config and hash are set) would add. */
const recordOf = (draft: DraftRow, now: string): LedgerRecord => ({
  server: draft.server as string, vendor: draft.vendor, scope: draft.scope as ConfigScope, config: draft.config as string, home: draft.home,
  ...(draft.scope === "local" ? { projectKey: draft.projectKey as string } : {}), hash: draft.live as string, adoptedAt: now,
});
const rowKey = (row: SyncRow): string => JSON.stringify([SYNC_GROUPS.indexOf(row.group), row.vendor, row.server ?? "", row.config ?? "", row.scope ?? ""]);

/**
 * The `sync` preview. Reads the toon (refusing when it is absent, invalid or has no MCP section),
 * the ledger and every vendor's entries, and writes nothing.
 */
export function buildSyncPlan(roots: McpRoots, deps: RuntimeDeps): SyncPlan {
  return planSync(roots, deps).plan;
}

/** The plan plus what `applySync` needs: the draft rows, the toon's servers and the ledger's records. */
interface PlanState { plan: SyncPlan; drafts: DraftRow[]; servers: Record<string, McpServer>; records: LedgerRecord[]; projectKey: string | null }

function planSync(roots: McpRoots, deps: RuntimeDeps): PlanState {
  const refuse = (code: SyncRefusalCode, configCode: string | null = null): PlanState => ({ plan: refusedPlan(code, configCode), drafts: [], servers: {}, records: [], projectKey: null });
  const config = loadConfig(roots.project, deps);
  if ("status" in config) return config.status === "missing" ? refuse("toon-missing") : refuse("toon-invalid", stableConfigCode(config.code));
  if (config.problems.length) return refuse("toon-invalid", stableConfigCode(config.problems[0].code));
  const mcp = config.model.integrations.mcp;
  if (mcp === undefined) return refuse("no-mcp-section");
  const vendors = projectVendors(roots.project, deps);
  if (vendors.status !== "ok") return refuse("vendors-unresolved");
  const toon = new Map(Object.entries(mcp.servers).sort(([a], [b]) => compareText(a, b)).map(([id, server]) => [id, { id, ...server }]));
  const wanted = new Map<string, Set<string>>();
  for (const server of toon.values()) {
    for (const vendor of expectedVendors(server, vendors)) wanted.set(vendor, (wanted.get(vendor) ?? new Set()).add(server.id));
  }
  const ledger = readLedger(roots.project, deps);
  let projectKey: string | null = null;
  try { projectKey = deps.fs.realpathSync(roots.project); } catch { /* a local-scope record then never matches: skipped */ }
  const drafts: DraftRow[] = [];
  const unsupportedVendors: string[] = [];
  let invalidNameCount = 0;
  /** Where each location resolved (never printed): a plan previewed under one home must not apply under another. */
  const homes: Array<[string, string, string | null]> = [];
  const all = new Set([...vendors.ids, ...wanted.keys(), ...(ledger.status === "unreadable" ? [] : ledger.records.map((record) => record.vendor))]);
  for (const vendor of [...all].sort(compareText)) {
    if (!hasMcpAdapter(vendor)) { unsupportedVendors.push(vendor); continue; }
    const readings = readVendorEntries(vendor, roots, deps);
    for (const reading of readings) {
      if (reading.status === "read") invalidNameCount += reading.invalid;
      homes.push([vendor, reading.config, reading.home ?? null]);
    }
    drafts.push(...planVendor({
      vendor, readings, owned: ledgerRecordsFor(ledger, vendor), ledgerCode: ledger.status === "unreadable" ? ledger.code : null,
      wanted: wanted.get(vendor) ?? new Set(), toon, projectKey,
    }));
  }
  drafts.sort((left, right) => compareText(rowKey(left), rowKey(right)));
  const canonical = JSON.stringify({
    toon: [...toon.values()].map((server) => [server.id, server.transport, server.vendors, server.scope ?? null, server.source ?? null]),
    rows: drafts.map((draft) => [draft.group, draft.server, draft.vendor, draft.scope, draft.config, draft.code, draft.live, draft.owned]),
    homes,
    projectKey: projectKey ?? null,
    invalidNameCount,
    unsupportedVendors,
  });
  const rows = drafts.map(strip);
  const plan: SyncPlan = { schemaVersion: 1, status: "planned", refusal: null, digest: `sha256:${deps.crypto.sha256Hex(canonical).slice(0, 16)}`, rows, invalidNameCount, unsupportedVendors };
  return { plan, drafts, servers: mcp.servers, records: ledger.status === "read" ? ledger.records : [], projectKey };
}

/** Exit status of a preview: 2 refused, 1 when any row asks for action or attention, else 0. */
export function syncExitCode(plan: SyncPlan): number {
  if (plan.status === "refused") return 2;
  return plan.rows.some((row) => !QUIET_GROUPS.includes(row.group)) ? 1 : 0;
}

/** Allow-listed again at render, so no later ingest path can put other text on the terminal. */
const shown = (value: string | null): string => value === null ? "-" : SERVER_NAME.test(value) ? value : "invalid-name";

export function renderSyncPlan(plan: SyncPlan): string {
  if (plan.refusal) {
    const { code, configCode } = plan.refusal;
    return `sync refused (${code}${configCode ? ` ${configCode}` : ""}): ${SYNC_FIX_LINES[code]}\n`;
  }
  const lines = [`MCP sync preview, plan ${plan.digest}. Nothing was written.`];
  for (const row of plan.rows) {
    const where = row.config === null ? "no config has it" : `${row.config}${row.shared ? " (shared, tracked file)" : ""}`;
    lines.push(`${row.group}: ${shown(row.server)}  ${shown(row.vendor)}  ${where}${row.code ? ` (${row.code})` : ""}`);
  }
  if (plan.rows.some((row) => row.shared && !QUIET_GROUPS.includes(row.group))) {
    lines.push("Shared rows name project files tracked in Git: a change there reaches everyone on the project.");
  }
  if (plan.invalidNameCount) lines.push(`invalid-name: ${plan.invalidNameCount} server name(s) not shown`);
  if (plan.unsupportedVendors.length) lines.push(`no MCP adapter: ${plan.unsupportedVendors.map(shown).join(", ")}`);
  const counts = SYNC_GROUPS.map((group) => [group, plan.rows.filter((row) => row.group === group).length] as const).filter(([, count]) => count);
  lines.push(counts.length ? counts.map(([group, count]) => `${count} ${group}`).join(", ") : "No MCP servers in the toon, the vendor configs or the ledger.");
  return `${lines.join("\n")}\n`;
}

/*
 * `sync --apply --plan <digest>` (A2b S1, S3). Under the toon lock held once: recompute the
 * plan, refuse unless its digest is the one previewed, write the toon (adopt rows), then the ledger
 * (adopt and own rows). A server new to the toon is added with `source: adopted`, the transport its
 * entries' structure gives, and the rows' scope when they share one. A crash between the two leaves a listed server without a record, which the
 * next preview offers as `own`. Then `remove` rows (S3): each needs the confirmations below before
 * anything is written; each target is journaled before its removal, removed by `removeEntry` (which
 * acts only while the live fingerprint equals the recorded one) and settled by its reread. The ledger
 * drops a record only for `removed`; the journal then keeps only `unknown` targets.
 */

export type ApplyRefusalCode = SyncRefusalCode | "digest-mismatch" | "lock-busy" | "lock-failed" | "invalid-records" | "toon-write-failed" | "ledger-write-failed"
  | "user-scope-unconfirmed" | "count-unconfirmed" | "journal-unreadable" | "journal-write-failed" | "journal-clear-failed";
/**
 * Why a row was not applied: `not-in-this-step` (missing, changed, blocked, skipped-other-home),
 * `transport-unknown` (a server the toon does not list yet whose entries give no transport, or
 * disagree on it; add it to the toon by hand and it is offered as `own`), `vendors-all` (the
 * toon lists it for `all`, which cannot be extended by one vendor), `ledger-conflict` (the ledger
 * already has this target under another home or project key).
 */
export type NotAppliedCode = "not-in-this-step" | "transport-unknown" | "vendors-all" | "ledger-conflict";
export interface NotAppliedRow extends SyncRow { reason: NotAppliedCode }
/** A `remove` row's outcome; `code` is `removeEntry`'s fixed code. */
export interface RemovalRow extends SyncRow { outcome: RemoveStatus; code: RemoveCode | null }
/** Named after removals, never run by `sync`. */
export const SYNC_NEXT_STEP = "node ai-framework/scripts/mcp.mts check";
export interface ApplyOptions { now?: string; confirmUserScope?: boolean; confirmCount?: number }

export interface SyncApplyReport {
  schemaVersion: 1;
  status: "applied" | "refused";
  /** `code` is a fixed id; `detail` a fixed config or writer code, never message text. */
  refusal: { code: ApplyRefusalCode; detail: string | null } | null;
  /** The recomputed digest; null when the plan itself was refused or the lock was not taken. */
  digest: string | null;
  adopted: SyncRow[];
  owned: SyncRow[];
  notApplied: NotAppliedRow[];
  removals: RemovalRow[];
  toon: "written" | "unchanged" | "not-written";
  ledger: "written" | "unchanged" | "not-written";
  journal: "written" | "unchanged" | "not-written";
  /** `SYNC_NEXT_STEP` once an entry was removed; null otherwise. */
  nextStep: string | null;
}

export const APPLY_FIX_LINES: Readonly<Record<Exclude<ApplyRefusalCode, SyncRefusalCode>, string>> = {
  "digest-mismatch": "the plan changed since the preview; run sync again and pass its new plan",
  "lock-busy": `another write holds ${CONFIG_FILE}.lock; retry when it ends (remove the lock file only if no workflow command is running)`,
  "lock-failed": `the ${CONFIG_FILE} lock could not be created; check the project directory's permissions`,
  "invalid-records": "the ledger records this plan would write are invalid; nothing was written",
  "toon-write-failed": `${CONFIG_FILE} could not be written; nothing was written`,
  "ledger-write-failed": `the ledger was not written (a ${CONFIG_FILE} change above stays); run sync again: those servers show as own`,
  "user-scope-unconfirmed": "this plan removes entries from a user or local config, or from Codex's machine-wide config; pass --confirm-user-scope",
  "count-unconfirmed": "this plan removes more than half of the owned entries; pass --confirm-count with the number of remove rows",
  "journal-unreadable": `${JOURNAL_PATH} is unreadable, invalid or not private; nothing was written`,
  "journal-write-failed": `${JOURNAL_PATH} was not written; removals stopped there (removals above stay journaled until settled)`,
  "journal-clear-failed": `removals ran, but ${JOURNAL_PATH} could not be cleared; its settled targets stay pending until recover settles them`,
};


export function applySync(roots: McpRoots, digest: string, deps: RuntimeDeps, options: ApplyOptions = {}): SyncApplyReport {
  const now = options.now ?? new Date().toISOString();
  const report: SyncApplyReport = {
    schemaVersion: 1, status: "refused", refusal: null, digest: null, adopted: [], owned: [], notApplied: [], removals: [],
    toon: "not-written", ledger: "not-written", journal: "not-written", nextStep: null,
  };
  const refuse = (code: ApplyRefusalCode, detail: string | null = null): SyncApplyReport => ({ ...report, status: "refused", refusal: { code, detail } });
  const lock = holdConfigLock(roots.project, deps);
  if ("status" in lock) return refuse(lock.code === errorCodes.oexLockBusy ? "lock-busy" : "lock-failed");
  try {
    const state = planSync(roots, deps);
    const { plan } = state;
    if (plan.refusal) return refuse(plan.refusal.code, plan.refusal.configCode);
    report.digest = plan.digest;
    if (plan.digest !== digest) return refuse("digest-mismatch");
    // Both confirmations and the journal are checked before any write.
    const removals = state.drafts.filter((draft) => draft.group === "remove");
    if (removals.some((draft) => isUserWide(draft, roots, deps)) && options.confirmUserScope !== true) return refuse("user-scope-unconfirmed");
    if (removals.length * 2 > state.records.length && options.confirmCount !== removals.length) return refuse("count-unconfirmed", String(removals.length));
    const journaled = removals.length ? readJournal(roots.project, deps) : [];
    if (journaled === "unreadable") return refuse("journal-unreadable");
    const taken = new Set(state.records.map(targetKey));
    const servers: Record<string, McpServer> = { ...state.servers };
    const records: LedgerRecord[] = [];
    // A server the toon does not list yet: added only when every adopt row for it agrees on a known transport.
    const fresh = new Map<string, DraftRow[]>();
    for (const draft of state.drafts) {
      const server = draft.server as string;
      if (draft.group !== "adopt" || Object.hasOwn(servers, server) || taken.has(targetKey(recordOf(draft, now)))) continue;
      fresh.set(server, [...(fresh.get(server) ?? []), draft]);
    }
    for (const [server, drafts] of fresh) {
      const transports = new Set(drafts.map((draft) => draft.transport));
      const scopes = new Set(drafts.map((draft) => draft.scope as ConfigScope));
      const [transport] = transports;
      const [scope] = scopes;
      if (transports.size !== 1 || transport === null) continue;
      // Plan rows are sorted by vendor, so the list is already in order.
      const vendors = [...new Set(drafts.map((draft) => draft.vendor))];
      servers[server] = { transport, vendors, ...(scopes.size === 1 ? { scope } : {}), source: "adopted" };
    }
    for (const draft of state.drafts) {
      const skip = (reason: NotAppliedCode): void => { report.notApplied.push({ ...strip(draft), reason }); };
      if (draft.group === "unchanged" || draft.group === "remove") continue;
      if (draft.group !== "adopt" && draft.group !== "own") { skip("not-in-this-step"); continue; }
      const server = draft.server as string;
      const record = recordOf(draft, now);
      const accept = (): void => { records.push(record); (draft.group === "adopt" ? report.adopted : report.owned).push(strip(draft)); };
      if (taken.has(targetKey(record))) { skip("ledger-conflict"); continue; }
      if (draft.group === "own") { accept(); continue; }
      const listed = Object.hasOwn(servers, server) ? servers[server] : undefined;
      if (listed === undefined) { skip("transport-unknown"); continue; }
      if (listed.vendors === "all") { skip("vendors-all"); continue; }
      // Extend a listed server's vendors (a no-op for one added above); its transport, scope and source stay as they are.
      servers[server] = { ...listed, vendors: [...new Set([...listed.vendors, draft.vendor])].sort(compareText) };
      accept();
    }
    const merged = [...state.records, ...records];
    if (records.length && !isLedgerRecords(merged, deps)) return refuse("invalid-records");
    if (report.adopted.length) {
      const written = writeMcpSectionHeld(lock, { servers }, deps);
      if (written.status !== "written" && written.status !== "unchanged") return refuse("toon-write-failed", written.code ?? null);
      report.toon = written.status;
    } else report.toon = "unchanged";
    if (records.length) {
      const written = writeLedgerHeld(lock, merged, deps);
      if (written.status === "refused") return refuse("ledger-write-failed", written.code);
      report.ledger = "written";
    } else report.ledger = "unchanged";
    report.journal = "unchanged";
    if (removals.length) {
      const refusal = applyRemovals(lock, roots, removals, merged, journaled, state.projectKey, report, deps);
      if (refusal) return refuse(refusal.code, refusal.detail);
    }
    return { ...report, status: "applied" };
  } finally { lock.release(); }
}

/** The ledger record a `remove` row was planned from: same target, and this run's Claude project key for local scope. */
export function ledgerRecordFor(row: SyncRow, records: LedgerRecord[], projectKey: string | null): LedgerRecord | undefined {
  const key = JSON.stringify([row.server, row.vendor, row.scope, row.config, row.scope === "local" ? projectKey : null]);
  return records.find((item) => targetKey(item) === key);
}

/**
 * A file's identity for "same file" checks: `dev:ino` when it exists, else the realpath of its nearest existing
 * ancestor directory joined with the rest of the path (a config `install` is about to create).
 */
function fileIdentity(file: string, deps: RuntimeDeps): string | null {
  try { const stat = deps.fs.lstatSync(deps.fs.realpathSync(file)); return `${stat.dev}:${stat.ino}`; }
  catch { /* not there yet: compared by path below */ }
  let directory = deps.path.dirname(file);
  let rest = deps.path.basename(file);
  for (let depth = 0; depth < 64; depth++) {
    try { return `path:${deps.path.join(deps.fs.realpathSync(directory), rest)}`; }
    catch {
      const parent = deps.path.dirname(directory);
      if (parent === directory) return null;
      rest = deps.path.join(deps.path.basename(directory), rest);
      directory = parent;
    }
  }
  return null;
}

/**
 * True when a vendor's project-scope config file (relative to the project) is the same file as one of its user
 * configs: a project opened at the home directory. Shared by `sync --apply` and `install`.
 */
export function isUserConfigFile(vendor: string, projectFile: string, roots: McpRoots, deps: RuntimeDeps): boolean {
  if (!hasMcpAdapter(vendor)) return false;
  const locations = MCP_CONFIG_LOCATIONS[vendor];
  const id = fileIdentity(deps.path.join(roots.project, projectFile), deps);
  if (id === null) return false;
  return readVendorEntries(vendor, roots, deps).some((reading, index) => {
    const location = locations[index];
    if (reading.scope === "project" || !reading.home) return false;
    const relocated = location.relocation !== undefined && reading.config.includes(`:$${location.relocation.variable}/`);
    return fileIdentity(deps.path.join(reading.home, relocated ? (location.relocation as { file: string }).file : location.file), deps) === id;
  });
}

/**
 * Removals that reach past this project: user or local scope, every Codex removal (machine-wide),
 * and a project-scope config that is the same file as one of the vendor's user configs (`isUserConfigFile`).
 */
function isUserWide(draft: DraftRow, roots: McpRoots, deps: RuntimeDeps): boolean {
  if (draft.scope !== "project" || draft.vendor === "codex") return true;
  const own = MCP_CONFIG_LOCATIONS[draft.vendor].find((location) => location.scope === "project" && labelsOf(location).includes(draft.config as string));
  return own !== undefined && isUserConfigFile(draft.vendor, own.file, roots, deps);
}

/** Removes each `remove` row's target under the held lock, journaling it first; fills `report`. */
function applyRemovals(
  lock: HeldConfigLock, roots: McpRoots, removals: DraftRow[], records: LedgerRecord[], journaled: JournalEntry[],
  projectKey: string | null, report: SyncApplyReport, deps: RuntimeDeps,
): { code: ApplyRefusalCode; detail: string | null } | null {
  const pending = new Map(journaled.map((entry) => [targetKey(entry), entry]));
  const dropped = new Set<string>();
  for (const draft of removals) {
    // The plan put the row in `remove` from this ledger record (same target, this home and project key).
    const record = ledgerRecordFor(draft, records, projectKey);
    if (record === undefined) { report.removals.push({ ...strip(draft), outcome: "refused", code: "invalid-target" }); continue; }
    const key = targetKey(record);
    pending.set(key, journalEntryOf(record));
    const journal = writeJournalHeld(lock, [...pending.values()], deps);
    if (journal.status === "refused") return { code: "journal-write-failed", detail: journal.code };
    report.journal = "written";
    let result: { status: RemoveStatus; code: RemoveCode | null };
    // A throw is not a settled outcome: kept journaled and owned like `unknown`, and the loop goes on.
    try { result = removeEntry(journalEntryOf(record), roots, deps); }
    catch { result = { status: "unknown", code: null }; }
    report.removals.push({ ...strip(draft), outcome: result.status, code: result.code });
    if (result.status === "removed") dropped.add(key);
    // Only `unknown` stays journaled; a removed target leaves the journal once the ledger has dropped it.
    if (result.status !== "unknown" && result.status !== "removed") pending.delete(key);
  }
  if (dropped.size) {
    const written = writeLedgerHeld(lock, records.filter((record) => !dropped.has(targetKey(record))), deps);
    if (written.status === "refused") return { code: "ledger-write-failed", detail: written.code };
    report.ledger = "written";
    report.nextStep = SYNC_NEXT_STEP;
  }
  for (const key of dropped) pending.delete(key);
  const cleared = writeJournalHeld(lock, [...pending.values()], deps);
  return cleared.status === "refused" ? { code: "journal-clear-failed", detail: cleared.code } : null;
}

/** 2 refused; 1 when a removal was not confirmed `removed` (`unknown` stays journaled); else 0. */
export function applyExitCode(report: SyncApplyReport): number {
  if (report.status === "refused") return 2;
  return report.removals.some((row) => row.outcome !== "removed") ? 1 : 0;
}

export function renderSyncApply(report: SyncApplyReport): string {
  const target = (row: SyncRow): string => `${shown(row.server)}  ${shown(row.vendor)}  ${row.config ?? "no config has it"}${row.shared ? " (shared, tracked file)" : ""}`;
  const lines: string[] = [];
  if (report.refusal) {
    const { code, detail } = report.refusal;
    const fix = Object.hasOwn(APPLY_FIX_LINES, code) ? APPLY_FIX_LINES[code as keyof typeof APPLY_FIX_LINES] : SYNC_FIX_LINES[code as SyncRefusalCode];
    lines.push(`sync --apply refused (${code}${detail ? ` ${detail}` : ""}): ${fix}`);
  } else lines.push(`MCP sync applied plan ${report.digest}.`);
  for (const row of report.adopted) lines.push(`adopted: ${target(row)}`);
  for (const row of report.owned) lines.push(`owned: ${target(row)}`);
  for (const row of report.removals) lines.push(`${row.outcome === "removed" ? "removed" : `not removed (${row.outcome})`}: ${target(row)}${row.code ? ` (${row.code})` : ""}`);
  for (const row of report.notApplied) lines.push(`not applied (${row.reason}): ${row.group} ${target(row)}${row.code ? ` (${row.code})` : ""}`);
  lines.push(`${CONFIG_FILE}: ${report.toon}; ${LEDGER_PATH}: ${report.ledger}${report.journal === "written" ? `; ${JOURNAL_PATH}: written` : ""}`);
  if (report.removals.some((row) => row.outcome === "unknown")) lines.push(`unknown removals stay in ${JOURNAL_PATH} and the ledger until settled`);
  if (report.nextStep) lines.push(`next: run ${report.nextStep}`);
  return `${lines.join("\n")}\n`;
}

/*
 * `recover` (A2b S4): settles the journal's pending removals by rereading each live config, never by
 * running a vendor CLI. Under the toon lock: gone → `removed` (ledger record and journal entry
 * dropped); present with the recorded fingerprint → `kept` (still owned, journal entry dropped);
 * anything else → `changed` (journal entry kept for the owner). Ledger first, then journal, as in S3.
 */
export type RecoverOutcome = "removed" | "kept" | "changed";
export interface RecoverRow { server: string; vendor: string; scope: ConfigScope; config: string; shared: boolean; outcome: RecoverOutcome }
export interface RecoverReport {
  schemaVersion: 1;
  status: "nothing" | "recovered" | "blocked";
  /** A fixed code when blocked: lock, journal, ledger or writer; null otherwise. */
  code: string | null;
  rows: RecoverRow[];
  ledger: "written" | "unchanged";
  journal: "written" | "unchanged";
}

function settle(entry: JournalEntry, roots: McpRoots, deps: RuntimeDeps): RecoverOutcome {
  const reading = readVendorEntries(entry.vendor, roots, deps).find((item) => item.scope === entry.scope && item.config === entry.config);
  // Another home, label or Claude project key is not this target: left for the owner.
  if (reading === undefined || reading.home !== entry.home || reading.status === "config-unreadable") return "changed";
  if (reading.status === "absent") return "removed";
  if (entry.scope === "local" && reading.projectKey !== entry.projectKey) return "changed";
  const hash = reading.entries.get(entry.server);
  return hash === undefined ? "removed" : hash === entry.hash ? "kept" : "changed";
}

export function recoverJournal(roots: McpRoots, deps: RuntimeDeps): RecoverReport {
  const report: RecoverReport = { schemaVersion: 1, status: "blocked", code: null, rows: [], ledger: "unchanged", journal: "unchanged" };
  const blocked = (code: string): RecoverReport => ({ ...report, status: "blocked", code });
  const lock = holdConfigLock(roots.project, deps);
  if ("status" in lock) return blocked(lock.code === errorCodes.oexLockBusy ? "lock-busy" : "lock-failed");
  try {
    const pending = readJournal(roots.project, deps);
    if (pending === "unreadable") return blocked("journal-unreadable");
    if (pending.length === 0) return { ...report, status: "nothing" };
    const ledger = readLedger(roots.project, deps);
    if (ledger.status === "unreadable") return blocked(`ledger-${ledger.code}`);
    const left: JournalEntry[] = [];
    const gone = new Set<string>();
    for (const entry of pending) {
      const outcome = settle(entry, roots, deps);
      report.rows.push({ server: entry.server, vendor: entry.vendor, scope: entry.scope, config: entry.config, shared: entry.scope === "project", outcome });
      if (outcome === "removed") gone.add(JSON.stringify([targetKey(entry), entry.home]));
      if (outcome === "changed") left.push(entry);
    }
    // Only a record made under the same home (and Claude project key, part of the target key) is dropped.
    const records = ledger.records.filter((record) => !gone.has(JSON.stringify([targetKey(record), record.home])));
    if (records.length !== ledger.records.length) {
      const written = writeLedgerHeld(lock, records, deps);
      if (written.status === "refused") return blocked(`ledger-${written.code}`);
      report.ledger = "written";
    }
    const journal = writeJournalHeld(lock, left, deps);
    if (journal.status === "refused") return blocked(`journal-${journal.code}`);
    return { ...report, status: "recovered", code: null, journal: "written" };
  } finally { lock.release(); }
}

/** 0 nothing to do or all settled; 1 when a target is left `changed`; 2 blocked. */
export function recoverExitCode(report: RecoverReport): number {
  if (report.status === "blocked") return 2;
  return report.rows.some((row) => row.outcome === "changed") ? 1 : 0;
}

export function renderRecover(report: RecoverReport): string {
  if (report.status === "nothing") return "recover: no pending removals.\n";
  const lines = report.status === "blocked" ? [`recover blocked (${report.code}): fix it and run recover again`] : [];
  if (report.status === "recovered") lines.push(...report.rows.map((row) => `${row.outcome}: ${shown(row.server)}  ${shown(row.vendor)}  ${row.config}${row.shared ? " (shared, tracked file)" : ""}`));
  if (report.status === "recovered" && report.rows.some((row) => row.outcome === "changed")) lines.push(`changed targets stay in ${JOURNAL_PATH} for the owner to settle`);
  lines.push(`${LEDGER_PATH}: ${report.ledger}; ${JOURNAL_PATH}: ${report.journal}`);
  return `${lines.join("\n")}\n`;
}
