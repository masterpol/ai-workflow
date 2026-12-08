/**
 * `connect <id>`: probes one listed server through `check`'s probe code, merges its rows into
 * `access.json`, and for each vendor not `connected` prints the constant fix text for its fix id and
 * the names of environment variables that vendor's entry references and that are unset or empty in
 * this process. No login or OAuth is run; running the command again is the recheck. Names only: no
 * value, no vendor output and no other entry text is ever printed. Contract: `ai-framework/integrations/mcp.md`.
 */
import type { RuntimeDeps } from "./runtime/types.mts";
import { ACCESS_PATH, CLAUDE_PROBE_WARNING, VENDOR_ID, buildCheck, mergeAccessRows, readRegistry, writeAccessJson } from "./mcp.mts";
import type { AccessWrite } from "./mcp.mts";
import { FIX_TEMPLATES, SERVER_NAME, readVendorConfigTexts, scanTomlEnvNames, userHome } from "./mcp-vendors.mts";
import type { ConfigLocation, FixId, McpRoots, ProbeState } from "./mcp-vendors.mts";

/** The only form of a variable name that may be printed. */
export const VARIABLE_NAME = /^[A-Z_][A-Z0-9_]{0,63}$/;

export interface ConnectRow { vendor: string; status: ProbeState; fix: FixId | null; unsetVariables: string[] }
/** The `--json` payload: a projection only. */
export interface ConnectReport { schemaVersion: 1; server: string; rows: ConnectRow[] }

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

/** Claude Code and Cursor: `${NAME}`, `${NAME:-default}`, `${env:NAME}`. OpenCode: `{env:NAME}`. */
const DOLLAR_REFERENCE = /\$\{(?:env:)?([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}/g;
const OPENCODE_REFERENCE = /\{env:([A-Za-z_][A-Za-z0-9_]*)\}/g;
/** Entry keys whose string values may carry a reference; values inside them are scanned, object keys never. */
const REFERENCE_KEYS = ["command", "args", "env", "environment", "url", "headers"];

function collectStrings(value: unknown, out: string[], depth: number): void {
  if (depth > 8 || out.length >= 1024) return;
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const item of value) collectStrings(item, out, depth + 1);
  else if (isRecord(value)) for (const item of Object.values(value)) collectStrings(item, out, depth + 1);
}

/** The server's entry, picked from the map exactly where `scanJsonEntries` looks; `undefined` when absent or unparseable. */
function jsonEntry(text: string, location: ConfigLocation, projectKey: string, id: string): unknown {
  let map: unknown;
  try { map = JSON.parse(text); }
  catch { return undefined; }
  for (const key of location.projectScoped ? ["projects", projectKey, "mcpServers"] : [location.key]) {
    if (!isRecord(map) || !Object.hasOwn(map, key)) return undefined;
    map = map[key];
  }
  if (location.nestedServers && isRecord(map) && Object.hasOwn(map, "servers")) map = map.servers;
  return isRecord(map) && Object.hasOwn(map, id) ? map[id] : undefined;
}

function jsonNames(entry: unknown, pattern: RegExp): string[] {
  if (!isRecord(entry)) return [];
  const strings: string[] = [];
  for (const key of REFERENCE_KEYS) if (Object.hasOwn(entry, key)) collectStrings(entry[key], strings, 0);
  return strings.flatMap((text) => [...text.matchAll(pattern)].map((match) => match[1]));
}

/** Names of variables the vendor's entries for `id` reference that are unset or empty here; grammar-checked, sorted, unique. */
export function unsetReferences(vendor: string, id: string, roots: McpRoots, deps: RuntimeDeps): string[] {
  const found = new Set<string>();
  for (const { location, text, projectKey } of readVendorConfigTexts(vendor, roots, deps)) {
    const names = location.format === "toml" ? scanTomlEnvNames(text, id)
      : jsonNames(jsonEntry(text, location, projectKey, id), vendor === "opencode" ? OPENCODE_REFERENCE : DOLLAR_REFERENCE);
    for (const name of names) if (VARIABLE_NAME.test(name)) found.add(name);
  }
  return [...found].filter((name) => !deps.proc.env[name]).sort();
}

export type ConnectOutcome =
  | { status: "refused"; code: "registry-unreadable" | "unknown-id" | "vendor-not-listed" }
  | { status: "checked"; report: ConnectReport; access: AccessWrite | null };

/** Refuses before any probe when the id is not listed; otherwise probes only that server's rows. */
export function runConnect(id: string, vendor: string | undefined, roots: McpRoots, deps: RuntimeDeps, beforeClaudeProbe?: () => void): ConnectOutcome {
  const registry = readRegistry(roots.project, deps);
  if (registry.status === "registry-unreadable") return { status: "refused", code: "registry-unreadable" };
  if (registry.status !== "ok" || !registry.servers.some((server) => server.id === id)) return { status: "refused", code: "unknown-id" };
  const check = buildCheck(roots, deps, { server: id, vendor, beforeClaudeProbe });
  if (check.registry.status !== "ok") return { status: "refused", code: check.registry.status === "absent" ? "unknown-id" : "registry-unreadable" };
  if (vendor !== undefined && check.results.length === 0) return { status: "refused", code: "vendor-not-listed" };
  const rows = check.results.map((row): ConnectRow => ({
    vendor: row.vendor,
    status: row.probe.state,
    fix: row.fix,
    unsetVariables: row.probe.state === "connected" ? [] : unsetReferences(row.vendor, id, roots, deps),
  }));
  // No row means no vendor could be resolved: nothing was probed, so access.json is left as it was.
  const access = rows.length === 0 ? null
    : writeAccessJson(roots.project, `${JSON.stringify(mergeAccessRows(roots.project, check, (row) => row.server !== id || (vendor !== undefined && row.vendor !== vendor), deps), null, 2)}\n`, deps);
  return { status: "checked", report: { schemaVersion: 1, server: id, rows }, access };
}

export const connectExitCode = (outcome: ConnectOutcome): number => outcome.status === "refused" ? 2
  : outcome.report.rows.length > 0 && outcome.access?.status === "written" && outcome.report.rows.every((row) => row.status === "connected") ? 0 : 1;

const label = (value: string): string => SERVER_NAME.test(value) ? value : "invalid-name";

export function renderConnect(report: ConnectReport, access: AccessWrite | null): string {
  const lines: string[] = [];
  if (report.rows.length === 0) lines.push(`${label(report.server)}: no vendor could be resolved for this server; nothing was probed`);
  for (const row of report.rows) {
    if (row.status === "connected") { lines.push(`${label(row.vendor)}  connected`); continue; }
    lines.push(`${label(row.vendor)}  ${row.status}  fix: ${row.fix === null ? "none" : `${row.fix} — ${FIX_TEMPLATES[row.fix]}`}`);
    if (row.unsetVariables.length) lines.push(`    unset: ${row.unsetVariables.join(", ")}`);
  }
  if (access?.status === "written") lines.push(`access: written to ${ACCESS_PATH}`);
  else if (access?.status === "refused") lines.push(`access: write refused (${access.code})`);
  if (report.rows.some((row) => row.status !== "connected")) lines.push("No login was run. After acting, run this command again to recheck.");
  return `${lines.join("\n")}\n`;
}

const REFUSALS: Record<string, string> = {
  "registry-unreadable": "the server list in ai-workflow.toon could not be read",
  "unknown-id": "not in the server list (integrations.mcp in ai-workflow.toon)",
  "vendor-not-listed": "that vendor is not listed for this server",
};

/** `connect <id> [--vendor <v>] [--json] [--root <dir>]`; every refusal exits 2 before any probe. */
export function connectMain(rest: string[], deps: RuntimeDeps, usage: string): number {
  let id: string | undefined;
  let vendor: string | undefined;
  let root = deps.proc.cwd();
  let isJson = false;
  let isValid = true;
  const seen = new Set<string>();
  for (let index = 0; index < rest.length; index++) {
    const arg = rest[index];
    const value = rest[index + 1];
    // Each flag at most once; a flag's value never looks like a flag.
    if (arg.startsWith("--") && seen.has(arg)) isValid = false;
    seen.add(arg);
    if (arg === "--json") isJson = true;
    else if (arg === "--vendor" && value && VENDOR_ID.test(value)) { vendor = value; index++; }
    else if (arg === "--root" && value && !value.startsWith("--")) { root = value; index++; }
    else if (!arg.startsWith("--") && id === undefined && SERVER_NAME.test(arg)) id = arg;
    else isValid = false;
  }
  if (!isValid || id === undefined) {
    deps.io.stderr.write(`${usage}\n`);
    return 2;
  }
  try {
    const roots = { project: deps.fs.realpathSync(deps.path.resolve(root)), home: userHome(deps) };
    const outcome = runConnect(id, vendor, roots, deps, () => { deps.io.stderr.write(`${CLAUDE_PROBE_WARNING}\n`); });
    if (outcome.status === "refused") {
      deps.io.stderr.write(`mcp: connect ${id}: ${REFUSALS[outcome.code]} (${outcome.code})\n${usage}\n`);
      return 2;
    }
    deps.io.stdout.write(isJson ? `${JSON.stringify(outcome.report, null, 2)}\n` : renderConnect(outcome.report, outcome.access));
    if (outcome.access?.status === "refused") deps.io.stderr.write(`mcp: access write refused (${outcome.access.code})\n`);
    return connectExitCode(outcome);
  } catch (error) {
    const code = (error as { code?: unknown } | null)?.code;
    deps.io.stderr.write(`mcp: connect failed (${typeof code === "string" && /^[A-Z]{1,32}$/.test(code) ? code : "error"})\n`);
    return 2;
  }
}
