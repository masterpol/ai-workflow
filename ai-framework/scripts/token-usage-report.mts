/*
 * `token-tool report` (pitch 12, S5): runs the pinned ccusage offline for each vendor, joins its sessions to the
 * session ledger on the exact (vendor, raw session id) pair, and writes three local, Git-ignored outputs:
 *   - `.project/metrics/tokens.toon`: the joined numbers (data, through `writeData`);
 *   - `.project/reports/tokens.explainer.json` (+ `tokens.chart.json`): an Archify explainer draft, built only from
 *     parsed numbers and allow-listed labels, which the agent validates and delivers to `.project/reports/tokens.html`;
 *   - `.project/reports/tokens.md`: a Markdown preview, written only when Archify is not installed.
 * A draft is replaced only when Archify's delivery receipt or this tool's `.written-sha256` record proves this tool
 * wrote those bytes. No time-window join: a session the ledger does not name stays `(unattributed)`.
 * Background: .project/analysis/2026-12-ccusage-json-shape.md; patterns/join-metrics-by-exact-identity-and-disclose-evidence-windows.
 */
import type { RuntimeDeps } from "./runtime/types.mts";
import { writeData } from "./runtime/data-file.mts";
import { metricsDirectory } from "./workflow-metrics-state.mts";
import { readSessionLedger, type LedgerSpan } from "../hooks/scripts/session-ledger.mts";
import {
  VENDORS, TokenToolError, MESSAGES, parseCcusage, readVerifiedReceipt, runCcusage,
  type Cost, type Count, type RunOptions, type UsageRow, type Vendor,
} from "./token-tool.mts";

export const REPORT_DIRECTORY = ".project/reports";
export const DATA_FILE = ".project/metrics/tokens.toon";
export const EXPLAINER_DRAFT = "tokens.explainer.json";
export const CHART_DATA = "tokens.chart.json";
export const MARKDOWN_PREVIEW = "tokens.md";
export const PAGE = "tokens.html";
/** Archify's `deliver` writes this receipt beside the page; its `specification.sha256` proves which draft it delivered. */
export const DELIVERY_RECEIPT = "tokens.delivery.json";
export const ARCHIFY_BIN = ".project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs";
const WRITTEN_SUFFIX = ".written-sha256";
const MAX_DRAFT_BYTES = 1024 * 1024;
const RECEIPT_BYTES = 64 * 1024;
const UNATTRIBUTED = "(unattributed)";
const TOP_MODELS = 12;
const TOP_GROUPS = 40;

export const SCOPE_LABEL: Record<Vendor, string> = {
  claude: "this project",
  codex: "all projects on this machine",
  opencode: "all projects on this machine",
};

export interface Totals { tokens: number; unreportedTokens: number; usd: number; unpriced: number; unreportedCost: number; fallback: number }
export interface VendorSummary extends Totals {
  vendor: Vendor;
  status: "ok" | "failed";
  error?: string;
  scope: string;
  sessions: number;
  otherProjects: number;
  dropped: number;
  attributed: number;
  /** Distinct session ids the ledger holds for this vendor: tells "nothing captured yet" from "captured but no id matched". */
  ledgerSessions: number;
}
export interface GroupSummary extends Totals { group: string; vendor: Vendor; sessions: number; from?: string; to?: string; window: string }
export interface ModelSummary { vendor: Vendor; model: string; sessions: number; tokens: number; usd: number; unpriced: number; unreportedCost: number }
export interface TokenReport {
  schema: 1;
  generatedAt: string;
  ccusage: string;
  vendors: VendorSummary[];
  groups: GroupSummary[];
  models: ModelSummary[];
  ledger: { spans: number; first?: string };
  cursor: string;
}

const emptyTotals = (): Totals => ({ tokens: 0, unreportedTokens: 0, usd: 0, unpriced: 0, unreportedCost: 0, fallback: 0 });
function addRow(totals: Totals, row: UsageRow): void {
  if (typeof row.tokens.total === "number") totals.tokens += row.tokens.total; else totals.unreportedTokens++;
  addCost(totals, row.cost);
  if (row.pricing === "fallback") totals.fallback++;
}
function addCost(totals: { usd: number; unpriced: number; unreportedCost: number }, cost: Cost): void {
  if (typeof cost === "number") totals.usd += cost;
  else if (cost === "Unpriced") totals.unpriced++;
  else totals.unreportedCost++;
}
const tokensOf = (count: Count): number => (typeof count === "number" ? count : 0);
const round = (value: number): number => Math.round(value * 1e6) / 1e6;

/** The ledger's pitches for one exact (vendor, session id), sorted; `(unattributed)` when it names none. */
export function groupFor(spans: readonly LedgerSpan[], vendor: Vendor, sessionId: string): string {
  const pitches = new Set<string>();
  for (const span of spans) if (span.vendor === vendor && span.sessionId === sessionId && span.pitch !== UNATTRIBUTED) pitches.add(span.pitch);
  return pitches.size ? [...pitches].sort().join(" + ") : UNATTRIBUTED;
}

/** Pure join and aggregation: parsed rows per vendor plus ledger spans in, the report data out. */
export function buildReport(
  results: ReadonlyArray<{ vendor: Vendor; rows?: readonly UsageRow[]; dropped?: number; error?: string }>,
  spans: readonly LedgerSpan[], meta: { generatedAt: string; ccusage: string },
): TokenReport {
  const vendors: VendorSummary[] = [];
  const groups = new Map<string, GroupSummary>();
  const models = new Map<string, ModelSummary>();
  // Index the ledger once, so the join stays linear in rows + spans.
  const index = new Map<string, LedgerSpan[]>();
  const ledgerIds = new Map<Vendor, Set<string>>();
  for (const span of spans) {
    let ids = ledgerIds.get(span.vendor);
    if (!ids) ledgerIds.set(span.vendor, ids = new Set());
    ids.add(span.sessionId);
    const key = `${span.vendor}\u0000${span.sessionId}`;
    const list = index.get(key);
    if (list) list.push(span); else index.set(key, [span]);
  }
  for (const result of results) {
    const summary: VendorSummary = { vendor: result.vendor, status: result.error ? "failed" : "ok", scope: SCOPE_LABEL[result.vendor],
      sessions: 0, otherProjects: 0, dropped: result.dropped ?? 0, attributed: 0,
      ledgerSessions: ledgerIds.get(result.vendor)?.size ?? 0, ...emptyTotals() };
    if (result.error) summary.error = result.error;
    for (const row of result.rows ?? []) {
      if (row.project === "other") { summary.otherProjects++; continue; }
      summary.sessions++;
      addRow(summary, row);
      const group = groupFor(index.get(`${row.vendor}\u0000${row.sessionId}`) ?? [], row.vendor, row.sessionId);
      if (group !== UNATTRIBUTED) summary.attributed++;
      const key = `${group}\u0000${row.vendor}`;
      let entry = groups.get(key);
      if (!entry) { entry = { group, vendor: row.vendor, sessions: 0, window: "", ...emptyTotals() }; groups.set(key, entry); }
      entry.sessions++;
      addRow(entry, row);
      const start = row.firstActivity ?? row.lastActivity, end = row.lastActivity ?? row.firstActivity;
      if (start && (!entry.from || start < entry.from)) entry.from = start;
      if (end && (!entry.to || end > entry.to)) entry.to = end;
      for (const model of row.models) {
        const modelKey = `${row.vendor}\u0000${model.name}`;
        let m = models.get(modelKey);
        if (!m) { m = { vendor: row.vendor, model: model.name, sessions: 0, tokens: 0, usd: 0, unpriced: 0, unreportedCost: 0 }; models.set(modelKey, m); }
        m.sessions++;
        m.tokens += tokensOf(model.tokens.total);
        addCost(m, model.cost);
      }
    }
    summary.usd = round(summary.usd);
    vendors.push(summary);
  }
  const groupList = [...groups.values()].map((g) => ({ ...g, usd: round(g.usd), window: g.from && g.to ? `${g.from.slice(0, 10)} to ${g.to.slice(0, 10)}` : "not reported" }));
  groupList.sort((a, b) => (a.group === UNATTRIBUTED ? 1 : 0) - (b.group === UNATTRIBUTED ? 1 : 0) || b.tokens - a.tokens || a.group.localeCompare(b.group) || a.vendor.localeCompare(b.vendor));
  const modelList = [...models.values()].map((m) => ({ ...m, usd: round(m.usd) })).sort((a, b) => b.tokens - a.tokens || a.model.localeCompare(b.model));
  let first: string | undefined;
  for (const span of spans) if (!first || span.start < first) first = span.start;
  return {
    schema: 1, generatedAt: meta.generatedAt, ccusage: meta.ccusage, vendors, groups: groupList, models: modelList,
    ledger: first ? { spans: spans.length, first } : { spans: spans.length },
    cursor: "not tracked: Cursor keeps no local token log",
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Text. Every label is a vendor name, an allow-listed model name, a ledger pitch id or a fixed string; numbers are
// formatted here. Characters Archify's inline language would parse still become inert look-alikes.
const INERT: Record<string, string> = { "<": "‹", ">": "›", "`": "'", "*": "∗", "[": "(", "]": ")", "|": "¦", "{": "(", "}": ")", "\\": "/", "~": "-", "_": "-", "#": "№", "!": "." };
export const inert = (text: string): string => text.replace(/[<>`*[\]|{}\\~_#!]/g, (c) => INERT[c] ?? c).slice(0, 200);
export function formatTokens(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
  return String(n);
}
const usd = (n: number): string => `$${n.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ",")}`;
function costText(t: { usd: number; unpriced: number; unreportedCost: number }): string {
  const parts = [usd(t.usd)];
  if (t.unpriced) parts.push(`${t.unpriced} Unpriced`);
  if (t.unreportedCost) parts.push(`${t.unreportedCost} Unreported`);
  return parts.join(" + ");
}
function tokensText(t: { tokens: number; unreportedTokens?: number }): string {
  return t.unreportedTokens ? `${formatTokens(t.tokens)} + ${t.unreportedTokens} Unreported` : formatTokens(t.tokens);
}
const VENDOR_LABEL: Record<Vendor, string> = { claude: "Claude", codex: "Codex", opencode: "OpenCode" };

/**
 * What the totals leave out, measured per vendor: failed runs, rows dropped as unreadable, Claude sessions from other
 * folders (worktrees included), and a capturing vendor with no session tied to a pitch, split into "no ledger entry yet"
 * and "the ledger has ids but none matched ccusage's", so a broken id match is never silent.
 */
export function coverageGaps(report: TokenReport): string[] {
  const gaps: string[] = [];
  const failed = report.vendors.filter((v) => v.status === "failed");
  if (failed.length) gaps.push(`Failed runs: ${failed.map((v) => VENDOR_LABEL[v.vendor]).join(", ")}. Their totals are missing, not zero.`);
  gaps.push("Cursor: not tracked. It keeps no local token log, and reading its session token would break the credentials rule.");
  gaps.push("Codex: no capture hook exists, so its sessions stay unattributed. Per-model cost is not reported.");
  gaps.push("OpenCode: logs carry no timestamps, so its time window is not reported.");
  for (const v of report.vendors) {
    if (v.status !== "ok") continue;
    const name = VENDOR_LABEL[v.vendor];
    if (v.dropped) gaps.push(`${name}: ${v.dropped} row(s) were unreadable and are left out of every total.`);
    if (v.vendor === "claude" && v.otherProjects) {
      gaps.push(`Claude: ${v.otherProjects} session(s) from other folders, worktrees of this project included, are left out of every total.`);
    }
    if (v.vendor !== "codex" && v.sessions && !v.attributed) {
      gaps.push(v.ledgerSessions
        ? `${name}: the ledger names ${v.ledgerSessions} session(s) but none matched a ccusage session id, so attribution for ${name} is not working.`
        : `${name}: no ledger entry yet, so no session is tied to a pitch.`);
    }
  }
  return gaps;
}
const idOf = (prefix: string, index: number): string => `${prefix}-${index + 1}`;

/** The Archify explainer draft (schema 1) and the chart data file it names. */
export function buildExplainer(report: TokenReport): { draft: unknown; chart: Array<Record<string, string | number>> } {
  const ok = report.vendors.filter((v) => v.status === "ok");
  const project = report.vendors.find((v) => v.vendor === "claude");
  const attributed = ok.reduce((n, v) => n + v.attributed, 0), sessions = ok.reduce((n, v) => n + v.sessions, 0);
  const summary = project && project.status === "ok"
    ? `Claude used ${formatTokens(project.tokens)} tokens (${usd(project.usd)}) in this project; ${attributed} of ${sessions} sessions are tied to a pitch.`
    : `${attributed} of ${sessions} sessions are tied to a pitch.`;
  const reasons = [
    `Numbers come from ccusage ${inert(report.ccusage)}, run offline with telemetry off on local agent logs.`,
    "Codex and OpenCode logs carry no project, so their totals cover all projects on this machine.",
    report.ledger.first
      ? `Pitch attribution starts at the first ledger entry, ${report.ledger.first.slice(0, 10)}; older sessions stay unattributed.`
      : "The session ledger has no entries yet, so every session is unattributed until a phase runs.",
    "Unpriced and Unreported are counted apart and never read as zero.",
  ];
  const groupRows = report.groups.slice(0, TOP_GROUPS).map((g, i) => ({
    id: idOf("group", i), label: inert(g.group === UNATTRIBUTED ? `${UNATTRIBUTED}, ${VENDOR_LABEL[g.vendor]}` : `${g.group}, ${VENDOR_LABEL[g.vendor]}`),
    cells: [{ text: `${g.sessions}` }, { text: tokensText(g) }, { text: costText(g) }, { text: g.window }],
  }));
  const vendorRows = report.vendors.map((v, i) => ({
    id: idOf("vendor", i), label: VENDOR_LABEL[v.vendor],
    cells: v.status === "ok"
      ? [{ text: v.scope }, { text: `${v.sessions} (${v.attributed} tied to a pitch)` }, { text: tokensText(v) }, { text: costText(v) + (v.fallback ? `; ${v.fallback} priced with a fallback model` : "") }]
      : [{ text: v.scope }, { text: "-" }, { text: "-" }, { text: `run failed: ${inert(v.error ?? "unknown")}`, assessment: "bad" as const }],
  }));
  vendorRows.push({ id: "vendor-cursor", label: "Cursor", cells: [{ text: "-" }, { text: "-" }, { text: "-" }, { text: report.cursor, assessment: "caution" as const }] });
  const modelRows = report.models.slice(0, TOP_MODELS).map((m, i) => ({
    id: idOf("model", i), label: inert(m.model),
    cells: [{ text: VENDOR_LABEL[m.vendor] }, { text: formatTokens(m.tokens) },
      { text: m.vendor === "codex" ? "Unreported per model" : costText(m) }],
  }));
  const chart = ok.map((v) => ({ vendor: VENDOR_LABEL[v.vendor], tokens_millions: Math.round(v.tokens / 1e4) / 100 }));
  const gaps = coverageGaps(report);
  const panels: unknown[] = [
    { id: "by-pitch", title: "Which pitches used the tokens?", blocks: [
      groupRows.length
        ? { id: "group-table", type: "comparison", labelColumn: "Pitch, vendor", columns: ["Sessions", "Tokens", "Cost", "Window"], rows: groupRows }
        : { id: "group-empty", type: "callout", level: "note", text: "No sessions were found for any vendor." },
    ] },
    { id: "by-vendor", title: "How much did each vendor use?", blocks: [
      { id: "vendor-table", type: "comparison", labelColumn: "Vendor", columns: ["Scope", "Sessions", "Tokens", "Cost"], rows: vendorRows },
      ...(chart.length ? [{ id: "vendor-chart", type: "chart", title: "Tokens by vendor (millions, measured)", data: { path: CHART_DATA, kind: "bar", x: "vendor", y: ["tokens_millions"], unit: "M tokens" } }] : []),
    ] },
  ];
  if (modelRows.length) panels.push({ id: "by-model", title: "Which models carried the load?", blocks: [
    { id: "model-table", type: "comparison", labelColumn: "Model", columns: ["Vendor", "Tokens", "Cost"], rows: modelRows }] });
  panels.push({ id: "gaps", title: "What do these numbers leave out?", blocks: [
    { id: "gap-list", type: "list", items: gaps },
    { id: "run-facts", type: "facts", entries: [
      { key: "Generated", value: report.generatedAt },
      { key: "ccusage", value: `${inert(report.ccusage)}, --offline, telemetry off, pinned config` },
      { key: "Ledger spans", value: `${report.ledger.spans}` },
    ] },
  ] });
  return {
    draft: {
      schema_version: 1, diagram_type: "explainer",
      meta: { id: "token-usage", title: "Token usage by pitch and vendor", locale: "en", feedback_links: false },
      answer: { summary, reasons, scope: "Local agent logs on this machine. Claude is filtered to this project; Codex and OpenCode cover all projects. Cursor is not tracked." },
      panels,
      sources: [
        { id: "src-pin", title: "Pinned ccusage version and checksums", path: "ai-framework/integrations/ccusage.pin.json" },
        { id: "src-shape", title: "ccusage JSON fields per vendor", path: ".project/analysis/2026-12-ccusage-json-shape.md" },
      ],
    },
    chart,
  };
}

/** Markdown preview for a machine without Archify: the same numbers as the page. */
export function buildMarkdown(report: TokenReport): string {
  const lines = [`# Token usage by pitch and vendor`, "", `Generated ${report.generatedAt} by ccusage ${report.ccusage} (offline, telemetry off).`, "",
    "## By pitch", "", "| Pitch | Vendor | Sessions | Tokens | Cost | Window |", "| --- | --- | --- | --- | --- | --- |"];
  for (const g of report.groups.slice(0, TOP_GROUPS)) lines.push(`| ${inert(g.group)} | ${VENDOR_LABEL[g.vendor]} | ${g.sessions} | ${tokensText(g)} | ${costText(g)} | ${g.window} |`);
  lines.push("", "## By vendor", "", "| Vendor | Scope | Sessions | Tokens | Cost |", "| --- | --- | --- | --- | --- |");
  for (const v of report.vendors) lines.push(v.status === "ok"
    ? `| ${VENDOR_LABEL[v.vendor]} | ${v.scope} | ${v.sessions} (${v.attributed} tied to a pitch) | ${tokensText(v)} | ${costText(v)} |`
    : `| ${VENDOR_LABEL[v.vendor]} | ${v.scope} | - | - | run failed: ${inert(v.error ?? "unknown")} |`);
  lines.push(`| Cursor | - | - | - | ${report.cursor} |`, "", "## What these numbers leave out", "");
  for (const gap of coverageGaps(report)) lines.push(`- ${gap}`);
  lines.push("");
  return `${lines.join("\n")}\n`;
}

// ---------------------------------------------------------------------------------------------------------------
// Owned writes into `.project/reports/` (same contract as facts-gather's drafts).

export class ReportError extends Error {}

function readPinned(deps: RuntimeDeps, file: string, limit: number): { bytes: Uint8Array; dev: number; ino: number } | null {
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
      while (length < bytes.length) { const count = fs.readSync(fd, bytes, length, bytes.length - length, null); if (!count) break; length += count; }
      return length > limit ? null : { bytes: bytes.slice(0, length), dev: opened.dev, ino: opened.ino };
    } finally { fs.closeSync(fd); }
  } catch { return null; }
}

const randomSuffix = (deps: RuntimeDeps): string => Array.from(deps.crypto.randomBytes(6), (b) => b.toString(16).padStart(2, "0")).join("");

/** Creates `.project/reports` if needed (each level lstat-checked) and returns its real path inside the project. */
export function reportDirectory(root: string, deps: RuntimeDeps): string {
  const { fs, path } = deps;
  for (const relative of [".project", REPORT_DIRECTORY]) {
    const full = path.join(root, relative);
    try {
      const stat = fs.lstatSync(full);
      if (stat.isSymbolicLink() || !stat.isDirectory()) throw new ReportError("report directory is not a plain directory inside the project");
    } catch (error) {
      if (error instanceof ReportError) throw error;
      if ((error as { code?: string }).code !== "ENOENT") throw new ReportError("report directory could not be checked");
      fs.mkdirSync(full);
    }
  }
  const real = fs.realpathSync(path.join(root, REPORT_DIRECTORY));
  if (path.relative(fs.realpathSync(root), real) !== path.join(".project", "reports")) throw new ReportError("report directory resolves outside the project");
  return real;
}

/**
 * Writes `name` in the report directory. An existing file is replaced only when its bytes match this tool's
 * `.written-sha256` record or (for the explainer draft) Archify's delivery receipt; anything else is refused.
 */
export function writeOwned(directory: string, name: string, text: string, deps: RuntimeDeps, receipt?: string): void {
  const { fs, path } = deps;
  const destination = path.join(directory, name);
  const notOwned = `report-not-owned: ${REPORT_DIRECTORY}/${name} was not written by token-tool; delete it if it is yours to discard, then run the report again`;
  let exists = false;
  try {
    if (fs.lstatSync(destination).isSymbolicLink()) throw new ReportError("symlink destination forbidden");
    exists = true;
  } catch (error) { if (error instanceof ReportError) throw error; }
  let owned: { dev: number; ino: number; sha: string } | null = null;
  if (exists) {
    const target = readPinned(deps, destination, MAX_DRAFT_BYTES);
    if (!target) throw new ReportError(notOwned);
    const sha = deps.crypto.sha256Hex(target.bytes);
    const recorded: unknown[] = [];
    if (receipt) {
      const r = readPinned(deps, path.join(directory, receipt), RECEIPT_BYTES);
      if (r) { try { recorded.push((JSON.parse(new TextDecoder().decode(r.bytes)) as { specification?: { sha256?: unknown } })?.specification?.sha256); } catch { /* not a receipt */ } }
    }
    const marker = readPinned(deps, path.join(directory, `${name}${WRITTEN_SUFFIX}`), 128);
    if (marker) recorded.push(new TextDecoder().decode(marker.bytes).trim());
    if (!recorded.some((value) => typeof value === "string" && /^[0-9a-f]{64}$/.test(value) && value === sha)) throw new ReportError(notOwned);
    owned = { dev: target.dev, ino: target.ino, sha };
  }
  const temporary = `${destination}.tmp-${deps.proc.pid}-${randomSuffix(deps)}`;
  try {
    fs.writeFileSync(temporary, text, { mode: 0o644, flag: "wx" });
    if (!owned) {
      try { fs.linkSync(temporary, destination); } catch (error) {
        if ((error as { code?: string }).code === "EEXIST") throw new ReportError(notOwned);
        let appeared = true;
        try { fs.lstatSync(destination); } catch (missing) { if ((missing as { code?: string }).code === "ENOENT") appeared = false; }
        if (appeared) throw new ReportError(notOwned);
        fs.renameSync(temporary, destination);
      }
    } else {
      const again = readPinned(deps, destination, MAX_DRAFT_BYTES);
      if (!again || again.dev !== owned.dev || again.ino !== owned.ino || deps.crypto.sha256Hex(again.bytes) !== owned.sha) throw new ReportError(notOwned);
      fs.renameSync(temporary, destination);
    }
  } finally { fs.rmSync(temporary, { force: true }); }
  const marker = path.join(directory, `${name}${WRITTEN_SUFFIX}`);
  try {
    const existing = fs.lstatSync(marker);
    if (existing.isSymbolicLink() || !existing.isFile() || existing.size > 128 || !/^[0-9a-f]{64}\n?$/.test(String(fs.readFileSync(marker)))) return;
  } catch (error) { if ((error as { code?: string }).code !== "ENOENT") return; }
  const markerTemporary = `${marker}.tmp-${deps.proc.pid}-${randomSuffix(deps)}`;
  try { fs.writeFileSync(markerTemporary, `${deps.crypto.sha256Hex(text)}\n`, { mode: 0o644, flag: "wx" }); fs.renameSync(markerTemporary, marker); } finally { fs.rmSync(markerTemporary, { force: true }); }
}

export function archifyInstalled(root: string, deps: RuntimeDeps): boolean {
  try { const stat = deps.fs.lstatSync(deps.path.join(root, ARCHIFY_BIN)); return stat.isFile() && !stat.isSymbolicLink(); } catch { return false; }
}

export interface ReportIo { run?: (vendor: Vendor, root: string, deps: RuntimeDeps, options: RunOptions) => Promise<string>; now?: () => string; runOptions?: RunOptions }
export interface ReportOutcome { report: TokenReport; written: string[]; archify: boolean }

/** Runs every vendor, joins, and writes the outputs. A vendor whose run fails is reported as failed, not as zero. */
export async function generateReport(root: string, deps: RuntimeDeps, io: ReportIo = {}): Promise<ReportOutcome> {
  const verified = readVerifiedReceipt(root, deps, io.runOptions ?? {});
  if (!verified.ok) throw new TokenToolError(verified.code);
  const run = io.run ?? runCcusage;
  const results: Array<{ vendor: Vendor; rows?: UsageRow[]; dropped?: number; error?: string }> = [];
  for (const vendor of VENDORS) {
    try {
      const parsed = parseCcusage(vendor, await run(vendor, root, deps, io.runOptions ?? {}), { projectRoot: deps.fs.realpathSync(root) });
      results.push({ vendor, rows: parsed.rows, dropped: parsed.dropped });
    } catch (error) {
      results.push({ vendor, error: error instanceof TokenToolError ? error.code : "run-failed" });
    }
  }
  const report = buildReport(results, readSessionLedger(root, deps), { generatedAt: io.now ? io.now() : new Date(deps.clock.now()).toISOString(), ccusage: verified.receipt.version });
  const written: string[] = [];
  // writeData never creates folders; the metrics guard does (0700, no symlinks, inside the project).
  metricsDirectory(root, true, deps);
  const data = writeData(root, DATA_FILE, report, deps);
  if (data.status !== "written") throw new ReportError(`tokens data not written: ${data.code}`);
  written.push(DATA_FILE);
  const directory = reportDirectory(root, deps);
  const { draft, chart } = buildExplainer(report);
  if (chart.length) { writeOwned(directory, CHART_DATA, `${JSON.stringify(chart, null, 2)}\n`, deps); written.push(`${REPORT_DIRECTORY}/${CHART_DATA}`); }
  writeOwned(directory, EXPLAINER_DRAFT, `${JSON.stringify(draft, null, 2)}\n`, deps, DELIVERY_RECEIPT);
  written.push(`${REPORT_DIRECTORY}/${EXPLAINER_DRAFT}`);
  const archify = archifyInstalled(root, deps);
  if (!archify) { writeOwned(directory, MARKDOWN_PREVIEW, buildMarkdown(report), deps); written.push(`${REPORT_DIRECTORY}/${MARKDOWN_PREVIEW}`); }
  return { report, written, archify };
}

/** `token-tool report`: exit 0 with the next commands, or 1 with a fixed message. */
export async function reportCommand(rest: readonly string[], deps: RuntimeDeps, io: ReportIo = {}): Promise<number> {
  if (rest.length) { deps.io.stderr.write(`${MESSAGES.usage}\n`); return 2; }
  const root = deps.proc.cwd();
  try {
    const outcome = await generateReport(root, deps, io);
    for (const v of outcome.report.vendors) {
      deps.io.stdout.write(v.status === "ok"
        ? `token-tool: ${v.vendor}: ${v.sessions} session(s), ${v.attributed} tied to a pitch (${v.scope})\n`
        : `token-tool: ${v.vendor}: run failed (${v.error})\n`);
    }
    for (const file of outcome.written) deps.io.stdout.write(`token-tool: wrote ${file}\n`);
    if (outcome.archify) {
      deps.io.stdout.write(`token-tool: next, validate then deliver with Archify (update check off):\n`
        + `  ARCHIFY_UPDATE_CHECK_DISABLED=1 node ${ARCHIFY_BIN} validate explainer ${REPORT_DIRECTORY}/${EXPLAINER_DRAFT} --json\n`
        + `  ARCHIFY_UPDATE_CHECK_DISABLED=1 node ${ARCHIFY_BIN} deliver explainer ${REPORT_DIRECTORY}/${EXPLAINER_DRAFT} ${REPORT_DIRECTORY}/${PAGE} --json\n`);
    } else {
      deps.io.stdout.write(`token-tool: Archify is not installed; ${REPORT_DIRECTORY}/${MARKDOWN_PREVIEW} is the preview (install it with /add-skill to render ${PAGE})\n`);
    }
    return 0;
  } catch (error) {
    deps.io.stderr.write(`${error instanceof TokenToolError || error instanceof ReportError ? error.message : "token-tool: report failed"}\n`);
    return 1;
  }
}
