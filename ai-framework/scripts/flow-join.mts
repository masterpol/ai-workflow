import type { UsageRow, UsageState } from "./workflow-metrics-state.mts";

/*
 * Pure projection and join of the ccusage token report (tokens.toon) and the workflow usage store. Nothing here reads a
 * file: callers hand over parsed, untrusted values and receive typed projections or fixed refusal reasons.
 * Token rows are per pitch and vendor only (ccusage has no phase or scope split); a session that
 * spanned several pitches and the unattributed bucket stay their own source-specific rows and are never divided.
 * Rows are matched only by exact canonical pitch, phase and scope; every other label stays a source-specific row. Timing is copied from stored rows and never summed across levels.
 */
export const FLOW_LIMITS = { sourceBytes: 4 * 1024 * 1024, outputBytes: 4 * 1024 * 1024, rows: 100, staleMs: 7 * 86_400_000 } as const;
interface Bounds { pitches: number; phases: number; scopes: number; leaves: number }
const TOKEN_ROWS = 600, JOINED_MAX = 10, JOINED_TEXT = 800;
// The usage reader itself admits 50 named pitches plus two overflow labels, and 16 phases plus two.
const USAGE_BOUNDS: Bounds = { pitches: 52, phases: 18, scopes: 26, leaves: 600 };
export const REASONS = {
  shape: "source has an unexpected shape", counts: "source counts are invalid or inconsistent", label: "source contains an unsafe label",
  limit: "source exceeds the report bounds", date: "source timestamp is invalid", revision: "source revision is not supported",
  legacy: "usage state predates schema 2 and is not joinable", unsafe: "source is unsafe, oversized or changed", unreadable: "source could not be read safely",
} as const;
export type SourceName = "tokens" | "usage";
export type SourceStatus = "observed" | "stale" | "missing" | "refused" | "unsupported";
export type Loaded<T> = { status: "valid"; value: T } | { status: "missing" } | { status: "refused" | "unsupported"; reason: string };
export type TimeRow = UsageRow;
/** One ccusage (group, vendor) row, copied field by field from the validated report. */
export interface TokenRow { sessions: number; tokens: number; unreportedTokens: number; usd: number; unpriced: number; window: string }
export interface TokenProjection { since: string | null; updatedAt: string; rows: Map<string, Map<string, TokenRow>>; leaves: number }
export interface TraceOut { at: string; phase: string; scope: string; class: string }
export interface UsagePitch { row: TimeRow; phases: Map<string, { row: TimeRow; scopes: Map<string, TimeRow> }>; transitions: Record<string, number>; trace: TraceOut[] }
export interface UsageProjection {
  since: string; updatedAt: string; total: TimeRow; pitches: Map<string, UsagePitch>; pending: number; buffered: number;
  settledThrough: string | null; health: Record<string, number>;
}
export interface FlowInputs { tokens: Loaded<TokenProjection>; usage: Loaded<UsageProjection> }

class Refusal extends Error {}
const SLUG = /^[a-z0-9][a-z0-9-]{0,79}$/;
const SCOPE = /^S\d{1,3}$/;
const SAFE = /^[\w.:/@+-]{1,80}$/;
const WINDOW = /^(?:not reported|\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2})$/;
const PHASES = new Set(["shape", "shape-lite", "critique", "plan", "build", "audit", "ship", "cooldown", "fix", "resume", "switch", "checkpoint"]);
const SENTINELS = new Set(["(unknown)", "(other)", "(unattributed)", "(none)", "(unreported)"]);
const RESERVED = new Set(["__proto__", "constructor", "prototype"]);
const TRANSITIONS = ["repeat", "forward", "back", "other"] as const;
const USAGE_HEALTH = ["captureDropped", "pitchFolds", "clippedIntervals", "mixedClockIntervals", "supersededTurns", "sessionEvictions"] as const;
const LIFECYCLE_HEALTH = ["missingVendor", "missingModel", "missingRole", "missingPhase", "missingSkill", "missingPitch", "unmatchedFinishes", "unmatchedTransitions", "pendingEvictions", "lateEvents", "overflowEvents"] as const;
// Linear patterns over labels of at most 80 characters; a match replaces the label before any output.
// Distinctive prefixes match anywhere, so a key glued to other text (`xAKIA…`, `tok_ghp_…`) is still caught; the short `sk`/`pk`/`rk`
// prefixes need a non-alphanumeric before them, so ordinary slugs such as `risk-assessment-…` are not redacted.
const SECRET = [/AKIA[0-9A-Z]{16}/, /(?<![A-Za-z0-9])(?:sk|pk|rk)[-_](?:live_|test_)?[A-Za-z0-9_-]{16,}/, /gh[pousr]_[A-Za-z0-9]{20,}/, /github_pat_[A-Za-z0-9_]{20,}/,
  /xox[baprs]-[A-Za-z0-9-]{10,}/, /npm_[A-Za-z0-9]{20,}/, /eyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}/, /\b(?:Bearer|Basic)\s+\S{8,}/i,
  /(?:password|passwd|secret|token|api[_-]?key|access[_-]?key|private[_-]?key|credential|auth|signature)[A-Za-z0-9_-]{0,40}["']?\s{0,3}[:=]/i];
const NOT_SPLIT = "not split by phase";
const NOTES = [
  "Token counts come from the ccusage report (tokens.toon): vendor-reported totals per pitch and vendor. A session without a reported total is counted as unreported, never as zero, and nothing is estimated.",
  "ccusage reports sessions, not phases or scopes, so phase and scope rows are not split by phase. A session that spanned several pitches is its own joined row and is never divided; sessions the ledger does not name stay (unattributed).",
  "Active time is the stored union of settled intervals. Wait is a lower bound of elapsed time between turns, not necessarily think-time.",
  "Timing rollups use stored rows and are never sums of child rows or of vendor copies.",
  "Token and time capture windows can differ; no efficiency ratio is derived from them.",
];
const UNAVAILABLE_METRICS = [
  { metric: "effort", reason: "flow rows carry no effort field" },
  { metric: "tokensByPhase", reason: "ccusage reports sessions, not phases or scopes" },
  { metric: "cacheHitRatio", reason: "the token report carries totals, not token components" },
  { metric: "outputInputRatio", reason: "the token report carries totals, not token components" },
  { metric: "timeEfficiency", reason: "token and time observation windows can differ" },
];

const isObj = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === "object" && !Array.isArray(v);
const count = (v: unknown): v is number => typeof v === "number" && Number.isSafeInteger(v) && v >= 0;
const isDate = (v: unknown): v is string => typeof v === "string" && v.length === 24 && Number.isFinite(Date.parse(v)) && new Date(v).toISOString() === v;
const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const refuse = (reason: string): never => { throw new Refusal(reason); };
const stamp = (v: unknown): string => (isDate(v) ? v : refuse(REASONS.date));
const nullableStamp = (v: unknown): string | null => (v === null ? null : stamp(v));
const num = (v: unknown): number => (count(v) ? v : refuse(REASONS.counts));
const label = (v: string): string => ((SENTINELS.has(v) || SAFE.test(v)) && !RESERVED.has(v) ? v : refuse(REASONS.label));
export const safeText = (v: string): string => (SECRET.some(p => p.test(v)) ? "(redacted)" : v);
function entries(v: unknown, max: number): [string, unknown][] {
  if (!isObj(v)) return refuse(REASONS.shape);
  const list = Object.entries(v);
  return list.length > max ? refuse(REASONS.limit) : list;
}
function guard<T>(read: () => T): Loaded<T> {
  try { return { status: "valid", value: read() }; } catch (error) {
    if (error instanceof Refusal) return { status: "refused", reason: error.message };
    throw error;
  }
}

/** A group is one pitch slug, a ` + `-joined list of pitch slugs, or a sentinel such as `(unattributed)`. */
function groupLabel(v: unknown): string {
  if (typeof v !== "string" || v.length > JOINED_TEXT) return refuse(REASONS.label);
  const parts = v.split(" + ");
  if (parts.length > 1) return parts.length <= JOINED_MAX && parts.every(p => SLUG.test(p) && !RESERVED.has(p)) ? v : refuse(REASONS.label);
  return label(v);
}
function tokenRow(v: unknown): TokenRow {
  if (!isObj(v)) return refuse(REASONS.shape);
  const usd = v.usd, window = v.window;
  if (typeof usd !== "number" || !Number.isFinite(usd) || usd < 0 || typeof window !== "string" || !WINDOW.test(window)) return refuse(REASONS.counts);
  const row = { sessions: num(v.sessions), tokens: num(v.tokens), unreportedTokens: num(v.unreportedTokens), usd, unpriced: num(v.unpriced), window };
  if (row.unreportedTokens > row.sessions || row.unreportedTokens === row.sessions && row.tokens !== 0) return refuse(REASONS.counts);
  return row;
}
/** Copies only the fields the report needs from a tokens.toon report (schema 1); values from disk are never trusted. */
export function projectTokens(input: unknown): Loaded<TokenProjection> {
  if (!isObj(input) || !Number.isInteger(input.schema)) return { status: "refused", reason: REASONS.shape };
  if (input.schema !== 1) return { status: "unsupported", reason: REASONS.revision };
  return guard(() => {
    const updatedAt = stamp(input.generatedAt), ledger = input.ledger, groups = input.groups;
    if (!Array.isArray(groups)) return refuse(REASONS.shape);
    if (groups.length > TOKEN_ROWS) return refuse(REASONS.limit);
    const since = isObj(ledger) && ledger.first !== undefined ? stamp(ledger.first) : null, rows = new Map<string, Map<string, TokenRow>>();
    for (const entry of groups) {
      if (!isObj(entry)) return refuse(REASONS.shape);
      const group = groupLabel(entry.group), vendor = typeof entry.vendor === "string" ? label(entry.vendor) : refuse(REASONS.label);
      const vendors = rows.get(group) ?? new Map<string, TokenRow>();
      if (vendors.has(vendor)) return refuse(REASONS.counts);
      vendors.set(vendor, tokenRow(entry));
      rows.set(group, vendors);
    }
    return { since, updatedAt, rows, leaves: groups.length };
  });
}

function timeRow(v: UsageRow): TimeRow {
  return { activeMs: num(v.activeMs), waitMs: num(v.waitMs), turnsStarted: num(v.turnsStarted), turnsFinished: num(v.turnsFinished),
    gapsMeasured: num(v.gapsMeasured), gapsUnmeasured: num(v.gapsUnmeasured), gapsOverCap: num(v.gapsOverCap) };
}
/** The state reader already validated the document; this re-checks bounds and labels and drops everything else. */
export function projectUsage(state: UsageState): Loaded<UsageProjection> {
  const usage = state.usage;
  if (usage.since === null) return { status: "unsupported", reason: REASONS.legacy };
  return guard(() => {
    const pitches = new Map<string, UsagePitch>();
    for (const [pitch, node] of entries(usage.pitches, USAGE_BOUNDS.pitches)) {
      const body = node as UsageState["usage"]["pitches"][string], phases = new Map<string, { row: TimeRow; scopes: Map<string, TimeRow> }>();
      for (const [phase, entry] of entries(body.phases, USAGE_BOUNDS.phases)) {
        const scopes = new Map<string, TimeRow>();
        for (const [scope, row] of entries((entry as typeof body.phases[string]).scopes, USAGE_BOUNDS.scopes)) scopes.set(label(scope), timeRow(row as UsageRow));
        phases.set(label(phase), { row: timeRow((entry as typeof body.phases[string]).row), scopes });
      }
      if (body.trace.length > 32) return refuse(REASONS.limit);
      const trace = body.trace.map(t => ({ at: stamp(t.at), phase: label(t.phase), scope: label(t.scope), class: label(t.class) }));
      const transitions = Object.fromEntries(TRANSITIONS.map(k => [k, num(body.transitions[k])]));
      pitches.set(label(pitch), { row: timeRow(body.row), phases, transitions, trace });
    }
    const frontier = usage.frontier;
    return { since: stamp(usage.since), updatedAt: stamp(state.updatedAt), total: timeRow(usage.total), pitches, pending: Object.keys(state.pending).length,
      buffered: usage.open.length, settledThrough: frontier !== null && Number.isFinite(new Date(frontier).getTime()) ? new Date(frontier).toISOString() : null,
      health: Object.fromEntries([...USAGE_HEALTH.map(k => [k, num(usage.health[k])]), ...LIFECYCLE_HEALTH.map(k => [k, num(state.health[k])])]) };
  });
}

// ---- Join ----
interface Agg { sessions: number; tokens: number; unreportedTokens: number; usd: number; unpriced: number; window: string; rows: number; overflow: boolean }
type Vendors = Map<string, Agg>;
/** Checked addition: a sum past the safe-integer range marks the aggregate overflowed instead of wrapping. */
function fold(into: Vendors, vendor: string, row: TokenRow & { overflow?: boolean }): void {
  const agg = into.get(vendor) ?? { sessions: 0, tokens: 0, unreportedTokens: 0, usd: 0, unpriced: 0, window: row.window, rows: 0, overflow: false };
  into.set(vendor, agg);
  if (agg.overflow || row.overflow) { agg.overflow = true; return; }
  const next = [agg.sessions + row.sessions, agg.tokens + row.tokens, agg.unreportedTokens + row.unreportedTokens, agg.unpriced + row.unpriced];
  const usd = agg.usd + row.usd;
  if (!next.every(Number.isSafeInteger) || !Number.isFinite(usd)) { agg.overflow = true; return; }
  [agg.sessions, agg.tokens, agg.unreportedTokens, agg.unpriced] = next;
  agg.usd = Math.round(usd * 1e6) / 1e6;
  agg.rows++;
  if (agg.window !== row.window) agg.window = "mixed";
}
export interface TokenCell {
  vendor: string; sessions: number | null; tokens: number | null; unreportedTokens: number | null; usd: number | null; unpriced: number | null;
  window: string | null; status: "reported" | "partial" | "unreported" | "overflow";
}
function cells(vendors: Vendors): TokenCell[] | null {
  if (vendors.size === 0) return null;
  return [...vendors.entries()].sort(([a], [b]) => cmp(a, b)).map(([vendor, a]) => a.overflow
    ? { vendor: safeText(vendor), sessions: null, tokens: null, unreportedTokens: null, usd: null, unpriced: null, window: null, status: "overflow" as const }
    : { vendor: safeText(vendor), sessions: a.sessions, tokens: a.unreportedTokens === a.sessions ? null : a.tokens, unreportedTokens: a.unreportedTokens, usd: a.usd, unpriced: a.unpriced,
      window: a.rows > 1 ? "mixed" : a.window, status: a.unreportedTokens === a.sessions ? "unreported" as const : a.unreportedTokens > 0 ? "partial" as const : "reported" as const });
}

interface Node { label: string; exact: boolean; sources: Set<SourceName>; tokens: Vendors; time: TimeRow | null; extra: UsagePitch | null; children: Map<string, Node> }
/** A label outside the canonical grammar gets a per-source key, so two stores' `(other)` rows never merge. */
function child(parent: Map<string, Node>, source: SourceName, text: string, exact: boolean): Node {
  const key = exact ? text : `!${source}:${text}`;
  let node = parent.get(key);
  if (!node) { node = { label: text, exact, sources: new Set(), tokens: new Map(), time: null, extra: null, children: new Map() }; parent.set(key, node); }
  node.sources.add(source);
  return node;
}
const exactPitch = (s: string): boolean => SLUG.test(s);
const exactPhase = (s: string): boolean => PHASES.has(s);
const exactScope = (s: string): boolean => s === "(none)" || SCOPE.test(s);

export interface FlowNode {
  level: "pitch" | "phase" | "scope"; label: string; identity: "exact" | "source-specific"; sources: SourceName[]; tokens: TokenCell[] | null; tokensNote: string | null; time: TimeRow | null;
  omittedChildren: number; children: FlowNode[]; transitions?: Record<string, number>; trace?: TraceOut[];
}
export interface SourceInfo { status: SourceStatus; since: string | null; updatedAt: string | null; reason: string | null; details: Record<string, number | string | null> }
export interface FlowReport {
  schemaVersion: 1; generatedAt: string; sources: Record<SourceName, SourceInfo>;
  windows: { tokensSince: string | null; usageSince: string | null; aligned: boolean };
  timing: { provisional: boolean | null; pendingActivities: number | null; bufferedIntervals: number | null; settledThrough: string | null };
  totals: { tokens: TokenCell[] | null; time: TimeRow | null; displayed: { leafRows: number; tokens: TokenCell[] | null } };
  omitted: { leafRows: number; pitches: number }; pitches: FlowNode[]; unavailableMetrics: typeof UNAVAILABLE_METRICS; notes: string[];
}

function sourceInfo<T>(loaded: Loaded<T>, at: string, view: (value: T) => { since: string | null; updatedAt: string | null; details: Record<string, number | string | null> }): SourceInfo {
  if (loaded.status === "missing") return { status: "missing", since: null, updatedAt: null, reason: "source file does not exist", details: {} };
  if (loaded.status !== "valid") return { status: loaded.status, since: null, updatedAt: null, reason: loaded.reason, details: {} };
  const seen = view(loaded.value), age = seen.updatedAt === null ? 0 : Math.max(0, Date.parse(at) - Date.parse(seen.updatedAt));
  const details = seen.updatedAt === null ? seen.details : { ...seen.details, ageMs: age };
  return { status: age > FLOW_LIMITS.staleMs ? "stale" : "observed", since: seen.since, updatedAt: seen.updatedAt, reason: age > FLOW_LIMITS.staleMs ? "source is more than seven days old" : null, details };
}
/** Builds the sanitized report model from already-validated projections. Never reads or writes anything. */
export function joinFlowReport(inputs: FlowInputs, generatedAt: string): FlowReport {
  if (!isDate(generatedAt)) throw new Error("invalid report timestamp");
  const { tokens, usage } = inputs, roots = new Map<string, Node>(), totalTokens: Vendors = new Map();
  if (tokens.status === "valid") for (const [group, vendors] of tokens.value.rows) {
    // Only one valid pitch slug is a pitch; a joined group or a sentinel keeps its own source-specific row.
    const node = child(roots, "tokens", group, exactPitch(group));
    for (const [vendor, row] of vendors) { fold(node.tokens, vendor, row); fold(totalTokens, vendor, row); }
  }
  if (usage.status === "valid") for (const [pitch, body] of usage.value.pitches) {
    const pitchNode = child(roots, "usage", pitch, exactPitch(pitch));
    pitchNode.time = body.row; pitchNode.extra = body;
    for (const [phase, entry] of body.phases) {
      const phaseNode = child(pitchNode.children, "usage", phase, exactPhase(phase));
      phaseNode.time = entry.row;
      for (const [scope, row] of entry.scopes) child(phaseNode.children, "usage", scope, exactScope(scope)).time = row;
    }
  }
  const leaves: Node[][] = [];
  const walk = (node: Node, path: Node[]): void => {
    const here = [...path, node];
    if (node.children.size === 0) leaves.push(here); else for (const kid of node.children.values()) walk(kid, here);
  };
  for (const pitch of roots.values()) walk(pitch, []);
  const gaps = { tokens: { rows: 0, unjoinableRows: 0, oneSidedRows: 0 }, usage: { unjoinableLeafRows: 0, oneSidedLeafRows: 0 } };
  for (const node of roots.values()) if (node.sources.has("tokens")) {
    gaps.tokens.rows++;
    if (!node.exact) gaps.tokens.unjoinableRows++; else if (node.sources.size === 1) gaps.tokens.oneSidedRows++;
  }
  for (const path of leaves) {
    const leaf = path[path.length - 1], exact = path.length === 3 && path.every(n => n.exact);
    if (!leaf.sources.has("usage")) continue;
    if (!exact) gaps.usage.unjoinableLeafRows++;
    else if (leaf.sources.size === 1) gaps.usage.oneSidedLeafRows++;
  }
  const sortKey = (path: Node[]): string => path.map(n => `${n.exact ? "" : "!"}${n.label}`).join("\u0000");
  leaves.sort((a, b) => cmp(sortKey(a), sortKey(b)));
  const kept = leaves.slice(0, FLOW_LIMITS.rows), shown = new Set<Node>(kept.flat()), displayed: Vendors = new Map();
  for (const [, node] of roots) if (shown.has(node)) for (const [vendor, agg] of node.tokens) fold(displayed, vendor, agg);

  const levels = ["pitch", "phase", "scope"] as const;
  const emit = (node: Node, depth: number): FlowNode => {
    const kids = [...node.children.entries()].filter(([, kid]) => shown.has(kid)).sort(([a], [b]) => cmp(a, b)).map(([, kid]) => emit(kid, depth + 1));
    const base: FlowNode = { level: levels[depth], label: safeText(node.label), identity: node.exact ? "exact" : "source-specific", sources: [...node.sources].sort(),
      tokens: depth === 0 ? cells(node.tokens) : null, tokensNote: depth === 0 ? null : NOT_SPLIT, time: node.time, omittedChildren: node.children.size - kids.length, children: kids };
    if (depth > 0) return base;
    return { ...base, transitions: node.extra?.transitions, trace: node.extra?.trace.map(t => ({ ...t, phase: safeText(t.phase), scope: safeText(t.scope) })) };
  };
  const pitches = [...roots.entries()].filter(([, node]) => shown.has(node)).sort(([a], [b]) => cmp(a, b)).map(([, node]) => emit(node, 0));
  const use = usage.status === "valid" ? usage.value : null, tok = tokens.status === "valid" ? tokens.value : null;
  return {
    schemaVersion: 1, generatedAt,
    sources: {
      tokens: sourceInfo(tokens, generatedAt, v => ({ since: v.since, updatedAt: v.updatedAt, details: { groups: v.rows.size, groupVendorRows: v.leaves, ...gaps.tokens } })),
      usage: sourceInfo(usage, generatedAt, v => ({ since: v.since, updatedAt: v.updatedAt, details: { pitches: v.pitches.size, ...v.health, ...gaps.usage } })),
    },
    windows: { tokensSince: tok?.since ?? null, usageSince: use?.since ?? null, aligned: tok?.since != null && tok.since === use?.since },
    timing: { provisional: use ? use.pending > 0 || use.buffered > 0 : null, pendingActivities: use?.pending ?? null, bufferedIntervals: use?.buffered ?? null, settledThrough: use?.settledThrough ?? null },
    totals: { tokens: cells(totalTokens), time: use?.total ?? null, displayed: { leafRows: kept.length, tokens: cells(displayed) } },
    omitted: { leafRows: leaves.length - kept.length, pitches: roots.size - pitches.length }, pitches, unavailableMetrics: UNAVAILABLE_METRICS, notes: NOTES,
  };
}
