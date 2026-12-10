import assert from "node:assert/strict";
import { test } from "node:test";
import { FLOW_LIMITS, joinFlowReport, projectTokens, projectUsage, safeText } from "./flow-join.mts";
import type { FlowInputs, FlowNode, FlowReport, Loaded } from "./flow-join.mts";
import { blankState } from "./workflow-metrics-state.mts";
import type { UsageNode, UsageRow, UsageState } from "./workflow-metrics-state.mts";
import { createTestDeps } from "./runtime/test-helpers.mts";
import type { RuntimeDeps } from "./runtime/types.mts";

const AT = "2026-10-21T12:00:00.000Z";
const deps: RuntimeDeps = (() => { const base = createTestDeps(); return { ...base, clock: { ...base.clock, now: () => Date.parse(AT) } }; })();
type Spec = [group: string, vendor: string, row?: Partial<Row>];
interface Row { sessions: number; tokens: number; unreportedTokens: number; usd: number; unpriced: number; unreportedCost: number; fallback: number; window: string }
const row = (over: Partial<Row> = {}): Row => ({ sessions: 2, tokens: 100, unreportedTokens: 0, usd: 1.5, unpriced: 0, unreportedCost: 0, fallback: 0, window: "2026-10-01 to 2026-10-20", ...over });
function snapshot(spec: Spec[], extra: Record<string, unknown> = {}): Record<string, unknown> {
  return { schema: 1, generatedAt: AT, ccusage: "1.0.0", vendors: [], groups: spec.map(([group, vendor, over]) => ({ group, vendor, ...row(over) })), models: [], ledger: { spans: 3, first: "2026-10-19T00:00:00.000Z" }, cursor: "n/a", ...extra };
}
const time = (activeMs: number, waitMs = 0): UsageRow => ({ activeMs, waitMs, turnsStarted: 1, turnsFinished: 1, gapsMeasured: 0, gapsUnmeasured: 0, gapsOverCap: 0 });
type UsageSpec = Record<string, { row: UsageRow; phases?: Record<string, { row: UsageRow; scopes?: Record<string, UsageRow> }> }>;
function usageState(spec: UsageSpec, edit: (state: UsageState) => void = () => {}): UsageState {
  const state = blankState(deps, "example");
  for (const [pitch, body] of Object.entries(spec)) {
    const node: UsageNode = { lastAt: AT, row: body.row, phases: Object.create(null), transitions: { repeat: 1, forward: 2, back: 0, other: 0 }, trace: [{ at: AT, phase: "build", scope: "S1", class: "start" }], lastPhase: "build" };
    for (const [phase, entry] of Object.entries(body.phases ?? {})) node.phases[phase] = { row: entry.row, scopes: Object.assign(Object.create(null), entry.scopes ?? {}) };
    state.usage.pitches[pitch] = node;
  }
  edit(state);
  return state;
}
const missing: Loaded<never> = { status: "missing" };
function valid<T>(loaded: Loaded<T>): T {
  assert.equal(loaded.status, "valid", JSON.stringify(loaded));
  return (loaded as { value: T }).value;
}
function report(tokens: unknown | null, usage: UsageState | null, at = AT): FlowReport {
  const inputs: FlowInputs = { tokens: tokens === null ? missing : projectTokens(tokens), usage: usage === null ? missing : projectUsage(usage) };
  return joinFlowReport(inputs, at);
}
const find = (nodes: FlowNode[], label: string, source?: string): FlowNode => {
  const hit = nodes.find(n => n.label === label && (source === undefined || n.sources.includes(source as "tokens")));
  assert.ok(hit, `missing node ${label}`);
  return hit;
};
const NOT_SPLIT = "not split by phase";

test("a group equal to one pitch slug joins that pitch's time rows; phase and scope rows say tokens are not split", () => {
  const out = report(snapshot([["alpha", "claude", { tokens: 100 }], ["alpha", "codex", { tokens: 7 }]]),
    usageState({ alpha: { row: time(500), phases: { build: { row: time(300), scopes: { S1: time(200) } } } } }));
  const alpha = find(out.pitches, "alpha"), build = find(alpha.children, "build"), s1 = find(build.children, "S1");
  assert.deepEqual(alpha.sources, ["tokens", "usage"]);
  assert.equal(alpha.identity, "exact");
  assert.deepEqual(alpha.tokens?.map(c => [c.vendor, c.tokens, c.sessions, c.status, c.window]), [["claude", 100, 2, "reported", "2026-10-01 to 2026-10-20"], ["codex", 7, 2, "reported", "2026-10-01 to 2026-10-20"]]);
  assert.deepEqual([alpha.tokensNote, build.tokens, build.tokensNote, s1.tokens, s1.tokensNote, s1.time?.activeMs], [null, null, NOT_SPLIT, null, NOT_SPLIT, 200]);
});

test("a joined group and (unattributed) stay their own rows and are never split or divided", () => {
  const out = report(snapshot([["alpha", "claude", { tokens: 10 }], ["alpha + beta", "claude", { tokens: 50 }], ["(unattributed)", "claude", { tokens: 9 }], ["beta", "codex", { tokens: 4 }]]),
    usageState({ alpha: { row: time(1) } }));
  const joined = find(out.pitches, "alpha + beta"), un = find(out.pitches, "(unattributed)");
  assert.deepEqual([joined.identity, joined.sources, joined.tokens?.[0].tokens, un.identity, un.tokens?.[0].tokens], ["source-specific", ["tokens"], 50, "source-specific", 9]);
  assert.equal(find(out.pitches, "alpha").tokens?.[0].tokens, 10);
  assert.equal(find(out.pitches, "beta").tokens?.[0].tokens, 4);
  assert.equal(out.totals.tokens?.find(c => c.vendor === "claude")?.tokens, 69);
  assert.deepEqual([out.sources.tokens.details.rows, out.sources.tokens.details.unjoinableRows, out.sources.tokens.details.oneSidedRows], [4, 2, 1]);
});

test("token reporting is partial, unreported or overflowed and never zero-filled", () => {
  const out = report(snapshot([["alpha", "claude", { sessions: 4, unreportedTokens: 1, tokens: 60 }], ["alpha", "codex", { sessions: 2, unreportedTokens: 2, tokens: 0 }]]), null);
  const alpha = find(out.pitches, "alpha");
  assert.deepEqual(alpha.tokens?.map(c => [c.vendor, c.status, c.tokens, c.unreportedTokens]), [["claude", "partial", 60, 1], ["codex", "unreported", null, 2]]);
  assert.equal(alpha.time, null);
  const big = Number.MAX_SAFE_INTEGER, over = report(snapshot([["alpha", "claude", { tokens: big }], ["beta", "claude", { tokens: 5 }]]), null);
  assert.deepEqual([find(over.pitches, "alpha").tokens?.[0].tokens, over.totals.tokens?.[0].status, over.totals.tokens?.[0].tokens], [big, "overflow", null]);
  assert.equal(over.totals.displayed.tokens?.[0].status, "overflow");
  assert.equal(find(over.pitches, "beta").tokens?.[0].tokens, 5);
});

test("timing rollups use stored rows, never child sums, and vendor copies add no time", () => {
  const out = report(snapshot([["alpha", "claude"], ["alpha", "codex"]]),
    usageState({ alpha: { row: time(100, 30), phases: { build: { row: time(80, 20), scopes: { S1: time(60), S2: time(60) } } } } }));
  const alpha = find(out.pitches, "alpha"), build = find(alpha.children, "build");
  assert.deepEqual([alpha.time?.activeMs, alpha.time?.waitMs, build.time?.activeMs], [100, 30, 80]); // overlapping children (120) are not added
  assert.equal(find(build.children, "S1").time?.activeMs, 60);
  assert.equal(alpha.tokens?.length, 2);
  assert.equal(out.totals.time?.activeMs, 0); // the stored total row, not a sum of pitches
});

test("pending and buffered activity keep timing provisional without elapsed time", () => {
  const state = usageState({ alpha: { row: time(10) } }, s => { s.usage.open.push({ s: 1, e: 5, kind: "active", pitch: "alpha", phase: "build", scope: "S1" }); s.usage.frontier = 0; });
  state.pending["a".repeat(64)] = { startedAt: AT, lastAt: AT, status: "running" };
  const out = report(null, state);
  assert.deepEqual(out.timing, { provisional: true, pendingActivities: 1, bufferedIntervals: 1, settledThrough: "1970-01-01T00:00:00.000Z" });
  assert.equal(find(out.pitches, "alpha").time?.activeMs, 10);
  assert.equal(JSON.stringify(out).includes("a".repeat(64)), false);
  assert.equal(report(null, usageState({})).timing.provisional, false);
});

test("sources are refused without echoing values", () => {
  const bad = projectTokens(snapshot([["__proto__", "claude"]]));
  assert.deepEqual(bad, { status: "refused", reason: "source contains an unsafe label" });
  assert.equal(projectTokens(snapshot([["alpha", "constructor"]])).status, "refused");
  for (const group of ["a + __proto__", "alpha +  beta", "a + ../x", "x".repeat(81), "bad label", ["alpha"]]) assert.equal(projectTokens(snapshot([[group as string, "claude"]])).status, "refused", String(group));
  assert.equal(projectTokens({ ...snapshot([]), schema: 2 }).status, "unsupported");
  assert.equal(projectTokens({ ...snapshot([]), schema: "1" }).status, "refused");
  assert.equal(projectTokens({ ...snapshot([]), groups: {} }).status, "refused");
  assert.equal(projectTokens({ ...snapshot([]), generatedAt: "yesterday" }).status, "refused");
  assert.equal(projectTokens({ ...snapshot([]), ledger: { first: "2026-02-30T00:00:00.000Z" } }).status, "refused");
  assert.equal(valid(projectTokens({ ...snapshot([]), ledger: { spans: 0 } })).since, null);
  for (const over of [{ tokens: -1 }, { tokens: 1.5 }, { sessions: 2 ** 53 }, { unreportedTokens: 3 }, { sessions: 1, unreportedTokens: 1, tokens: 3 }, { usd: -1 }, { usd: Number.NaN }, { window: "soon" }, { unpriced: 0.5 }]) {
    assert.equal(projectTokens(snapshot([["alpha", "claude", over]])).status, "refused", JSON.stringify(over));
  }
  assert.equal(projectTokens(snapshot([["alpha", "claude"], ["alpha", "claude"]])).status, "refused"); // one row per group and vendor
  assert.equal(JSON.stringify(bad).includes("proto"), false);
});

test("projection bounds refuse over-limit sources", () => {
  const rows = (n: number): Spec[] => Array.from({ length: n }, (_, i) => [`p${i}`, "claude"]);
  assert.equal(projectTokens(snapshot(rows(600))).status, "valid");
  assert.equal(projectTokens(snapshot(rows(601))).status, "refused");
  const joined = (n: number): string => Array.from({ length: n }, (_, i) => `p${i}`).join(" + ");
  assert.equal(projectTokens(snapshot([[joined(10), "claude"]])).status, "valid");
  assert.equal(projectTokens(snapshot([[joined(11), "claude"]])).status, "refused");
  assert.equal(projectUsage(usageState(Object.fromEntries(Array.from({ length: 53 }, (_, i) => [`p${i}`, { row: time(1) }])))).status, "refused");
});

test("usage that predates schema 2 or carries bad counts is not joinable", () => {
  assert.deepEqual(projectUsage(usageState({ alpha: { row: time(1) } }, s => { s.usage.since = null; })), { status: "unsupported", reason: "usage state predates schema 2 and is not joinable" });
  assert.equal(projectUsage(usageState({ alpha: { row: { ...time(1), activeMs: -1 } } })).status, "refused");
  assert.equal(report(snapshot([["alpha", "claude"]]), usageState({}, s => { s.usage.since = null; })).sources.usage.status, "unsupported");
});

test("output keeps 100 leaf rows in stable lexical order with separate full and displayed totals", () => {
  const names = Array.from({ length: 130 }, (_, i) => `pitch-${String(i).padStart(3, "0")}`);
  const out = report(snapshot(names.map((n): Spec => [n, "claude", { sessions: 1, tokens: 1 }])), null);
  assert.deepEqual(out.pitches.map(p => p.label), names.slice(0, FLOW_LIMITS.rows));
  assert.deepEqual(out.omitted, { leafRows: 30, pitches: 30 });
  assert.deepEqual([out.totals.displayed.leafRows, out.totals.displayed.tokens?.[0].sessions, out.totals.tokens?.[0].sessions], [100, 100, 130]);
  assert.deepEqual(report(snapshot(names.map((n): Spec => [n, "claude", { sessions: 1, tokens: 1 }])), null).pitches.map(p => p.label), out.pitches.map(p => p.label));
});

test("source freshness, unequal windows and unavailable derived metrics are explicit", () => {
  const old = snapshot([["alpha", "claude"]], { generatedAt: "2026-10-13T11:59:59.999Z" });
  const out = report(old, usageState({ alpha: { row: time(1) } }));
  assert.deepEqual([out.sources.tokens.status, out.sources.tokens.reason, out.sources.usage.status], ["stale", "source is more than seven days old", "observed"]);
  assert.equal(out.windows.aligned, false);
  assert.ok(out.windows.tokensSince && out.windows.usageSince);
  assert.deepEqual(out.unavailableMetrics.map(m => m.metric), ["effort", "tokensByPhase", "cacheHitRatio", "outputInputRatio", "timeEfficiency"]);
  assert.ok(out.notes.some(n => /lower bound of elapsed time between turns/.test(n)) && out.notes.some(n => /not split by phase/.test(n)));
  assert.equal(JSON.stringify(out).includes("efficiency\":"), false);
  assert.equal("history" in out.sources, false);
  assert.deepEqual(report(null, null).pitches, []);
  assert.equal(report(null, null).sources.tokens.status, "missing");
  assert.throws(() => joinFlowReport({ tokens: missing, usage: missing }, "now"), /invalid report timestamp/);
});

test("credential-shaped labels never reach the report", () => {
  const out = report(snapshot([["alpha", "token:abcdef0123"], ["alpha", "ghp_abcdefghijklmnopqrstuv"], ["alpha", "claude"]]), null);
  const text = JSON.stringify(out);
  assert.equal(text.includes("abcdef0123") || text.includes("ghp_"), false);
  assert.equal(find(out.pitches, "alpha").tokens?.filter(c => c.vendor === "(redacted)").length, 2);
});

test("reports unjoinable and one-sided leaf counts separately from lifecycle coverage gaps", () => {
  const state = usageState({ alpha: { row: time(1), phases: { build: { row: time(1), scopes: { S1: time(1), S3: time(1) } } } } });
  state.health.unmatchedFinishes = 2; state.health.pendingEvictions = 3;
  const out = report(snapshot([["alpha", "claude"], ["beta", "claude"], ["(other)", "claude"]]), state);
  assert.deepEqual([out.sources.tokens.details.unjoinableRows, out.sources.tokens.details.oneSidedRows, out.sources.usage.details.unjoinableLeafRows, out.sources.usage.details.oneSidedLeafRows], [1, 1, 0, 2]);
  assert.deepEqual([out.sources.usage.details.unmatchedFinishes, out.sources.usage.details.pendingEvictions], [2, 3]);
});

test("secret-shaped labels are redacted even when glued to other text, and ordinary slugs are kept", () => {
  for (const glued of ["xAKIAABCDEFGHIJKLMNOP", "tok_ghp_abcdefghijklmnopqrstuv", "x_sk-abcdefghijklmnopqrstu", "aeyJabcdef.ghijklmn", "pkg_npm_abcdefghijklmnopqrstu"]) {
    assert.equal(safeText(glued), "(redacted)", glued);
  }
  for (const slug of ["risk-assessment-framework", "disk-cleanup-and-rotation-plan", "task_runner_configuration", "13-archify-local-reports"]) {
    assert.equal(safeText(slug), slug, slug);
  }
});
