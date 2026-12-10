/*
 * Shared helpers for the local Archify reports (pitch 13, S1): the owned write into `.project/reports/`, the pinned
 * reports directory, the inert-text and number formats, a prototype-free counter, the empty-section callout and the
 * two fixed Archify command lines. `token-usage-report.mts` and `facts-gather.mts` each carried a copy of the write;
 * this is the one hardened version.
 *
 * Ownership contract: a file in the report directory is replaced only when its SHA-256 equals the
 * `specification.sha256` of Archify's delivery receipt or a hash recorded in `<name>.written-sha256`; anything else is
 * refused (`report-not-owned`). Writes follow patterns/a-writer-reinspects-the-target-at-the-publish-step: the
 * directory chain (root, .project, reports) is pinned by (dev, ino) and re-checked before every mutation, the temp file's
 * identity is recorded when it is created and required at publish, a replaced destination is re-read right before the
 * rename, a new one is published with a hard link, and cleanup removes only the inode this call created.
 *
 * Marker choice (crash safety): before the data is published the marker is written as `<new sha>\n<old sha>\n` (old sha only
 * when a file is being replaced). A crash anywhere between the two writes therefore leaves a destination, old or new, that
 * the next run still proves it owns. After a successful publish the marker is rewritten as the single new hash (best
 * effort: the two-hash marker already proves ownership). If the data publish fails, the previous marker is restored
 * byte for byte, or the marker removed when there was none, so a failed run changes nothing.
 */
import type { RuntimeDeps } from "./runtime/types.mts";

export const REPORT_DIRECTORY = ".project/reports";
export const WRITTEN_SUFFIX = ".written-sha256";
export const ARCHIFY_BIN = ".project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs";

const DEFAULT_MAX_BYTES = 1024 * 1024;
const RECEIPT_BYTES = 64 * 1024;
const MARKER_BYTES = 130; // two hex hashes and their newlines
const MARKER_PATTERN = /^[0-9a-f]{64}(\n[0-9a-f]{64})?\n?$/;
const HASH_PATTERN = /^[0-9a-f]{64}$/;

export class ArchifyDraftError extends Error {}

const codeOf = (error: unknown): string | undefined => (error as { code?: string } | null)?.code;

// ---------------------------------------------------------------------------------------------------------------
// Text. Characters Archify's inline language would parse become inert look-alikes.
const INERT: Record<string, string> = { "<": "‹", ">": "›", "`": "'", "*": "∗", "[": "(", "]": ")", "|": "¦", "{": "(", "}": ")", "\\": "/", "~": "-", "_": "-", "#": "№", "!": "." };
/** Inert look-alikes for any length of fixed prose (notes, reasons); `inert` also caps a label at 200 characters. */
export const inertProse = (text: string): string => text.replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu, " ").replace(/[<>`*[\]|{}\\~_#!]/g, (c) => INERT[c] ?? c);
export const inert = (text: string): string => inertProse(text).slice(0, 200);
export function formatTokens(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
  return String(n);
}
export const usd = (n: number): string => `$${n.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ",")}`;

/** Counts labels in a Map, so `__proto__`, `constructor` and `toString` are ordinary labels (issues/counting-untrusted-labels-...). */
export function countBy(labels: Iterable<string>): Map<string, number> {
  const counts = new Map<string, number>();
  for (const label of labels) counts.set(label, (counts.get(label) ?? 0) + 1);
  return counts;
}
/** A mutable counter over untrusted keys; `add(label)` increments, `map` is the Map. */
export function count<K extends string = string>(): { map: Map<K, number>; add(label: K, by?: number): void } {
  const map = new Map<K, number>();
  return { map, add(label, by = 1) { map.set(label, (map.get(label) ?? 0) + by); } };
}

/** A callout block for an empty list or table: names the window and unit, never an empty array. */
export function emptyCallout(title: string, window: string, unit: string): { id: string; type: "callout"; level: "note"; title: string; text: string } {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  return {
    id: `${slug || "section"}-empty`, type: "callout", level: "note",
    title: inert(title).slice(0, 500) || "Nothing recorded",
    text: `No ${inert(unit)} were recorded in ${inert(window)}.`,
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Archify commands. The agent runs these; no script starts Archify.
export function archifyInstalled(root: string, deps: RuntimeDeps): boolean {
  try { const stat = deps.fs.lstatSync(deps.path.join(root, ARCHIFY_BIN)); return stat.isFile() && !stat.isSymbolicLink(); } catch { return false; }
}
export function archifyCommands(draft: string, page: string): { validate: string; deliver: string } {
  return {
    validate: `ARCHIFY_UPDATE_CHECK_DISABLED=1 node ${ARCHIFY_BIN} validate explainer ${REPORT_DIRECTORY}/${draft} --json`,
    deliver: `ARCHIFY_UPDATE_CHECK_DISABLED=1 node ${ARCHIFY_BIN} deliver explainer ${REPORT_DIRECTORY}/${draft} ${REPORT_DIRECTORY}/${page} --json`,
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Pinned reads and the pinned directory chain.

/** Reads a regular file through a no-follow, non-blocking descriptor and checks it is the file lstat saw; null on any doubt. */
export function readPinned(deps: RuntimeDeps, file: string, limit: number): { bytes: Uint8Array; dev: number; ino: number } | null {
  const { fs } = deps;
  try {
    const before = fs.lstatSync(file);
    if (before.isSymbolicLink() || !before.isFile() || before.size > limit) return null;
    const fd = fs.openSync(file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0));
    try {
      const opened = fs.fstatSync(fd);
      if (!opened.isFile() || opened.dev !== before.dev || opened.ino !== before.ino) return null;
      const bytes = new Uint8Array(limit + 1);
      let length = 0;
      while (length < bytes.length) { const got = fs.readSync(fd, bytes, length, bytes.length - length, null); if (!got) break; length += got; }
      return length > limit ? null : { bytes: bytes.slice(0, length), dev: opened.dev, ino: opened.ino };
    } finally { fs.closeSync(fd); }
  } catch { return null; }
}

export interface ChainLink { path: string; dev: number; ino: number }
export interface ReportDir { path: string; chain: ChainLink[] }

/**
 * Creates `.project` and `.project/reports` if missing (each level lstat-checked before the next is created, so a hostile
 * link never gets a directory behind it), requires the real path to be `<real root>/.project/reports`, and pins the
 * (dev, ino) of the root, `.project` and `reports`.
 */
export function reportDirectory(root: string, deps: RuntimeDeps): ReportDir {
  const { fs, path } = deps;
  const refused = (message: string): ArchifyDraftError => new ArchifyDraftError(message);
  for (const relative of [".project", REPORT_DIRECTORY]) {
    const full = path.join(root, relative);
    try {
      const stat = fs.lstatSync(full);
      if (stat.isSymbolicLink() || !stat.isDirectory()) throw refused("report directory is not a plain directory inside the project");
    } catch (error) {
      if (error instanceof ArchifyDraftError) throw error;
      if (codeOf(error) !== "ENOENT") throw refused("report directory could not be checked");
      // A second first run may create it in between; the lstat below then judges what is there.
      try { fs.mkdirSync(full, { recursive: false }); } catch (made) { if (codeOf(made) !== "EEXIST") throw refused("report directory could not be created"); }
      const created = fs.lstatSync(full);
      if (created.isSymbolicLink() || !created.isDirectory()) throw refused("report directory is not a plain directory inside the project");
    }
  }
  let realRoot: string, real: string;
  try { realRoot = fs.realpathSync(root); real = fs.realpathSync(path.join(root, REPORT_DIRECTORY)); } catch { throw refused("report directory could not be checked"); }
  if (real !== path.join(realRoot, ".project", "reports")) throw refused("report directory resolves outside the project");
  const chain: ChainLink[] = [];
  for (const link of [realRoot, path.join(realRoot, ".project"), real]) {
    let stat;
    try { stat = fs.lstatSync(link); } catch { throw refused("report directory could not be checked"); }
    if (stat.isSymbolicLink() || !stat.isDirectory()) throw refused("report directory is not a plain directory inside the project");
    chain.push({ path: link, dev: stat.dev, ino: stat.ino });
  }
  return { path: real, chain };
}

/** Re-lstats every link of the chain; throws when one changed identity, became a symlink or is no longer a directory. */
export function recheckDirectory(dir: ReportDir, deps: RuntimeDeps): void {
  for (const link of dir.chain) {
    let stat;
    try { stat = deps.fs.lstatSync(link.path); } catch { throw new ArchifyDraftError("report directory changed while it was in use"); }
    if (stat.isSymbolicLink() || !stat.isDirectory() || stat.dev !== link.dev || stat.ino !== link.ino) throw new ArchifyDraftError("report directory changed while it was in use");
  }
}

// ---------------------------------------------------------------------------------------------------------------
// The owned write.

export interface WriteOwnedOptions {
  /** File name of Archify's delivery receipt in the same directory; its `specification.sha256` also proves ownership. */
  receipt?: string;
  /** Builds the refusal message for a file this tool cannot prove it wrote. */
  notOwned?: (name: string) => string;
  /** Largest data file this call writes or reads back (default 1 MiB). */
  maxBytes?: number;
}

const randomSuffix = (deps: RuntimeDeps): string => Array.from(deps.crypto.randomBytes(6), (b) => b.toString(16).padStart(2, "0")).join("");
const defaultNotOwned = (name: string): string =>
  `report-not-owned: ${REPORT_DIRECTORY}/${name} (no matching Archify receipt or ${name}${WRITTEN_SUFFIX} record proves this tool wrote it; delete it if it is yours to discard, then run the report again)`;

/** Creates `file` exclusively, writes all of `text`, and returns the identity of the file it created. */
function createExclusive(file: string, text: string, deps: RuntimeDeps): { dev: number; ino: number; size: number } {
  const { fs } = deps;
  const bytes = new TextEncoder().encode(text);
  const fd = fs.openSync(file, "wx", 0o644);
  try {
    const stat = fs.fstatSync(fd);
    const id = { dev: stat.dev, ino: stat.ino, size: bytes.length };
    let written = 0;
    while (written < bytes.length) {
      const wrote = fs.writeSync(fd, bytes.subarray(written));
      if (wrote <= 0) throw new ArchifyDraftError("report file could not be written completely");
      written += wrote;
    }
    return id;
  } finally { fs.closeSync(fd); }
}

/** True while `file` is still a plain file with identity `id`. */
function stillIs(file: string, id: { dev: number; ino: number; size?: number }, deps: RuntimeDeps): boolean {
  try {
    const stat = deps.fs.lstatSync(file);
    return !stat.isSymbolicLink() && stat.isFile() && stat.dev === id.dev && stat.ino === id.ino && (id.size === undefined || stat.size === id.size);
  } catch { return false; }
}

/** Removes `file` only when it is still the inode this call created, and never through a changed directory chain. */
function removeOwnTemp(dir: ReportDir, file: string, id: { dev: number; ino: number } | null, deps: RuntimeDeps): void {
  try {
    if (!id) return;
    recheckDirectory(dir, deps);
    if (stillIs(file, id, deps)) deps.fs.rmSync(file, { force: true });
  } catch { /* leave it: a changed chain or a foreign file is not ours to delete */ }
}

type MarkerState = { kind: "absent" } | { kind: "valid"; text: string } | { kind: "foreign" };

function readMarker(markerPath: string, deps: RuntimeDeps): MarkerState {
  let stat;
  try { stat = deps.fs.lstatSync(markerPath); } catch (error) { return codeOf(error) === "ENOENT" ? { kind: "absent" } : { kind: "foreign" }; }
  if (stat.isSymbolicLink() || !stat.isFile() || stat.size > MARKER_BYTES) return { kind: "foreign" };
  const read = readPinned(deps, markerPath, MARKER_BYTES);
  if (!read) return { kind: "foreign" };
  const text = new TextDecoder().decode(read.bytes);
  return MARKER_PATTERN.test(text) ? { kind: "valid", text } : { kind: "foreign" };
}

/**
 * Writes `text` as the marker with a temp file and a rename. The marker is replaced only while it is still absent or
 * a valid marker, and only while it still holds `expected` (compare-and-swap): a concurrent run that changed it meanwhile
 * makes this call fail instead of overwriting that run's record. Returns the new marker's identity.
 */
function publishMarker(dir: ReportDir, markerPath: string, text: string, expected: MarkerState, deps: RuntimeDeps): { dev: number; ino: number } {
  const { fs } = deps;
  const temporary = `${markerPath}.tmp-${deps.proc.pid}-${randomSuffix(deps)}`;
  let id: { dev: number; ino: number; size: number } | null = null;
  try {
    recheckDirectory(dir, deps);
    id = createExclusive(temporary, text, deps);
    recheckDirectory(dir, deps);
    if (!stillIs(temporary, id, deps)) throw new ArchifyDraftError("report marker changed while it was written");
    const current = readMarker(markerPath, deps);
    if (current.kind === "foreign") throw new ArchifyDraftError("report marker is not ours to replace");
    if (current.kind !== expected.kind || (current.kind === "valid" && expected.kind === "valid" && current.text !== expected.text)) {
      throw new ArchifyDraftError("report changed while it was written (another run?); run the report again");
    }
    fs.renameSync(temporary, markerPath);
    return { dev: id.dev, ino: id.ino };
  } finally { removeOwnTemp(dir, temporary, id, deps); }
}

/**
 * Writes `name` in the report directory. An existing file is replaced only when its bytes match this tool's
 * `.written-sha256` record or the Archify delivery receipt named in `options.receipt`; anything else is refused.
 */
export function writeOwned(dir: ReportDir, name: string, text: string, deps: RuntimeDeps, options: WriteOwnedOptions = {}): void {
  const { fs, path } = deps;
  if (!name || name !== path.basename(name) || /[\\/]/.test(name) || name.includes("..") || name.startsWith(".") || name.includes("\0")) {
    throw new ArchifyDraftError("a report file takes a plain file name (no directory part, no .., no leading dot)");
  }
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_BYTES;
  const notOwned = (): ArchifyDraftError => new ArchifyDraftError((options.notOwned ?? defaultNotOwned)(name));
  const newBytes = new TextEncoder().encode(text);
  if (newBytes.length > maxBytes) throw new ArchifyDraftError(`report file is larger than ${maxBytes} bytes`);
  const destination = path.join(dir.path, name);
  const markerPath = path.join(dir.path, `${name}${WRITTEN_SUFFIX}`);

  recheckDirectory(dir, deps);
  let exists = false;
  try {
    if (fs.lstatSync(destination).isSymbolicLink()) throw new ArchifyDraftError("symlink destination forbidden");
    exists = true;
  } catch (error) { if (error instanceof ArchifyDraftError) throw error; if (codeOf(error) !== "ENOENT") throw notOwned(); }

  let owned: { dev: number; ino: number; sha: string } | null = null;
  if (exists) {
    const target = readPinned(deps, destination, maxBytes);
    if (!target) throw notOwned();
    const sha = deps.crypto.sha256Hex(target.bytes);
    const recorded: unknown[] = [];
    if (options.receipt) {
      const receipt = readPinned(deps, path.join(dir.path, options.receipt), RECEIPT_BYTES);
      if (receipt) { try { recorded.push((JSON.parse(new TextDecoder().decode(receipt.bytes)) as { specification?: { sha256?: unknown } })?.specification?.sha256); } catch { /* not a receipt */ } }
    }
    const marker = readMarker(markerPath, deps);
    if (marker.kind === "valid") recorded.push(...marker.text.trim().split("\n"));
    if (!recorded.some((value) => typeof value === "string" && HASH_PATTERN.test(value) && value === sha)) throw notOwned();
    owned = { dev: target.dev, ino: target.ino, sha };
  }

  const newSha = deps.crypto.sha256Hex(newBytes);
  const temporary = `${destination}.tmp-${deps.proc.pid}-${randomSuffix(deps)}`;
  let temporaryId: { dev: number; ino: number; size: number } | null = null;
  const priorMarker: MarkerState = readMarker(markerPath, deps);
  // Without a receipt, a marker this tool cannot read as its own record would leave the new file unprovable on the next
  // run: refuse now, naming the marker, instead of publishing once and refusing forever after. With a receipt, the
  // delivery can still prove the file, so the foreign marker is left alone and the data publishes.
  if (priorMarker.kind === "foreign" && !options.receipt) throw new ArchifyDraftError(`report-not-owned: ${REPORT_DIRECTORY}/${name}${WRITTEN_SUFFIX} is not a hash record this tool wrote (a link, a folder, too large or not a hash); delete it if it is yours to discard, then run the report again`);
  let wroteMarker: { dev: number; ino: number } | null = null;
  let written = "";
  try {
    recheckDirectory(dir, deps);
    temporaryId = createExclusive(temporary, text, deps);

    // 1. Record the new hash (and the old one, when replacing) BEFORE the data moves.
    if (priorMarker.kind !== "foreign") {
      const markerText = owned ? `${newSha}\n${owned.sha}\n` : `${newSha}\n`;
      wroteMarker = publishMarker(dir, markerPath, markerText, priorMarker, deps);
      written = markerText;
    }

    // 2. Publish the data after re-inspecting everything.
    recheckDirectory(dir, deps);
    if (!stillIs(temporary, temporaryId, deps)) throw notOwned();
    if (!owned) {
      // A new file is published with a hard link, which fails if anything appeared at the destination meanwhile.
      try { fs.linkSync(temporary, destination); } catch (error) {
        if (codeOf(error) === "EEXIST") throw notOwned();
        // A filesystem without hard links: re-check absence, then rename (a documented, narrower window).
        let appeared = true;
        try { fs.lstatSync(destination); } catch (missing) { if (codeOf(missing) === "ENOENT") appeared = false; }
        if (appeared) throw notOwned();
        recheckDirectory(dir, deps);
        if (!stillIs(temporary, temporaryId, deps)) throw notOwned();
        fs.renameSync(temporary, destination);
      }
    } else {
      const again = readPinned(deps, destination, maxBytes);
      if (!again || again.dev !== owned.dev || again.ino !== owned.ino || deps.crypto.sha256Hex(again.bytes) !== owned.sha) throw notOwned();
      fs.renameSync(temporary, destination);
    }
  } catch (error) {
    // The data did not move: put the marker back exactly as it was, unless the marker is no longer the one this call wrote.
    if (wroteMarker) {
      try {
        recheckDirectory(dir, deps);
        if (stillIs(markerPath, wroteMarker, deps)) {
          if (priorMarker.kind === "valid") publishMarker(dir, markerPath, priorMarker.text, { kind: "valid", text: written }, deps);
          else fs.rmSync(markerPath, { force: true });
        }
      } catch { /* a changed chain or marker is left as found */ }
    }
    throw error;
  } finally { removeOwnTemp(dir, temporary, temporaryId, deps); }

  // 3. The data is live: collapse the marker to the single new hash. The two-hash marker already proves ownership, so a
  // failure here changes nothing the next run depends on.
  if (wroteMarker && owned) {
    try { publishMarker(dir, markerPath, `${newSha}\n`, { kind: "valid", text: written }, deps); } catch { /* keep the two-hash marker */ }
  }
}
