/**
 * The guarded JSON entry editor for OpenCode and Cursor configs (pitch 09b: A2b remover, B1 S3 adder).
 * Contract: `ai-framework/integrations/mcp.md`; vendor behavior: decision `the-toon-mcp-list-is-the-control-for-every-vendor` ("Writers by vendor", build notes).
 *
 * Both operations edit one server key of one config location and publish through the same path: the
 * directories from the root down are pinned, the file is read through the guarded reader, the parsed
 * value is re-emitted (`JSON.stringify(value, null, 2)`, so formatting is normalized) into a
 * same-directory temp file, and every pin and version is checked again just before publishing.
 * Results carry fixed codes only: no parser text, path or value.
 */
import type { RuntimeDeps, StatLike } from "./runtime/types.mts";
import { MAX_CONFIG_BYTES, SERVER_NAME, readGuarded, scanJsonEntries } from "./mcp-vendors.mts";
import type { ConfigCode, ConfigLocation, ConfigScope, EntryReading, McpRoots } from "./mcp-vendors.mts";

export type WriteCode = ConfigCode | "changed-during-write" | "write-failed";
export interface JsonRemoveResult { status: "removed" | "changed" | "refused"; code: WriteCode | "already-absent" | null }
export interface JsonAddResult { status: "added" | "refused"; code: WriteCode | "exists" | "invalid-target" | null }
type Refusal = { status: "refused"; code: WriteCode };

/** The fields of a removal target (`mcp-remove.mts` `RemoveTarget`) the remover needs. */
export interface JsonRemoveTarget { server: string; scope: ConfigScope; hash: string }

/** A file this module creates; the vendors create theirs with the default umask, which is 0644 in practice. */
export const NEW_FILE_MODE = 0o644;
const NEW_DIRECTORY_MODE = 0o755;

const refused = (code: WriteCode): Refusal => ({ status: "refused", code });

interface Pinned { directory: string; stat: StatLike }
interface Located { directory: string; pinned: Pinned[] }

const errorCode = (error: unknown): unknown => (error as { code?: unknown } | null)?.code;
const isSameFile = (left: StatLike, right: StatLike): boolean => left.dev === right.dev && left.ino === right.ino;
const isSameVersion = (left: StatLike, right: StatLike): boolean => isSameFile(left, right) && left.size === right.size && left.mtimeMs === right.mtimeMs;
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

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

/**
 * Resolves and pins the config's directory under `root`. With `create`, only the file's own directory
 * (such as `.cursor/`) may be made, non-recursively, inside its already pinned parent; nothing above it.
 * A directory resolving out of the root is `outside-root` when adding; when removing, the pre-check
 * had refused that, so the directory was swapped meanwhile (`changed-during-write`).
 */
function locate(root: string, file: string, create: boolean, deps: RuntimeDeps): Located | Refusal {
  const { fs, path } = deps;
  const relative = path.dirname(file);
  try {
    const base = fs.realpathSync(root);
    if (create && relative !== ".") {
      const parent = fs.realpathSync(path.join(base, path.dirname(relative)));
      const outer = pinDirectories(base, parent, deps);
      if (outer === null) return refused("outside-root");
      const own = path.join(parent, path.basename(relative));
      if (lstatOrNull(own, deps) === null) {
        fs.mkdirSync(own, { recursive: false, mode: NEW_DIRECTORY_MODE });
        if (!areUnchanged(outer, deps)) return refused("changed-during-write");
      }
    }
    const directory = fs.realpathSync(path.join(base, relative));
    const pinned = pinDirectories(base, directory, deps);
    if (pinned === null) return refused(create ? "outside-root" : "changed-during-write");
    return { directory, pinned };
  } catch { return refused("unreadable"); }
}

/**
 * Writes `text` to a same-directory temp file opened `wx` with `mode`, then, just before publishing,
 * checks the pinned directories, the temp file's version and the destination again. An existing
 * destination (`before`) must be the same version and mode and is replaced by rename; an absent one
 * must still be absent and is published by a hard link, which never replaces a file created meanwhile.
 * Only the temp file this call created is removed. Returns null once published.
 */
function publish(at: Located, destination: string, text: string, mode: number, before: StatLike | null, deps: RuntimeDeps): Refusal | null {
  const { fs, path } = deps;
  const temp = path.join(at.directory, `.${path.basename(destination)}.${deps.crypto.randomUUID()}.tmp`);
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
    if (!areUnchanged(at.pinned, deps)) return refused("changed-during-write");
    const tempNow = lstatOrNull(temp, deps);
    if (tempNow === null || !isSameVersion(tempNow, written)) return refused("changed-during-write");
    // The destination is looked up last, right before the publish.
    const current = lstatOrNull(destination, deps);
    if (before === null) {
      if (current !== null) return refused("changed-during-write");
      try { fs.linkSync(temp, destination); }
      catch (error) { return refused(errorCode(error) === "EEXIST" ? "changed-during-write" : "write-failed"); }
      return null;
    }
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

/** Picks the server map exactly as `scanJsonEntries` does (OpenCode `mcp.servers`, else flat `mcp`; Cursor `mcpServers`). */
function serverMap(value: Record<string, Record<string, unknown>>, location: ConfigLocation): Record<string, unknown> {
  const map = value[location.key];
  return location.nestedServers && Object.hasOwn(map, "servers") ? map.servers as Record<string, unknown> : map;
}

/** Deletes `target.server` when the file still holds exactly `target.hash`. Returns null once published. */
export function removeJsonEntry(target: JsonRemoveTarget, location: ConfigLocation, reading: EntryReading, roots: McpRoots, deps: RuntimeDeps): JsonRemoveResult | null {
  const { path } = deps;
  // The pre-check read this location, so a user or local scope had a resolved home.
  const root = target.scope === "project" ? roots.project : reading.home as string;
  const relocated = location.relocation !== undefined && reading.config.includes(`:$${location.relocation.variable}/`);
  const file = relocated ? (location.relocation as { file: string }).file : location.file;
  const at = locate(root, file, false, deps);
  if ("status" in at) return at;
  const destination = path.join(at.directory, path.basename(file));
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
  if (hash === undefined) return { status: "removed", code: "already-absent" };
  if (hash !== target.hash) return { status: "changed", code: null };
  let text: string;
  // Re-emitting can still throw (a nesting too deep to stringify): refused, never an escaped exception.
  try {
    const value = JSON.parse(read.text) as Record<string, Record<string, unknown>>;
    delete serverMap(value, location)[target.server];
    text = `${JSON.stringify(value, null, 2)}\n`;
  } catch { return refused("unsupported-form"); }
  return publish(at, destination, text, before.mode & 0o777, before, deps);
}

/**
 * The directory and file of a location, as `mcp-vendors.mts` `resolveLocation` resolves them: the
 * project root, the relocation variable's absolute directory, or the user home.
 */
function rootOf(location: ConfigLocation, roots: McpRoots, deps: RuntimeDeps): { root: string; file: string } | Refusal {
  if (location.scope === "project") return { root: roots.project, file: location.file };
  const directory = location.relocation ? deps.proc.env[location.relocation.variable] : undefined;
  if (location.relocation && directory) {
    return deps.path.isAbsolute(directory) ? { root: directory, file: location.relocation.file } : refused("bad-override");
  }
  return roots.home === null ? refused("no-home") : { root: roots.home, file: location.file };
}

/**
 * Adds `entry` as server `id` only when the key is absent (`exists` otherwise). A missing config is
 * created with mode 0644 (and at most its own directory), solely under the pinned root; an existing
 * one keeps its mode and every other key. A `.jsonc` location is never written (comments would be lost).
 * OpenCode gets `mcp.servers.<id>` unless the file already uses the flat `mcp.<id>` map.
 */
export function addJsonEntry(location: ConfigLocation, id: string, entry: Record<string, unknown>, roots: McpRoots, deps: RuntimeDeps): JsonAddResult {
  if (typeof id !== "string" || !SERVER_NAME.test(id) || !isRecord(entry)) return { status: "refused", code: "invalid-target" };
  if (location.format !== "json" || location.projectScoped) return { status: "refused", code: "invalid-target" };
  const resolved = rootOf(location, roots, deps);
  if ("status" in resolved) return resolved;
  const { root, file } = resolved;
  if (file.endsWith(".jsonc")) return refused("unsupported-form");
  const at = locate(root, file, true, deps);
  if ("status" in at) return at;
  const destination = deps.path.join(at.directory, deps.path.basename(file));
  let before: StatLike | null;
  try { before = lstatOrNull(destination, deps); }
  catch { return refused("unreadable"); }
  const read = readGuarded(root, file, MAX_CONFIG_BYTES, deps);
  if (read.status === "refused") return refused(read.code);
  // The reader and the baseline must agree on whether the file exists.
  if ((read.status === "absent") !== (before === null)) return refused("changed-during-write");
  if (read.status === "read") {
    const scan = scanJsonEntries(read.text, location, "", deps);
    if (!scan.ok) return refused(scan.code);
    if (scan.entries.has(id)) return { status: "refused", code: "exists" };
  }
  let text: string;
  try {
    const value = (read.status === "read" ? JSON.parse(read.text) : {}) as Record<string, Record<string, unknown>>;
    if (!Object.hasOwn(value, location.key)) value[location.key] = {};
    const container = value[location.key];
    if (location.nestedServers && Object.keys(container).length === 0) container.servers = {};
    serverMap(value, location)[id] = entry;
    text = `${JSON.stringify(value, null, 2)}\n`;
  } catch { return refused("unsupported-form"); }
  return publish(at, destination, text, before === null ? NEW_FILE_MODE : before.mode & 0o777, before, deps) ?? { status: "added", code: null };
}
