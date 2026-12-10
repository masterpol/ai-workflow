import type { RuntimeDeps } from "./runtime/types.mts";
import { LIMITS, STATE_FILE, errorCode, metricsDirectory, readWorkflowState, validState, validateDestination, withMetricsLease, writeAtomic } from "./workflow-metrics-state.mts";
import type { Summary, UsageState } from "./workflow-metrics-state.mts";
import { ArchifyDraftError, REPORT_DIRECTORY, archifyCommands, archifyInstalled, emptyCallout, inert, inertProse, reportDirectory, writeOwned } from "./archify-draft.mts";

export type Format = "json" | "markdown" | "explainer";
/** The page is rendered by Archify from this draft (Git-ignored `.project/reports/`); this module writes no HTML. */
export const EXPLAINER_DRAFT = "workflow-usage.explainer.json";
export const CHART_DATA = "workflow-usage.chart.json";
export const PAGE = "workflow-usage.html";
export const DELIVERY_RECEIPT = "workflow-usage.delivery.json";
const LABEL_LIMIT = 100;
type Status = "observed" | "stale" | "unavailable";
type Capture = "unconfigured" | "observed" | "stale";
type Cell = string | number | null;
interface Table { title: string; note: string; status: Status; headers: string[]; rows: Cell[][] }
export interface UsageReport {
  schemaVersion: 1; generatedAt: string; project: { label: string; workflowVersion: UsageState["project"]["workflowVersion"] };
  collection: { status: Status; startedAt: string | null; lastRecordedAt: string | null; evidence: string[]; automaticCapture: Capture; usageSince: string | null };
  activity: Record<string, number | null>; health: Record<string, number | null>;
  pending: { running: number | null; paused: number | null };
  retention: { recentEventKeys: number; dailyBuckets: number; namedPitches: number; pendingActivities: number; dailyFrom: string | null; dailyTo: string | null };
  tables: Table[]; notes: string[];
}
const HEADLINES = ["Session starts", "Primary agent finishes", "Subagent finishes", "Unclassified agent finishes", "Skill uses", "Phase starts", "Phase finishes", "Pitch starts", "Pitch finishes", "Ships (completed pitches)", "Audit cycles", "Audit must-fix findings"];
const HEALTH = ["missingVendor", "missingModel", "missingRole", "missingPhase", "missingSkill", "missingPitch", "unmatchedFinishes", "unmatchedTransitions", "pendingEvictions", "lateEvents", "overflowEvents"];
const USAGE_HEALTH = ["captureDropped", "pitchFolds", "clippedIntervals", "mixedClockIntervals", "supersededTurns", "sessionEvictions"] as const;
const USAGE_HEALTH_NAMES: Record<string, string> = { captureDropped: "Captures dropped before recording (at least)", pitchFolds: "Pitches folded into overflow (least recently used)", clippedIntervals: "Time intervals clipped at the record cap", mixedClockIntervals: "Intervals with mixed clock sources", supersededTurns: "Turns replaced by a new prompt", sessionEvictions: "Sessions evicted at the cap" };
const HEALTH_NAMES: Record<string, string> = { missingVendor: "Vendor attribution gaps", missingModel: "Model attribution gaps (agent events)", missingRole: "Role attribution gaps (agent events)", missingPhase: "Phase attribution gaps", missingSkill: "Skill attribution gaps", missingPitch: "Pitch attribution gaps", unmatchedFinishes: "Unmatched agent/phase finishes", unmatchedTransitions: "Unmatched pause/resume events", pendingEvictions: "Evicted pending activities", lateEvents: "Events outside retained daily window", overflowEvents: "Events folded into overflow buckets" };
/** Capture is observed from the last declared native event, never configured by this core. */
function captureStatus(state: UsageState | null, generatedAt: string): Capture {
  const last = state?.sources.native.lastEventAt ?? null;
  return last === null ? "unconfigured" : Date.parse(generatedAt) - Date.parse(last) > 7 * 86_400_000 ? "stale" : "observed";
}
const CAPTURE_NOTES: Record<Capture, string> = {
  unconfigured: "Automatic workflow capture is unconfigured by this core. External adapters and native sources are not verified here.",
  observed: "Automatic capture is observed: a source declared native recorded an event within seven days. The label is a caller declaration, so adapters are not verified here.",
  stale: "Automatic capture is stale: the last event from a source declared native is more than seven days old. This alone does not prove capture is broken, and adapters are not verified here.",
};
const SINCE_NOT_COUNTING = "not yet counting (state predates schema 2)";
const timestamp = (v: unknown): string | null => typeof v === "string" && v.length === 24 && Number.isFinite(Date.parse(v)) && new Date(v).toISOString() === v ? v : null;
const label = (v: unknown): string => v === "(unknown)" ? "Unknown" : v === "(other)" ? "Other (overflow or invalid label)" : typeof v === "string" && v.length <= 80 && /^[\w.:/@+-]+$/.test(v) && !["__proto__", "constructor", "prototype"].includes(v) ? v : "Unknown";
function modelLabel(value: string): string {
  if (!value.includes("%")) return label(value);
  try { return value.split("/").map(part => label(decodeURIComponent(part))).join(" / "); }
  catch { return "Unknown"; }
}
const numeric = (v: unknown): number | null => typeof v === "number" && Number.isSafeInteger(v) && v >= 0 ? v : null;
const htmlEscape = (v: string): string => v.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const mdEscape = (v: string): string => htmlEscape(v).replace(/\|/g, "\\|").replace(/\r|\n/g, " ").replace(/:\/\//g, "&#58;//").replace(/www\./gi, "www&#46;").replace(/@/g, "&#64;");
const display = (v: Cell): string => v === null ? "Unavailable" : typeof v === "number" ? new Intl.NumberFormat("en-US").format(v) : v;
function ships(summary: Summary): number | null { return numeric(summary.ships) ?? (summary.ships === undefined && summary.events["pitch.finished"] === 0 ? 0 : null); }
function summaryRow(summary: Summary): Cell[] {
  return [summary.events["session.started"], summary.primaryFinishes, summary.subagentFinishes, summary.events["phase.finished"], summary.events["skill.used"], summary.events["audit.finished"], ships(summary), summary.outcomes.failed, summary.gates.revise, summary.elapsedMs, summary.matchedFinishes].map(numeric);
}
const SUMMARY_HEADERS = ["Session starts", "Primary finishes", "Subagent finishes", "Phase finishes", "Skill uses", "Audit cycles", "Ships", "Failed finish events", "Revise decisions", "Elapsed ms", "Matched finishes"];
const SUMMARY_NOTE = "Each column counts its named event unit. Failed finish events include agents, phases, pitches and audits. Elapsed time sums matched agent/phase intervals, which may overlap and include pauses and human wait.";

/** Produces only public facts; pending identities, replay hashes and raw state never reach the report. */
export function buildReport(input: unknown, at: string): UsageReport {
  const generatedAt = timestamp(at);
  if (!generatedAt) throw new Error("invalid report timestamp");
  const state = validState(input) ? input : null;
  const capture = captureStatus(state, generatedAt);
  const eventCount = state ? Object.values(state.totals.events).reduce((a, b) => a + b, 0) : 0;
  const status: Status = !state || !eventCount ? "unavailable" : Date.parse(generatedAt) - Date.parse(state.updatedAt) > 7 * 86_400_000 ? "stale" : "observed";
  const days = state ? Object.keys(state.days).sort() : [];
  const tables: Table[] = [];
  const summaryTable = (title: string, rows: [string, Summary][], firstHeader: string): void => {
    tables.push({ title, note: SUMMARY_NOTE, status, headers: [firstHeader, ...SUMMARY_HEADERS], rows: rows.map(([name, summary]) => [label(name), ...summaryRow(summary)]) });
  };
  const entries = (rows: Record<string, Summary>): [string, Summary][] => Object.entries(rows).sort(([a], [b]) => a.localeCompare(b));
  if (state) {
    summaryTable("By vendor", entries(state.vendors), "Vendor");
    summaryTable("By pitch", entries(state.pitches), "Pitch");
    tables.push({ title: "Daily activity", note: "Up to 30 retained UTC days. Missing dates have no inferred activity. " + SUMMARY_NOTE, status, headers: ["UTC day", ...SUMMARY_HEADERS], rows: days.map(day => [day, ...summaryRow(state.days[day])]) });
    for (const [dimension, title, nameHeader] of [["models", "By provider/model", "Provider/model"], ["roles", "By agent role", "Role"], ["skills", "By skill", "Skill"], ["phases", "By phase", "Phase"]] as const) {
      const rows: Cell[][] = [];
      const headers = dimension === "skills" ? ["Uses"] : dimension === "phases" ? ["Starts", "Finishes", "Failed finishes", "Pauses", "Resumes", "Elapsed ms", "Matched finishes"] : ["Starts", "Primary finishes", "Subagent finishes", "Unclassified finishes", "Failed finishes", "Elapsed ms", "Matched finishes"];
      for (const [vendor, names] of Object.entries(state.dimensions[dimension]).sort(([a], [b]) => a.localeCompare(b))) {
        for (const [name, s] of entries(names)) if (name !== "(unknown)") {
          const values = dimension === "skills" ? [s.events["skill.used"]] : dimension === "phases" ? [s.events["phase.started"], s.events["phase.finished"], s.outcomes.failed, s.events["phase.paused"], s.events["phase.resumed"], s.elapsedMs, s.matchedFinishes] : [s.events["agent.started"], s.primaryFinishes, s.subagentFinishes, s.unknownFinishes, s.outcomes.failed, s.elapsedMs, s.matchedFinishes];
          rows.push([label(vendor), dimension === "models" ? modelLabel(name) : label(name), ...values.map(numeric)]);
        }
      }
      const note = dimension === "skills" ? "One use per recorded skill event. Missing skill attribution appears in collection health." : "Missing attribution appears in collection health. " + (dimension === "models" ? "Provider/model is combined only when supplied. " : "") + "Elapsed time sums matched intervals and includes pauses and human wait.";
      tables.push({ title, note, status, headers: ["Vendor", nameHeader, ...headers], rows });
    }
    tables.push({ title: "Terminal outcomes", note: "Finish events across agents, phases, pitches and audits; these are not unique tasks.", status, headers: ["Finish outcome", "Events"], rows: Object.entries(state.totals.outcomes).map(([key, value]) => [label(key), numeric(value)]) });
    tables.push({ title: "Gate decisions", note: "Explicit workflow gate events, not decisions inferred from chat.", status, headers: ["Decision", "Events"], rows: Object.entries(state.totals.gates).map(([key, value]) => [label(key), numeric(value)]) });
    tables.push({ title: "Collection sources", note: "Source is caller-declared. A native source event does not verify an adapter or complete capture.", status, headers: ["Declared source", "Events", "Last recorded at"], rows: Object.entries(state.sources).map(([key, source]) => [label(key), numeric(source.events), timestamp(source.lastEventAt)]) });
  }
  const values = state ? [state.totals.events["session.started"], state.totals.primaryFinishes, state.totals.subagentFinishes, state.totals.unknownFinishes, state.totals.events["skill.used"], state.totals.events["phase.started"], state.totals.events["phase.finished"], state.totals.events["pitch.started"], state.totals.events["pitch.finished"], ships(state.totals), state.totals.events["audit.finished"], state.totals.mustFixCount] : HEADLINES.map(() => null);
  const pending = state ? Object.values(state.pending) : null;
  const notes = [
    "These are recorded workflow events, not a complete measure of project activity or productivity.",
    CAPTURE_NOTES[capture],
    "Elapsed time includes pauses and human wait; overlapping agent/phase intervals are not unique project time.",
    "Replay protection covers 512 recent event keys per project; older replays can count again. Cloned metrics retain project identity.",
    "Unknown and overflow attribution remain visible. Historical data is not backfilled.",
    "Wait time is elapsed between turns, not necessarily think-time. It is counted in the state and is not shown in these tables.",
    "The installed version uses sync evidence when available. A root VERSION value is an unverified fallback.",
  ];
  if (!state) notes.push(input === null ? "No workflow events recorded. Use the record command with supported structured usage events; automatic capture is a separate stage." : "Workflow state is invalid or unsupported; no usage claims can be made.");
  if (status === "stale") notes.push("The source is more than seven days old. This alone does not prove collection is broken.");
  if (state && ships(state.totals) === null) notes.push("Ships are unavailable because this snapshot predates the successful-pitch counter; earlier pitch outcomes cannot be reconstructed.");
  return { schemaVersion: 1, generatedAt, project: { label: state ? label(state.project.label) : "Unknown", workflowVersion: state ? { value: state.project.workflowVersion.value === null ? null : label(state.project.workflowVersion.value), status: state.project.workflowVersion.status, evidence: state.project.workflowVersion.evidence } : { value: null, status: "unavailable", evidence: null } },
    collection: { status, startedAt: state ? timestamp(state.createdAt) : null, lastRecordedAt: state ? timestamp(state.updatedAt) : null, evidence: state ? [`.project/metrics/${STATE_FILE}`] : [], automaticCapture: capture, usageSince: state ? timestamp(state.usage.since) : null },
    activity: Object.fromEntries(HEADLINES.map((name, i) => [name, numeric(values[i])])), health: Object.fromEntries([...HEALTH.map(name => [HEALTH_NAMES[name], state ? numeric(state.health[name as keyof UsageState["health"]]) : null]), ...USAGE_HEALTH.map(name => [USAGE_HEALTH_NAMES[name], state ? numeric(state.usage.health[name]) : null])]),
    pending: { running: pending ? pending.filter(a => a.status === "running").length : null, paused: pending ? pending.filter(a => a.status === "paused").length : null },
    retention: { recentEventKeys: LIMITS.recent, dailyBuckets: LIMITS.days, namedPitches: LIMITS.pitches, pendingActivities: LIMITS.pending, dailyFrom: days[0] || null, dailyTo: days.at(-1) || null }, tables, notes };
}
function allTables(report: UsageReport): Table[] {
  return [
    { title: "Activity", note: "Recorded units are listed separately; no vendor winners or inferred usage.", status: report.collection.status, headers: ["Measure", "Count"], rows: Object.entries(report.activity) },
    ...report.tables,
    { title: "Collection health", note: "Counts describe attribution gaps and collector observations, not a percentage of all project activity.", status: report.collection.status, headers: ["Measure", "Events"], rows: Object.entries(report.health) },
    { title: "Pending activities", note: "Unfinished activities have no fabricated completion duration. Identities are internal and not shown.", status: report.collection.status, headers: ["State", "Activities"], rows: Object.entries(report.pending) },
  ];
}
/** A readable state with no stamp is a pre-schema-2 file read for a report; nothing was counted yet. */
const sinceText = (report: UsageReport): string => report.collection.usageSince ?? (report.collection.lastRecordedAt === null ? "Unavailable" : SINCE_NOT_COUNTING);
const FIRST_USE = 'No workflow events recorded. Record actual use with a unique event ID, then regenerate this report.';
const RECORD_EXAMPLE = `printf '%s\\n' '{"eventId":"my-build-use-1","kind":"skill.used","vendor":"codex","source":"manual","skill":"build"}' | node ai-framework/scripts/workflow-metrics.mts record --root .`;
function markdown(report: UsageReport): string {
  const sections = allTables(report).map(table => `## ${table.title}\n\nStatus: ${table.status}. ${table.note}\n\n${table.rows.length ? `| ${table.headers.join(" | ")} |\n| ${table.headers.map(() => "---").join(" | ")} |\n${table.rows.map(row => `| ${row.map(cell => mdEscape(display(cell))).join(" | ")} |`).join("\n")}` : "No attributed events recorded."}`);
  return `# Workflow usage — ${mdEscape(report.project.label)}\n\nGenerated: ${report.generatedAt}\nCollection: ${report.collection.status}\nCounted since: ${report.collection.startedAt || "Unavailable"}\nLast recorded: ${report.collection.lastRecordedAt || "Unavailable"}\nWorkflow version: ${mdEscape(report.project.workflowVersion.value || "Unavailable")} (${report.project.workflowVersion.status})\nTime and flow counted since: ${sinceText(report)}\nAutomatic capture: ${report.collection.automaticCapture}\nEvidence: ${report.collection.evidence.join(", ") || "Unavailable"}\n\n${report.collection.startedAt === null ? `${FIRST_USE}\n\n\`\`\`sh\n${RECORD_EXAMPLE}\n\`\`\`\n\n` : ""}${sections.join("\n\n")}\n\n## Retention\n\nDaily interval: ${report.retention.dailyFrom || "Unavailable"} to ${report.retention.dailyTo || "Unavailable"}. Retained bounds: 30 UTC days, 50 named pitches, 64 pending activities, 512 replay keys.\n\n## Collection limits\n\n${report.notes.map(note => `- ${note}`).join("\n")}\n`;
}
/** Archify text: allow-listed labels are re-checked here (inert look-alikes) and cut visibly at the label limit. */
const short = (value: string): string => { const text = inert(value); return text.length > LABEL_LIMIT ? `${text.slice(0, LABEL_LIMIT - 1)}…` : text; };
const slug = (title: string): string => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
const windowText = (report: UsageReport): string => report.retention.dailyFrom && report.retention.dailyTo ? `${report.retention.dailyFrom} to ${report.retention.dailyTo}` : "the retained window";
/** Daily session starts and phase finishes, from parsed numbers only; empty when no day is retained. */
function chartRows(report: UsageReport): Array<Record<string, string | number>> {
  const daily = report.tables.find(table => table.title === "Daily activity");
  if (!daily) return [];
  const starts = daily.headers.indexOf("Session starts"), finishes = daily.headers.indexOf("Phase finishes");
  return daily.rows.filter(row => typeof row[0] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(row[0])).map(row => ({ "UTC day": row[0] as string, "Session starts": typeof row[starts] === "number" ? row[starts] as number : 0, "Phase finishes": typeof row[finishes] === "number" ? row[finishes] as number : 0 }));
}
function explainer(report: UsageReport, chart: boolean): unknown {
  const used = new Set<string>();
  const idFor = (title: string): string => { let id = `t-${slug(title)}`; for (let n = 2; used.has(id); n++) id = `t-${slug(title)}-${n}`; used.add(id); return id; };
  const count = (name: string): string => display(report.activity[name] ?? null);
  const project = short(report.project.label);
  const panels: unknown[] = [{ id: "collection", title: "How was this counted?", blocks: [
    { id: "collection-facts", type: "facts", entries: [
      { key: "Collection", value: report.collection.status },
      { key: "Automatic capture", value: report.collection.automaticCapture },
      { key: "Counted since", value: report.collection.startedAt || "Unavailable" },
      { key: "Time and flow counted since", value: short(sinceText(report)) },
      { key: "Last recorded", value: report.collection.lastRecordedAt || "Unavailable" },
      { key: "Generated", value: report.generatedAt },
      { key: "Workflow version", value: `${short(report.project.workflowVersion.value || "Unavailable")} (${report.project.workflowVersion.status})` },
      { key: "Evidence", value: short(report.collection.evidence.join(", ") || "Unavailable") },
    ] },
    ...(report.collection.startedAt === null ? [{ id: "first-use", type: "callout", level: "note", text: `${FIRST_USE} The record command is in workflow-usage.md.` }] : []),
  ] }];
  for (const table of allTables(report)) {
    const id = idFor(table.title);
    const blocks: unknown[] = [{ id: `${id}-note`, type: "callout", level: "note", text: inertProse(`Status: ${table.status}. ${table.note}`) }];
    if (table.rows.length) blocks.push({ id, type: "comparison", labelColumn: short(table.headers[0]), columns: table.headers.slice(1).map(short),
      rows: table.rows.map((row, index) => ({ id: `${id}-${index + 1}`, label: short(display(row[0])), cells: row.slice(1).map(cell => ({ text: short(display(cell)) })) })) });
    else blocks.push({ ...emptyCallout(short(table.title), windowText(report), "events"), id: `${id}-empty`, title: undefined });
    if (table.title === "Daily activity" && chart) blocks.push({ id: "daily-chart", type: "chart", title: "Session starts and phase finishes by UTC day", data: { path: CHART_DATA, kind: "bar", x: "UTC day", y: ["Session starts", "Phase finishes"], unit: "events" } });
    panels.push({ id: `panel-${id}`, title: short(table.title), blocks });
  }
  panels.push({ id: "retention", title: "What is kept, and what these numbers leave out", blocks: [
    { id: "retention-facts", type: "facts", entries: [{ key: "Daily interval", value: windowText(report) }, { key: "Retained bounds", value: "30 UTC days, 50 named pitches, 64 pending activities, 512 replay keys" }] },
    { id: "limits", type: "list", items: report.notes.map(inertProse) },
  ] });
  return {
    schema_version: 1, diagram_type: "explainer",
    meta: { id: "workflow-usage", title: `Workflow usage — ${project}`, locale: "en", feedback_links: false },
    answer: {
      summary: report.collection.startedAt === null ? `No workflow events are recorded for ${project} yet.` : `Collection is ${report.collection.status} for ${project}: ${count("Session starts")} session starts, ${count("Phase finishes")} phase finishes and ${count("Ships (completed pitches)")} ships recorded since ${report.collection.startedAt.slice(0, 10)}.`,
      reasons: [report.notes[0], report.notes[1], report.notes[2]].map(inertProse),
      scope: "Recorded workflow events in .project/metrics/workflow-usage.json for this project only; not a complete measure of activity or productivity.",
    },
    panels,
    sources: [{ id: "src-state", title: "Workflow usage event state", path: `.project/metrics/${STATE_FILE}` }, { id: "src-doc", title: "Workflow metrics", path: "ai-framework/integrations/workflow-metrics.md" }],
  };
}
export function createReports(input: unknown, at: string): { report: UsageReport; json: string; markdown: string; explainer: string; chart: string | null } {
  const report = buildReport(input, at);
  const rows = chartRows(report);
  const outputs = { report, json: JSON.stringify(report, null, 2) + "\n", markdown: markdown(report), explainer: JSON.stringify(explainer(report, rows.length > 0), null, 2) + "\n", chart: rows.length ? JSON.stringify(rows, null, 2) + "\n" : null };
  if ([outputs.json, outputs.markdown, outputs.explainer, outputs.chart ?? ""].some(text => new TextEncoder().encode(text).length > LIMITS.stateBytes)) throw new Error("report exceeds 4 MiB");
  return outputs;
}
export interface ReportResult { written: boolean; output?: string; reason?: string; drafts?: string[]; archify?: boolean; commands?: { validate: string; deliver: string }; draftError?: string }
/**
 * Writes `workflow-usage.md` under the metrics lease, releases it, then writes the Archify draft (and chart data) into
 * `.project/reports/` through the shared owned-write. No Archify process runs here: the caller prints the two commands.
 */
export async function generateReport(root: string, format: Format, deps: RuntimeDeps): Promise<ReportResult> {
  try {
    const directory = metricsDirectory(root, true, deps)!;
    const leased = await withMetricsLease(directory, deps => {
      const loaded = readWorkflowState(directory, deps);
      if (loaded.status === "refused") return { written: false as const, reason: loaded.reason };
      const outputs = createReports(loaded.status === "valid" ? loaded.state : null, new Date(deps.clock.now()).toISOString());
      const markdownPath = deps.path.join(directory, "workflow-usage.md");
      validateDestination(markdownPath, deps);
      writeAtomic(markdownPath, outputs.markdown, deps);
      return { written: true as const, outputs };
    }, deps);
    if (!leased.written) return leased;
    const { outputs } = leased;
    // The Markdown is already replaced: a draft failure from here on is reported beside the output, never instead of it.
    const drafts: string[] = [];
    try {
      const reports = reportDirectory(root, deps);
      const bound = { maxBytes: LIMITS.stateBytes };
      // The draft first: a refused draft then leaves the chart data as it was, so the two never disagree.
      writeOwned(reports, EXPLAINER_DRAFT, outputs.explainer, deps, { ...bound, receipt: DELIVERY_RECEIPT });
      drafts.push(`${REPORT_DIRECTORY}/${EXPLAINER_DRAFT}`);
      if (outputs.chart) { writeOwned(reports, CHART_DATA, outputs.chart, deps, bound); drafts.push(`${REPORT_DIRECTORY}/${CHART_DATA}`); }
    } catch (error) {
      const draftError = error instanceof ArchifyDraftError ? error.message.replace(/[\r\n]+/g, " ").slice(0, 400) : `report draft failed (${errorCode(error)})`;
      return { written: true, output: outputs[format], drafts, draftError };
    }
    return { written: true, output: outputs[format], drafts, archify: archifyInstalled(root, deps), commands: archifyCommands(EXPLAINER_DRAFT, PAGE) };
  } catch (error) {
    if (error instanceof ArchifyDraftError) return { written: false, reason: error.message.replace(/[\r\n]+/g, " ").slice(0, 400) };
    const message = error instanceof Error ? error.message : "";
    const fixed = ["unsafe metrics directory", "project is not initialized", "unsafe output destination", "report exceeds 4 MiB", "output is oversized"];
    return { written: false, reason: fixed.includes(message) ? message : `report generation failed (${errorCode(error)})` };
  }
}
