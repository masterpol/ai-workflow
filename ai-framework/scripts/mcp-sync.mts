/**
 * MCP sync (09b track A2). This part holds the ownership ledger `.project/mcp/managed.json`: which
 * vendor config entries the workflow added or adopted, so a later sync may remove only those. The
 * file is Git-ignored and private (0600); it stores entry fingerprints, never entry values.
 * The `sync` preview (`buildSyncPlan`) compares the toon's list, the vendor entries and the ledger
 * and writes nothing. Contract: `ai-framework/integrations/mcp.md`.
 */
import { CONFIG_FILE, errorCodes, loadConfig, oexLock } from "./runtime/config.mts";
import type { RuntimeDeps } from "./runtime/types.mts";
import { MCP_CONFIG_LOCATIONS, SERVER_NAME, hasMcpAdapter, readGuarded, readVendorEntries } from "./mcp-vendors.mts";
import type { ConfigLocation, ConfigScope, EntryReading, McpRoots, RefusalCode } from "./mcp-vendors.mts";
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

export type LedgerWriteRefusal = McpDataRefusal | "invalid-records" | "lock-busy" | "lock-failed";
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

const targetKey = (record: LedgerRecord): string =>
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
function isPrivateLedger(project: string, deps: RuntimeDeps): boolean {
  if (deps.proc.platform === "win32") return true;
  try { return (deps.fs.lstatSync(deps.path.join(deps.fs.realpathSync(project), LEDGER_PATH)).mode & 0o077) === 0; }
  catch { return false; }
}

/** Reads the ledger through the guarded reader. Codes are fixed; parser text never leaves this function. */
export function readLedger(project: string, deps: RuntimeDeps): LedgerRead {
  const read = readGuarded(project, LEDGER_PATH, MAX_LEDGER_BYTES, deps);
  if (read.status === "absent") return { status: "absent", records: [] };
  if (read.status === "refused") return { status: "unreadable", code: read.code };
  if (!isPrivateLedger(project, deps)) return { status: "unreadable", code: "not-private" };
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
  try {
    return writeMcpDataFile(base, "managed.json", serializeLedger(records), deps, {
      mode: 0o600,
      maxBytes: MAX_LEDGER_BYTES,
      isOwned: (text) => Array.isArray(parseLedger(text, deps)),
    });
  } finally { lock.release(); }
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

/** A row plus the live and ledger hashes it depends on: digested, never returned or printed. */
interface DraftRow extends SyncRow { live: string | null; owned: string | null }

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
  const row = (group: SyncGroup, server: string | null, scope: ConfigScope | null, config: string | null, live: string | null = null, ownedHash: string | null = null, code: string | null = null): DraftRow =>
    ({ group, server, vendor, scope, config, shared: scope === "project" && config !== null, code, live, owned: ownedHash });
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
      rows.push(row(group, server, reading.scope, reading.config, hash, record?.hash ?? null));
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
const rowKey = (row: SyncRow): string => JSON.stringify([SYNC_GROUPS.indexOf(row.group), row.vendor, row.server ?? "", row.config ?? "", row.scope ?? ""]);

/**
 * The `sync` preview. Reads the toon (refusing when it is absent, invalid or has no MCP section),
 * the ledger and every vendor's entries, and writes nothing.
 */
export function buildSyncPlan(roots: McpRoots, deps: RuntimeDeps): SyncPlan {
  const config = loadConfig(roots.project, deps);
  if ("status" in config) return config.status === "missing" ? refusedPlan("toon-missing") : refusedPlan("toon-invalid", stableConfigCode(config.code));
  if (config.problems.length) return refusedPlan("toon-invalid", stableConfigCode(config.problems[0].code));
  const mcp = config.model.integrations.mcp;
  if (mcp === undefined) return refusedPlan("no-mcp-section");
  const vendors = projectVendors(roots.project, deps);
  if (vendors.status !== "ok") return refusedPlan("vendors-unresolved");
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
  const rows = drafts.map(({ live: _live, owned: _owned, ...rest }) => rest);
  return { schemaVersion: 1, status: "planned", refusal: null, digest: `sha256:${deps.crypto.sha256Hex(canonical).slice(0, 16)}`, rows, invalidNameCount, unsupportedVendors };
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
