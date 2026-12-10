import { runDirect } from "./runtime/cli.mts";
import type { RuntimeDeps } from "./runtime/types.mts";
import { ARCHIFY_BIN, ArchifyDraftError, REPORT_DIRECTORY, archifyInstalled, readPinned, recheckDirectory, reportDirectory, writeOwned } from "./archify-draft.mts";
import type { ReportDir } from "./archify-draft.mts";

/*
 * The dependency star map page of /state (pitch 11 Track B). It runs Archify Code Analysis `prepare` on the project and copies
 * the page it renders to `.project/reports/state-star-map.html`, beside the other /state pages, so the report map can link it.
 *
 * The spike (`.project/analysis/2026-12-star-map-spike.md`) showed `prepare` runs no project code and uses no network when it
 * gets no `--ir`, `--pr` or project config. Those conditions are fixed here, not left to a playbook:
 * - the arguments are a fixed list; the only `--config` is this script's own exclude list (Archify's bundled default excludes
 *   plus the workflow's own folders), written inside the marked work folder, so installed skill packages, reports, archives and
 *   nested worktrees are not mapped as project source;
 * - the child gets an allow-listed environment, never the caller's tokens, `GIT_*` or `ARCHIFY_GO`;
 * - Archify works only inside a folder this script created and marked (`.project/reports/.state-star-map/`).
 * A failed run records a short, allow-listed reason in `state-star-map.json` and keeps any earlier page.
 */

export const STAR_MAP_PAGE = "state-star-map.html";
export const STAR_MAP_RESULT = "state-star-map.json";
export const WORK_DIRECTORY = ".state-star-map";
export const OWNER_MARKER = ".ai-workflow-star-map";
export const MARKER_TEXT = "Created by ai-framework/scripts/state-star-map.mts; Archify Code Analysis output for /state. Safe to delete.\n";
export const TIMEOUT_MS = 180_000;
export const HEAP = "--max-old-space-size=4096";
const OUTPUT_BYTES = 16 * 1024 * 1024;
export const PAGE_BYTES = 32 * 1024 * 1024;
const CODE = /^[a-z0-9][a-z0-9/-]{0,79}$/;
export const CONFIG_FILE = "analysis-config.json";
/** Archify's bundled defaults, relative to its `bin/archify.mjs`; read to keep its own excludes, since a config array replaces them. */
const DEFAULTS = "../modules/code-analysis/config/defaults.json";
/** Folders the workflow keeps that are not the project's source. */
export const WORKFLOW_EXCLUDES = Object.freeze([
  "**/.project/skills/packages/**", "**/.project/reports/**", "**/.project/compaction/**", "**/.project/tools/**",
  "**/.project/evals/runs/**", "**/.project/metrics/**", "**/.claude/worktrees/**", "**/graphify-out/**",
]);
const USAGE = "Usage: state-star-map.mts [--root <dir>] [--apply]\n";

export interface StarMapResult {
  schemaVersion: 1;
  status: "ok" | "failed";
  generatedAt: string;
  reason?: string;
  language?: string;
  filesAnalyzed?: number;
  findings?: number;
}

class StarMapError extends Error {}

/** The only environment the child sees: home, search path, Windows' system folders, update check off and a fixed heap. */
export function starMapEnv(env: Record<string, string | undefined>, platform: string): Record<string, string> {
  const keys = platform === "win32" ? ["HOME", "PATH", "SystemRoot", "TEMP", "TMP", "USERPROFILE"] : ["HOME", "PATH"];
  const out: Record<string, string> = {};
  for (const key of keys) {
    // Windows environment names are case-insensitive (`Path`); take the first spelling present.
    const found = platform === "win32" ? Object.keys(env).find(name => name.toLowerCase() === key.toLowerCase()) : key;
    const value = found === undefined ? undefined : env[found];
    if (typeof value === "string" && value && !value.includes("\0")) out[key] = value;
  }
  return { ...out, ARCHIFY_UPDATE_CHECK_DISABLED: "1", NODE_OPTIONS: HEAP };
}

/** The fixed `prepare` command line. Never `serve`, `start`, `--pr` or `--ir`; `--config` is only this script's own file. */
export function prepareArgs(bin: string, root: string, work: string, config: string): string[] {
  return [bin, "code-analysis", "prepare", root, "--out", work, "--locale", "en", "--config", config];
}

/** Archify's default excludes plus the workflow's folders, as the whole config; null when the defaults cannot be read as a list of globs. */
export function excludeConfig(defaultsText: string | undefined): string | null {
  let parsed: unknown;
  try { parsed = defaultsText === undefined ? undefined : JSON.parse(defaultsText); } catch { return null; }
  const list = parsed && typeof parsed === "object" ? (parsed as { exclude?: unknown }).exclude : undefined;
  if (!Array.isArray(list) || list.length > 200 || !list.every(item => typeof item === "string" && item.length > 0 && item.length <= 200)) return null;
  return `${JSON.stringify({ exclude: [...new Set([...list as string[], ...WORKFLOW_EXCLUDES])] }, null, 2)}\n`;
}

/** Writes the config into this run's own fresh folder, exclusively. */
function writeConfig(run: string, text: string, deps: RuntimeDeps): string {
  const file = deps.path.join(run, CONFIG_FILE);
  let fd: number;
  try { fd = deps.fs.openSync(file, "wx"); } catch { throw new StarMapError("config-not-written"); }
  try { deps.fs.writeSync(fd, text); } finally { deps.fs.closeSync(fd); }
  return file;
}

/** Creates the work folder with its marker, or accepts one that carries this script's marker; refuses anything else. */
export function workFolder(dir: ReportDir, deps: RuntimeDeps): string {
  const { fs, path } = deps;
  const work = path.join(dir.path, WORK_DIRECTORY), marker = path.join(work, OWNER_MARKER);
  let stat;
  try { stat = fs.lstatSync(work); } catch (error) {
    if ((error as { code?: string }).code !== "ENOENT") throw new StarMapError("work-folder-unreadable");
  }
  if (stat === undefined) {
    try { fs.mkdirSync(work, { recursive: false }); } catch { throw new StarMapError("work-folder-not-created"); }
    let made;
    try { made = fs.lstatSync(work); } catch { throw new StarMapError("work-folder-not-created"); }
    if (made.isSymbolicLink() || !made.isDirectory()) throw new StarMapError("work-folder-not-owned");
    try {
      const fd = fs.openSync(marker, "wx");
      try { fs.writeSync(fd, MARKER_TEXT); } finally { fs.closeSync(fd); }
    } catch {
      // Leave nothing half-made: an unmarked folder would refuse every later run. Remove only what this call created.
      try { fs.unlinkSync(marker); } catch { /* not created */ }
      try { fs.rmdirSync(work); } catch { /* not empty or gone: left as found */ }
      throw new StarMapError("work-folder-not-created");
    }
    return work;
  }
  if (stat.isSymbolicLink() || !stat.isDirectory()) throw new StarMapError("work-folder-not-owned");
  const held = readPinned(deps, marker, 4096);
  if (!held || new TextDecoder().decode(held.bytes) !== MARKER_TEXT) throw new StarMapError("work-folder-not-owned");
  return work;
}

type Pin = { dev: number | bigint; ino: number | bigint };
/** A plain directory (not a link) that is still the one pinned, else false. */
function samePlainDir(file: string, pin: Pin | undefined, deps: RuntimeDeps): boolean {
  try {
    const now = deps.fs.lstatSync(file);
    return !now.isSymbolicLink() && now.isDirectory() && (!pin || (now.dev === pin.dev && now.ino === pin.ino));
  } catch { return false; }
}

function isLink(file: string, deps: RuntimeDeps): boolean {
  try { return deps.fs.lstatSync(file).isSymbolicLink(); } catch { return false; }
}

/**
 * A fresh, empty output folder this run creates itself (`mkdtemp`, mode 0700): a project cannot plant links in it beforehand, as it
 * could in a work folder it ships with a copied marker. Earlier run folders are removed only when they are plain directories
 * (removal does not follow links inside them).
 */
function runFolder(work: string, deps: RuntimeDeps): { run: string; pin: Pin } {
  const { fs, path } = deps;
  let names: string[] = [];
  try { names = fs.readdirSync(work); } catch { throw new StarMapError("work-folder-unreadable"); }
  for (const name of names) {
    const old = path.join(work, name);
    if (name.startsWith("run-") && samePlainDir(old, undefined, deps)) { try { fs.rmSync(old, { recursive: true, force: true }); } catch { /* left for the next run */ } }
  }
  let run: string;
  try { run = fs.mkdtempSync(path.join(work, "run-")); } catch { throw new StarMapError("work-folder-not-created"); }
  let made;
  try { made = fs.lstatSync(run); } catch { throw new StarMapError("work-folder-not-created"); }
  if (made.isSymbolicLink() || !made.isDirectory()) throw new StarMapError("work-folder-not-owned");
  return { run, pin: { dev: made.dev, ino: made.ino } };
}

/** Reads `prepare`'s JSON receipt; any doubt becomes a fixed reason, never Archify's or the project's text. */
export function readReceipt(run: { status: number | null; signal: string | null; stdout: string; errorCode?: string }):
  { ok: true; language?: string; filesAnalyzed?: number; findings?: number } | { ok: false; reason: string } {
  if (run.errorCode === "ETIMEDOUT") return { ok: false, reason: "timeout" };
  if (run.errorCode === "ENOBUFS") return { ok: false, reason: "output-too-large" };
  let receipt: unknown;
  try { receipt = JSON.parse(run.stdout); } catch { return { ok: false, reason: run.status === null ? "crashed" : "unreadable-output" }; }
  const record = (value: unknown): Record<string, unknown> => (value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {});
  const body = record(receipt);
  if (body.status !== "ok" || run.status !== 0) {
    const first = Array.isArray(body.diagnostics) ? record(body.diagnostics[0]).code : undefined;
    return { ok: false, reason: typeof first === "string" && CODE.test(first) ? first : "prepare-failed" };
  }
  const summary = record(body.summary), coverage = record(summary.coverage), counts = record(summary.counts), files = record(coverage.files);
  const whole = (value: unknown): number | undefined => (Number.isSafeInteger(value) && (value as number) >= 0 ? value as number : undefined);
  const language = typeof coverage.language === "string" && /^[a-z]{1,10}$/.test(coverage.language) ? coverage.language : undefined;
  return { ok: true, language, filesAnalyzed: whole(files.analyzed), findings: whole(counts.findings) };
}

function record(dir: ReportDir, result: StarMapResult, deps: RuntimeDeps): void {
  writeOwned(dir, STAR_MAP_RESULT, `${JSON.stringify(result, null, 2)}\n`, deps);
}

async function apply(root: string, deps: RuntimeDeps): Promise<number> {
  const say = (message: string): number => { deps.io.stderr.write(`state-star-map: ${message}\n`); return 1; };
  const generatedAt = new Date(deps.clock.now()).toISOString();
  let dir: ReportDir;
  try { dir = reportDirectory(root, deps); } catch (error) { return say(error instanceof ArchifyDraftError ? error.message : "report directory could not be checked"); }
  const fail = (reason: string): number => {
    try { record(dir, { schemaVersion: 1, status: "failed", generatedAt, reason }, deps); } catch (error) {
      return say(`not built: ${reason}; the result could not be recorded: ${error instanceof ArchifyDraftError ? error.message.replace(/[\r\n]+/g, " ").slice(0, 400) : "write failed"}`);
    }
    return say(`not built: ${reason}; recorded in ${REPORT_DIRECTORY}/${STAR_MAP_RESULT}, and an earlier page, if any, is kept`);
  };
  if (!archifyInstalled(root, deps)) return fail("archify-not-installed");
  const bin = deps.path.join(root, ARCHIFY_BIN);
  const defaults = readPinned(deps, deps.path.join(deps.path.dirname(bin), DEFAULTS), 256 * 1024);
  const config = excludeConfig(defaults ? new TextDecoder().decode(defaults.bytes) : undefined);
  if (config === null) return fail("archify-defaults-unreadable");
  let work: string, out: { run: string; pin: Pin }, configFile: string, workPin: Pin;
  try {
    work = workFolder(dir, deps);
    const held = deps.fs.lstatSync(work);
    workPin = { dev: held.dev, ino: held.ino };
    out = runFolder(work, deps);
  } catch (error) { if (error instanceof StarMapError) return fail(error.message); throw error; }
  try {
    try { configFile = writeConfig(out.run, config, deps); } catch (error) { if (error instanceof StarMapError) return fail(error.message); throw error; }
    return await build();
  } finally {
    // This run's folder goes once its page is copied (or the run failed); only while it is still the plain folder it made.
    if (samePlainDir(out.run, out.pin, deps)) { try { deps.fs.rmSync(out.run, { recursive: true, force: true }); } catch { /* next run removes it */ } }
  }

  async function build(): Promise<number> {
  if (!samePlainDir(work, workPin, deps)) return fail("work-folder-changed");
  let run;
  try {
    run = await deps.child.run(deps.proc.execPath, prepareArgs(bin, root, out.run, configFile), {
      cwd: out.run, env: starMapEnv(deps.proc.env, deps.proc.platform), timeoutMs: TIMEOUT_MS, maxBufferBytes: OUTPUT_BYTES,
    });
  } catch { return fail("not-started"); }
  const receipt = readReceipt(run);
  if (!receipt.ok) return fail(receipt.reason);
  try { recheckDirectory(dir, deps); } catch { return fail("report-directory-changed"); }
  const analysis = deps.path.join(out.run, "analysis");
  if (!samePlainDir(work, workPin, deps) || !samePlainDir(out.run, out.pin, deps)) return fail("work-folder-changed");
  if (!deps.fs.existsSync(analysis) && !isLink(analysis, deps)) return fail("page-missing");
  if (!samePlainDir(analysis, undefined, deps)) return fail("work-folder-changed");
  const page = readPinned(deps, deps.path.join(analysis, "repo.analysis.html"), PAGE_BYTES);
  if (!page) return fail("page-missing");
  try {
    writeOwned(dir, STAR_MAP_PAGE, new TextDecoder().decode(page.bytes), deps, { maxBytes: PAGE_BYTES });
  } catch (error) {
    return fail(error instanceof ArchifyDraftError && error.message.startsWith("report-not-owned") ? "page-not-owned" : "page-not-written");
  }
  const result: StarMapResult = { schemaVersion: 1, status: "ok", generatedAt, language: receipt.language, filesAnalyzed: receipt.filesAnalyzed, findings: receipt.findings };
  try { record(dir, result, deps); } catch { return say(`wrote ${REPORT_DIRECTORY}/${STAR_MAP_PAGE}, but ${STAR_MAP_RESULT} could not be recorded; the report map will not link it`); }
  const counts = [receipt.filesAnalyzed === undefined ? null : `${receipt.filesAnalyzed} files analyzed`, receipt.findings === undefined ? null : `${receipt.findings} findings`, receipt.language ? `language ${receipt.language}` : null].filter(Boolean).join(", ");
  deps.io.stdout.write(`state-star-map: wrote ${REPORT_DIRECTORY}/${STAR_MAP_PAGE}${counts ? ` (${counts})` : ""}. It holds source excerpts and local paths: keep it local.\n`);
  return 0;
  }
}

export async function main(argv: string[], deps: RuntimeDeps): Promise<number> {
  let root: string | undefined, applyRun = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--apply") applyRun = true;
    else if (argv[i] === "--root" && i + 1 < argv.length && argv[i + 1] && !argv[i + 1].startsWith("--")) root = argv[++i];
    else { deps.io.stderr.write(`state-star-map: unknown or incomplete option\n${USAGE}`); return 2; }
  }
  const base = root ?? deps.proc.cwd();
  if (applyRun) return apply(base, deps);
  deps.io.stdout.write(`state-star-map: preview only. --apply runs Archify Code Analysis on this project (no project code, no network) and writes ${REPORT_DIRECTORY}/${STAR_MAP_PAGE}:\n  node ${ARCHIFY_BIN} code-analysis prepare . --out ${REPORT_DIRECTORY}/${WORK_DIRECTORY}/run-XXXXXX --locale en --config <that folder>/${CONFIG_FILE}\n`);
  return 0;
}

runDirect(import.meta.url, main);
