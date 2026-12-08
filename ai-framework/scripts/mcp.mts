/**
 * Read-only view of the MCP servers a project expects and which vendor configs declare them.
 * The expected list is `integrations.mcp.servers` in the project's `ai-workflow.toon`, read
 * through the config module so its built-in validator runs like for every other `loadConfig`
 * caller; the 09a `.project/mcp/registry.json` is never parsed as the list again.
 * Contract: `ai-framework/integrations/mcp.md`. `list` is offline and starts no child process.
 */
import { runDirect } from "./runtime/cli.mts";
import { CONFIG_FILE, MAX_MCP_SERVERS, errorCodes, loadConfig, writeMcpSection } from "./runtime/config.mts";
import type { McpServer } from "./runtime/config.mts";
import type { RuntimeDeps, StatLike } from "./runtime/types.mts";
import { vendorsFromConfig } from "./skill-vendors.mts";
import { getServer, isExactVersion, isRegistryName, renderFind, renderInspect, searchQuery, searchServers } from "./mcp-registry.mts";
import type { RegistryEntry } from "./mcp-registry.mts";
import { applyInstall, installApplyExitCode, installPlanExitCode, planInstall, renderInstallApply, renderInstallPlan } from "./mcp-install.mts";
import type { InstallForm, InstallOptions, InstallScope } from "./mcp-install.mts";
import { applyExitCode, applySync, buildSyncPlan, recoverExitCode, recoverJournal, renderRecover, renderSyncApply, renderSyncPlan, syncExitCode } from "./mcp-sync.mts";
import { connectMain } from "./mcp-connect.mts";
import { FIX_TEMPLATES, SERVER_NAME, hasMcpAdapter, homeLabel, readGuarded, readVendorConfigs, runVendorProbe, userHome } from "./mcp-vendors.mts";
import type { ConfigCode, ConfigReading, ConfigScope, FixId, McpRoots, ProbeReason, ProbeState, VendorProbeOutcome } from "./mcp-vendors.mts";

/** The 09a registry file: never read as the server list again; readers only report its presence so `migrate` can be suggested. */
export const REGISTRY_PATH = ".project/mcp/registry.json";
/** Shared by `list`, `check` and the doctor whenever the toon has no MCP section but a readable legacy registry file is on disk. */
export const LEGACY_MIGRATE_HINT = `legacy ${REGISTRY_PATH} is no longer read; run node ai-framework/scripts/mcp.mts migrate`;
/** Guarded-read bound for MCP project data: the vendors override and the legacy registry probe. */
const MAX_REGISTRY_BYTES = 256 * 1024;
export const VENDOR_ID = /^(?=.{1,64}$)[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TRANSPORTS = ["stdio", "http", "sse"] as const;

export type Transport = (typeof TRANSPORTS)[number];
export interface RegistryServer { id: string; transport: Transport; vendors: string[] | "all" }
/**
 * A stable code for an unreadable list: always one of the config module's fixed problem or
 * refusal codes (`CONFIG-*`, `LEXER-*`, `PARSER-*`), never a message, a path or vendor text.
 */
export type RegistryUnreadableCode = (typeof errorCodes)[keyof typeof errorCodes];
export type RegistryRead =
  | { status: "ok"; servers: RegistryServer[] }
  /** No toon, or a toon without `integrations.mcp`: nothing is expected. `legacy` flags a readable 09a registry file. */
  | { status: "absent"; legacy?: true }
  | { status: "registry-unreadable"; code: RegistryUnreadableCode };

/** Every config code is a fixed uppercase token; anything else (a registered validator is third-party code) falls back to a fixed refusal. */
const CONFIG_CODE = /^[A-Z][A-Z0-9-]{2,63}$/;
/**
 * One stable code for an unreadable toon, taken from the config refusal or the first problem.
 * The value is allow-listed so no third-party problem code, message text or path can reach output.
 */
export function stableConfigCode(code: string | undefined): RegistryUnreadableCode {
  return typeof code === "string" && CONFIG_CODE.test(code) ? (code as RegistryUnreadableCode) : errorCodes.loadConfigRefused;
}

export type DeclaredScope = ConfigScope | "both";
export type Declared =
  | { state: "declared"; scope: DeclaredScope }
  | { state: "not-declared" | "config-unreadable"; scope: null };
export type ListResult =
  | { server: string; vendor: string; supported: true; declared: Declared; configs: string[] }
  | { server: string; vendor: string; supported: false; declared: null; configs: [] };
export interface UnlistedServer { server: string; vendor: string; scope: DeclaredScope; configs: string[] }
export interface UnreadableConfig { vendor: string; config: string; code: ConfigCode }
export interface ListReport {
  schemaVersion: 1;
  /**
   * The expected-server list read (X5): `ok` — read from the toon's `integrations.mcp`;
   * `absent` — no toon or no `integrations.mcp` section, so nothing is expected (`legacy: true`
   * says a 09a registry file is still on disk); `registry-unreadable` — the toon was refused or
   * invalid, and `code` is its stable config problem or refusal code. `registry-unreadable`
   * exits 1; the other two exit 0.
   */
  registry: { status: RegistryRead["status"]; code: string | null; legacy: boolean };
  /** `unresolved`: vendor discovery failed, so servers expecting "all" have no rows. */
  vendors: { status: "ok" | "unresolved" | "not-checked"; ids: string[] };
  servers: RegistryServer[];
  results: ListResult[];
  unlisted: UnlistedServer[];
  invalidNameCount: number;
  unreadableConfigs: UnreadableConfig[];
}

/**
 * The server-list read behind `list`, `check` and the doctor. The toon is loaded through
 * `loadConfig`, so a present-but-invalid or refused file is `registry-unreadable` with its
 * stable config code (X5: never the problem text). A missing toon, or one without
 * `integrations.mcp`, is `absent` — never "every server deleted". The legacy
 * `.project/mcp/registry.json` is probed only in the `absent` case, and only to report
 * `legacy`; its bytes are never parsed as the list.
 */
export function readRegistry(project: string, deps: RuntimeDeps): RegistryRead {
  const config = loadConfig(project, deps);
  if ("status" in config) {
    if (config.status === "missing") return absentWithLegacy(project, deps);
    // A config refusal always carries one of the fixed codes; the fallback only keeps the field's type honest.
    return { status: "registry-unreadable", code: stableConfigCode(config.code) };
  }
  if (config.problems.length > 0) return { status: "registry-unreadable", code: stableConfigCode(config.problems[0].code) };
  const mcp = config.model.integrations.mcp;
  if (mcp === undefined) return absentWithLegacy(project, deps);
  // The config validator already pinned ids, transports and vendors; only the list shape is mapped.
  return {
    status: "ok",
    servers: Object.entries(mcp.servers).map(([id, server]) => ({ id, transport: server.transport, vendors: server.vendors })),
  };
}

/** `absent`, plus the legacy probe: a readable 09a registry file is reported, never parsed. */
function absentWithLegacy(project: string, deps: RuntimeDeps): RegistryRead {
  const legacy = readGuarded(project, REGISTRY_PATH, MAX_REGISTRY_BYTES, deps);
  return legacy.status === "read" ? { status: "absent", legacy: true } : { status: "absent" };
}

/** The project's vendor ids. Offline: file reads only. */
export function projectVendors(project: string, deps: RuntimeDeps): ListReport["vendors"] {
  // The override is read once, guarded; discovery consumes those same bytes and never reopens it.
  const override = readGuarded(project, ".project/skills/vendors.json", MAX_REGISTRY_BYTES, deps);
  if (override.status === "refused") return { status: "unresolved", ids: [] };
  try {
    const text = override.status === "read" ? override.text : null;
    const ids = vendorsFromConfig(project, text, deps).map((vendor) => vendor.id).filter((id) => VENDOR_ID.test(id));
    return { status: "ok", ids: ids.sort() };
  } catch {
    // The message can quote project files; the status alone is reported.
    return { status: "unresolved", ids: [] };
  }
}

/** The vendors a registry entry expects a result row for. */
export function expectedVendors(server: RegistryServer, vendors: ListReport["vendors"]): string[] {
  return server.vendors === "all" ? vendors.ids : server.vendors;
}

function scopeOf(found: ConfigReading[]): DeclaredScope {
  const scopes = new Set(found.map((reading) => reading.scope));
  return scopes.size > 1 ? "both" : found[0].scope;
}

const declaring = (readings: ConfigReading[], server: string): ConfigReading[] =>
  readings.filter((reading) => reading.status === "read" && reading.names.includes(server));

function resultFor(server: string, vendor: string, readings: ConfigReading[]): ListResult {
  if (!hasMcpAdapter(vendor)) return { server, vendor, supported: false, declared: null, configs: [] };
  const found = declaring(readings, server);
  // A config we could not read might declare the server, so it can never yield "not-declared".
  const declared: Declared = found.length
    ? { state: "declared", scope: scopeOf(found) }
    : { state: readings.some((reading) => reading.status === "config-unreadable") ? "config-unreadable" : "not-declared", scope: null };
  return { server, vendor, supported: true, declared, configs: found.map((reading) => reading.config) };
}

function addVendorFindings(report: ListReport, vendor: string, readings: ConfigReading[]): void {
  const listed = new Set(report.servers.map((server) => server.id));
  const extra = new Set<string>();
  for (const reading of readings) {
    if (reading.status === "config-unreadable") report.unreadableConfigs.push({ vendor, config: reading.config, code: reading.code });
    if (reading.status !== "read") continue;
    report.invalidNameCount += reading.invalid;
    for (const name of reading.names) if (!listed.has(name)) extra.add(name);
  }
  for (const server of [...extra].sort()) {
    const found = declaring(readings, server);
    report.unlisted.push({ server, vendor, scope: scopeOf(found), configs: found.map((reading) => reading.config) });
  }
}

/** Without a usable registry no vendor config is opened. */
export function buildList(roots: McpRoots, deps: RuntimeDeps): ListReport {
  const registry = readRegistry(roots.project, deps);
  const report: ListReport = {
    schemaVersion: 1,
    registry: {
      status: registry.status,
      code: registry.status === "registry-unreadable" ? registry.code : null,
      legacy: registry.status === "absent" && registry.legacy === true,
    },
    vendors: { status: "not-checked", ids: [] },
    servers: registry.status === "ok" ? registry.servers : [],
    results: [],
    unlisted: [],
    invalidNameCount: 0,
    unreadableConfigs: [],
  };
  if (registry.status !== "ok") return report;
  report.vendors = projectVendors(roots.project, deps);
  const named = report.servers.flatMap((server) => server.vendors === "all" ? [] : server.vendors);
  const readings = new Map<string, ConfigReading[]>();
  for (const vendor of [...new Set([...report.vendors.ids, ...named])].sort()) {
    readings.set(vendor, readVendorConfigs(vendor, roots, deps));
    addVendorFindings(report, vendor, readings.get(vendor) ?? []);
  }
  for (const server of report.servers) {
    for (const vendor of expectedVendors(server, report.vendors))report.results.push(resultFor(server.id, vendor, readings.get(vendor) ?? []));
  }
  return report;
}

/** Allow-listed again at render, so a future ingest path cannot put control characters on the terminal. */
const label = (value: string): string => SERVER_NAME.test(value) ? value : "invalid-name";

/** A config label already carries its scope; the render prints the scope once, never twice. */
const configFile = (config: string): string => config.slice(config.indexOf(":") + 1);

function describe(result: ListResult): string {
  if (!result.supported) return "unsupported";
  if (result.declared.state !== "declared") return result.declared.state;
  return `declared (${result.declared.scope}: ${result.configs.map(configFile).join(", ")})`;
}

export function renderList(report: ListReport): string {
  if (report.registry.status === "absent") {
    const lines = [`No MCP registry in ${CONFIG_FILE} (integrations.mcp); no servers expected.`];
    if (report.registry.legacy) lines.push(LEGACY_MIGRATE_HINT);
    return `${lines.join("\n")}\n`;
  }
  if (report.registry.status === "registry-unreadable") return `registry-unreadable (${report.registry.code}): ${CONFIG_FILE}\n`;
  const lines: string[] = [];
  if (report.vendors.status === "unresolved") lines.push("vendors unresolved: servers expecting all vendors are not evaluated");
  if (!report.servers.length) lines.push("The MCP registry lists no servers.");
  for (const result of report.results) lines.push(`${label(result.server)}  ${label(result.vendor)}  ${describe(result)}`);
  for (const item of report.unlisted) lines.push(`unlisted: ${label(item.server)}  ${label(item.vendor)}  ${item.scope}: ${item.configs.map(configFile).join(", ")}`);
  for (const item of report.unreadableConfigs) lines.push(`config-unreadable: ${label(item.vendor)}  ${item.config} (${item.code})`);
  if (report.invalidNameCount) lines.push(`invalid-name: ${report.invalidNameCount} server name(s) not shown`);
  return `${lines.join("\n")}\n`;
}

const USAGE = [
  "Usage: node ai-framework/scripts/mcp.mts list [--json] [--root /absolute/project]",
  "       node ai-framework/scripts/mcp.mts check [--json] [--vendor <id>] [--root /absolute/project]",
  "       node ai-framework/scripts/mcp.mts migrate [--apply] [--json] [--root /absolute/project]",
  "       node ai-framework/scripts/mcp.mts sync [--json] [--root /absolute/project]",
  "       node ai-framework/scripts/mcp.mts sync --apply --plan <digest> [--confirm-user-scope] [--confirm-count <n>] [--json] [--root /absolute/project]",
  "       node ai-framework/scripts/mcp.mts recover [--json] [--root /absolute/project]",
  "       node ai-framework/scripts/mcp.mts connect <id> [--vendor <id>] [--json] [--root /absolute/project]",
  "       node ai-framework/scripts/mcp.mts find <query, 3+ characters> [--json]",
  "       node ai-framework/scripts/mcp.mts inspect <namespace/name>[@<version>] [--json]",
  "       node ai-framework/scripts/mcp.mts install <namespace/name>[@<version>] [--form npm|pypi|remote] [--id <id>] [--vendors a,b] [--scope project|user] [--json] [--root /absolute/project]",
  "       node ai-framework/scripts/mcp.mts install <namespace/name>[@<version>] ... --apply --plan <digest> [--confirm-user-scope] [--json]",
  "find, inspect and install read the official MCP registry (the only commands that use the network);",
  "find and inspect exit 0 when found, 1 when nothing is found and 2 on a usage or registry error;",
  "install exits 0 when planned or every vendor was added, 1 when a vendor was not added and 2 when refused.",
  "connect probes one listed server and prints each fix and unset variable name; it runs no login. Run it again to recheck;",
  "it exits 0 when every listed vendor is connected, 1 when some are not and 2 on a usage error or an unknown id.",
].join("\n");

export const ACCESS_PATH = ".project/mcp/access.json";
/** Shared by the writer and every reader, so a written snapshot is always readable. */
export const MAX_ACCESS_BYTES = 8 * 1024 * 1024;

export const CLAUDE_PROBE_WARNING = "mcp: claude's own status command may update its user config and start servers you already approved";

/** One row of `access.json`: what the configs declare, what the probe found, and the fix id if any. */
export interface AccessResult {
  server: string;
  vendor: string;
  declared: Declared | null;
  probe: { state: ProbeState; reason: ProbeReason | null };
  fix: FixId | null;
}

export interface AccessFileData {
  schemaVersion: 1;
  /** The time of the oldest check run whose rows the file holds: a `--vendor` merge keeps the older time when it keeps older rows. */
  checkedAt: string;
  /** Label of the home each vendor's user config was read from (variable name or `HOME`); never a path value. */
  homes: Record<string, string | null>;
  results: AccessResult[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Probe states and reasons an access.json row may carry; shared with the doctor, which validates the same file. */
const ACCESS_PROBE_STATES = new Set<string>([
  "connected", "needs-auth", "needs-approval", "failed", "unsupported", "not-declared", "unknown",
] satisfies ProbeState[]);
const ACCESS_PROBE_REASONS = new Set<string>([
  "cli-missing", "vendor-cli-missing", "probe-failed", "probe-timeout", "probe-signal",
  "probe-output-overflow", "probe-exit", "unrecognised-output", "probe-not-listed",
  "vendor-reports-config-only", "vendor-list-disagrees", "disabled",
] satisfies ProbeReason[]);
/** Labels allowed in an access.json `homes` entry: the variable each vendor's home came from, never a path value. */
const ACCESS_HOME_LABELS: readonly string[] = ["CLAUDE_CONFIG_DIR", "CODEX_HOME", "XDG_CONFIG_HOME", "HOME"];

/** No field outside the schema: a kept row is written back as is, so an extra field would be stored again. */
const hasOnlyKeys = (value: Record<string, unknown>, keys: string[]): boolean => Object.keys(value).every((key) => keys.includes(key));

/** One access.json row, exactly as the doctor validates it; shared so a written snapshot is always readable. */
export function isMcpAccessRow(value: unknown): value is AccessResult {
  if (!isRecord(value) || !hasOnlyKeys(value, ["server", "vendor", "declared", "probe", "fix"])) return false;
  const { server, vendor, declared, probe, fix } = value;
  if (typeof server !== "string" || !SERVER_NAME.test(server) || typeof vendor !== "string" || !SERVER_NAME.test(vendor)) return false;
  if (declared !== null) {
    if (!isRecord(declared) || !hasOnlyKeys(declared, ["state", "scope"])) return false;
    if (declared.state === "declared") {
      if (!["project", "user", "local", "both"].includes(declared.scope as string)) return false;
    } else if ((declared.state !== "not-declared" && declared.state !== "config-unreadable") || declared.scope !== null) return false;
  }
  return isRecord(probe) && hasOnlyKeys(probe, ["state", "reason"]) && typeof probe.state === "string" && ACCESS_PROBE_STATES.has(probe.state)
    && (probe.reason === null || (typeof probe.reason === "string" && ACCESS_PROBE_REASONS.has(probe.reason)))
    && (fix === null || (typeof fix === "string" && Object.hasOwn(FIX_TEMPLATES, fix)));
}

/** `checkedAt` exactly as the doctor validates it: an ISO instant that round-trips through `Date`. */
export function isAccessCheckedAt(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(value)) return false;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 19) === value.slice(0, 19);
}

/** `homes` exactly as the doctor validates it: vendor keys under the server-name grammar, labels null or one of the fixed variables. */
export function isAccessHomes(value: unknown): value is Record<string, string | null> {
  return isRecord(value) && Object.entries(value).every(([vendor, label]) =>
    SERVER_NAME.test(vendor) && (label === null || (typeof label === "string" && ACCESS_HOME_LABELS.includes(label))));
}

/** The whole access.json snapshot the doctor accepts; the `--vendor` merge trusts a previous file only when this passes. */
export function isMcpAccessData(value: unknown): value is AccessFileData {
  return isRecord(value) && value.schemaVersion === 1 && isAccessCheckedAt(value.checkedAt)
    && isAccessHomes(value.homes) && Array.isArray(value.results) && value.results.every((row) => isMcpAccessRow(row));
}

export interface CheckReport {
  schemaVersion: 1;
  registry: ListReport["registry"];
  vendors: ListReport["vendors"];
  checkedAt: string;
  homes: Record<string, string | null>;
  results: AccessResult[];
  /** Connected servers a vendor reports outside the registry and readable configs, as a count; names are never kept. */
  vendorOnly: { vendor: string; connected: number }[];
}

export type CheckReportPrinted = CheckReport & { access: { status: "written" | "refused" | "skipped"; code: string | null } };

export interface CheckOptions {
  vendor?: string | undefined;
  /** Only this server's rows are probed and reported (`connect`). */
  server?: string | undefined;
  /** Called once, before the Claude status command is run. */
  beforeClaudeProbe?: (() => void) | undefined;
}

function fixForReason(reason: ProbeReason): FixId | null {
  return reason === "cli-missing" || reason === "vendor-cli-missing" ? "vendor-cli-missing" : null;
}

function probeForResult(server: string, declared: Declared, outcome: VendorProbeOutcome): { probe: AccessResult["probe"]; fix: FixId | null } {
  if (outcome.kind === "no-data") return { probe: { state: "unknown", reason: outcome.reason }, fix: fixForReason(outcome.reason) };
  if (outcome.kind === "opencode") {
    // "No MCP servers configured" is only an answer when our configs agree that nothing is declared.
    if (declared.state === "not-declared") return { probe: { state: "not-declared", reason: null }, fix: null };
    return { probe: { state: "unknown", reason: "vendor-list-disagrees" }, fix: null };
  }
  const entry = outcome.kind === "claude" ? outcome.probe.entries.get(server) : outcome.entries.find((item) => item.name === server);
  if (!entry) {
    // The probe ran and did not name this server: the configs are right that the vendor lacks it,
    // unless a config we could not read might still hold it.
    if (declared.state === "not-declared") return { probe: { state: "not-declared", reason: null }, fix: null };
    return { probe: { state: "unknown", reason: "probe-not-listed" }, fix: null };
  }
  if (outcome.kind === "claude") {
    const fix = entry.state === "needs-auth" ? "claude-login" : entry.state === "needs-approval" ? "approve-in-claude" : null;
    return { probe: { state: entry.state, reason: entry.reason }, fix };
  }
  // Codex reports configuration only: enabled, auth, and no connection state.
  if (!entry.enabled) return { probe: { state: "failed", reason: "disabled" }, fix: "codex-enable" };
  if (entry.authStatus === "not_logged_in") return { probe: { state: "needs-auth", reason: null }, fix: "codex-login" };
  return { probe: { state: "unknown", reason: "vendor-reports-config-only" }, fix: null };
}

/**
 * Runs `list` and one probe per vendor that has rows, then maps each row to its access result.
 * Probes go through the injected RuntimeDeps; a vendor whose CLI is missing, fails or prints
 * nothing recognisable is `unknown`, and the whole check still succeeds.
 */
export function buildCheck(roots: McpRoots, deps: RuntimeDeps, options: CheckOptions = {}): CheckReport {
  const list = buildList(roots, deps);
  const rows = list.results.filter((row) => (options.vendor === undefined || row.vendor === options.vendor)
    && (options.server === undefined || row.server === options.server));
  const report: CheckReport = {
    schemaVersion: 1,
    registry: list.registry,
    vendors: list.vendors,
    checkedAt: new Date(deps.clock.now()).toISOString(),
    homes: {},
    results: [],
    vendorOnly: [],
  };
  const outcomes = new Map<string, VendorProbeOutcome>();
  for (const vendor of [...new Set(rows.map((row) => row.vendor))].sort()) {
    report.homes[vendor] = hasMcpAdapter(vendor) ? homeLabel(vendor, deps.proc.env, deps) : null;
    if (!hasMcpAdapter(vendor)) continue;
    if (vendor === "claude-code") options.beforeClaudeProbe?.();
    outcomes.set(vendor, runVendorProbe(vendor, roots.project, deps));
  }
  for (const row of rows) {
    if (!row.supported) {
      report.results.push({ server: row.server, vendor: row.vendor, declared: null, probe: { state: "unsupported", reason: null }, fix: null });
      continue;
    }
    const outcome = outcomes.get(row.vendor);
    const mapped = outcome
      ? probeForResult(row.server, row.declared, outcome)
      : { probe: { state: "unknown" as ProbeState, reason: null as ProbeReason | null }, fix: null as FixId | null };
    report.results.push({ server: row.server, vendor: row.vendor, declared: row.declared, probe: mapped.probe, fix: mapped.fix });
  }
  const claude = outcomes.get("claude-code");
  if (claude?.kind === "claude" && claude.probe.vendorOnlyConnected > 0) {
    report.vendorOnly.push({ vendor: "claude-code", connected: claude.probe.vendorOnlyConnected });
  }
  return report;
}

export type AccessRefusal = "symlink" | "no-directory" | "not-regular-file" | "oversize" | "changed" | "write-failed";
export type AccessWrite = { status: "written" } | { status: "refused"; code: AccessRefusal };
/** The only files `writeMcpDataFile` may write, all under `.project/mcp/`. */
export const MCP_DATA_FILES = ["access.json", "managed.json", "journal.json"] as const;
export type McpDataFile = (typeof MCP_DATA_FILES)[number];
/** `foreign`: an existing file the caller's `isOwned` does not accept; `bad-name`: a name outside `MCP_DATA_FILES`. */
export type McpDataRefusal = AccessRefusal | "foreign" | "bad-name";
export type McpDataWrite = { status: "written" } | { status: "refused"; code: McpDataRefusal };
export interface McpDataOptions {
  /** Permission bits. A private mode (no group or other bits) is set exactly and checked after publishing; a shared one follows the umask. */
  mode: number;
  maxBytes: number;
  /** When given, an existing destination is replaced only if its current text passes. */
  isOwned?: (text: string) => boolean;
}

const LINK_UNSUPPORTED = new Set<unknown>(["EPERM", "ENOTSUP", "EOPNOTSUPP", "ENOSYS", "EXDEV"]);
const codeOf = (error: unknown): unknown => (error as { code?: unknown } | null)?.code;
const refuse = (code: McpDataRefusal): McpDataWrite => ({ status: "refused", code });
const isSameFile = (left: StatLike, right: StatLike): boolean => left.dev === right.dev && left.ino === right.ino;
/** Same file and, as far as stat can tell, same content: an in-place edit changes size or mtime. */
const isSameVersion = (left: StatLike, right: StatLike): boolean => isSameFile(left, right)
  && left.size === right.size && left.mtimeMs === right.mtimeMs;

/** `null` only for a missing path; every other inspection failure throws. */
function lstatIfPresent(file: string, deps: RuntimeDeps): StatLike | null {
  try { return deps.fs.lstatSync(file); }
  catch (error) {
    if (codeOf(error) === "ENOENT") return null;
    throw error;
  }
}

interface PinnedDirectory { directory: string; stat: StatLike }

/** Creates `.project/mcp` one level at a time; each level must be a real directory, so the write stays in the project. */
function pinDirectories(project: string, deps: RuntimeDeps): PinnedDirectory[] | AccessRefusal {
  // The project root (already a realpath) is pinned too, so moving it and linking its old name elsewhere is caught.
  const rootStat = deps.fs.lstatSync(project);
  if (rootStat.isSymbolicLink()) return "symlink";
  if (!rootStat.isDirectory()) return "no-directory";
  const pinned: PinnedDirectory[] = [{ directory: project, stat: rootStat }];
  let directory = project;
  for (const part of [".project", "mcp"]) {
    directory = deps.path.join(directory, part);
    let stat = lstatIfPresent(directory, deps);
    if (!stat) {
      deps.fs.mkdirSync(directory, { recursive: false });
      stat = deps.fs.lstatSync(directory);
    }
    if (stat.isSymbolicLink()) return "symlink";
    if (!stat.isDirectory()) return "no-directory";
    pinned.push({ directory, stat });
  }
  return pinned;
}

function inspectDestination(file: string, deps: RuntimeDeps): { stat: StatLike | null } | { code: AccessRefusal } {
  const stat = lstatIfPresent(file, deps);
  if (stat?.isSymbolicLink()) return { code: "symlink" };
  if (stat && !stat.isFile()) return { code: "not-regular-file" };
  return { stat };
}

const areUnchanged = (pinned: PinnedDirectory[], deps: RuntimeDeps): boolean => pinned.every(({ directory, stat }) => {
  const current = lstatIfPresent(directory, deps);
  return current !== null && isSameFile(current, stat);
});

/** The temp file must still be the one this call wrote: same file, size, mtime and permission bits as right after the write. */
function isOwnTemp(temp: string, written: StatLike, deps: RuntimeDeps): boolean {
  const current = lstatIfPresent(temp, deps);
  return current !== null && current.isFile() && isSameVersion(current, written) && (current.mode & 0o7777) === (written.mode & 0o7777);
}

/**
 * A first write is published with an exclusive hard link, so a file created meanwhile is never
 * overwritten. Where the file system has no hard links, the destination and the temp file are
 * checked once more just before the rename.
 */
function publish(temp: string, destination: string, isNew: boolean, recheck: () => boolean, deps: RuntimeDeps): McpDataWrite {
  if (isNew) {
    try {
      deps.fs.linkSync(temp, destination);
      return { status: "written" };
    } catch (error) {
      if (codeOf(error) === "EEXIST") return refuse("changed");
      if (!LINK_UNSUPPORTED.has(codeOf(error))) throw error;
    }
    // The destination is looked up last, right before the rename, to keep the unguarded window to one call.
    if (!recheck() || lstatIfPresent(destination, deps) !== null) return refuse("changed");
  }
  deps.fs.renameSync(temp, destination);
  return { status: "written" };
}

/** Writes `access.json` through `writeMcpDataFile`: mode 0644 under the umask, the shared byte bound, no ownership check. */
export function writeAccessJson(project: string, text: string, deps: RuntimeDeps): AccessWrite {
  return writeMcpDataFile(project, "access.json", text, deps, { mode: 0o644, maxBytes: MAX_ACCESS_BYTES }) as AccessWrite;
}

/**
 * Writes `.project/mcp/<name>` through a temp file opened `wx` in the same directory, so a failed
 * write leaves the previous file byte-identical. Symlinked or non-directory ancestors and a
 * non-regular destination are refused, all of them are inspected again just before publishing,
 * and only a temp file this call created is removed. With `isOwned`, an existing destination whose
 * text does not pass is refused as `foreign` and never replaced.
 */
export function writeMcpDataFile(project: string, name: McpDataFile, text: string, deps: RuntimeDeps, options: McpDataOptions): McpDataWrite {
  const { fs, path } = deps;
  if (!(MCP_DATA_FILES as readonly string[]).includes(name)) return refuse("bad-name");
  if (new TextEncoder().encode(text).length > options.maxBytes) return refuse("oversize");
  let pinned: PinnedDirectory[] | AccessRefusal;
  try { pinned = pinDirectories(fs.realpathSync(project), deps); }
  catch { return refuse("no-directory"); }
  if (typeof pinned === "string") return refuse(pinned);
  const { directory } = pinned[pinned.length - 1];
  const destination = path.join(directory, name);
  const temp = path.join(directory, `.${name}.${deps.crypto.randomUUID()}.tmp`);
  const isPrivate = (options.mode & 0o077) === 0;
  let created: StatLike | undefined;
  let written: StatLike | undefined;
  try {
    const before = inspectDestination(destination, deps);
    if ("code" in before) return refuse(before.code);
    // Read after `before`: an edit made after the ownership check changes the version compared at publish.
    if (before.stat && options.isOwned) {
      const current = readGuarded(pinned[0].directory, `.project/mcp/${name}`, options.maxBytes, deps);
      // Anything not read and accepted, including a file gone since `before`, is not proven owned.
      if (current.status !== "read" || !options.isOwned(current.text)) return refuse("foreign");
    }
    const handle = fs.openSync(temp, "wx", options.mode);
    try {
      created = fs.fstatSync(handle);
      if (isPrivate) fs.fchmodSync(handle, options.mode);
      fs.writeFileSync(handle, text);
      written = fs.fstatSync(handle);
      fs.fsyncSync(handle);
    } finally { fs.closeSync(handle); }
    const length = new TextEncoder().encode(text).length;
    if ((written as StatLike).size !== length) return refuse("write-failed");
    const recheck = (): boolean => areUnchanged(pinned as PinnedDirectory[], deps) && isOwnTemp(temp, written as StatLike, deps);
    if (!recheck()) return refuse("changed");
    const after = inspectDestination(destination, deps);
    if ("code" in after) return refuse(after.code);
    const isSame = before.stat && after.stat ? isSameVersion(before.stat, after.stat) : before.stat === after.stat;
    if (!isSame) return refuse("changed");
    const published = publish(temp, destination, before.stat === null, recheck, deps);
    if (published.status !== "written" || !isPrivate) return published;
    // A private file must be on disk as this call wrote it, with exactly the private mode.
    const final = lstatIfPresent(destination, deps);
    return final !== null && isSameFile(final, written as StatLike) && (final.mode & 0o7777) === options.mode ? published : refuse("changed");
  } catch {
    return refuse("write-failed");
  } finally {
    if (created) removeOwnTemp(temp, created, pinned, deps);
  }
}

/** After a rename the temp name is gone; a swapped ancestor or a file that is not ours is left alone. */
function removeOwnTemp(temp: string, created: StatLike, pinned: PinnedDirectory[], deps: RuntimeDeps): void {
  try {
    if (!areUnchanged(pinned, deps)) return;
    const current = lstatIfPresent(temp, deps);
    if (current && isSameFile(current, created)) deps.fs.unlinkSync(temp);
  } catch { /* best effort; the write outcome is already decided */ }
}

/**
 * The `access.json` snapshot a check run writes. Without `--vendor` the file is fully replaced.
 * With `--vendor <id>` the previous snapshot is read through the same guarded reader and
 * validated with the doctor's rules: an unreadable or invalid previous file means only this
 * run's rows are written. Otherwise every previous row for other vendors is kept with its home
 * label, the checked vendor's rows are replaced by this run's rows — so its rows for servers no
 * longer in the list are dropped — and `checkedAt` is this run's time, the time of the last
 * check run, even though the other vendors' rows may be older.
 */
export function mergedAccessData(project: string, report: CheckReport, vendor: string | undefined, deps: RuntimeDeps): AccessFileData {
  if (vendor === undefined) return { schemaVersion: 1, checkedAt: report.checkedAt, homes: report.homes, results: report.results };
  return mergeAccessRows(project, report, (row) => row.vendor !== vendor, deps, vendor);
}

/**
 * The previous `access.json`, read through the guarded reader and validated with the doctor's rules,
 * keeping the rows `keep` accepts, then this run's rows. An unreadable or invalid previous file means
 * only this run's rows. `dropHome` removes that vendor's previous home label before this run's labels
 * are merged in. When older rows are kept, `checkedAt` stays the older time, so refreshing part of
 * the file never hides stale rows. Shared by `check --vendor` and `connect`.
 */
export function mergeAccessRows(project: string, report: CheckReport, keep: (row: AccessResult) => boolean, deps: RuntimeDeps, dropHome?: string): AccessFileData {
  const fresh: AccessFileData = { schemaVersion: 1, checkedAt: report.checkedAt, homes: report.homes, results: report.results };
  const previous = readGuarded(project, ACCESS_PATH, MAX_ACCESS_BYTES, deps);
  if (previous.status !== "read") return fresh;
  let value: unknown;
  try { value = JSON.parse(previous.text); }
  catch { return fresh; }
  if (!isMcpAccessData(value)) return fresh;
  const homes: Record<string, string | null> = {};
  for (const [id, label] of Object.entries(value.homes)) if (id !== dropHome) homes[id] = label;
  const kept = value.results.filter(keep);
  const checkedAt = kept.length > 0 && Date.parse(value.checkedAt) < Date.parse(report.checkedAt) ? value.checkedAt : report.checkedAt;
  return { schemaVersion: 1, checkedAt, homes: { ...homes, ...report.homes }, results: [...kept, ...report.results] };
}

function describeAccessDeclared(declared: AccessResult["declared"]): string {
  if (declared === null) return "unsupported";
  if (declared.state !== "declared") return declared.state;
  return `declared (${declared.scope})`;
}

export function renderCheck(report: CheckReportPrinted): string {
  const lines: string[] = [];
  if (report.registry.status === "absent") {
    lines.push(`No MCP registry in ${CONFIG_FILE} (integrations.mcp); nothing to check.`);
    if (report.registry.legacy) lines.push(LEGACY_MIGRATE_HINT);
  }
  if (report.registry.status === "registry-unreadable") lines.push(`registry-unreadable (${report.registry.code}): ${CONFIG_FILE}`);
  if (report.vendors.status === "unresolved") lines.push("vendors unresolved: servers expecting all vendors are not evaluated");
  for (const result of report.results) {
    const probe = result.probe.reason === null ? result.probe.state : `${result.probe.state} (${result.probe.reason})`;
    const fix = result.fix === null ? "" : `  fix: ${result.fix} — ${FIX_TEMPLATES[result.fix]}`;
    lines.push(`${label(result.server)}  ${label(result.vendor)}  ${describeAccessDeclared(result.declared)}  ${probe}${fix}`);
  }
  for (const [vendor, home] of Object.entries(report.homes)) if (home !== null) lines.push(`home: ${label(vendor)} ${home}`);
  for (const item of report.vendorOnly) lines.push(`${label(item.vendor)}: ${item.connected} vendor-only connected server(s) not in the registry or readable configs`);
  if (report.access.status === "written") lines.push(`access: written to ${ACCESS_PATH}`);
  else if (report.access.status === "refused") lines.push(`access: write refused (${report.access.code})`);
  else lines.push("access: not written");
  return `${lines.join("\n")}\n`;
}

// ---- migrate: the 09a registry.json moves into the toon's integrations.mcp (pitch 09b A1 S3) ----

export type MigrateStatus = "nothing" | "preview" | "migrated" | "unchanged" | "conflict" | "refused";
export interface MigrateReport {
  schemaVersion: 1;
  status: MigrateStatus;
  /** Servers the migration adds to the toon (previewed or written). */
  added: string[];
  /** Servers already in the toon with the same transport and vendors. */
  present: string[];
  /** Servers in both with different fields: the migration stops and writes nothing. */
  conflicts: string[];
  /** A fixed code when `refused`; never message text or a path. */
  code: string | null;
}

const FORBIDDEN_IDS = new Set(["__proto__", "constructor", "prototype"]);

/** 09a's registry schema (`integrations/mcp.md`, "Registry"): strict, every field required, nothing else allowed. */
export function parseLegacyRegistry(text: string): { ok: true; servers: RegistryServer[] } | { ok: false } {
  let value: unknown;
  try { value = JSON.parse(text); } catch { return { ok: false }; }
  const isObject = (item: unknown): item is Record<string, unknown> => typeof item === "object" && item !== null && !Array.isArray(item);
  if (!isObject(value) || value.schemaVersion !== 1 || !Array.isArray(value.servers) || value.servers.length > 256
    || Object.keys(value).some((key) => key !== "schemaVersion" && key !== "servers")) return { ok: false };
  const servers: RegistryServer[] = [];
  const seen = new Set<string>();
  for (const entry of value.servers) {
    if (!isObject(entry) || Object.keys(entry).some((key) => !["id", "transport", "vendors"].includes(key))) return { ok: false };
    const { id, transport, vendors } = entry;
    // `constructor` and `prototype` pass the name grammar but can never be toon keys, so the file is invalid, not a later write error.
    if (typeof id !== "string" || !SERVER_NAME.test(id) || FORBIDDEN_IDS.has(id) || seen.has(id)) return { ok: false };
    if (typeof transport !== "string" || !(TRANSPORTS as readonly string[]).includes(transport)) return { ok: false };
    const vendorsOk = vendors === "all" || (Array.isArray(vendors) && vendors.length > 0 && vendors.length <= 32
      && vendors.every((item) => typeof item === "string" && VENDOR_ID.test(item)));
    if (!vendorsOk) return { ok: false };
    seen.add(id);
    servers.push({ id, transport: transport as Transport, vendors: vendors === "all" ? "all" : [...new Set(vendors as string[])] });
  }
  return { ok: true, servers };
}

const sameVendors = (left: "all" | string[], right: "all" | string[]): boolean =>
  left === "all" || right === "all" ? left === right : JSON.stringify([...left].sort()) === JSON.stringify([...right].sort());

/**
 * Moves the 09a registry into `integrations.mcp` of the toon. Preview unless `apply`. Only adds:
 * a server already in the toon with the same fields is left alone, one with different fields is a
 * conflict and nothing is written. A missing toon is refused (`toon-missing`). Migrated servers carry no `scope` or `source`, so they gain no
 * removal authority (pitch 09b, K20). `registry.json` is never modified or deleted. Rerunning after
 * an interruption reaches the same result.
 */
export function buildMigration(project: string, deps: RuntimeDeps, apply: boolean): MigrateReport {
  const report = (status: MigrateStatus, fields: Partial<MigrateReport> = {}): MigrateReport =>
    ({ schemaVersion: 1, status, added: [], present: [], conflicts: [], code: null, ...fields });
  const legacy = readGuarded(project, REGISTRY_PATH, MAX_REGISTRY_BYTES, deps);
  if (legacy.status === "absent") return report("nothing");
  if (legacy.status === "refused") return report("refused", { code: "registry-unreadable" });
  const parsed = parseLegacyRegistry(legacy.text);
  if (!parsed.ok) return report("refused", { code: "registry-invalid" });
  const config = loadConfig(project, deps);
  // The toon must exist: `config-migrate --apply` creates it with its required sections.
  if ("status" in config) return report("refused", { code: config.status === "missing" ? "toon-missing" : stableConfigCode(config.code) });
  if (config.problems.length) return report("refused", { code: stableConfigCode(config.problems[0].code) });
  const current: Record<string, McpServer> = config.model.integrations.mcp?.servers ?? {};
  const added: string[] = [];
  const present: string[] = [];
  const conflicts: string[] = [];
  const merged: Record<string, McpServer> = { ...current };
  for (const server of parsed.servers) {
    const existing = Object.hasOwn(current, server.id) ? current[server.id] : undefined;
    if (existing === undefined) {
      added.push(server.id);
      merged[server.id] = { transport: server.transport, vendors: server.vendors };
    } else if (existing.transport === server.transport && sameVendors(existing.vendors, server.vendors)) {
      present.push(server.id);
    } else {
      conflicts.push(server.id);
    }
  }
  const lists = { added: added.sort(), present: present.sort(), conflicts: conflicts.sort() };
  if (conflicts.length) return report("conflict", lists);
  if (Object.keys(merged).length > MAX_MCP_SERVERS) return report("refused", { ...lists, code: errorCodes.mcpServersOverLimit });
  if (!added.length && config.model.integrations.mcp !== undefined) return report("unchanged", lists);
  const write = writeMcpSection(project, { servers: merged }, deps, { dryRun: !apply });
  if (write.status === "refused") return report("refused", { ...lists, code: stableConfigCode(write.code) });
  if (!apply) return report("preview", lists);
  return report(write.status === "unchanged" ? "unchanged" : "migrated", lists);
}

export function renderMigration(report: MigrateReport): string {
  const lines: string[] = [];
  const list = (items: string[]): string => (items.length ? items.join(", ") : "none");
  switch (report.status) {
    case "nothing": lines.push(`No ${REGISTRY_PATH}; nothing to migrate.`); break;
    case "refused":
      if (report.code === "toon-missing") lines.push(`migrate refused (toon-missing): create ${CONFIG_FILE} first with node ai-framework/scripts/config-migrate.mts --apply`);
      else if (report.code === "OEX-LOCK-BUSY") lines.push(`migrate refused (OEX-LOCK-BUSY): another config write holds ${CONFIG_FILE}.lock; if no write is running, remove that lock file and retry`);
      else lines.push(`migrate refused (${report.code})`);
      break;
    case "conflict": lines.push(`migrate stopped: ${list(report.conflicts)} already in ${CONFIG_FILE} with different fields; nothing written.`); break;
    case "unchanged": lines.push(`${CONFIG_FILE} already lists every server in ${REGISTRY_PATH}; nothing written.`); break;
    case "preview": lines.push(`Would add to ${CONFIG_FILE} integrations.mcp: ${list(report.added)}. Run again with --apply to write.`); break;
    case "migrated": lines.push(`Added to ${CONFIG_FILE} integrations.mcp: ${list(report.added)}.`); break;
  }
  if (report.present.length) lines.push(`Already present: ${list(report.present)}.`);
  if (report.status === "migrated" || report.status === "unchanged") {
    lines.push(`${REGISTRY_PATH} is no longer read; keep it for teammates on older versions or delete it.`);
  }
  return `${lines.join("\n")}\n`;
}

/**
 * CLI entry. `argv` excludes the script path. Exit 1 on a usage error, an unreadable registry or a refused access write.
 * `sync` (preview) exits 0 with nothing to do, 1 with rows to act on and 2 when refused, on a usage error or a failure;
 * `sync --apply --plan <digest>` exits 0 when applied (or nothing to apply), 1 when a removal was not confirmed and 2 otherwise;
 * `recover` exits 0 when nothing is pending or all settled, 1 when a target is left changed and 2 when blocked.
 * `find` and `inspect` (async, the only network commands) exit 0 when found, 1 when nothing or no such server is found,
 * 2 on a usage or registry error.
 */
export function main(argv: string[], deps: RuntimeDeps): number | Promise<number> {
  const [action, ...rest] = argv;
  if (action === "find" || action === "inspect") return registryMain(action, rest, deps);
  if (action === "install") return installMain(rest, deps);
  if (action === "connect") return connectMain(rest, deps, USAGE);
  let root = deps.proc.cwd();
  let isJson = false;
  let vendor: string | undefined;
  let isApply = false;
  let planDigest: string | undefined;
  let confirmUserScope = false;
  let confirmCount: number | undefined;
  let isValid = action === "list" || action === "check" || action === "migrate" || action === "sync" || action === "recover";
  for (let index = 0; index < rest.length; index++) {
    if (rest[index] === "--json") isJson = true;
    else if ((action === "migrate" || action === "sync") && rest[index] === "--apply") isApply = true;
    else if (action === "sync" && rest[index] === "--plan" && rest[index + 1]) planDigest = rest[++index];
    else if (action === "sync" && rest[index] === "--confirm-user-scope") confirmUserScope = true;
    else if (action === "sync" && rest[index] === "--confirm-count" && /^[0-9]{1,4}$/.test(rest[index + 1] ?? "")) confirmCount = Number(rest[++index]);
    else if (rest[index] === "--root" && rest[index + 1]) root = rest[++index];
    else if (action === "check" && rest[index] === "--vendor" && rest[index + 1]) vendor = rest[++index];
    else isValid = false;
  }
  if (vendor !== undefined && !VENDOR_ID.test(vendor)) isValid = false;
  if (action === "sync" && (isApply !== (planDigest !== undefined) || (!isApply && (confirmUserScope || confirmCount !== undefined)))) isValid = false;
  if (!isValid) {
    deps.io.stderr.write(`${USAGE}\n`);
    return action === "sync" || action === "recover" ? 2 : 1;
  }
  try {
    const project = deps.fs.realpathSync(deps.path.resolve(root));
    if (action === "migrate") {
      const report = buildMigration(project, deps, isApply);
      deps.io.stdout.write(isJson ? `${JSON.stringify(report, null, 2)}\n` : renderMigration(report));
      return report.status === "refused" || report.status === "conflict" ? 1 : 0;
    }
    if (action === "recover") {
      const report = recoverJournal({ project, home: userHome(deps) }, deps);
      deps.io.stdout.write(isJson ? `${JSON.stringify(report, null, 2)}\n` : renderRecover(report));
      return recoverExitCode(report);
    }
    if (action === "sync" && planDigest !== undefined) {
      const report = applySync({ project, home: userHome(deps) }, planDigest, deps, { confirmUserScope, confirmCount });
      deps.io.stdout.write(isJson ? `${JSON.stringify(report, null, 2)}\n` : renderSyncApply(report));
      return applyExitCode(report);
    }
    if (action === "sync") {
      const plan = buildSyncPlan({ project, home: userHome(deps) }, deps);
      deps.io.stdout.write(isJson ? `${JSON.stringify(plan, null, 2)}\n` : renderSyncPlan(plan));
      return syncExitCode(plan);
    }
    if (action === "list") {
      const report = buildList({ project, home: userHome(deps) }, deps);
      deps.io.stdout.write(isJson ? `${JSON.stringify(report, null, 2)}\n` : renderList(report));
      return report.registry.status === "registry-unreadable" ? 1 : 0;
    }
    // stderr, so the line precedes the results in both modes and `--json` stdout stays parseable.
    const beforeClaudeProbe = (): void => { deps.io.stderr.write(`${CLAUDE_PROBE_WARNING}\n`); };
    const report = buildCheck({ project, home: userHome(deps) }, deps, { vendor, beforeClaudeProbe });
    if (report.registry.status === "registry-unreadable") {
      // Nothing was checked; the previous access.json is left exactly as it was.
      const printed: CheckReportPrinted = { ...report, access: { status: "skipped", code: null } };
      deps.io.stdout.write(isJson ? `${JSON.stringify(printed, null, 2)}\n` : renderCheck(printed));
      return 1;
    }
    const access = mergedAccessData(project, report, vendor, deps);
    const write = writeAccessJson(project, `${JSON.stringify(access, null, 2)}\n`, deps);
    const printed: CheckReportPrinted = {
      ...report,
      access: { status: write.status === "written" ? "written" : "refused", code: write.status === "refused" ? write.code : null },
    };
    deps.io.stdout.write(isJson ? `${JSON.stringify(printed, null, 2)}\n` : renderCheck(printed));
    if (write.status === "refused") {
      deps.io.stderr.write(`mcp: access write refused (${printed.access.code})\n`);
      return 1;
    }
    return 0;
  } catch (error) {
    const code = (error as { code?: unknown } | null)?.code;
    deps.io.stderr.write(`mcp: ${action} failed (${typeof code === "string" && /^[A-Z]{1,32}$/.test(code) ? code : "error"})\n`);
    return action === "sync" || action === "recover" ? 2 : 1;
  }
}

// ---- find and inspect: the official registry, read through its strict projection (pitch 09b B1 S2) ----

/** `--json` payloads: the projection only, never registry text outside it. */
export interface FindReport { schemaVersion: 1; status: "ok" | "error"; code: string | null; servers: RegistryEntry[]; more: boolean }
export interface InspectReport { schemaVersion: 1; status: "ok" | "error"; code: string | null; server: RegistryEntry | null }

async function registryMain(action: "find" | "inspect", rest: string[], deps: RuntimeDeps): Promise<number> {
  const isJson = rest.includes("--json");
  const positional = rest.filter((arg) => arg !== "--json");
  const target = positional.length === 1 ? positional[0] : "";
  const at = target.indexOf("@");
  const name = at < 0 ? target : target.slice(0, at);
  const version = at < 0 ? "latest" : target.slice(at + 1);
  const query = action === "find" ? searchQuery(target) : null;
  const valid = action === "find" ? query !== null : isRegistryName(name) && (version === "latest" || isExactVersion(version));
  if (!valid) {
    deps.io.stderr.write(`${USAGE}\n`);
    return 2;
  }
  const failed = (code: string): number => {
    const missing = code === "not-found";
    if (isJson) {
      const report: FindReport | InspectReport = action === "find"
        ? { schemaVersion: 1, status: "error", code, servers: [], more: false }
        : { schemaVersion: 1, status: "error", code, server: null };
      deps.io.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    } else deps.io.stderr.write(missing ? `mcp: ${action}: no such registry server (not-found)\n` : `mcp: ${action} failed (${code})\n`);
    return missing ? 1 : 2;
  };
  if (action === "find") {
    const result = await searchServers(query ?? "", deps);
    if (!result.ok) return failed(result.code);
    const report: FindReport = { schemaVersion: 1, status: "ok", code: null, ...result.value };
    deps.io.stdout.write(isJson ? `${JSON.stringify(report, null, 2)}\n` : renderFind(report.servers, report.more));
    return report.servers.length ? 0 : 1;
  }
  const result = await getServer(name, version, deps);
  if (!result.ok) return failed(result.code);
  const report: InspectReport = { schemaVersion: 1, status: "ok", code: null, server: result.value };
  deps.io.stdout.write(isJson ? `${JSON.stringify(report, null, 2)}\n` : renderInspect(result.value));
  return 0;
}

// ---- install (pitch 09b B1 S4): preview, then apply under one toon lock ----

async function installMain(rest: string[], deps: RuntimeDeps): Promise<number> {
  const options: InstallOptions = {};
  let target: string | undefined;
  let root = deps.proc.cwd();
  let isJson = false;
  let planDigest: string | undefined;
  let isApply = false;
  let confirmUserScope = false;
  let isValid = true;
  for (let index = 0; index < rest.length; index++) {
    const arg = rest[index];
    const value = rest[index + 1];
    if (arg === "--json") isJson = true;
    else if (arg === "--apply") isApply = true;
    else if (arg === "--confirm-user-scope") confirmUserScope = true;
    else if (arg === "--plan" && value) { planDigest = value; index++; }
    else if (arg === "--root" && value) { root = value; index++; }
    else if (arg === "--form" && (value === "npm" || value === "pypi" || value === "remote")) { options.form = value as InstallForm; index++; }
    else if (arg === "--id" && value && SERVER_NAME.test(value)) { options.id = value; index++; }
    else if (arg === "--vendors" && value && value.split(",").every((vendor) => VENDOR_ID.test(vendor))) { options.vendors = value.split(","); index++; }
    else if (arg === "--scope" && (value === "project" || value === "user")) { options.scope = value as InstallScope; index++; }
    else if (!arg.startsWith("--") && target === undefined) target = arg;
    else isValid = false;
  }
  const at = target === undefined ? -1 : target.indexOf("@");
  const name = target === undefined ? "" : at < 0 ? target : target.slice(0, at);
  const version = target === undefined || at < 0 ? "latest" : target.slice(at + 1);
  if (!isValid || !isRegistryName(name) || (version !== "latest" && !isExactVersion(version)) || isApply !== (planDigest !== undefined) || (!isApply && confirmUserScope)) {
    deps.io.stderr.write(`${USAGE}\n`);
    return 2;
  }
  try {
    const roots = { project: deps.fs.realpathSync(deps.path.resolve(root)), home: userHome(deps) };
    if (planDigest !== undefined) {
      const report = await applyInstall(name, version, options, roots, planDigest, deps, { confirmUserScope });
      deps.io.stdout.write(isJson ? `${JSON.stringify(report, null, 2)}\n` : renderInstallApply(report));
      return installApplyExitCode(report);
    }
    const plan = await planInstall(name, version, options, roots, deps);
    deps.io.stdout.write(isJson ? `${JSON.stringify(plan, null, 2)}\n` : renderInstallPlan(plan));
    return installPlanExitCode(plan);
  } catch (error) {
    const code = (error as { code?: unknown } | null)?.code;
    deps.io.stderr.write(`mcp: install failed (${typeof code === "string" && /^[A-Z]{1,32}$/.test(code) ? code : "error"})\n`);
    return 2;
  }
}

runDirect(import.meta.url, main);
