import assert from "node:assert/strict";
import { test } from "node:test";
import type { TestContext } from "node:test";
import { buildReport, createReports, generateReport } from "./workflow-metrics-report.mts";
import { LIMITS, STATE_FILE, applyEvent, blankState, metricsDirectory, normalizeEvent, recordWorkflowEvent, validState } from "./workflow-metrics-state.mts";
import { createTestDeps, runScript, tempFixture } from "./runtime/test-helpers.mts";
import type { RuntimeDeps } from "./runtime/types.mts";

const AT = "2026-10-08T12:00:00.000Z";
interface DraftBlock { id: string; type: string; text?: string; title?: string; labelColumn?: string; columns?: string[]; rows?: Array<{ id: string; label: string; cells: Array<{ text: string }> }>; entries?: Array<{ key: string; value: string }>; items?: string[]; data?: { path: string; x: string; y: string[] } }
interface Draft { schema_version: number; diagram_type: string; meta: { id: string; title: string; locale: string }; answer: { summary: string; reasons: string[] }; panels: Array<{ id: string; title: string; blocks: DraftBlock[] }>; sources: unknown[] }
const draftOf = (text: string): Draft => JSON.parse(text) as Draft;
/** Rows of the comparison table under a panel title, as [label, ...cells]. */
const rowsOf = (text: string, title: string): string[][] => draftOf(text).panels.find(panel => panel.title === title)?.blocks.find(block => block.type === "comparison")?.rows?.map(row => [row.label, ...row.cells.map(cell => cell.text)]) ?? [];
const factOf = (text: string, key: string): string | undefined => draftOf(text).panels.flatMap(panel => panel.blocks).flatMap(block => block.entries ?? []).find(entry => entry.key === key)?.value;
const REPORT_DRAFT = ".project/reports/workflow-usage.explainer.json";
function fixture(t: TestContext) {
  const base = createTestDeps(), deps: RuntimeDeps = { ...base, clock: { ...base.clock, now: () => Date.parse(AT) } };
  const root = tempFixture(deps, { ".project/.gitkeep": "", ".project/metrics/token-consumption.json": "LEGACY-DO-NOT-READ" });
  t.after(() => deps.fs.rmSync(root, { recursive: true, force: true }));
  return { deps, root, directory: deps.path.join(root, ".project/metrics"), file: deps.path.join(root, ".project/metrics", STATE_FILE) };
}
function scenario(deps: RuntimeDeps) {
  const state = blankState(deps, "example-project");
  let i = 0;
  const add = (kind: string, values: Record<string, unknown> = {}) => {
    const result = applyEvent(state, normalizeEvent({ eventId: `e${++i}`, kind, vendor: "codex", source: "manual", pitch: "alpha", occurredAt: AT, ...values }, deps), deps);
    assert.equal(result.written, true);
  };
  add("session.started", { sessionId: "private-session" });
  add("agent.started", { activityId: "a", sessionId: "private-session", agentKind: "primary", model: "gpt", provider: "openai", role: "worker" });
  add("agent.finished", { activityId: "a", sessionId: "private-session", agentKind: "primary", model: "gpt", provider: "openai", role: "worker", outcome: "completed", occurredAt: "2026-10-08T12:00:10.000Z" });
  add("agent.finished", { vendor: "claude", pitch: "beta", activityId: "b", agentKind: "subagent", outcome: "failed" });
  add("phase.started", { activityId: "phase", phase: "build" });
  add("phase.paused", { activityId: "phase", phase: "build", occurredAt: "2026-10-08T12:00:10.000Z" });
  add("phase.resumed", { activityId: "phase", phase: "build", occurredAt: "2026-10-08T12:00:30.000Z" });
  add("phase.finished", { activityId: "phase", phase: "build", outcome: "completed", occurredAt: "2026-10-08T12:01:00.000Z" });
  add("phase.started", { activityId: "paused", phase: "plan" });
  add("phase.paused", { activityId: "paused", phase: "plan" });
  add("gate.decided", { decision: "approve" });
  add("gate.decided", { decision: "revise", vendor: "claude", pitch: "beta" });
  add("audit.finished", { outcome: "completed", mustFixCount: 0 });
  add("audit.finished", { outcome: "failed", mustFixCount: 2, vendor: "claude", pitch: "beta" });
  add("pitch.finished", { outcome: "completed" });
  add("pitch.finished", { outcome: "cancelled", vendor: "claude", pitch: "beta" });
  add("skill.used", { skill: "build", tokens: { input: 100 }, costUsd: 5, prompt: "SECRET-PROMPT" });
  return state;
}

test("agrees on independently calculated activity, ships, outcomes and duration in all formats", t => {
  const { deps } = fixture(t), state = scenario(deps), outputs = createReports(state, AT);
  const report = JSON.parse(outputs.json);
  const expected = { "Session starts": 1, "Primary agent finishes": 1, "Subagent finishes": 1, "Unclassified agent finishes": 0, "Skill uses": 1, "Phase starts": 2, "Phase finishes": 1, "Pitch starts": 0, "Pitch finishes": 2, "Ships (completed pitches)": 1, "Audit cycles": 2, "Audit must-fix findings": 2 };
  assert.deepEqual(report.activity, expected);
  for (const [measure, count] of Object.entries(expected)) {
    assert.ok(outputs.markdown.includes(`| ${measure} | ${count} |`));
    assert.ok(rowsOf(outputs.explainer, "Activity").some(row => row[0] === measure && row[1] === String(count)));
  }
  assert.equal(report.health["Unmatched agent/phase finishes"], 1);
  assert.equal(report.health["Model attribution gaps (agent events)"], 1);
  assert.deepEqual(report.pending, { running: 0, paused: 1 });
  assert.equal(report.collection.status, "observed");
  assert.equal(report.collection.automaticCapture, "unconfigured");
  assert.equal(report.retention.dailyFrom, "2026-10-08");
  assert.equal(state.totals.elapsedMs, 70_000); // 10s agent + 60s phase, explicitly overlapping.
  const phase = report.tables.find((table: { title: string }) => table.title === "By phase");
  assert.deepEqual(phase.rows[0], ["codex", "build", 1, 1, 0, 1, 1, 60_000, 1]);
  assert.match(outputs.markdown, /\| Ships \(completed pitches\) \| 1 \|/);
  assert.deepEqual(rowsOf(outputs.explainer, "By phase")[0], ["codex", "build", "1", "1", "0", "1", "1", "60,000", "1"]);
  assert.match(outputs.markdown, /\| codex \| build \| 1 \| 1 \| 0 \| 1 \| 1 \| 60,000 \| 1 \|/);
  for (const text of [outputs.json, outputs.markdown, outputs.explainer]) {
    assert.doesNotMatch(text, /private-session|SECRET-PROMPT|costUsd|"tokens"|"recent"|"fingerprint"|"projectId"/);
    for (const identity of Object.keys(state.pending)) assert.equal(text.includes(identity), false);
    assert.match(text, /unconfigured/);
  }
  // The page is Archify's: the draft carries no markup, names its language and keeps every table with its header column.
  assert.doesNotMatch(outputs.explainer, /<script|<iframe|<img|<a\b|onerror=|<html|<style/);
  const draft = draftOf(outputs.explainer);
  assert.equal(draft.diagram_type, "explainer"); assert.equal(draft.meta.locale, "en");
  const phaseTable = draft.panels.find(panel => panel.title === "By phase")!.blocks.find(block => block.type === "comparison")!;
  assert.equal(phaseTable.labelColumn, "Vendor"); assert.deepEqual(phaseTable.columns!.slice(0, 2), ["Phase", "Starts"]);
  assert.deepEqual(draft.panels.slice(1, -1).map(panel => panel.title), ["Activity", ...report.tables.map((table: { title: string }) => table.title), "Collection health", "Pending activities"]);
});

test("shows attribution gaps without unknown model rankings, and treats native provenance as unverified", t => {
  const { deps } = fixture(t), state = scenario(deps);
  applyEvent(state, normalizeEvent({ eventId: "native", kind: "agent.finished", vendor: "claude", source: "native", activityId: "native-id", outcome: "completed" }, deps), deps);
  const report = buildReport(state, AT);
  const models = report.tables.find(t => t.title === "By provider/model")!;
  assert.deepEqual(models.rows.map(row => row[1]), ["openai/gpt"]);
  assert.equal(report.health["Model attribution gaps (agent events)"], 2);
  assert.equal(report.activity["Ships (completed pitches)"], 1);
  assert.equal(report.collection.automaticCapture, "observed");
  assert.match(report.tables.find(t => t.title === "Collection sources")!.note, /does not verify/);
});

test("provider/model component separators preserve distinct attribution safely", t => {
  const { deps } = fixture(t), state = blankState(deps);
  for (const [i, provider, model] of [[1, "a/b", "c"], [2, "a", "b/c"], [3, undefined, "a/b/c"]] as const) {
    applyEvent(state, normalizeEvent({ eventId: `pair-${i}`, kind: "agent.finished", vendor: "codex", source: "manual", activityId: `a-${i}`, outcome: "completed", provider, model }, deps), deps);
  }
  assert.equal(validState(state), true);
  const outputs = createReports(state, AT), table = outputs.report.tables.find(t => t.title === "By provider/model")!;
  assert.deepEqual(table.rows.map(row => row[1]).sort(), ["a / b/c", "a/b / c", "a/b/c"]);
  assert.equal(Object.keys(state.dimensions.models.codex).length, 3);
  assert.equal(state.health.missingModel, 0);
  assert.match(outputs.markdown, /a\/b \/ c/); assert.deepEqual(rowsOf(outputs.explainer, "By provider/model").map(row => row[1]).sort(), ["a / b/c", "a/b / c", "a/b/c"]);
  for (const invalid of ["%3Cscript%3E", "%00", "%FF", "__proto__", "constructor", "%5F%5Fproto%5F%5F"]) {
    const corrupt = structuredClone(state);
    corrupt.dimensions.models.codex = Object.fromEntries([[invalid, Object.values(state.dimensions.models.codex)[0]]]);
    assert.equal(validState(corrupt), false);
    const refused = createReports(corrupt, AT);
    assert.equal(refused.report.collection.status, "unavailable");
    assert.equal(refused.report.tables.length, 0);
  }
});

test("preserves pre-counter snapshots without inventing historical ships", async t => {
  const { deps, root, file } = fixture(t), state = scenario(deps);
  const summaryMaps = [state.totals, ...Object.values(state.vendors), ...Object.values(state.pitches), ...Object.values(state.days), ...Object.values(state.dimensions).flatMap(vendors => Object.values(vendors).flatMap(names => Object.values(names)))];
  for (const s of summaryMaps) delete s.ships;
  assert.equal(validState(state), true);
  const report = buildReport(state, AT);
  assert.equal(report.activity["Ships (completed pitches)"], null);
  assert.match(report.notes.join(" "), /cannot be reconstructed/);
  deps.fs.writeFileSync(file, JSON.stringify(state));
  const result = await recordWorkflowEvent({ eventId: "new-ship", kind: "pitch.finished", vendor: "codex", source: "manual", pitch: "new-pitch", outcome: "completed" }, root, deps);
  assert.equal(result.written, true); assert.equal(result.state!.totals.ships, null);
  assert.equal(result.state!.pitches["new-pitch"].ships, 1);
  assert.equal(buildReport(result.state, AT).activity["Ships (completed pitches)"], null);
  const zero = blankState(deps); delete zero.totals.ships;
  assert.equal(buildReport(zero, AT).activity["Ships (completed pitches)"], 0);
  applyEvent(zero, normalizeEvent({ eventId: "first", kind: "pitch.finished", vendor: "codex", source: "manual", outcome: "failed" }, deps), deps);
  assert.equal(zero.totals.ships, 0);
});

test("marks old source facts stale without inferring collection failure", t => {
  const { deps } = fixture(t), state = scenario(deps);
  const outputs = createReports(state, "2026-10-16T12:00:00.000Z");
  assert.equal(outputs.report.collection.status, "stale");
  assert.equal(outputs.report.tables.every(table => table.status === "stale"), true);
  assert.equal(outputs.report.activity["Ships (completed pitches)"], 1);
  assert.match(outputs.markdown, /does not prove collection is broken/);
  assert.throws(() => createReports(state, "<script>"), /invalid report timestamp/);
});

test("renders missing, invalid and empty state honestly without copying unsafe fields", t => {
  const { deps } = fixture(t);
  const missing = createReports(null, AT);
  assert.equal(missing.report.collection.status, "unavailable");
  assert.equal(missing.report.activity["Skill uses"], null);
  assert.match(missing.markdown, /No workflow events recorded/);
  assert.ok(missing.markdown.indexOf("record --root .") < missing.markdown.indexOf("## Activity"));
  assert.ok(missing.explainer.indexOf("No workflow events recorded") < missing.explainer.indexOf('"title": "Activity"'));
  for (const input of [{ ...blankState(deps), project: { label: "<script>SECRET</script>" } }, { ...blankState(deps), updatedAt: "![image](https://evil.example)" }, { ...blankState(deps), schemaVersion: 99 }, { ...blankState(deps), secret: "SECRET" }]) {
    const invalid = createReports(input, AT);
    assert.equal(invalid.report.collection.status, "unavailable");
    for (const text of [invalid.json, invalid.markdown, invalid.explainer]) assert.doesNotMatch(text, /SECRET|evil\.example/);
  }
  const empty = buildReport(blankState(deps), AT);
  assert.equal(empty.collection.status, "unavailable"); assert.equal(empty.activity["Skill uses"], 0);
});

test("escapes link-like labels and shows overflow without a fabricated vendor winner", t => {
  const { deps } = fixture(t), state = blankState(deps, "www.example");
  applyEvent(state, normalizeEvent({ eventId: "unsafe", kind: "skill.used", vendor: "http://example", source: "manual", skill: "a@b.c", pitch: "__proto__" }, deps), deps);
  const outputs = createReports(state, AT);
  assert.match(outputs.markdown, /http&#58;\/\/example/); assert.match(outputs.markdown, /a&#64;b.c/);
  assert.match(outputs.markdown, /www&#46;example/); assert.match(outputs.markdown, /Other \(overflow or invalid label\)/);
  assert.doesNotMatch(outputs.markdown, /Most used|Ranking basis/);
  assert.doesNotMatch(outputs.explainer, /href=|<a\b|\]\(/);
});

test("regenerates reports without reading legacy state, changing counters or creating missing event state", async t => {
  const { deps, root, file, directory } = fixture(t);
  const noLegacy: RuntimeDeps = { ...deps, fs: { ...deps.fs, lstatSync: path => { assert.equal(path.includes("token-consumption.json"), false); return deps.fs.lstatSync(path); } } };
  assert.equal((await generateReport(root, "json", noLegacy)).written, true);
  assert.equal(deps.fs.existsSync(file), false);
  assert.ok(deps.fs.existsSync(deps.path.join(directory, "workflow-usage.md")));
  assert.ok(deps.fs.existsSync(deps.path.join(root, REPORT_DRAFT)));
  assert.equal(deps.fs.existsSync(deps.path.join(directory, "workflow-usage.html")), false);
  deps.fs.writeFileSync(file, JSON.stringify(scenario(deps)));
  const original = deps.fs.readFileSync(file);
  const first = await generateReport(root, "json", noLegacy), second = await generateReport(root, "json", noLegacy);
  assert.equal(first.written, true); assert.equal(second.output, first.output);
  assert.equal(deps.fs.readFileSync(file), original);
  assert.equal(deps.fs.readFileSync(deps.path.join(directory, "token-consumption.json")), "LEGACY-DO-NOT-READ");
});

test("refuses corrupt source state without replacing earlier report views", async t => {
  const { deps, root, file, directory } = fixture(t);
  const target = deps.path.join(directory, "workflow-usage.md"); deps.fs.writeFileSync(target, "OLD-VIEW");
  for (const content of ["bad JSON SECRET", JSON.stringify({ ...blankState(deps), schemaVersion: 5 }), JSON.stringify({ ...blankState(deps), project: { label: "[secret](https://evil.example)" } }), "x".repeat(LIMITS.stateBytes + 1)]) {
    deps.fs.writeFileSync(file, content);
    const result = await generateReport(root, "markdown", deps);
    assert.equal(result.written, false); assert.doesNotMatch(result.reason!, /SECRET|evil\.example/);
    assert.equal(deps.fs.readFileSync(file), content); assert.equal(deps.fs.readFileSync(target), "OLD-VIEW");
  }
});

test("preserves event state after unsafe destination or report-write failure and permits recovery", async t => {
  const { deps, root, file, directory } = fixture(t);
  const state = JSON.stringify(scenario(deps)); deps.fs.writeFileSync(file, state);
  const markdown = deps.path.join(directory, "workflow-usage.md");
  const precious = deps.path.join(root, "precious"); deps.fs.writeFileSync(precious, "PRECIOUS"); deps.fs.symlinkSync(precious, markdown);
  const result = await generateReport(root, "markdown", deps);
  assert.equal(result.written, false); assert.equal(result.reason, "unsafe output destination");
  assert.equal(deps.fs.readFileSync(file), state); assert.equal(deps.fs.readFileSync(precious), "PRECIOUS");
  assert.equal(deps.fs.existsSync(deps.path.join(root, REPORT_DRAFT)), false);
  const cli = runScript(deps, deps.path.join(import.meta.dirname, "workflow-metrics.mts"), ["report", "--root", root, "--format", "markdown"], { env: { ...process.env, AI_WORKFLOW_RUNNER: deps.runtime }, timeoutMs: 10_000 });
  assert.equal(cli.status, 1); assert.equal(cli.stdout, "");
  assert.equal(cli.stderr, "[workflow-metrics] unsafe output destination\n");
  assert.equal(deps.fs.readFileSync(file), state); assert.equal(deps.fs.readFileSync(precious), "PRECIOUS");
  deps.fs.unlinkSync(markdown);
  const broken: RuntimeDeps = { ...deps, fs: { ...deps.fs, renameSync: () => { throw Object.assign(new Error("SECRET/path"), { code: "EACCES" }); } } };
  assert.equal((await generateReport(root, "markdown", broken)).reason, "report generation failed (EACCES)");
  assert.equal(deps.fs.readdirSync(directory).some(name => name.endsWith(".tmp")), false);
  assert.equal(deps.fs.readFileSync(file), state);
  // A draft in .project/reports that this tool cannot prove it wrote is refused and left as found; a link is never followed.
  const reports = deps.path.join(root, ".project/reports"); deps.fs.mkdirSync(reports, { recursive: true });
  const draft = deps.path.join(root, REPORT_DRAFT); deps.fs.writeFileSync(draft, "USER DRAFT");
  const refused = await generateReport(root, "markdown", deps);
  // The Markdown is current and still returned; only the draft is refused, and the chart data is not written beside it.
  assert.equal(refused.written, true); assert.equal(refused.output, deps.fs.readFileSync(markdown));
  assert.match(refused.draftError!, /^report-not-owned: \.project\/reports\/workflow-usage\.explainer\.json/);
  assert.equal(deps.fs.readFileSync(draft), "USER DRAFT");
  assert.equal(deps.fs.existsSync(deps.path.join(reports, "workflow-usage.chart.json")), false);
  const warned = runScript(deps, deps.path.join(import.meta.dirname, "workflow-metrics.mts"), ["report", "--root", root, "--format", "json"], { env: { ...process.env, AI_WORKFLOW_RUNNER: deps.runtime }, timeoutMs: 10_000 });
  assert.equal(warned.status, 0); assert.ok(JSON.parse(warned.stdout));
  assert.match(warned.stderr, /workflow-usage\.md was updated, but the Archify draft was not written: report-not-owned/);
  const explainerRun = runScript(deps, deps.path.join(import.meta.dirname, "workflow-metrics.mts"), ["report", "--root", root, "--format", "explainer"], { env: { ...process.env, AI_WORKFLOW_RUNNER: deps.runtime }, timeoutMs: 10_000 });
  assert.equal(explainerRun.status, 1, "--format explainer asked for the draft itself");
  deps.fs.unlinkSync(draft); deps.fs.symlinkSync(precious, draft);
  assert.match((await generateReport(root, "markdown", deps)).draftError!, /symlink destination forbidden/);
  assert.equal(deps.fs.readFileSync(precious), "PRECIOUS");
  deps.fs.unlinkSync(draft);
  const recovered = await generateReport(root, "markdown", deps);
  assert.equal(recovered.written, true); assert.deepEqual(recovered.drafts, [REPORT_DRAFT, ".project/reports/workflow-usage.chart.json"]);
  assert.equal((await generateReport(root, "markdown", deps)).written, true, "a draft this tool wrote is replaced on the next run");
  deps.fs.writeFileSync(deps.path.join(directory, ".token-consumption.lock"), "");
  assert.equal((await generateReport(root, "json", deps)).reason, "legacy metrics lock is present");
});

test("generates the empty report through the real CLI and never imports code from the analyzed root", t => {
  const { deps, root, file, directory } = fixture(t);
  deps.fs.mkdirSync(deps.path.join(root, "ai-framework/scripts"), { recursive: true });
  deps.fs.writeFileSync(deps.path.join(root, "ai-framework/scripts/workflow-metrics-report.mts"), 'throw new Error("UNTRUSTED-CODE-RAN")');
  const script = deps.path.join(import.meta.dirname, "workflow-metrics.mts");
  const result = runScript(deps, script, ["report", "--root", root, "--format", "json"], { env: { ...process.env, AI_WORKFLOW_RUNNER: deps.runtime }, timeoutMs: 10_000 });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).collection.status, "unavailable");
  assert.equal(deps.fs.existsSync(file), false); assert.ok(deps.fs.existsSync(deps.path.join(directory, "workflow-usage.md")));
  assert.ok(deps.fs.existsSync(deps.path.join(root, REPORT_DRAFT)));
  assert.match(result.stderr, /wrote \.project\/reports\/workflow-usage\.explainer\.json/);
  assert.match(result.stderr, /Archify is not installed; \.project\/metrics\/workflow-usage\.md is the report/);
});

test("guards hostile persisted state through the actual CLI and labels stale reports in every format", t => {
  const { deps, root, file, directory } = fixture(t);
  const script = deps.path.join(import.meta.dirname, "workflow-metrics.mts");
  const run = (format: string) => runScript(deps, script, ["report", "--root", root, "--format", format], { env: { ...process.env, AI_WORKFLOW_RUNNER: deps.runtime }, timeoutMs: 10_000 });
  const state = scenario(deps); state.createdAt = "2000-01-01T00:00:00.000Z"; state.updatedAt = state.createdAt;
  deps.fs.writeFileSync(file, JSON.stringify(state));
  const original = deps.fs.readFileSync(file);
  for (const format of ["json", "markdown", "explainer"]) {
    const result = run(format); assert.equal(result.status, 0, result.stderr); assert.match(result.stdout, /stale/);
    assert.equal(deps.fs.readFileSync(file), original);
  }
  const view = deps.fs.readFileSync(deps.path.join(root, REPORT_DRAFT));
  for (const bad of [{ ...state, schemaVersion: 9 }, { ...state, project: { ...state.project, label: "![SECRET](https://evil.example)" } }]) {
    const text = JSON.stringify(bad); deps.fs.writeFileSync(file, text);
    const result = run("explainer"); assert.equal(result.status, 1); assert.doesNotMatch(result.stderr + result.stdout, /SECRET|evil\.example/);
    assert.equal(deps.fs.readFileSync(file), text); assert.equal(deps.fs.readFileSync(deps.path.join(root, REPORT_DRAFT)), view);
  }
});

const DAY = 86_400_000;
const nativeAt = (deps: RuntimeDeps, daysAgo: number | null) => {
  const state = scenario(deps);
  state.sources.native.lastEventAt = daysAgo === null ? null : new Date(Date.parse(AT) - daysAgo * DAY).toISOString();
  return state;
};

test("computes automatic capture from the last native event in every format", t => {
  const { deps } = fixture(t);
  for (const [daysAgo, status] of [[null, "unconfigured"], [6, "observed"], [8, "stale"]] as const) {
    const outputs = createReports(nativeAt(deps, daysAgo), AT);
    assert.equal(JSON.parse(outputs.json).collection.automaticCapture, status);
    assert.match(outputs.markdown, new RegExp(`^Automatic capture: ${status}$`, "m"));
    assert.equal(factOf(outputs.explainer, "Automatic capture"), status);
    for (const text of [outputs.markdown, outputs.explainer]) assert.match(text, new RegExp(`capture is ${status}`));
  }
  const exact = createReports(nativeAt(deps, 7), AT);
  assert.equal(exact.report.collection.automaticCapture, "observed");
  assert.equal(buildReport(null, AT).collection.automaticCapture, "unconfigured");
});

test("shows the time and flow start, the new health rows and the wait definition without new tables", t => {
  const { deps } = fixture(t), state = scenario(deps), before = buildReport(state, AT).tables.map(table => table.title);
  const outputs = createReports(state, AT);
  assert.equal(outputs.report.collection.usageSince, AT);
  assert.match(outputs.markdown, /^Time and flow counted since: 2026-10-08T12:00:00.000Z$/m);
  assert.equal(factOf(outputs.explainer, "Time and flow counted since"), "2026-10-08T12:00:00.000Z");
  const names = ["Captures dropped before recording (at least)", "Pitches folded into overflow (least recently used)", "Time intervals clipped at the record cap", "Intervals with mixed clock sources", "Turns replaced by a new prompt", "Sessions evicted at the cap"];
  for (const name of names) {
    assert.equal(outputs.report.health[name], 0); assert.ok(outputs.markdown.includes(`| ${name} | 0 |`)); assert.ok(rowsOf(outputs.explainer, "Collection health").some(row => row[0] === name && row[1] === "0"));
  }
  assert.ok(outputs.report.notes.some(note => /elapsed between turns, not necessarily think-time/.test(note)));
  assert.deepEqual(before, outputs.report.tables.map(table => table.title)); assert.equal(outputs.report.schemaVersion, 1);
  assert.equal(outputs.report.tables.some(table => /active|wait/i.test(table.title)), false);
});

test("a v1 state read for a report is not yet counting and its file is untouched", async t => {
  const { deps, root, directory, file } = fixture(t), lease: RuntimeDeps = { ...deps, net: { ...deps.net, tryListen: async () => ({ server: { close: async () => {} } }) } };
  const { usage: _usage, ...legacy } = scenario(deps);
  const text = `${JSON.stringify({ ...legacy, schemaVersion: 1 })}\n`;
  deps.fs.writeFileSync(file, text);
  const result = await generateReport(root, "markdown", lease);
  assert.equal(result.written, true);
  assert.match(result.output!, /^Time and flow counted since: not yet counting \(state predates schema 2\)$/m);
  assert.equal(deps.fs.readFileSync(file), text); void directory;
  assert.match((await generateReport(root, "json", lease)).output!, /"usageSince": null/);
});

test("an empty or table-less store still yields every section, with a dated callout instead of an empty table", t => {
  const { deps } = fixture(t);
  for (const input of [null, blankState(deps)]) {
    const outputs = createReports(input, AT), draft = draftOf(outputs.explainer);
    const titles = draft.panels.map(panel => panel.title);
    for (const table of ["Activity", ...outputs.report.tables.map(table => table.title), "Collection health", "Pending activities"]) assert.ok(titles.includes(table), table);
    for (const block of draft.panels.flatMap(panel => panel.blocks)) {
      if (block.type === "comparison") assert.ok(block.rows!.length > 0 && block.columns!.length > 0);
      if (block.type === "list") assert.ok(block.items!.length > 0);
      if (block.type === "facts") assert.ok(block.entries!.length > 0);
    }
    assert.equal(outputs.chart, null); assert.equal(draft.panels.flatMap(panel => panel.blocks).some(block => block.type === "chart"), false);
  }
  const blank = createReports(blankState(deps), AT), empty = draftOf(blank.explainer).panels.find(panel => panel.title === "By vendor")!;
  assert.deepEqual(empty.blocks.map(block => block.type), ["callout", "callout"]);
  assert.match(empty.blocks[1].text!, /^No events were recorded in the retained window\.$/);
  const dated = blankState(deps); dated.days["2026-10-07"] = structuredClone(dated.totals); dated.days["2026-10-08"] = structuredClone(dated.totals);
  const role = draftOf(createReports(dated, AT).explainer).panels.find(panel => panel.title === "By agent role")!;
  assert.equal(role.blocks.at(-1)!.text, "No events were recorded in 2026-10-07 to 2026-10-08.");
});

test("labels reach the draft only as inert text, and prototype-shaped or oversized names stay visible as overflow", t => {
  const { deps } = fixture(t), state = blankState(deps, "proj_name");
  const long = `p${"x".repeat(150)}`;
  for (const [i, pitch, skill] of [[1, "under_score", "do_it"], [2, long, "a:b"], [3, "constructor", "toString"]] as const) {
    applyEvent(state, normalizeEvent({ eventId: `l${i}`, kind: "skill.used", vendor: "codex", source: "manual", pitch, skill }, deps), deps);
  }
  const outputs = createReports(state, AT), draft = draftOf(outputs.explainer);
  const pitches = rowsOf(outputs.explainer, "By pitch").map(row => row[0]);
  // An oversized or prototype-shaped name is folded at ingest and shown as overflow, never dropped or used as a key.
  assert.deepEqual(pitches.sort(), ["Other (overflow or invalid label)", "under-score"]);
  assert.equal(rowsOf(outputs.explainer, "By pitch").find(row => row[0].startsWith("Other"))![5], "2");
  assert.deepEqual(rowsOf(outputs.explainer, "By skill").map(row => row[1]).sort(), ["a:b", "do-it", "toString"]);
  assert.match(draft.meta.title, /proj-name/);
  // Every label, column and cell is free of characters Archify's inline language would parse.
  const strings = draft.panels.flatMap(panel => [panel.title, ...panel.blocks.flatMap(block => [block.labelColumn ?? "", ...(block.columns ?? []), ...(block.rows ?? []).flatMap(row => [row.label, ...row.cells.map(cell => cell.text)])])]);
  for (const text of strings) assert.doesNotMatch(text, /[<>`*[\]|{}\\~_#!]/, text);
});

test("the metrics lease is released before any draft is written, and the report runs no other process", async t => {
  const { deps, root, file } = fixture(t);
  deps.fs.writeFileSync(file, JSON.stringify(scenario(deps)));
  let held = false, draftWhileHeld = false, spawned = false;
  const watched: RuntimeDeps = {
    ...deps,
    net: { ...deps.net, tryListen: async (...args: Parameters<typeof deps.net.tryListen>) => { const lease = await deps.net.tryListen(...args); if (!lease) return lease; held = true; return { ...lease, server: { ...lease.server, close: async () => { held = false; await lease.server.close(); } } }; } },
    fs: { ...deps.fs, openSync: ((path: string, ...rest: unknown[]) => { if (String(path).includes(".project/reports/") && held) draftWhileHeld = true; return (deps.fs.openSync as (...a: unknown[]) => number)(path, ...rest); }) as typeof deps.fs.openSync },
    child: { ...deps.child, run: (...args: Parameters<typeof deps.child.run>) => { spawned = true; return deps.child.run(...args); } },
  };
  const result = await generateReport(root, "json", watched);
  assert.equal(result.written, true, result.reason);
  assert.equal(draftWhileHeld, false); assert.equal(spawned, false);
  assert.ok(result.commands!.validate.endsWith("validate explainer .project/reports/workflow-usage.explainer.json --json"));
  assert.ok(result.commands!.deliver.endsWith("deliver explainer .project/reports/workflow-usage.explainer.json .project/reports/workflow-usage.html --json"));
});

test("the drafts from a full and an empty store pass archify validate (skipped when Archify is not installed)", async t => {
  const { deps } = fixture(t);
  const bin = deps.path.join(import.meta.dirname, "../../.project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs");
  if (!deps.fs.existsSync(bin)) { t.skip("Archify is not installed in this checkout"); return; }
  for (const [name, input] of [["full", scenario(deps)], ["empty", null]] as const) {
    const dir = tempFixture(deps, {}); t.after(() => deps.fs.rmSync(dir, { recursive: true, force: true }));
    const outputs = createReports(input, AT);
    deps.fs.writeFileSync(deps.path.join(dir, "workflow-usage.explainer.json"), outputs.explainer);
    if (outputs.chart) deps.fs.writeFileSync(deps.path.join(dir, "workflow-usage.chart.json"), outputs.chart);
    const run = await deps.child.run(deps.proc.execPath, [bin, "validate", "explainer", deps.path.join(dir, "workflow-usage.explainer.json"), "--json"], { env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: "1" }, timeoutMs: 30_000 });
    const verdict = JSON.parse(run.stdout) as { ok: boolean; errors?: unknown[]; warnings?: unknown[] };
    assert.equal(verdict.ok, true, `${name}: ${run.stdout.slice(0, 800)}`);
    assert.equal((verdict.warnings ?? []).length, 0, `${name}: ${JSON.stringify(verdict.warnings)}`);
  }
});
