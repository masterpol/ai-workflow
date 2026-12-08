/**
 * Removes one owned MCP server entry from one vendor config location (pitch 09b track A2b, S2).
 * Contract: `ai-framework/integrations/mcp.md`; vendor behavior: `.project/pitches/09b-manage-mcp/spike/cli-writes.md`.
 *
 * The target is the ledger record: vendor, scope, config label, resolved home, Claude project key
 * and the entry fingerprint. Nothing is done unless the live location resolves to the same home and
 * still holds that exact fingerprint. Claude Code and Codex remove through their own CLI; OpenCode
 * and Cursor through a guarded JSON entry remover. Every outcome is decided by rereading the config,
 * never by an exit status, and results carry fixed codes only: no CLI or parser text, path or value.
 */
import type { RunResult, RuntimeDeps, SpawnOptions, StatLike } from "./runtime/types.mts";
import {
  MAX_CONFIG_BYTES, MCP_CONFIG_LOCATIONS, MCP_PROBE_COMMANDS, PROBE_MAX_OUTPUT_BYTES, PROBE_TIMEOUT_MS, SERVER_NAME,
  hasMcpAdapter, probeEnvironment, readGuarded, readVendorEntries, resolveProbeExecutable, scanJsonEntries,
} from "./mcp-vendors.mts";
import type { ConfigCode, ConfigLocation, ConfigScope, EntryReading, McpRoots } from "./mcp-vendors.mts";

/** The fields of a ledger record (`mcp-sync.mts` `LedgerRecord`) that name one removal target. */
export interface RemoveTarget {
  server: string;
  vendor: string;
  scope: ConfigScope;
  config: string;
  home: string | null;
  projectKey?: string;
  hash: string;
}

export type RemoveStatus = "removed" | "still-present" | "changed" | "unknown" | "refused";
export type RemoveCode =
  | ConfigCode
  | "invalid-target" | "other-home" | "cli-missing" | "no-cli-scope" | "already-absent"
  | "changed-during-write" | "write-failed"
  | "run-timeout" | "run-signal" | "run-output-overflow" | "reread-unreadable";
export interface RemoveResult { status: RemoveStatus; code: RemoveCode | null }

const result = (status: RemoveStatus, code: RemoveCode | null = null): RemoveResult => ({ status, code });
const refused = (code: RemoveCode): RemoveResult => result("refused", code);

/** Every label `readVendorEntries` can give a location (the `~` form, or the relocation variable's form). */
function labelsOf(location: ConfigLocation): string[] {
  if (location.scope === "project") return [`project:${location.file}`];
  const prefix = location.scope === "local" ? "local" : "user";
  const labels = [`${prefix}:~/${location.file}`];
  if (location.relocation) labels.push(`${prefix}:$${location.relocation.variable}/${location.relocation.file}`);
  return labels;
}

function isValidTarget(target: RemoveTarget): boolean {
  if (typeof target.server !== "string" || !SERVER_NAME.test(target.server)) return false;
  if (typeof target.vendor !== "string" || !hasMcpAdapter(target.vendor)) return false;
  return MCP_CONFIG_LOCATIONS[target.vendor].some((location) => location.scope === target.scope && labelsOf(location).includes(target.config));
}

type Inspection =
  | { kind: "present"; hash: string; location: ConfigLocation; reading: EntryReading }
  | { kind: "absent" }
  | { kind: "refused"; code: RemoveCode };

/** Rereads the target's location through the shared guarded reader. A location now resolved under another label, home or project is `other-home`. */
function inspectTarget(target: RemoveTarget, roots: McpRoots, deps: RuntimeDeps): Inspection {
  const readings = readVendorEntries(target.vendor, roots, deps);
  const index = readings.findIndex((reading) => reading.scope === target.scope && reading.config === target.config);
  if (index < 0) return { kind: "refused", code: "other-home" };
  const reading = readings[index];
  if (reading.home !== target.home) return { kind: "refused", code: "other-home" };
  if (reading.status === "config-unreadable") return { kind: "refused", code: reading.code };
  if (reading.status === "absent") return { kind: "absent" };
  if (target.scope === "local" && reading.projectKey !== target.projectKey) return { kind: "refused", code: "other-home" };
  const hash = reading.entries.get(target.server);
  return hash === undefined ? { kind: "absent" } : { kind: "present", hash, location: MCP_CONFIG_LOCATIONS[target.vendor][index], reading };
}

/** After an action, only the reread decides: gone → `removed`, there → `still-present`, anything else → `unknown`. */
function confirm(target: RemoveTarget, roots: McpRoots, deps: RuntimeDeps): RemoveResult {
  const live = inspectTarget(target, roots, deps);
  if (live.kind === "absent") return result("removed");
  if (live.kind === "present") return result("still-present");
  return result("unknown", "reread-unreadable");
}

export function removeEntry(target: RemoveTarget, roots: McpRoots, deps: RuntimeDeps): RemoveResult {
  if (!isValidTarget(target)) return refused("invalid-target");
  // Codex has no project scope on its CLI (spike S0); its project file is never edited here.
  if (target.vendor === "codex" && target.scope !== "user") return refused("no-cli-scope");
  const live = inspectTarget(target, roots, deps);
  if (live.kind === "refused") return refused(live.code);
  if (live.kind === "absent") return result("removed", "already-absent");
  if (live.hash !== target.hash) return result("changed");
  if (target.vendor === "claude-code" || target.vendor === "codex") return removeWithCli(target, roots, deps);
  const failure = removeJsonEntry(target, live.location, live.reading, roots, deps);
  return failure ?? confirm(target, roots, deps);
}

/** `claude mcp remove <id> -s <scope>` (scope always passed) or `codex mcp remove <id>`, run like a probe child. */
function removeWithCli(target: RemoveTarget, roots: McpRoots, deps: RuntimeDeps): RemoveResult {
  const resolved = resolveProbeExecutable(MCP_PROBE_COMMANDS[target.vendor], roots.project, deps.proc.env, deps.proc.platform, deps);
  if ("refused" in resolved) return refused("cli-missing");
  const args = target.vendor === "codex" ? ["mcp", "remove", target.server] : ["mcp", "remove", target.server, "-s", target.scope];
  const options: SpawnOptions = {
    cwd: roots.project,
    env: probeEnvironment(target.vendor, roots.project, deps.proc.env, deps),
    input: "",
    shell: false,
    stdio: "pipe",
    timeoutMs: PROBE_TIMEOUT_MS,
    maxBufferBytes: PROBE_MAX_OUTPUT_BYTES,
    killSignal: "SIGKILL",
  };
  let run: RunResult;
  // A spawn that throws never ran the CLI as far as we can tell; the reread still decides.
  try { run = deps.child.runSync(resolved.exe, args, options); }
  catch { return confirm(target, roots, deps); }
  // A killed CLI may have written part of its change (R8): never settle that from a reread.
  if (run.errorCode === "ETIMEDOUT") return result("unknown", "run-timeout");
  if (run.errorCode === "ENOBUFS") return result("unknown", "run-output-overflow");
  if (run.signal !== null && run.signal !== undefined) return result("unknown", "run-signal");
  // Exit status and output are ignored on purpose: Codex exits 0 when nothing was removed (S0).
  return confirm(target, roots, deps);
}

// ---- the guarded JSON entry remover (OpenCode, Cursor) ----

interface Pinned { directory: string; stat: StatLike }

const errorCode = (error: unknown): unknown => (error as { code?: unknown } | null)?.code;
const isSameFile = (left: StatLike, right: StatLike): boolean => left.dev === right.dev && left.ino === right.ino;
const isSameVersion = (left: StatLike, right: StatLike): boolean => isSameFile(left, right) && left.size === right.size && left.mtimeMs === right.mtimeMs;

function lstatOrNull(file: string, deps: RuntimeDeps): StatLike | null {
  try { return deps.fs.lstatSync(file); }
  catch (error) {
    if (errorCode(error) === "ENOENT") return null;
    throw error;
  }
}

/** Pins the root and every real directory from it down to the config's directory; each must still be a directory (a link is not). */
function pinDirectories(base: string, directory: string, deps: RuntimeDeps): Pinned[] | null {
  const relative = deps.path.relative(base, directory);
  if (relative === ".." || relative.startsWith(`..${deps.path.sep}`) || deps.path.isAbsolute(relative)) return null;
  const pinned: Pinned[] = [];
  let current = base;
  for (const part of ["", ...relative.split(deps.path.sep).filter(Boolean)]) {
    current = part ? deps.path.join(current, part) : current;
    const stat = deps.fs.lstatSync(current);
    if (!stat.isDirectory()) return null;
    pinned.push({ directory: current, stat });
  }
  return pinned;
}

const areUnchanged = (pinned: Pinned[], deps: RuntimeDeps): boolean => pinned.every(({ directory, stat }) => {
  const current = lstatOrNull(directory, deps);
  return current !== null && isSameFile(current, stat);
});

/** Picks the server map exactly as `scanJsonEntries` does (OpenCode `mcp.servers`, else flat `mcp`; Cursor `mcpServers`). */
function serverMap(value: Record<string, Record<string, unknown>>, location: ConfigLocation): Record<string, unknown> {
  const map = value[location.key];
  return location.nestedServers && Object.hasOwn(map, "servers") ? map.servers as Record<string, unknown> : map;
}

/**
 * Deletes the target key from the parsed file and re-emits it (`JSON.stringify(value, null, 2)`, so
 * formatting is normalized), through a same-directory temp file opened `wx` with the original mode.
 * Just before the rename the pinned directories, the temp file's version and the destination's version
 * and mode are checked again; only the temp file this call created is removed. Returns null once published.
 */
function removeJsonEntry(target: RemoveTarget, location: ConfigLocation, reading: EntryReading, roots: McpRoots, deps: RuntimeDeps): RemoveResult | null {
  const { fs, path } = deps;
  // The pre-check read this location, so a user or local scope had a resolved home.
  const root = target.scope === "project" ? roots.project : reading.home as string;
  const relocated = location.relocation !== undefined && reading.config.includes(`:$${location.relocation.variable}/`);
  const file = relocated ? (location.relocation as { file: string }).file : location.file;
  let pinned: Pinned[] | null;
  let directory: string;
  try {
    const base = fs.realpathSync(root);
    directory = fs.realpathSync(path.join(base, path.dirname(file)));
    pinned = pinDirectories(base, directory, deps);
  } catch { return refused("unreadable"); }
  // The pre-check refused a link out of the root, so a directory that resolves elsewhere now was swapped meanwhile.
  if (pinned === null) return refused("changed-during-write");
  const destination = path.join(directory, path.basename(file));
  let before: StatLike | null;
  try { before = lstatOrNull(destination, deps); }
  catch { return refused("unreadable"); }
  // Read after `before`: an edit made from here on changes the version compared at publish.
  const read = readGuarded(root, file, MAX_CONFIG_BYTES, deps);
  if (read.status === "refused") return refused(read.code);
  if (read.status === "absent" || before === null) return refused("changed-during-write");
  const scan = scanJsonEntries(read.text, location, "", deps);
  if (!scan.ok) return refused(scan.code);
  const hash = scan.entries.get(target.server);
  if (hash === undefined) return result("removed", "already-absent");
  if (hash !== target.hash) return result("changed");
  let text: string;
  // Re-emitting can still throw (a nesting too deep to stringify): refused, never an escaped exception.
  try {
    const value = JSON.parse(read.text) as Record<string, Record<string, unknown>>;
    delete serverMap(value, location)[target.server];
    text = `${JSON.stringify(value, null, 2)}\n`;
  } catch { return refused("unsupported-form"); }
  const mode = before.mode & 0o777;
  const temp = path.join(directory, `.${path.basename(file)}.${deps.crypto.randomUUID()}.tmp`);
  let created: StatLike | undefined;
  try {
    const handle = fs.openSync(temp, "wx", mode);
    let written: StatLike;
    try {
      created = fs.fstatSync(handle);
      fs.fchmodSync(handle, mode);
      fs.writeFileSync(handle, text);
      written = fs.fstatSync(handle);
      fs.fsyncSync(handle);
    } finally { fs.closeSync(handle); }
    if (written.size !== new TextEncoder().encode(text).length) return refused("write-failed");
    if (!areUnchanged(pinned, deps)) return refused("changed-during-write");
    const tempNow = lstatOrNull(temp, deps);
    if (tempNow === null || !isSameVersion(tempNow, written)) return refused("changed-during-write");
    // The destination is looked up last, right before the rename.
    const current = lstatOrNull(destination, deps);
    if (current === null || !isSameVersion(current, before) || (current.mode & 0o777) !== mode) return refused("changed-during-write");
    fs.renameSync(temp, destination);
    return null;
  } catch {
    return refused("write-failed");
  } finally {
    if (created) removeOwnTemp(temp, created, deps);
  }
}

/** After a rename the temp name is gone; a file under that name that this call did not create is left alone. */
function removeOwnTemp(temp: string, created: StatLike, deps: RuntimeDeps): void {
  try {
    const current = lstatOrNull(temp, deps);
    if (current && isSameFile(current, created)) deps.fs.unlinkSync(temp);
  } catch { /* best effort; the outcome is already decided */ }
}
