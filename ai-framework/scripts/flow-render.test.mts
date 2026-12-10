import assert from "node:assert/strict";
import { test } from "node:test";
import { joinFlowReport, projectTokens, projectUsage } from "./flow-join.mts";
import type { FlowReport, Loaded } from "./flow-join.mts";
import { FILE_NAMES, FORMATS, ownsFormat, render, renderFormats } from "./flow-render.mts";
import { blankState } from "./workflow-metrics-state.mts";
import { createTestDeps } from "./runtime/test-helpers.mts";

const AT = "2026-10-21T12:00:00.000Z", ID = "123e4567-e89b-42d3-a456-426614174000";
const group = (name: string, vendor: string, over: Record<string, unknown> = {}): Record<string, unknown> => ({ group: name, vendor, sessions: 2, tokens: 9, unreportedTokens: 1, usd: 0.5, unpriced: 0, window: "2026-10-01 to 2026-10-20", ...over });
function value<T>(loaded: Loaded<T>): T { assert.equal(loaded.status, "valid"); return (loaded as { value: T }).value; }
function sample(): FlowReport {
  const state = blankState(createTestDeps(), "example"), row = { activeMs: 40, waitMs: 5, turnsStarted: 1, turnsFinished: 1, gapsMeasured: 0, gapsUnmeasured: 0, gapsOverCap: 0 };
  state.usage.since = AT;
  state.usage.pitches.alpha = { lastAt: AT, row, phases: { build: { row, scopes: { S1: row } } }, transitions: { repeat: 0, forward: 2, back: 0, other: 0 }, trace: [{ at: AT, phase: "build", scope: "S1", class: "start" }], lastPhase: "build" };
  state.pending["b".repeat(64)] = { startedAt: AT, lastAt: AT, status: "running" };
  const tokens = projectTokens({ schema: 1, generatedAt: AT, ledger: { spans: 1, first: AT }, groups: [group("alpha", "claude"), group("alpha + beta", "claude"), group("(unattributed)", "codex")] });
  return joinFlowReport({ tokens: { status: "valid", value: value(tokens) }, usage: projectUsage(state) }, AT);
}
const FACTS = ["observed", "provisional", "Pending activities", "partial", "not split by phase", "cacheHitRatio", "outputInputRatio", "timeEfficiency", "Omitted leaf rows", "Omitted pitches", "forward", "lower bound"];

type Block = { id: string; type: string; [key: string]: unknown };
interface Draft { schema_version: number; diagram_type: string; meta: { id: string }; answer: { summary: string; reasons: string[] }; panels: Array<{ id: string; title: string; blocks: Block[] }>; sources: unknown[] }
const draft = (report: FlowReport): Draft => JSON.parse(render("explainer", report, ID)) as Draft;
const emptyReport = (): FlowReport => joinFlowReport({ tokens: { status: "missing" }, usage: { status: "missing" } }, AT);

test("all three formats carry the same sanitized report semantics and one generation ID", () => {
  const report = sample();
  for (const format of FORMATS) {
    const text = render(format, report, ID);
    assert.ok(text.includes(ID), format);
    assert.ok(format === "explainer" ? !ownsFormat(format, text) : ownsFormat(format, text), format);
    if (format !== "json") for (const fact of FACTS) assert.ok(text.toLowerCase().includes(fact.toLowerCase()), `${format}: ${fact}`);
    assert.ok(!text.includes("example") && !text.includes("b".repeat(64)), format);
  }
  const json = JSON.parse(render("json", report, ID)) as Record<string, unknown> & FlowReport;
  assert.deepEqual([json.generationId, json.generator, json.schemaVersion, json.timing.provisional, json.omitted.leafRows, json.unavailableMetrics.length], [ID, "ai-workflow/flow-report", 1, true, 0, 5]);
  assert.deepEqual(json.pitches.map(p => p.label).sort(), ["(unattributed)", "alpha", "alpha + beta"]);
  assert.equal(json.pitches.find(p => p.label === "alpha")?.children[0].tokensNote, "not split by phase");
  assert.equal(render("markdown", report, ID).includes("History"), false);
  // Unavailable values stay explicit, never zero.
  const md = render("markdown", { ...report, totals: { ...report.totals, tokens: null, time: null } }, ID);
  assert.ok(md.includes("no vendor token rows") && md.includes("| unavailable | unavailable | unavailable | unavailable | unavailable |"));
  assert.ok(render("markdown", { ...report, pitches: [] }, ID).includes("_No rows._"));
  assert.equal(render("markdown", report, ID).split("Gaps over cap").length, 3); // totals and per-row coverage counters
  for (const format of FORMATS) assert.throws(() => render(format, report, '"><script>'), /invalid generation ID/);
  assert.equal(FILE_NAMES.explainer, "flow-report.explainer.json");
  assert.equal("html" in FILE_NAMES, false);
});

test("the explainer draft shows the generation as a visible fact, panels per table, and only parsed numbers in the answer", () => {
  const d = draft(sample());
  assert.deepEqual([d.schema_version, d.diagram_type, d.meta.id], [1, "explainer", "flow-report"]);
  const facts = d.panels[0].blocks[0] as unknown as { entries: Array<{ key: string; value: string }> };
  assert.equal(facts.entries.find(e => e.key === "Generation")?.value, ID);
  assert.ok(facts.entries.some(e => e.key === "Timing provisional" && e.value === "true"));
  assert.match(d.answer.summary, /^3 pitch rows joined: token report observed, usage store observed; 2 vendor rows|^3 pitch rows joined/);
  assert.equal(d.panels.length, 1 + 7 + 1); // facts, one panel per table, notes
  assert.equal(d.panels[2].blocks[0].type, "callout");
  assert.equal(d.panels.at(-1)?.blocks[0].type, "list");
});

test("an empty store fills every array the explainer requires with at least one item", () => {
  const d = draft(emptyReport());
  assert.ok(d.panels.length >= 1 && d.sources.length >= 1);
  for (const panel of d.panels) {
    assert.ok(panel.blocks.length >= 1, panel.id);
    for (const block of panel.blocks) {
      if (block.type === "comparison") { assert.ok((block.columns as unknown[]).length >= 1 && (block.rows as Array<{ cells: unknown[] }>).length >= 1, block.id); for (const r of block.rows as Array<{ cells: unknown[] }>) assert.ok(r.cells.length >= 1); }
      if (block.type === "list") assert.ok((block.items as unknown[]).length >= 1, block.id);
      if (block.type === "facts") assert.ok((block.entries as unknown[]).length >= 1, block.id);
    }
  }
  const pitchPanel = d.panels.find(p => p.title === "Pitch, phase and scope rows")!;
  assert.equal(pitchPanel.blocks.at(-1)?.type, "callout");
  assert.match(String(pitchPanel.blocks.at(-1)?.text), /^No rows were recorded in /);
  assert.ok(d.answer.summary.startsWith("No joined flow rows are available"));
});

test("hostile labels stay inert in Markdown and the explainer draft", () => {
  const report = sample(), hostile = "<img src=x onerror=1>|[a](javascript:alert(1))\n# h`\u202e\u0007", secret = "sk-abcdefghijklmnopqrstuvwx";
  const alpha = report.pitches.find(p => p.label === "alpha")!;
  alpha.label = hostile;
  alpha.children[0].label = '"><script>x</script>`tick`';
  report.pitches[1].label = secret;
  report.notes = ["https://evil.example/x www.evil.example a@evil.co `code` <b>bold</b>"];
  const md = render("markdown", report, ID), text = render("explainer", report, ID);
  assert.ok(!/(?<!\\)[<[]/.test(md.slice(md.indexOf("\n"))) && !md.includes("\n# h") && md.includes("\\[a\\]\\(javascript:alert\\(1\\)\\)"));
  const strings: string[] = [];
  (function walk(v: unknown): void { if (typeof v === "string") strings.push(v); else if (v && typeof v === "object") for (const x of Object.values(v)) walk(x); })(JSON.parse(text));
  for (const s of strings) assert.ok(!/[<>`\u202e\u0007]/.test(s), s);
  assert.ok(!text.includes("onerror=1>") && !text.includes("<script>") && !text.includes("`"));
  assert.ok(text.includes("‹img src=x onerror=1›") && text.includes("‹script›"));
  assert.equal(JSON.parse(render("json", report, ID)).pitches.find((p: { label: string }) => p.label === hostile).label, hostile);
  const links = render("markdown", { ...report, notes: ["https://evil.example/x www.evil.example a@evil.co"] }, ID);
  assert.ok(links.includes("https:\\/\\/evil\\.example\\/x www\\.evil\\.example a\\@evil\\.co"));
  assert.equal((md.match(/Timing is provisional:/g) ?? []).length, 3);
  assert.equal((text.match(/Timing is provisional:/g) ?? []).length, 3);
});

test("a long label is cut visibly at the label limit, and every label stays within it", () => {
  const report = sample(), long = `a${"b".repeat(150)}`;
  report.pitches.find(p => p.label === "alpha")!.label = long;
  const d = draft(report), rows = d.panels.flatMap(p => p.blocks).filter(b => b.type === "comparison").flatMap(b => b.rows as Array<{ label: string }>);
  const cut = rows.find(r => r.label.startsWith("a…") || r.label.startsWith("ab"))!;
  assert.deepEqual([cut.label.length, cut.label.endsWith("…")], [100, true]);
  for (const r of rows) assert.ok(r.label.length <= 100);
});

test("generator ownership needs the exact format marker, not just a schema version", () => {
  const report = sample(), text = (format: typeof FORMATS[number]): string => render(format, report, ID);
  for (const format of ["json", "markdown"] as const) assert.ok(ownsFormat(format, text(format)));
  assert.ok(!ownsFormat("json", '{"schemaVersion":1}') && !ownsFormat("json", "[]") && !ownsFormat("json", "{") && !ownsFormat("json", '{"schemaVersion":1,"generator":"ai-workflow/flow-report","format":"json","generationId":"x"}'));
  assert.ok(!ownsFormat("markdown", `intro\n${text("markdown")}`) && !ownsFormat("json", text("markdown")) && !ownsFormat("markdown", text("json")) && !ownsFormat("explainer", text("explainer")));
});

test("a format that would exceed the output cap makes the whole render fail rather than truncate", () => {
  const report = sample();
  assert.equal(renderFormats(report, ID, FORMATS)?.length, 3);
  assert.equal(renderFormats({ ...report, notes: ["x".repeat(4 * 1024 * 1024)] }, ID, ["markdown"]), null);
});
