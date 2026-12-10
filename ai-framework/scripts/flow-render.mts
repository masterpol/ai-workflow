import { FLOW_LIMITS } from "./flow-join.mts";
import { emptyCallout, inert, inertProse } from "./archify-draft.mts";
import type { FlowNode, FlowReport, TokenCell } from "./flow-join.mts";

/*
 * Pure renderers for the sanitized flow report. All three formats are built from the same report model,
 * so source status, windows, coverage, provisional timing, omitted counts and unavailable metrics cannot
 * drift between them. JSON and Markdown carry a format-specific generator marker plus one generation ID, which is
 * how a later apply recognises its own files and how a mixed set of generations is detected. The explainer is an
 * Archify draft (the page is Archify's): it shows the generation ID as a visible fact, since a page cannot carry the marker.
 */
export const GENERATOR = "ai-workflow/flow-report";
export const FORMATS = ["json", "markdown", "explainer"] as const;
/** The formats `--apply` publishes into `.project/metrics`; the explainer draft goes to `.project/reports` through the shared owned write. */
export const PUBLISHED = ["json", "markdown"] as const;
export type Format = typeof FORMATS[number];
export const FILE_NAMES: Record<Format, string> = { json: "flow-report.json", markdown: "flow-report.md", explainer: "flow-report.explainer.json" };
const ID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const MARKER_LINE = (format: Format, id: string): string => `<!-- generator: ${GENERATOR}; format: ${format}; generation: ${id} -->`;
const MARKDOWN_START = new RegExp(`^<!-- generator: ${GENERATOR}; format: markdown; generation: ${ID} -->\\n`);

/** True only for a file this renderer wrote in this format; a bare schemaVersion never counts. */
export function ownsFormat(format: Format, text: string): boolean {
  if (format === "explainer") return false; // the draft is owned through the shared module's receipt, not a marker
  if (format === "markdown") return MARKDOWN_START.test(text);
  try {
    const value: unknown = JSON.parse(text);
    if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
    const marker = value as Record<string, unknown>;
    return marker.generator === GENERATOR && marker.format === "json" && typeof marker.generationId === "string" && new RegExp(`^${ID}$`).test(marker.generationId);
  } catch { return false; }
}

interface Table { title: string; header: string[]; rows: string[][]; note?: string }
type Cellish = string | number | boolean | null | undefined;
const text = (v: Cellish): string => (v === null || v === undefined ? "unavailable" : String(v).replace(/[\u0000-\u001f\u007f]+/g, " "));
const TIME = ["activeMs", "waitMs", "turnsStarted", "turnsFinished", "gapsMeasured", "gapsUnmeasured", "gapsOverCap"] as const;
const TIME_HEAD = ["Active ms", "Wait ms (lower bound)", "Turns started", "Turns finished", "Gaps measured", "Gaps unmeasured", "Gaps over cap"];

const TOKEN_HEAD = ["Totals", "Vendor", "Sessions", "Tokens", "Unreported sessions", "USD", "Unpriced", "Window", "Status"];
function tokenRows(scope: string, cells: TokenCell[] | null): string[][] {
  if (cells === null) return [[scope, "unavailable", "unavailable", "unavailable", "unavailable", "unavailable", "unavailable", "unavailable", "no vendor token rows"]];
  return cells.map(c => [scope, c.vendor, c.sessions, c.tokens, c.unreportedTokens, c.usd, c.unpriced, c.window, c.status].map(text));
}
const tokenSummary = (node: FlowNode): string => (node.tokensNote !== null ? node.tokensNote : node.tokens === null ? "unavailable"
  : node.tokens.map(c => `${c.vendor}: ${text(c.tokens)} tokens (${text(c.sessions)} sessions, ${c.status})`).join("; "));
const timeCells = (row: FlowNode["time"]): string[] => TIME.map(k => text(row ? row[k] : null));

function flatten(nodes: FlowNode[], path: FlowNode[], into: FlowNode[][]): void {
  for (const node of nodes) { const here = [...path, node]; into.push(here); flatten(node.children, here, into); }
}

function tables(report: FlowReport): Table[] {
  const w = report.windows, t = report.timing, provisional = t.provisional === true;
  const timingNote = provisional ? "Timing is provisional: pending or buffered intervals have not settled, and no elapsed time is extrapolated." : undefined;
  const paths: FlowNode[][] = [];
  flatten(report.pitches, [], paths);
  const pitches = report.pitches;
  return [
    { title: "Sources", header: ["Source", "Status", "Since", "Updated", "Reason", "Details"],
      rows: (["tokens", "usage"] as const).map(name => { const s = report.sources[name]; return [name, s.status, s.since, s.updatedAt, s.reason ?? "none", Object.entries(s.details).map(([k, v]) => `${k}=${text(v)}`).join(", ") || "none"].map(text); }) },
    { title: "Observation windows and timing", header: ["Item", "Value"], note: timingNote,
      rows: [["Token window start", w.tokensSince], ["Usage window start", w.usageSince], ["Windows aligned", w.aligned], ["Timing provisional", t.provisional],
        ["Pending activities", t.pendingActivities], ["Buffered intervals", t.bufferedIntervals], ["Settled through", t.settledThrough], ["Omitted leaf rows", report.omitted.leafRows], ["Omitted pitches", report.omitted.pitches]].map(r => r.map(text)) },
    { title: "Token coverage", header: TOKEN_HEAD,
      rows: [...tokenRows("All validated rows", report.totals.tokens), ...tokenRows(`Displayed rows (${report.totals.displayed.leafRows})`, report.totals.displayed.tokens)] },
    { title: "Time totals (stored, not summed from children)", header: TIME_HEAD, note: timingNote, rows: [timeCells(report.totals.time)] },
    { title: "Pitch, phase and scope rows", header: ["Level", "Path", "Identity", "Sources", ...TIME_HEAD, "Tokens", "Omitted children"],
      note: ["Nested time is a stored rollup of overlapping work and is never the sum of its children.", timingNote].filter(Boolean).join(" "),
      rows: paths.map(p => { const n = p[p.length - 1]; return [n.level, p.map(x => x.label).join(" / "), n.identity, n.sources.join(", "), ...timeCells(n.time), tokenSummary(n), n.omittedChildren].map(text); }) },
    { title: "Pitch transitions and trace", header: ["Pitch", "Repeat", "Forward", "Back", "Other", "Trace (bounded)"],
      rows: pitches.filter(p => p.transitions !== undefined).map(p => [p.label, ...(["repeat", "forward", "back", "other"] as const).map(k => text(p.transitions?.[k])), (p.trace ?? []).map(e => `${e.at} ${e.class} ${e.phase}/${e.scope}`).join("; ") || "none"].map(text)) },
    { title: "Unavailable metrics", header: ["Metric", "Reason"], rows: report.unavailableMetrics.map(m => [m.metric, m.reason].map(text)) },
  ];
}

const mdCell = (v: string): string => v.replace(/[\\`*_{}[\]<>()#+!|~&\/.@]/g, c => (c === "|" ? "\\|" : `\\${c}`));
const checked = (generationId: string): void => { if (!new RegExp(`^${ID}$`).test(generationId)) throw new Error("invalid generation ID"); };
export function renderMarkdown(report: FlowReport, generationId: string): string {
  checked(generationId);
  const out = [MARKER_LINE("markdown", generationId), "", "# Flow report", "", `Generated ${mdCell(report.generatedAt)} · generation ${generationId}`, ""];
  for (const table of tables(report)) {
    out.push(`## ${table.title.replace(/[\\`*_<>[\]|]/g, c => `\\${c}`)}`, "");
    if (table.note) out.push(mdCell(table.note), "");
    if (table.rows.length === 0) { out.push("_No rows._", ""); continue; }
    out.push(`| ${table.header.map(mdCell).join(" | ")} |`, `| ${table.header.map(() => "---").join(" | ")} |`, ...table.rows.map(r => `| ${r.map(mdCell).join(" | ")} |`), "");
  }
  out.push("## Notes", "", ...report.notes.map(n => `- ${mdCell(n)}`), "");
  return out.join("\n");
}

const LABEL_LIMIT = 100;
/** Archify labels: look-alike inert, and cut visibly at the label limit (the full value stays in the Markdown). */
const short = (value: string): string => { const clean = inert(value).trim(); return clean.length > LABEL_LIMIT ? `${clean.slice(0, LABEL_LIMIT - 1)}…` : clean || "none"; };
const prose = (value: string): string => inertProse(value).trim() || "none";
const slug = (title: string): string => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
const windowText = (report: FlowReport): string => [report.windows.tokensSince && `tokens since ${report.windows.tokensSince}`, report.windows.usageSince && `usage since ${report.windows.usageSince}`].filter(Boolean).join(" and ") || "the observed windows";
const count = (n: number | null | undefined): string => (typeof n === "number" ? String(n) : "unavailable");

/** The answer line is built only from parsed numbers and fixed status words, never from stored labels. */
function summary(report: FlowReport): string {
  const tokens = report.totals.tokens === null ? null : report.totals.tokens.reduce((sum, c) => sum + (typeof c.tokens === "number" ? c.tokens : 0), 0);
  const rows = report.pitches.length, vendors = report.totals.tokens?.length ?? 0;
  const timing = report.timing.provisional === true ? " Timing is provisional." : "";
  if (rows === 0 && tokens === null) return `No joined flow rows are available: the token report is ${report.sources.tokens.status} and the usage store is ${report.sources.usage.status}.${timing}`;
  return `${count(rows)} pitch rows joined: token report ${report.sources.tokens.status}, usage store ${report.sources.usage.status}; ${tokens === null ? "no vendor token total" : `${tokens} reported tokens across ${vendors} vendor rows`}, ${count(report.totals.time?.activeMs)} active ms.${timing}`;
}

/** The Archify explainer draft: one panel per table, built from the same `tables(report)` data as the Markdown. */
function explainer(report: FlowReport, generationId: string): unknown {
  const used = new Set<string>();
  const idFor = (title: string): string => { let id = `t-${slug(title)}`; for (let n = 2; used.has(id); n++) id = `t-${slug(title)}-${n}`; used.add(id); return id; };
  const panels: unknown[] = [{ id: "generation", title: "How was this generated?", blocks: [
    { id: "generation-facts", type: "facts", entries: [
      { key: "Generated", value: prose(report.generatedAt) },
      { key: "Generation", value: prose(generationId) },
      { key: "Token window start", value: prose(text(report.windows.tokensSince)) },
      { key: "Usage window start", value: prose(text(report.windows.usageSince)) },
      { key: "Windows aligned", value: prose(text(report.windows.aligned)) },
      { key: "Timing provisional", value: prose(text(report.timing.provisional)) },
    ] },
  ] }];
  for (const table of tables(report)) {
    const id = idFor(table.title), blocks: unknown[] = [];
    if (table.note) blocks.push({ id: `${id}-note`, type: "callout", level: "note", text: prose(table.note) });
    if (table.rows.length) blocks.push({ id, type: "comparison", labelColumn: short(table.header[0]), columns: table.header.slice(1).map(short),
      rows: table.rows.map((row, index) => ({ id: `${id}-${index + 1}`, label: short(row[0]), cells: row.slice(1).map(cell => ({ text: prose(cell) })) })) });
    else blocks.push({ ...emptyCallout(short(table.title), windowText(report), "rows"), id: `${id}-empty`, title: undefined });
    panels.push({ id: `panel-${id}`, title: short(table.title), blocks });
  }
  panels.push({ id: "notes", title: "Notes", blocks: [{ id: "notes-list", type: "list", items: (report.notes.length ? report.notes : ["No notes."]).map(prose) }] });
  return {
    schema_version: 1, diagram_type: "explainer",
    meta: { id: "flow-report", title: "Flow report", locale: "en", feedback_links: false },
    answer: {
      summary: summary(report),
      reasons: report.notes.slice(0, 3).map(prose),
      scope: "Token totals from the ccusage report and workflow time from the usage store, joined by exact pitch only; not a complete measure of activity or productivity.",
    },
    panels,
    sources: [{ id: "src-tokens", title: "ccusage token report", path: ".project/metrics/tokens.toon" }, { id: "src-usage", title: "Workflow usage event state", path: ".project/metrics/workflow-usage.json" }, { id: "src-doc", title: "Workflow metrics", path: "ai-framework/integrations/workflow-metrics.md" }],
  };
}

export function renderJson(report: FlowReport, generationId: string): string {
  checked(generationId);
  const { schemaVersion, ...rest } = report;
  return `${JSON.stringify({ schemaVersion, generator: GENERATOR, format: "json", generationId, ...rest }, null, 2)}\n`;
}
export function render(format: Format, report: FlowReport, generationId: string): string {
  checked(generationId);
  return format === "json" ? renderJson(report, generationId) : format === "markdown" ? renderMarkdown(report, generationId) : `${JSON.stringify(explainer(report, generationId), null, 2)}\n`;
}

export interface Rendered { format: Format; name: string; text: string }
/** Renders the requested formats from one generation, or null when any of them would exceed the output cap. */
export function renderFormats(report: FlowReport, generationId: string, formats: readonly Format[]): Rendered[] | null {
  const out = formats.map(format => ({ format, name: FILE_NAMES[format], text: render(format, report, generationId) }));
  return out.every(r => new TextEncoder().encode(r.text).length <= FLOW_LIMITS.outputBytes) ? out : null;
}
