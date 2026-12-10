import { runDirect } from "./runtime/cli.mts";
import { FILE_NAMES, FORMATS, PUBLISHED, ownsFormat, renderFormats } from "./flow-render.mts";
import type { Format, Rendered } from "./flow-render.mts";
import type { RuntimeDeps, StatLike } from "./runtime/types.mts";
import { FLOW_LIMITS, REASONS, joinFlowReport, projectTokens, projectUsage } from "./flow-join.mts";
import type { FlowInputs, Loaded } from "./flow-join.mts";
import { readData, dataFileErrorCodes } from "./runtime/data-file.mts";
import { DATA_FILE } from "./token-usage-report.mts";
import { ArchifyDraftError, REPORT_DIRECTORY, archifyCommands, archifyInstalled, reportDirectory, writeOwned } from "./archify-draft.mts";
import { errorCode, metricsDirectory, readText, readWorkflowState, withMetricsLease } from "./workflow-metrics-state.mts";

/*
 * Joined token and workflow-time report. Tokens come from the ccusage report `tokens.toon`; time from the usage store. Preview prints one sanitized format to stdout and changes nothing
 * on disk: no directory is created, no collector or state writer is called, and the interval store is
 * never folded. The token report and the usage store are read under exactly one lease acquisition. `--apply` reads once
 * the same way, releases the lease, renders outside it, then publishes the two fixed files (JSON, Markdown) one at a time.
 * That publication is NOT an atomic set: every file carries the same generation ID so a mixed set is visible. The Archify
 * explainer draft is written after the lease is released, into `.project/reports/` through the shared owned write; no Archify process runs here.
 */
const STAGE = ".flow-report.staging";
const USAGE = "Usage: node ai-framework/scripts/flow-report.mts [--root <project>] [--format json|markdown|explainer | --apply]\n";
const KNOWN_LEASE_REASONS = ["metrics lease unavailable; event not recorded"];
const PAGE = "flow-report.html";
const DELIVERY_RECEIPT = "flow-report.delivery.json";
/** Only whether the page exists; it is never read, compared or deleted. */
function pageExists(root: string, deps: RuntimeDeps): boolean {
  try { deps.fs.lstatSync(deps.path.join(root, REPORT_DIRECTORY, PAGE)); return true; } catch { return false; }
}
const KNOWN_FAILURES = ["project is not initialized", "unsafe metrics directory", "unsafe directory"];

export interface Options { root: string | null; format: Format; apply: boolean }
export function parseArgs(argv: string[]): Options | { error: string } {
  const options: Options = { root: null, format: "json", apply: false };
  let formatGiven = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--apply") options.apply = true;
    else if (arg === "--root" || arg === "--format") {
      const value = argv[++i];
      if (value === undefined || value.startsWith("--")) return { error: `${arg} needs a value` };
      if (arg === "--root") options.root = value;
      else if (value === "html") return { error: "--format html is retired; use --format explainer (the page is rendered by Archify)" };
      else if ((FORMATS as readonly string[]).includes(value)) { options.format = value as Format; formatGiven = true; }
      else return { error: "--format must be json, markdown or explainer" };
    } else return { error: "unknown argument" };
  }
  return options.apply && formatGiven ? { error: "--apply publishes every format; omit --format" } : options;
}

const refused = <T,>(reason: string): Loaded<T> => ({ status: "refused", reason });
const unsafeText = (reason: string): string => (/oversized|unsafe|changed/.test(reason) ? REASONS.unsafe : REASONS.unreadable);
const UNSAFE_CODES: ReadonlySet<string> = new Set([dataFileErrorCodes.path, dataFileErrorCodes.symlink, dataFileErrorCodes.notFile, dataFileErrorCodes.oversize, dataFileErrorCodes.changed]);
const UNREADABLE_CODES: ReadonlySet<string> = new Set([dataFileErrorCodes.unreadable, dataFileErrorCodes.encoding]);
/** The token report is read through the guarded data reader; a missing file is missing, anything unparseable keeps a fixed reason. */
function readTokens(root: string, guarded: RuntimeDeps): FlowInputs["tokens"] {
  const read = readData(root, DATA_FILE, guarded);
  if (read.status === "absent") return { status: "missing" };
  if (read.status === "refused") return refused(UNSAFE_CODES.has(read.code) ? REASONS.unsafe : UNREADABLE_CODES.has(read.code) ? REASONS.unreadable : REASONS.shape);
  if (new TextEncoder().encode(read.text).length > FLOW_LIMITS.sourceBytes) return refused(REASONS.unsafe);
  return projectTokens(read.value);
}

/** Runs inside the single lease with its guarded dependencies. */
function readStores(root: string, directory: string, guarded: RuntimeDeps): FlowInputs {
  const state = readWorkflowState(directory, guarded);
  const usage: FlowInputs["usage"] = state.status === "valid" ? projectUsage(state.state) : state.status === "missing" ? state : { status: "refused", reason: unsafeText(state.reason) };
  return { tokens: readTokens(root, guarded), usage };
}

function lstatIfPresent(path: string, deps: RuntimeDeps): StatLike | null {
  try { return deps.fs.lstatSync(path); } catch (error) { if (errorCode(error) === "ENOENT") return null; throw error; }
}
export interface Chain { dirs: string[]; pinned: StatLike[]; verify(): void; guarded: RuntimeDeps }
/** Pins directory identities now; every call through `guarded` first rechecks type, identity and canonical path. */
function pinChain(dirs: string[], deps: RuntimeDeps, known: StatLike[] = []): Chain {
  const pinned = dirs.map((dir, i) => known[i] ?? deps.fs.lstatSync(dir));
  const verify = (): void => {
    dirs.forEach((dir, i) => {
      const stat = deps.fs.lstatSync(dir);
      if (stat.isSymbolicLink() || !stat.isDirectory() || stat.ino !== pinned[i].ino || stat.dev !== pinned[i].dev || deps.fs.realpathSync(dir) !== dir) throw new Error("unsafe directory");
    });
  };
  verify();
  const fs = new Proxy(deps.fs, { get(target, key) {
    const value: unknown = Reflect.get(target, key);
    if (typeof value !== "function" || key === "closeSync") return value;
    return (...args: unknown[]) => { verify(); return Reflect.apply(value, target, args); };
  } });
  return { dirs, pinned, verify, guarded: { ...deps, fs } };
}
export type Collected = { ok: true; inputs: FlowInputs } | { ok: false; reason: string };
/** Takes the one lease and reads the token report and the usage store. */
export async function collectSources(root: string, deps: RuntimeDeps): Promise<Collected> {
  try {
    const directory = metricsDirectory(root, false, deps);
    let stores: FlowInputs = { tokens: { status: "missing" }, usage: { status: "missing" } };
    if (directory !== null) {
      const held = await withMetricsLease(directory, guarded => {
        // The guarded dependencies recheck the pinned directory identity on every filesystem call, so a swap fails the reads.
        return { ok: true as const, ...readStores(root, directory, guarded) };
      }, deps);
      if (!("ok" in held)) return { ok: false, reason: KNOWN_LEASE_REASONS.includes(held.reason) ? held.reason : "metrics lease unavailable" };
      stores = { tokens: held.tokens, usage: held.usage };
    }
    return { ok: true, inputs: stores };
  } catch (error) { return { ok: false, reason: failure(error) }; }
}
const failure = (error: unknown): string => {
  const message = error instanceof Error ? error.message : "";
  return KNOWN_FAILURES.includes(message) ? message : `flow report failed (${errorCode(error)})`;
};

class Refused extends Error {}
interface Prior { stat: StatLike; text: string }
/** An existing target must be a regular file this renderer wrote in this format; anything else is refused untouched. */
function inspectOwned(name: string, format: Format, file: string, deps: RuntimeDeps): Prior | null {
  const stat = lstatIfPresent(file, deps);
  if (!stat) return null;
  const loaded = stat.isSymbolicLink() || !stat.isFile() ? null : readText(file, deps, FLOW_LIMITS.outputBytes);
  if (loaded?.status !== "valid" || !ownsFormat(format, loaded.text)) throw new Refused(`${name} exists and is not a report this tool wrote; left unchanged`);
  return { stat, text: loaded.text };
}
export interface Publication { published: string[]; error: string | null }
/**
 * Writes each file to an exclusive staging directory, then publishes them one at a time: new targets by
 * exclusive link, verified owned targets by rename. Ancestry and the staging directory stay pinned, and the
 * original target is reinspected immediately before its own publish. Never atomic across files.
 */
export function publishFiles(directory: string, files: Rendered[], parent: Chain, deps: RuntimeDeps): Publication {
  const stage = deps.path.join(directory, STAGE), published: string[] = [], mine = new Map<string, StatLike>();
  const bytes = files.map(file => new TextEncoder().encode(file.text));
  let chain = parent;
  try {
    const priors = files.map(file => inspectOwned(file.name, file.format, deps.path.join(directory, file.name), parent.guarded));
    try { parent.guarded.fs.mkdirSync(stage, { recursive: false, mode: 0o700 }); } catch (error) {
      throw new Refused(errorCode(error) === "EEXIST" ? `another apply is running or left ${STAGE}; remove it if none is running, then retry` : `staging failed (${errorCode(error)})`);
    }
    // From here every filesystem call also rechecks the staging directory's identity, so a swap fails the next call.
    chain = pinChain([...parent.dirs, stage], deps, [...parent.pinned, parent.guarded.fs.lstatSync(stage)]);
    const fs = chain.guarded.fs;
    files.forEach((file, i) => {
      const fd = fs.openSync(deps.path.join(stage, file.name), "wx", 0o644);
      try {
        mine.set(file.name, fs.fstatSync(fd));
        for (let written = 0; written < bytes[i].length;) {
          const n = fs.writeSync(fd, bytes[i].subarray(written));
          if (!(n > 0)) throw new Refused("short write; nothing from this file was published");
          written += n;
        }
        fs.fsyncSync(fd);
      } finally { fs.closeSync(fd); }
    });
    files.forEach((file, i) => {
      const target = deps.path.join(directory, file.name), staged = deps.path.join(stage, file.name), prior = priors[i], made = mine.get(file.name), copy = lstatIfPresent(staged, chain.guarded);
      const content = made && copy && copy.ino === made.ino && copy.dev === made.dev && copy.size === bytes[i].length ? readText(staged, chain.guarded, FLOW_LIMITS.outputBytes) : null;
      if (content?.status !== "valid" || content.text !== file.text) throw new Refused("staged file changed");
      const now = lstatIfPresent(target, chain.guarded);
      if (prior === null) {
        if (now) throw new Refused(`${file.name} appeared during publish; left unchanged`);
        fs.linkSync(staged, target);
        published.push(file.name);
        fs.unlinkSync(staged);
      } else {
        const again = now && !now.isSymbolicLink() && now.isFile() ? readText(target, chain.guarded, FLOW_LIMITS.outputBytes) : null;
        const same = now && again?.status === "valid" && again.text === prior.text && now.ino === prior.stat.ino && now.dev === prior.stat.dev && now.size === prior.stat.size && now.mtimeMs === prior.stat.mtimeMs;
        if (!same) throw new Refused(`${file.name} changed during publish; left unchanged`);
        fs.renameSync(staged, target);
        published.push(file.name);
      }
      mine.delete(file.name);
    });
    return { published, error: null };
  } catch (error) {
    return { published, error: error instanceof Refused || error instanceof Error && KNOWN_FAILURES.includes(error.message) ? error.message : `publish failed (${errorCode(error)})` };
  } finally {
    // Remove only staged files this attempt created, and only while the staging directory is still the one it made.
    try {
      if (chain !== parent) {
        const fs = chain.guarded.fs;
        for (const [name, made] of mine) {
          const file = deps.path.join(stage, name), seen = lstatIfPresent(file, chain.guarded);
          if (seen && seen.ino === made.ino && seen.dev === made.dev) fs.unlinkSync(file);
        }
        fs.rmdirSync(stage);
      }
    } catch { /* a swapped or foreign staging directory is left exactly as found */ }
  }
}

async function applyReport(root: string, deps: RuntimeDeps): Promise<number> {
  const say = (message: string): number => { deps.io.stderr.write(`flow-report: ${message}\n`); return 1; };
  try {
    const directory = metricsDirectory(root, true, deps);
    if (directory === null) return say("unsafe metrics directory");
    const chain = pinChain([deps.path.dirname(directory), directory], deps);
    const collected = await collectSources(root, deps);
    if (!collected.ok) return say(collected.reason);
    const id = deps.crypto.randomUUID(), rendered = renderFormats(joinFlowReport(collected.inputs, new Date(deps.clock.now()).toISOString()), id, FORMATS);
    if (!rendered) return say("report exceeds 4 MiB; nothing published");
    const files = rendered.filter(r => (PUBLISHED as readonly string[]).includes(r.format)), draft = rendered.find(r => r.format === "explainer")!;
    const { published, error } = publishFiles(directory, files, chain, deps);
    if (error !== null) return say(`${published.length ? "publication incomplete" : "publication refused"}: ${error}. Published: ${published.join(", ") || "none"}; generation ${id}.${published.length ? " The set may mix generations; compare generationId values and rerun --apply." : ""}`);
    deps.io.stdout.write(`flow-report: published ${published.join(", ")} (generation ${id}) in .project/metrics; written one file at a time, not as an atomic set\n`);
    // The metrics files are published and the lease is released: a draft failure is reported beside them, never instead of them.
    try {
      writeOwned(reportDirectory(root, deps), FILE_NAMES.explainer, draft.text, deps, { maxBytes: FLOW_LIMITS.outputBytes, receipt: DELIVERY_RECEIPT });
    } catch (draftFailure) {
      const detail = draftFailure instanceof ArchifyDraftError ? draftFailure.message.replace(/[\r\n]+/g, " ").slice(0, 400) : `report draft failed (${errorCode(draftFailure)})`;
      return say(`published ${published.join(", ")} in .project/metrics (generation ${id}), but the Archify draft was not written: ${detail}`);
    }
    const commands = archifyCommands(FILE_NAMES.explainer, PAGE);
    deps.io.stdout.write(`flow-report: wrote ${REPORT_DIRECTORY}/${FILE_NAMES.explainer} (generation ${id}, shown as a visible fact)\n`);
    if (archifyInstalled(root, deps)) deps.io.stdout.write(`flow-report: next, validate then deliver the page with Archify (update check off):\n  ${commands.validate}\n  ${commands.deliver}\n`);
    else deps.io.stdout.write("flow-report: Archify is not installed; .project/metrics/flow-report.md is the report.\n");
    if (pageExists(root, deps)) deps.io.stdout.write(`flow-report: ${REPORT_DIRECTORY}/${PAGE} exists and shows an earlier generation until deliver runs\n`);
    return 0;
  } catch (error) { return say(failure(error)); }
}

export async function main(argv: string[], deps: RuntimeDeps): Promise<number> {
  const options = parseArgs(argv);
  if ("error" in options) { deps.io.stderr.write(`flow-report: ${options.error}\n${USAGE}`); return 2; }
  const root = options.root ?? deps.proc.cwd();
  if (options.apply) return applyReport(root, deps);
  const collected = await collectSources(root, deps);
  if (!collected.ok) { deps.io.stderr.write(`flow-report: ${collected.reason}\n`); return 1; }
  const rendered = renderFormats(joinFlowReport(collected.inputs, new Date(deps.clock.now()).toISOString()), deps.crypto.randomUUID(), [options.format]);
  if (!rendered) { deps.io.stderr.write("flow-report: report exceeds 4 MiB; not printed\n"); return 1; }
  deps.io.stdout.write(rendered[0].text);
  return 0;
}

runDirect(import.meta.url, main);
