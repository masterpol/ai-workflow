/**
 * `install` (pitch 09b B1 S4): one registry server into the toon, each vendor config and the ledger.
 * Contract: `ai-framework/integrations/mcp.md`; vendor forms and CLI writes: decision
 * `the-toon-mcp-list-is-the-control-for-every-vendor` ("Writers by vendor", build notes).
 *
 * The preview re-fetches the server, picks one installable form (the first package form, else the first
 * remote: a package is pinned to an exact version and never blocks on OAuth), builds each vendor's entry
 * from the projection only and digests it all. A secret or required value is written as a reference to an
 * environment variable, never as a value. Apply recomputes the plan under one held toon lock, refuses a
 * different digest, then writes the toon line, each vendor (Claude Code `claude mcp add-json -s <scope>`,
 * Codex `codex mcp add`, OpenCode and Cursor the guarded JSON adder) and, last, a ledger record for each
 * entry a reread finds. Outputs carry names, labels and fixed codes only.
 */
import { holdConfigLock, errorCodes, loadConfig, MAX_MCP_SERVERS, writeMcpSectionHeld } from "./runtime/config.mts";
import type { McpServer } from "./runtime/config.mts";
import type { RunResult, RuntimeDeps } from "./runtime/types.mts";
import { addJsonEntry } from "./mcp-json-entry.mts";
import { describeForm, getServer, isExactVersion, isRegistryName } from "./mcp-registry.mts";
import type { RegistryEntry, ServerForm } from "./mcp-registry.mts";
import { isLedgerRecords, isUserConfigFile, readLedger, writeLedgerHeld } from "./mcp-sync.mts";
import type { LedgerRecord } from "./mcp-sync.mts";
import {
  MCP_CONFIG_LOCATIONS, MCP_PROBE_COMMANDS, PROBE_MAX_OUTPUT_BYTES, PROBE_TIMEOUT_MS, SERVER_NAME,
  hasMcpAdapter, probeEnvironment, readVendorEntries, resolveProbeExecutable, scanJsonEntries,
} from "./mcp-vendors.mts";
import type { ConfigLocation, McpRoots } from "./mcp-vendors.mts";
import { projectVendors, stableConfigCode } from "./mcp.mts";

export type InstallScope = "project" | "user";
export type InstallForm = "npm" | "pypi" | "remote";
export interface InstallOptions { form?: InstallForm; id?: string; vendors?: string[]; scope?: InstallScope }
export const INSTALL_NEXT_STEP = "node ai-framework/scripts/mcp.mts check";
const VENDOR_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type InstallRefusalCode =
  | "invalid-request" | "toon-missing" | "toon-invalid" | "registry-failed" | "version-unresolved" | "form-unsupported"
  | "id-invalid" | "id-exists" | "server-cap" | "vendors-unresolved" | "no-vendors" | "vendor-unsupported"
  | "ledger-unreadable" | "ledger-has-id" | "vendor-refused"
  | "lock-busy" | "lock-failed" | "digest-mismatch" | "user-scope-unconfirmed" | "toon-write-failed" | "ledger-write-failed";
/**
 * Why a vendor cannot take the plan: `exists` (any of its configs has the id; Codex and OpenCode `add` would
 * replace it silently), `config-unreadable` (absence cannot be proven), `env-unsupported` (Codex: its CLI cannot
 * write `env_vars`), `header-unsupported` (Codex: only a bearer header), `transport-unsupported` (Codex: no SSE),
 * `secret-unsupported` (Cursor: no verified reference form), `jsonc-present` (OpenCode: a `.json` would be
 * created beside the `.jsonc` it reads).
 */
export type VendorCode = "exists" | "config-unreadable" | "env-unsupported" | "header-unsupported" | "transport-unsupported" | "secret-unsupported" | "jsonc-present";
export interface InstallVendorRow {
  vendor: string; scope: InstallScope; config: string | null; shared: boolean;
  status: "ready" | "refused"; code: VendorCode | null;
  /** The entry as written: names, the pinned command, the public URL and references; never a value. */
  entry: Record<string, unknown> | null;
}
/** `alreadySet`: the variable is set in this process (name only; never the value, never digested). */
export interface InstallVariable { name: string; kind: "env" | "header"; header: string | null; secret: boolean; alreadySet: boolean }
export interface InstallPlan {
  schemaVersion: 1;
  status: "planned" | "refused";
  refusal: { code: InstallRefusalCode; detail: string | null } | null;
  digest: string | null;
  server: { name: string; version: string; status: string; form: string } | null;
  id: string | null;
  toonLine: (McpServer & { id: string }) | null;
  vendors: InstallVendorRow[];
  variables: InstallVariable[];
  /** Apply needs `--confirm-user-scope`: a user scope, Codex, or a project file that is a user config. */
  userScope: boolean;
  unsupportedVendors: string[];
}

type Ref = { name: string; literal: string | null };
interface Shape { command: string | null; args: string[]; env: Ref[]; url: string | null; transport: "stdio" | "http" | "sse"; headers: Array<{ header: string; env: string; bearer: boolean }> }
interface State { plan: InstallPlan; toon: Record<string, McpServer>; records: LedgerRecord[] }

const compare = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const refusedPlan = (code: InstallRefusalCode, detail: string | null = null): InstallPlan => ({
  schemaVersion: 1, status: "refused", refusal: { code, detail }, digest: null, server: null, id: null, toonLine: null, vendors: [], variables: [], userScope: false, unsupportedVendors: [],
});

/** The part of the registry name after the slash, lowercased, other characters mapped to `-`, cut to the id grammar. */
export function deriveId(name: string): string {
  return name.slice(name.indexOf("/") + 1).toLowerCase().replace(/[^a-z0-9_-]/g, "-").replace(/^[^a-z0-9]+/, "").slice(0, 64);
}

/** The variable a header reads: `MCP_<ID>_TOKEN` for a bearer header (it holds the token only), else `MCP_<ID>_<HEADER>`. */
const headerVariable = (id: string, header: string, bearer: boolean): string => `MCP_${id}_${bearer ? "TOKEN" : header}`.toUpperCase().replace(/[^A-Z0-9_]/g, "_");

function shapeOf(form: ServerForm, id: string): Shape {
  if (form.kind === "remote") {
    const headers = form.headers.filter((need) => need.required).map((need) => ({ header: need.name, env: headerVariable(id, need.name, need.bearer), bearer: need.bearer }));
    return { command: null, args: [], env: [], url: form.url, transport: form.transport ?? "http", headers };
  }
  // Only required variables are written; a non-secret default is the one value that may be a literal.
  const env = form.env.filter((need) => need.required).map((need) => ({ name: need.name, literal: !need.secret && need.default !== null ? need.default : null }));
  const pinned = form.kind === "npm" ? ["npx", "-y", `${form.identifier}@${form.version}`] : ["uvx", `${form.identifier}==${form.version}`];
  return { command: pinned[0], args: pinned.slice(1), env, url: null, transport: "stdio", headers: [] };
}

const map = <T>(items: T[], key: (item: T) => string, value: (item: T) => string): Record<string, string> | undefined =>
  items.length ? Object.fromEntries(items.map((item) => [key(item), value(item)])) : undefined;
const clean = (entry: Record<string, unknown>): Record<string, unknown> => Object.fromEntries(Object.entries(entry).filter(([, value]) => value !== undefined));

/** One vendor's entry in its own reference form, or the code that vendor refuses it with. */
function entryFor(vendor: string, shape: Shape): { entry: Record<string, unknown> } | { code: VendorCode } {
  const refs = shape.env.some((ref) => ref.literal === null) || shape.headers.length > 0;
  const env = (form: (name: string) => string) => map(shape.env, (ref) => ref.name, (ref) => ref.literal ?? form(ref.name));
  const headers = (form: (name: string) => string) => map(shape.headers, (item) => item.header, (item) => `${item.bearer ? "Bearer " : ""}${form(item.env)}`);
  const stdio = shape.url === null;
  if (vendor === "claude-code") {
    return { entry: clean(stdio ? { type: "stdio", command: shape.command, args: shape.args, env: env((name) => `\${${name}}`) }
      : { type: shape.transport, url: shape.url, headers: headers((name) => `\${${name}}`) }) };
  }
  if (vendor === "opencode") {
    return { entry: clean(stdio ? { type: "local", command: [shape.command, ...shape.args], environment: env((name) => `{env:${name}}`) }
      : { type: "remote", url: shape.url, headers: headers((name) => `{env:${name}}`) }) };
  }
  if (vendor === "codex") {
    if (stdio) return refs ? { code: "env-unsupported" } : { entry: clean({ command: shape.command, args: shape.args, env: env(() => "") }) };
    if (shape.transport !== "http") return { code: "transport-unsupported" };
    if (shape.headers.some((item) => !item.bearer)) return { code: "header-unsupported" };
    return { entry: clean({ url: shape.url, bearer_token_env_var: shape.headers[0]?.env }) };
  }
  if (refs) return { code: "secret-unsupported" };
  return { entry: clean(stdio ? { command: shape.command, args: shape.args, env: env(() => "") } : { url: shape.url }) };
}

/** One vendor's entry for `form` under `id`, from the projection alone (exported for tests that bypass the projection). */
export function vendorEntry(vendor: string, form: ServerForm, id: string): { entry: Record<string, unknown> } | { code: VendorCode } {
  return entryFor(vendor, shapeOf(form, id));
}

/** Where each vendor's entry goes, by `MCP_CONFIG_LOCATIONS` index. Codex has a user scope only (spike S0). */
const TARGET_INDEX: Readonly<Record<string, Record<InstallScope, number>>> = {
  "claude-code": { project: 0, user: 1 }, codex: { project: 1, user: 1 }, opencode: { project: 0, user: 3 }, cursor: { project: 0, user: 1 },
};
/** The OpenCode `.jsonc` beside each target: a `.json` created next to it would change what OpenCode reads. */
const OPENCODE_JSONC: Record<InstallScope, number> = { project: 2, user: 4 };

async function buildInstall(name: string, version: string, options: InstallOptions, roots: McpRoots, deps: RuntimeDeps): Promise<State> {
  const refuse = (code: InstallRefusalCode, detail: string | null = null): State => ({ plan: refusedPlan(code, detail), toon: {}, records: [] });
  const scope = options.scope ?? "project";
  if (!isRegistryName(name) || (version !== "latest" && !isExactVersion(version)) || (scope !== "project" && scope !== "user")
    || (options.id !== undefined && !SERVER_NAME.test(options.id)) || (options.vendors !== undefined && !options.vendors.every((vendor) => VENDOR_ID.test(vendor)))
    || (options.form !== undefined && !["npm", "pypi", "remote"].includes(options.form))) return refuse("invalid-request");
  const config = loadConfig(roots.project, deps);
  if ("status" in config) return config.status === "missing" ? refuse("toon-missing") : refuse("toon-invalid", stableConfigCode(config.code));
  if (config.problems.length) return refuse("toon-invalid", stableConfigCode(config.problems[0].code));
  const toon = config.model.integrations.mcp?.servers ?? {};
  const fetched = await getServer(name, version, deps);
  if (!fetched.ok) return refuse("registry-failed", fetched.code);
  const entry: RegistryEntry = fetched.value;
  if (entry.version === null) return refuse("version-unresolved");
  const form = entry.forms.find((item) => item.installable && (options.form === undefined || item.kind === options.form));
  if (form === undefined) return refuse("form-unsupported", options.form ?? null);
  const id = options.id ?? deriveId(entry.name);
  if (!SERVER_NAME.test(id)) return refuse("id-invalid");
  if (Object.hasOwn(toon, id)) return refuse("id-exists", id);
  if (Object.keys(toon).length >= MAX_MCP_SERVERS) return refuse("server-cap");
  let vendors: string[];
  const unsupportedVendors: string[] = [];
  if (options.vendors !== undefined) {
    vendors = [...new Set(options.vendors)].sort(compare);
    const missing = vendors.find((vendor) => !hasMcpAdapter(vendor));
    if (missing !== undefined) return refuse("vendor-unsupported", missing);
  } else {
    const found = projectVendors(roots.project, deps);
    if (found.status !== "ok") return refuse("vendors-unresolved");
    vendors = found.ids.filter(hasMcpAdapter);
    unsupportedVendors.push(...found.ids.filter((vendor) => !hasMcpAdapter(vendor)));
  }
  if (!vendors.length) return refuse("no-vendors");
  const ledger = readLedger(roots.project, deps);
  if (ledger.status === "unreadable") return refuse("ledger-unreadable", ledger.code);
  if (ledger.records.some((record) => record.server === id)) return refuse("ledger-has-id", id);

  const shape = shapeOf(form, id);
  const isSet = (variable: string): boolean => { const value = deps.proc.env[variable]; return value !== undefined && value !== ""; };
  const variables: InstallVariable[] = [
    ...shape.env.filter((ref) => ref.literal === null).map((ref) => ({ name: ref.name, kind: "env" as const, header: null, secret: form.kind !== "remote" && form.env.some((need) => need.name === ref.name && need.secret), alreadySet: isSet(ref.name) })),
    ...shape.headers.map((item) => ({ name: item.env, kind: "header" as const, header: item.header, secret: form.kind === "remote" && form.headers.some((need) => need.name === item.header && need.secret), alreadySet: isSet(item.env) })),
  ];
  let userScope = scope === "user";
  const homes: unknown[] = [];
  const rows = vendors.map((vendor): InstallVendorRow => {
    const readings = readVendorEntries(vendor, roots, deps);
    homes.push(readings.map((reading) => [vendor, reading.config, reading.status, reading.home, reading.projectKey ?? null]));
    const rowScope: InstallScope = vendor === "codex" ? "user" : scope;
    const index = TARGET_INDEX[vendor][rowScope];
    const row = (code: VendorCode | null, built: Record<string, unknown> | null = null): InstallVendorRow =>
      ({ vendor, scope: rowScope, config: readings[index]?.config ?? null, shared: rowScope === "project", status: code ? "refused" : "ready", code, entry: built });
    if (rowScope === "user" || (rowScope === "project" && isUserConfigFile(vendor, MCP_CONFIG_LOCATIONS[vendor][index].file, roots, deps))) userScope = true;
    if (readings.some((reading) => reading.status === "config-unreadable")) return row("config-unreadable");
    if (readings.some((reading) => reading.status === "read" && reading.entries.has(id))) return row("exists");
    if (vendor === "opencode" && readings[index].status === "absent" && readings[OPENCODE_JSONC[rowScope]].status === "read") return row("jsonc-present");
    const built = entryFor(vendor, shape);
    return "code" in built ? row(built.code) : row(null, built.entry);
  });
  const toonLine = { id, transport: shape.transport, vendors, scope, source: `registry:${entry.name}@${entry.version}` };
  const server = { name: entry.name, version: entry.version, status: entry.status, form: describeForm(form) };
  const plan: InstallPlan = { schemaVersion: 1, status: "planned", refusal: null, digest: null, server, id, toonLine, vendors: rows, variables, userScope, unsupportedVendors };
  const refused = rows.find((row) => row.status === "refused");
  if (refused) return { plan: { ...plan, status: "refused", refusal: { code: "vendor-refused", detail: `${refused.vendor}:${refused.code}` } }, toon, records: [] };
  let projectKey: string | null = null;
  try { projectKey = deps.fs.realpathSync(roots.project); } catch { /* digested as null */ }
  const canonical = JSON.stringify({
    server, form, toonLine, rows, variables: variables.map(({ alreadySet: _set, ...variable }) => variable), userScope, homes, projectKey, unsupportedVendors,
    toon: Object.entries(toon).sort(([a], [b]) => compare(a, b)), ledger: ledger.records,
  });
  plan.digest = `sha256:${deps.crypto.sha256Hex(canonical).slice(0, 16)}`;
  return { plan, toon, records: ledger.records };
}

/** The `install` preview: fetches the server, reads the toon, the ledger and every target vendor; writes nothing. */
export async function planInstall(name: string, version: string, options: InstallOptions, roots: McpRoots, deps: RuntimeDeps): Promise<InstallPlan> {
  return (await buildInstall(name, version, options, roots, deps)).plan;
}

export type InstallOutcome = "added" | "not-added" | "unknown";
export interface InstallResult { vendor: string; config: string | null; shared: boolean; outcome: InstallOutcome; code: string | null }
export interface InstallReport {
  schemaVersion: 1;
  status: "applied" | "refused";
  refusal: { code: InstallRefusalCode; detail: string | null } | null;
  digest: string | null;
  id: string | null;
  results: InstallResult[];
  toon: "written" | "not-written";
  ledger: "written" | "unchanged" | "not-written";
  variables: string[];
  /** True when the toon line was written and no vendor was added: the line stays until `sync` or a hand edit settles it. */
  toonKept: boolean;
  nextStep: string | null;
}

/** `claude mcp add-json <id> <json> -s <scope>` or `codex mcp add <id> ...`, run like a removal child. */
function runCli(vendor: string, args: string[], roots: McpRoots, deps: RuntimeDeps): { outcome: InstallOutcome; code: string } | null {
  const resolved = resolveProbeExecutable(MCP_PROBE_COMMANDS[vendor], roots.project, deps.proc.env, deps.proc.platform, deps);
  if ("refused" in resolved) return { outcome: "not-added", code: "cli-missing" };
  let run: RunResult;
  try {
    run = deps.child.runSync(resolved.exe, args, {
      cwd: roots.project, env: probeEnvironment(vendor, roots.project, deps.proc.env, deps), input: "", shell: false, stdio: "pipe",
      timeoutMs: PROBE_TIMEOUT_MS, maxBufferBytes: PROBE_MAX_OUTPUT_BYTES, killSignal: "SIGKILL",
    });
  } catch { return null; }
  // A killed CLI may have written part of its entry (`codex mcp add --url` can block on OAuth): never settled by a reread.
  if (run.errorCode === "ETIMEDOUT") return { outcome: "unknown", code: "run-timeout" };
  if (run.errorCode === "ENOBUFS") return { outcome: "unknown", code: "run-output-overflow" };
  if (run.signal !== null && run.signal !== undefined) return { outcome: "unknown", code: "run-signal" };
  // A failed CLI is never owned, whatever its exit left in the config (Claude exits 1 when the name exists).
  if (run.status !== 0) return { outcome: "not-added", code: "cli-failed" };
  return null;
}

function codexArgs(id: string, entry: Record<string, unknown>): string[] {
  if (typeof entry.url === "string") {
    return ["mcp", "add", id, "--url", entry.url, ...(typeof entry.bearer_token_env_var === "string" ? ["--bearer-token-env-var", entry.bearer_token_env_var] : [])];
  }
  const env = Object.entries((entry.env ?? {}) as Record<string, string>).flatMap(([name, value]) => ["--env", `${name}=${value}`]);
  return ["mcp", "add", id, ...env, "--", entry.command as string, ...(entry.args as string[])];
}

/** The fingerprint `readVendorEntries` gives `entry` once written at `location` (same canonical hash). */
function writtenHash(location: ConfigLocation, id: string, entry: Record<string, unknown>, deps: RuntimeDeps): string | null {
  const scan = scanJsonEntries(JSON.stringify({ [location.key]: { [id]: entry } }), { ...location, projectScoped: false, nestedServers: false }, "", deps);
  return scan.ok ? scan.entries.get(id) ?? null : null;
}

/**
 * Re-confirms the id is absent from every config of the vendor, then writes. Returns the outcome, or the
 * fingerprint the reread must show (`null` for a CLI vendor: absent before, status 0 and present after decide).
 */
function writeVendor(row: InstallVendorRow, id: string, roots: McpRoots, deps: RuntimeDeps): { outcome: InstallOutcome; code: string } | { expect: string | null } {
  const before = readVendorEntries(row.vendor, roots, deps);
  if (before.some((reading) => reading.status === "config-unreadable")) return { outcome: "not-added", code: "config-unreadable" };
  if (before.some((reading) => reading.status === "read" && reading.entries.has(id))) return { outcome: "not-added", code: "exists" };
  const entry = row.entry as Record<string, unknown>;
  if (row.vendor === "claude-code" || row.vendor === "codex") {
    const args = row.vendor === "codex" ? codexArgs(id, entry) : ["mcp", "add-json", id, JSON.stringify(entry), "-s", row.scope];
    return runCli(row.vendor, args, roots, deps) ?? { expect: null };
  }
  const location = MCP_CONFIG_LOCATIONS[row.vendor][TARGET_INDEX[row.vendor][row.scope]];
  const added = addJsonEntry(location, id, entry, roots, deps);
  return added.status === "added" ? { expect: writtenHash(location, id, entry, deps) } : { outcome: "not-added", code: added.code ?? "write-failed" };
}

/**
 * `install ... --apply --plan <digest>`. Under the toon lock held once: recompute the plan (re-fetching the
 * server), refuse a different digest or an unconfirmed user scope, write the toon line, then each vendor,
 * then the ledger. Only an entry a reread finds gets a record, with its live fingerprint; an `unknown`
 * or absent one gets none, so the next `sync` offers it as `own`.
 */
export async function applyInstall(
  name: string, version: string, options: InstallOptions, roots: McpRoots, digest: string, deps: RuntimeDeps,
  confirm: { now?: string; confirmUserScope?: boolean } = {},
): Promise<InstallReport> {
  const now = confirm.now ?? new Date().toISOString();
  const report: InstallReport = { schemaVersion: 1, status: "refused", refusal: null, digest: null, id: null, results: [], toon: "not-written", ledger: "not-written", variables: [], toonKept: false, nextStep: null };
  const refuse = (code: InstallRefusalCode, detail: string | null = null): InstallReport => ({ ...report, status: "refused", refusal: { code, detail } });
  const lock = holdConfigLock(roots.project, deps);
  if ("status" in lock) return refuse(lock.code === errorCodes.oexLockBusy ? "lock-busy" : "lock-failed");
  try {
    const { plan, toon, records } = await buildInstall(name, version, options, roots, deps);
    if (plan.refusal) return refuse(plan.refusal.code, plan.refusal.detail);
    report.digest = plan.digest;
    if (plan.digest !== digest) return refuse("digest-mismatch");
    if (plan.userScope && confirm.confirmUserScope !== true) return refuse("user-scope-unconfirmed");
    const { id: _id, ...line } = plan.toonLine as McpServer & { id: string };
    const id = plan.id as string;
    report.id = id;
    report.variables = plan.variables.map((variable) => variable.name);
    const written = writeMcpSectionHeld(lock, { servers: { ...toon, [id]: line } }, deps);
    if (written.status !== "written") return refuse("toon-write-failed", "code" in written ? written.code : null);
    report.toon = "written";
    const added: LedgerRecord[] = [];
    for (const row of plan.vendors) {
      const result = (outcome: InstallOutcome, code: string | null): void => { report.results.push({ vendor: row.vendor, config: row.config, shared: row.shared, outcome, code }); };
      let write: { outcome: InstallOutcome; code: string } | { expect: string | null };
      try { write = writeVendor(row, id, roots, deps); }
      catch { write = { outcome: "unknown", code: "write-threw" }; }
      if ("outcome" in write) { result(write.outcome, write.code); continue; }
      const reading = readVendorEntries(row.vendor, roots, deps).find((item) => item.config === row.config);
      if (reading === undefined || reading.status === "config-unreadable") { result("unknown", "reread-unreadable"); continue; }
      const hash = reading.status === "read" ? reading.entries.get(id) : undefined;
      if (hash === undefined) { result("not-added", "not-present"); continue; }
      // A JSON vendor's entry must be the one written: anything else (an edit raced in) is left unowned.
      if (write.expect !== null && hash !== write.expect) { result("unknown", "entry-differs"); continue; }
      added.push({ server: id, vendor: row.vendor, scope: reading.scope, config: reading.config, home: reading.home, hash, adoptedAt: now });
      result("added", null);
    }
    report.nextStep = added.length ? INSTALL_NEXT_STEP : null;
    // Toon first by design (mcp.md): with no vendor added the line stays, and the output says so.
    report.toonKept = added.length === 0;
    if (!added.length) report.ledger = "unchanged";
    else {
      const merged = [...records, ...added];
      const ledger = isLedgerRecords(merged, deps) ? writeLedgerHeld(lock, merged, deps) : { status: "refused" as const, code: "invalid-records" };
      // The vendor entries above stay; the next `sync` offers them as `own`.
      if (ledger.status === "refused") return refuse("ledger-write-failed", ledger.code);
      report.ledger = "written";
    }
    return { ...report, status: "applied" };
  } finally { lock.release(); }
}

/** Preview: 2 refused, else 0. Apply: 2 refused, 1 when a vendor was not added, else 0. */
export const installPlanExitCode = (plan: InstallPlan): number => (plan.status === "refused" ? 2 : 0);
export const installApplyExitCode = (report: InstallReport): number =>
  report.status === "refused" ? 2 : report.results.some((result) => result.outcome !== "added") ? 1 : 0;

const where = (row: { vendor: string; config: string | null; shared: boolean }): string => `${row.vendor}  ${row.config ?? "-"}${row.shared ? " (shared, tracked file)" : ""}`;

export function renderInstallPlan(plan: InstallPlan): string {
  const lines: string[] = [];
  if (plan.refusal) lines.push(`install refused (${plan.refusal.code}${plan.refusal.detail ? ` ${plan.refusal.detail}` : ""}). Nothing was written.`);
  if (plan.server && plan.toonLine) {
    const line = plan.toonLine;
    if (!plan.refusal) lines.push(`MCP install preview, plan ${plan.digest}. Nothing was written.`);
    lines.push(`server: ${plan.server.name} ${plan.server.version}${plan.server.status === "active" ? "" : `  [${plan.server.status}]`}`);
    lines.push(`form:   ${plan.server.form}`);
    lines.push(`toon:   ${line.id}  transport ${line.transport}, vendors ${(line.vendors as string[]).join(",")}, scope ${line.scope}, source ${line.source}`);
    for (const row of plan.vendors) {
      lines.push(`${row.status === "ready" ? "add" : `refused (${row.code})`}: ${where(row)}`);
      if (row.entry) lines.push(`    entry: ${JSON.stringify(row.entry)}`);
    }
    for (const variable of plan.variables) lines.push(`set: ${variable.name} (${variable.secret ? "secret" : "not secret"}${variable.header ? `, header ${variable.header}` : ""}${variable.alreadySet ? ", already set" : ""})`);
    if (plan.unsupportedVendors.length) lines.push(`no MCP adapter: ${plan.unsupportedVendors.join(", ")}`);
    if (plan.vendors.some((row) => row.shared)) lines.push("Shared rows name project files tracked in Git: a change there reaches everyone on the project.");
    if (plan.userScope && !plan.refusal) lines.push("This plan writes a user or machine-wide config: pass --confirm-user-scope with --apply.");
  }
  return `${lines.join("\n")}\n`;
}

export function renderInstallApply(report: InstallReport): string {
  const lines = report.refusal
    ? [`install --apply refused (${report.refusal.code}${report.refusal.detail ? ` ${report.refusal.detail}` : ""})`]
    : [`MCP install applied plan ${report.digest} as ${report.id}.`];
  for (const result of report.results) lines.push(`${result.outcome === "added" ? "added" : `not added (${result.outcome === "unknown" ? "unknown" : result.code})`}: ${where(result)}${result.outcome === "unknown" && result.code ? ` (${result.code})` : ""}`);
  if (report.toon === "written") lines.push(`ai-workflow.toon: written; .project/mcp/managed.json: ${report.ledger}`);
  if (report.variables.length) lines.push(`set before use: ${report.variables.join(", ")}`);
  if (report.results.some((result) => result.outcome !== "added")) lines.push("entries not added are not recorded; run sync to see them");
  if (report.toonKept) lines.push(`no vendor was added; toon line kept: run sync or remove the line ${report.id} from ai-workflow.toon`);
  if (report.nextStep) lines.push(`next: run ${report.nextStep}`);
  return `${lines.join("\n")}\n`;
}
