/**
 * Read-only view of the MCP servers a project expects and which vendor configs declare them.
 * Contract: `ai-framework/integrations/mcp.md`. `list` is offline and starts no child process.
 */
import { runDirect } from "./runtime/cli.mts";
import type { RuntimeDeps, StatLike } from "./runtime/types.mts";
import { vendorsFromConfig } from "./skill-vendors.mts";
import { FIX_TEMPLATES, SERVER_NAME, hasMcpAdapter, homeLabel, readGuarded, readVendorConfigs, runVendorProbe, userHome } from "./mcp-vendors.mts";
import type { ConfigCode, ConfigReading, ConfigScope, FixId, McpRoots, ProbeReason, ProbeState, RefusalCode, VendorProbeOutcome } from "./mcp-vendors.mts";

export const REGISTRY_PATH = ".project/mcp/registry.json";
const MAX_REGISTRY_BYTES = 256 * 1024;
const MAX_SERVERS = 256;
const MAX_VENDORS = 32;
const VENDOR_ID = /^(?=.{1,64}$)[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TRANSPORTS = ["stdio", "http", "sse"] as const;

export type Transport = (typeof TRANSPORTS)[number];
export interface RegistryServer { id: string; transport: Transport; vendors: string[] | "all" }
export type RegistryRead =
  | { status: "ok"; servers: RegistryServer[] }
  | { status: "absent" }
  | { status: "registry-unreadable"; code: RefusalCode | "unparseable" | "schema" };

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
  registry: { status: RegistryRead["status"]; code: string | null };
  /** `unresolved`: vendor discovery failed, so servers expecting "all" have no rows. */
  vendors: { status: "ok" | "unresolved" | "not-checked"; ids: string[] };
  servers: RegistryServer[];
  results: ListResult[];
  unlisted: UnlistedServer[];
  invalidNameCount: number;
  unreadableConfigs: UnreadableConfig[];
}

/** The schema has no command, URL, args, env or header field, so any extra key is refused. */
function hasExactKeys(value: unknown, keys: string[]): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const actual = Object.keys(value);
  return actual.length === keys.length && keys.every((key) => actual.includes(key));
}

function parseServer(value: unknown): RegistryServer | null {
  if (!hasExactKeys(value, ["id", "transport", "vendors"])) return null;
  const { id, transport, vendors } = value;
  if (typeof id !== "string" || !SERVER_NAME.test(id)) return null;
  const kind = TRANSPORTS.find((item) => item === transport);
  if (!kind) return null;
  if (vendors === "all") return { id, transport: kind, vendors };
  if (!Array.isArray(vendors) || !vendors.length || vendors.length > MAX_VENDORS) return null;
  if (!vendors.every((item): item is string => typeof item === "string" && VENDOR_ID.test(item))) return null;
  return { id, transport: kind, vendors: [...new Set(vendors)] };
}

export function readRegistry(project: string, deps: RuntimeDeps): RegistryRead {
  const read = readGuarded(project, REGISTRY_PATH, MAX_REGISTRY_BYTES, deps);
  if (read.status === "absent") return { status: "absent" };
  if (read.status === "refused") return { status: "registry-unreadable", code: read.code };
  let value: unknown;
  try { value = JSON.parse(read.text); }
  catch { return { status: "registry-unreadable", code: "unparseable" }; }
  const invalid: RegistryRead = { status: "registry-unreadable", code: "schema" };
  if (!hasExactKeys(value, ["schemaVersion", "servers"])) return invalid;
  if (value.schemaVersion !== 1 || !Array.isArray(value.servers) || value.servers.length > MAX_SERVERS) return invalid;
  const servers: RegistryServer[] = [];
  for (const item of value.servers) {
    const server = parseServer(item);
    if (!server || servers.some((other) => other.id === server.id)) return invalid;
    servers.push(server);
  }
  return { status: "ok", servers };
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
    registry: { status: registry.status, code: registry.status === "registry-unreadable" ? registry.code : null },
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
  if (report.registry.status === "absent") return `No MCP registry (${REGISTRY_PATH}); no servers expected.\n`;
  if (report.registry.status === "registry-unreadable") return `registry-unreadable (${report.registry.code}): ${REGISTRY_PATH}\n`;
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
].join("\n");

export const ACCESS_PATH = ".project/mcp/access.json";
/** Shared by the writer and every reader, so a written snapshot is always readable. */
export const MAX_ACCESS_BYTES = 8 * 1024 * 1024;

const CLAUDE_PROBE_WARNING = "mcp: claude's own status command may update its user config and start servers you already approved";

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
  checkedAt: string;
  /** Label of the home each vendor's user config was read from (variable name or `HOME`); never a path value. */
  homes: Record<string, string | null>;
  results: AccessResult[];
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
  const rows = list.results.filter((row) => options.vendor === undefined || row.vendor === options.vendor);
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

const LINK_UNSUPPORTED = new Set<unknown>(["EPERM", "ENOTSUP", "EOPNOTSUPP", "ENOSYS", "EXDEV"]);
const codeOf = (error: unknown): unknown => (error as { code?: unknown } | null)?.code;
const refuse = (code: AccessRefusal): AccessWrite => ({ status: "refused", code });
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

/** The temp file must still be the one this call wrote: same file, size and mtime as right after the write. */
function isOwnTemp(temp: string, written: StatLike, deps: RuntimeDeps): boolean {
  const current = lstatIfPresent(temp, deps);
  return current !== null && current.isFile() && isSameVersion(current, written);
}

/**
 * A first write is published with an exclusive hard link, so a file created meanwhile is never
 * overwritten. Where the file system has no hard links, the destination and the temp file are
 * checked once more just before the rename.
 */
function publish(temp: string, destination: string, isNew: boolean, recheck: () => boolean, deps: RuntimeDeps): AccessWrite {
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

/**
 * Writes `access.json` through a temp file opened `wx` in the same directory, so a failed write
 * leaves the previous file byte-identical. Symlinked or non-directory ancestors and a non-regular
 * destination are refused, all of them are inspected again just before publishing, and only a temp
 * file this call created is removed.
 */
export function writeAccessJson(project: string, text: string, deps: RuntimeDeps): AccessWrite {
  const { fs, path } = deps;
  if (new TextEncoder().encode(text).length > MAX_ACCESS_BYTES) return refuse("oversize");
  let pinned: PinnedDirectory[] | AccessRefusal;
  try { pinned = pinDirectories(fs.realpathSync(project), deps); }
  catch { return refuse("no-directory"); }
  if (typeof pinned === "string") return refuse(pinned);
  const { directory } = pinned[pinned.length - 1];
  const destination = path.join(directory, "access.json");
  const temp = path.join(directory, `.access.json.${deps.crypto.randomUUID()}.tmp`);
  let created: StatLike | undefined;
  let written: StatLike | undefined;
  try {
    const before = inspectDestination(destination, deps);
    if ("code" in before) return refuse(before.code);
    const handle = fs.openSync(temp, "wx", 0o644);
    try {
      created = fs.fstatSync(handle);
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
    return publish(temp, destination, before.stat === null, recheck, deps);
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

function describeAccessDeclared(declared: AccessResult["declared"]): string {
  if (declared === null) return "unsupported";
  if (declared.state !== "declared") return declared.state;
  return `declared (${declared.scope})`;
}

export function renderCheck(report: CheckReportPrinted): string {
  const lines: string[] = [];
  if (report.registry.status === "absent") lines.push(`No MCP registry (${REGISTRY_PATH}); nothing to check.`);
  if (report.registry.status === "registry-unreadable") lines.push(`registry-unreadable (${report.registry.code}): ${REGISTRY_PATH}`);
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

/** CLI entry. `argv` excludes the script path. Exit 1 on a usage error, an unreadable registry or a refused access write. */
export function main(argv: string[], deps: RuntimeDeps): number {
  const [action, ...rest] = argv;
  let root = deps.proc.cwd();
  let isJson = false;
  let vendor: string | undefined;
  let isValid = action === "list" || action === "check";
  for (let index = 0; index < rest.length; index++) {
    if (rest[index] === "--json") isJson = true;
    else if (rest[index] === "--root" && rest[index + 1]) root = rest[++index];
    else if (action === "check" && rest[index] === "--vendor" && rest[index + 1]) vendor = rest[++index];
    else isValid = false;
  }
  if (vendor !== undefined && !VENDOR_ID.test(vendor)) isValid = false;
  if (!isValid) {
    deps.io.stderr.write(`${USAGE}\n`);
    return 1;
  }
  try {
    const project = deps.fs.realpathSync(deps.path.resolve(root));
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
    const access: AccessFileData = { schemaVersion: 1, checkedAt: report.checkedAt, homes: report.homes, results: report.results };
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
    return 1;
  }
}

runDirect(import.meta.url, main);
