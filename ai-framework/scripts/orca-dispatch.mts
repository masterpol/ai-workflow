import { nextMember, pickImplementer, pickReviewer } from "./orca-assign.mts";
import { RUN_ID_PATTERN, attemptKeyOf, createLedger, isLiveAttempt, ownsTask, taskKeyOf, validAuthorizedPaths, validServerIds } from "./orca-ledger.mts";
import type { Ledger, LedgerRecord } from "./orca-ledger.mts";
import { evaluateLaunch, launchWorker, readInstalledAgents, workerBrief } from "./orca-launch-gate.mts";
import type { BriefSpec, LaunchOptions } from "./orca-launch-gate.mts";
import { VENDORS, report as policyReport, resolveOpenCodeAgentId } from "./orca-policy.mts";
import { ACCESS_PATH, MAX_ACCESS_BYTES, isMcpAccessData, readRegistry } from "./mcp.mts";
import type { RegistryServer } from "./mcp.mts";
import { homeLabel, readGuarded } from "./mcp-vendors.mts";
import { CONFIG_FILE } from "./runtime/config.mts";
import { createNodeDeps } from "./runtime/node.mts";
import { orcaMultiAgentEnabled } from "./runtime/select.mts";
import type { RuntimeDeps } from "./runtime/types.mts";

/**
 * Supervised dispatch of one scope to one alternate vendor (dispatch-core).
 *
 * Rules this module enforces, each with a test:
 * - Unsupported or ineligible delegation returns route "normal" before any side effect (no ledger write, no spawn).
 *   The coordinator is the vendor running this task; the worker (`vendor`) must be one of its configured workers.
 * - A claim is written before the launch and is never overwritten: a replayed or crashed attempt is resumed by
 *   inspection (`unknown-liveness`), never launched a second time. One live attempt per task.
 * - Placement flags come from a typed allow-list, never free text. The launcher is whatever the probe selected.
 * - Only a launch that failed cleanly, with a readable receipt that shows no failed stage and an explicitly empty
 *   residualResources list, is retryable, within min(caller, policy, 5) retries and the deadline. A signal exit, a timeout or an
 *   unreadable or unproven receipt means a worker may exist: ownership is kept as unknown-liveness and a person inspects it.
 * - Completion comes only from a `worker_done` whose dispatch id equals the ledger's (the dispatch id is the attempt's
 *   identity; the Orca task id in the payload is only format-checked because the ledger does not store it). Launch
 *   receipts, events and unknown message types never complete an attempt. Mail is parsed against a grammar.
 */

/** `coordinator`: no worker has proven MCP access, so the coordinator claimed the scope and runs it itself (finish with `finishCoordinatorAttempt`). */
export type Route = "normal" | "launched" | "resume" | "blocked" | "coordinator";
export interface ScopeSpec extends BriefSpec {
  id: string;
  /** Coordinator-approved exact files or directory prefixes ending `/`; never inferred from worker text. */
  authorizedPaths: readonly string[];
}
export interface Placement { worktree?: string; repo?: string; name?: string; baseBranch?: string; setup?: string; model?: string; effort?: string }
/** Pool assignment: the worker is chosen from the coordinator's role pool instead of named by the caller. */
export interface Assignment {
  role: "implementation" | "review";
  /** Zero-based position of the scope in plan order; the only source of spread across the pool. */
  planIndex: number;
  /** For `review`: the scope id whose completed attempt is under review; its vendor is excluded. */
  reviewOf?: string;
  /** Pool members the caller found unusable (for example a failed preflight). */
  skip?: readonly string[];
}
export interface DispatchOptions extends Omit<LaunchOptions, "vendor"> {
  /** The vendor running this task; selects the policy entry. */
  coordinator: string;
  /** The alternate vendor that will do the work; must be one of the coordinator's configured workers. Exactly one of `vendor` and `assign`. */
  vendor?: string;
  /** Choose the worker from the role pool (see `resolveAssignment`). Exactly one of `vendor` and `assign`. */
  assign?: Assignment;
  scope: ScopeSpec;
  /** Distinguishes retries of the same scope. */
  attemptId: string;
  /** Optional Orca executable; must equal the executable the probe selected, else the launch is refused. */
  launcher?: string;
  deadlineMs: number;
  placement?: Placement;
  /** The Run this dispatch belongs to. When present, load is scoped to this Run. */
  runId?: string;
  /** MCP server ids (1-8, listed in the toon) the scope needs: only a vendor with proven access to every one may run it (see `readMcpAccess`). */
  needs?: readonly string[];
  /** Tests only: replaces `WORKER_ACCESS_PROOF`. The CLI never passes it. */
  workerAccessProof?: Readonly<Record<string, Readonly<WorkerAccessProof>>>;
}
/** Run-log evidence carried by every outcome of a `needs` dispatch; fields are filled as far as the dispatch got. */
export interface McpEvidence {
  servers: string[]; basis?: "worker-proof" | "coordinator"; vendor?: string; checkedAt?: string; homeLabel?: string | null; projectRealpath?: string;
  /** The task's recorded owner no longer qualifies; it is returned anyway (resume never reassigns) and a person decides. */
  ownerUnqualified?: true;
  /** On `mcp-no-access`: the fix ids the access rows name for the needed servers (fixed tokens, never vendor text). */
  fixes?: string[];
}
export interface DispatchOutcome {
  route: Route; reason: string; attemptKey?: string; retryable?: boolean; humanAction?: string; dispatchId?: string; requestId?: string; ownerPid?: number; mcp?: McpEvidence;
}

/** Let Orca finish its own bounded wait before our process kill deadline. */
export const ORCA_TIMEOUT_MARGIN_MS = 5000;
/** How long a post-launch ledger update waits for another coordinator's mutation lock, and how often it retries. */
export const LEDGER_BUSY_WAIT_MS = 3000;
export const LEDGER_BUSY_POLL_MS = 25;
const REQUEST_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const RUN_ID = RUN_ID_PATTERN;
/** Extra pick-and-claim tries after a `load-changed` claim; the last one claims without the load check. */
const LOAD_RETRIES = 3;
const ID = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;
const VALUE = /^[A-Za-z0-9][A-Za-z0-9._:/@-]{0,199}$/;
const PLACEMENT_FLAGS: Readonly<Record<keyof Placement, string>> = Object.freeze({
  worktree: "--worktree", repo: "--repo", name: "--name", baseBranch: "--base-branch", setup: "--setup", model: "--model", effort: "--effort",
});
/** Longest base attempt id that still leaves room for the `-r<n>` retry suffix inside the 64-character id grammar. */
const MAX_BASE_ID = 60;
const MAX_RETRIES = 5;
/** What a live spike proved an Orca worker sees of the coordinator's MCP rows (routing rule 5). */
export interface WorkerAccessProof {
  /** Declared scopes the proof covers. Local and `both` rows never qualify a worker, whatever a proof says. */
  scopes: readonly ("project" | "user")[];
  /** The access.json `homes` label the worker was proven to read its user config from. */
  home: string;
  /** The proof holds only in the coordinator's checkout: a `placement.worktree` voids it. */
  sharedCheckoutOnly: boolean;
}
/** Keyed by Orca vendor id. empty: S0 not run; see decision mcp-routing-sends-a-needs-scope-only-to-proven-access. No worker qualifies until a spike proves one. */
export const WORKER_ACCESS_PROOF: Readonly<Record<string, Readonly<WorkerAccessProof>>> = Object.freeze({}); // empty: S0 not run; see deviations.md
/** Orca vendor id to access.json vendor id. Cursor is never an Orca worker. */
const ACCESS_VENDOR: Readonly<Record<string, string>> = Object.freeze({ claude: "claude-code", codex: "codex", opencode: "opencode" });
const WORKER_SCOPES: readonly string[] = ["project", "user"];
const ACCESS_MAX_AGE_MS = 24 * 60 * 60 * 1000;
/** The fixed brief line of every `needs` dispatch (D5): check before any edit, and report the one exact failure shape. */
export const mcpBriefLine = (needs: readonly string[]): string => `MCP servers needed: ${JSON.stringify(needs)}. Before any edit, confirm their tools are available to you. `
  + `If any is missing, edit nothing and send worker_done with outcome "failed", failureReason "mcp-unavailable", unavailableServers listing the missing ids, and filesModified [].`;
const MCP_REFRESH = "run node ai-framework/scripts/mcp.mts check (it asks the human first), then dispatch again";
let nodeDeps: RuntimeDeps | undefined;
const defaultDeps = (): RuntimeDeps => (nodeDeps ??= createNodeDeps());

function parseJson(text: string | undefined): Record<string, unknown> | undefined {
  if (typeof text !== "string" || text.length > 262144) return undefined;
  try {
    const value: unknown = JSON.parse(text);
    return typeof value === "object" && value !== null && !Array.isArray(value) ? value as Record<string, unknown> : undefined;
  } catch { return undefined; }
}
const obj = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? value as Record<string, unknown> : {};

/** Orca prints its receipt either bare or wrapped in `{ result }`. */
function receiptOf(text: string | undefined): Record<string, unknown> | undefined {
  const parsed = parseJson(text);
  if (!parsed) return undefined;
  return typeof parsed.result === "object" && parsed.result !== null ? obj(parsed.result) : parsed;
}

function requestIdOf(text: string | undefined): string | undefined {
  // Observed in three places (S3, S3b, S3c): a success or a failed-start result carries `result.mutation.requestId` under --full, and a
  // refusal carries `error.data.orchestrationRequestId`. The envelope `id` is a per-call message id and is never read.
  const envelope = parseJson(text) ?? {};
  const candidates = [obj(obj(envelope.result).mutation).requestId, obj(obj(envelope.error).data).orchestrationRequestId];
  return candidates.find((value): value is string => typeof value === "string" && value.length === 36 && REQUEST_ID.test(value));
}

function placementArgs(placement: Placement | undefined): string[] | undefined {
  const args: string[] = [];
  for (const [key, value] of Object.entries(obj(placement))) {
    const flag = Object.hasOwn(PLACEMENT_FLAGS, key) ? PLACEMENT_FLAGS[key as keyof Placement] : undefined;
    if (!flag || typeof value !== "string" || !VALUE.test(value)) return undefined;
    args.push(flag, value);
  }
  return args;
}

function dispatchIdOf(receipt: Record<string, unknown>): string | undefined {
  for (const candidate of [obj(receipt.dispatch).id, obj(receipt.dispatch).dispatchId, receipt.dispatchId, obj(receipt.worker).dispatchId, obj(receipt.projection).dispatchId]) {
    if (typeof candidate === "string" && ID.test(candidate)) return candidate;
  }
  return undefined;
}

/** The only part of a CLI refusal that is reported: a lower-case token, never free text. */
const REFUSAL_CODE = /^[a-z][a-z0-9_]{1,63}$/;
/** A failed stage is reported the same way: a lower-case token of at most 64 characters. */
const STAGE_CODE = /^[a-z][a-z0-9_-]{0,63}$/;
const REVIEW_STATES = ["completed", "settled"];
const COORDINATOR_OWNS = "the coordinator is running this scope itself; finish it with coordinator-done before dispatching it again";
const blockedAssignment = (reason: string, humanAction: string): DispatchOutcome => ({ route: "blocked", reason, humanAction });

const COORDINATOR_SETTLED = "the coordinator already finished this scope (its attempt is settled); it needs no new dispatch. To redo the work, plan it as a new scope id";

/**
 * The recorded owner of a scope without `needs`, and a Run's load: the ledger's `ownsTask` (what `reserve()` refuses as task-owned)
 * plus a settled attempt with a report, whose vendor a re-dispatch keeps. `reserve()` does not count that settled attempt, so a
 * `needs` scope never treats it as an owner (`resolveAssignment`).
 */
export const holds = (record: LedgerRecord): boolean => ownsTask(record) || (record.state === "settled" && record.reportId !== undefined);

/** Live-only predicate for load when no Run id is provided: the ledger's own. */
const live = isLiveAttempt;

/** A task the coordinator finished itself (coordinator-done succeeded) and nothing owns now: never dispatched again, to anyone. */
function coordinatorFinished(attempts: readonly LedgerRecord[]): DispatchOutcome | undefined {
  if (attempts.some(ownsTask)) return undefined;
  const settled = attempts.find((record) => record.runner === "coordinator" && record.state === "settled");
  return settled ? { route: "resume", reason: "task-already-settled", attemptKey: settled.attemptKey, humanAction: COORDINATOR_SETTLED } : undefined;
}

/** Per-vendor load for the given Run scope. Mirrors `holds`: other Runs and no-runId records never count toward a Run. */
export function loadOf(records: readonly LedgerRecord[], runId: string | undefined): Map<string, number> {
  const load = new Map<string, number>();
  for (const record of records) {
    // A coordinator attempt is not a worker: it never adds load to its vendor.
    if (record.runner === "coordinator") continue;
    if (runId !== undefined) {
      if (record.runId !== runId) continue;
      if (!holds(record)) continue;
    } else {
      if (!live(record)) continue;
    }
    load.set(record.vendor, (load.get(record.vendor) ?? 0) + 1);
  }
  return load;
}

export type McpAccessRead = { ok: false; outcome: DispatchOutcome }
  | { ok: true; checkedAt: string; projectRealpath: string; fixes: string[]; qualifies: (vendor: string, basis: "worker-proof" | "coordinator") => boolean; homeOf: (vendor: string) => string | null };

/**
 * Reads the access evidence for a `needs` scope (routing rules 1-5). Ids must be listed in the toon; `access.json` must validate,
 * be at most 24 h old and newer than the toon. A row qualifies only when `connected`, for a vendor the server's toon entry lists.
 * The coordinator qualifies when its stored home label matches the current env; a worker only through a proof entry.
 */
export function readMcpAccess(options: { root: string; needs: readonly string[]; deps: RuntimeDeps; env?: Record<string, string | undefined>; placement?: Placement; workerAccessProof?: Readonly<Record<string, Readonly<WorkerAccessProof>>> }): McpAccessRead {
  const { root, needs, deps } = options;
  const blocked = (reason: string, humanAction: string): McpAccessRead => ({ ok: false, outcome: { route: "blocked", reason, humanAction } });
  if (!validServerIds(needs)) return blocked("mcp-needs-invalid", "needs must list 1 to 8 distinct MCP server ids");
  const unlisted = `list every needed server under integrations.mcp.servers in ${CONFIG_FILE} (node ai-framework/scripts/mcp.mts list)`;
  const registry = readRegistry(root, deps);
  if (registry.status !== "ok") return blocked("mcp-list-unreadable", unlisted);
  const listed = new Map<string, RegistryServer>(registry.servers.map((server) => [server.id, server]));
  if (!needs.every((id) => listed.has(id))) return blocked("mcp-unknown-server", unlisted);
  const read = readGuarded(root, ACCESS_PATH, MAX_ACCESS_BYTES, deps);
  let data: unknown;
  try { data = read.status === "read" ? JSON.parse(read.text) : undefined; } catch { data = undefined; }
  if (!isMcpAccessData(data)) return blocked("mcp-access-unreadable", MCP_REFRESH);
  let listMtime: number;
  let projectRealpath: string;
  try { listMtime = deps.fs.statSync(deps.path.join(root, CONFIG_FILE)).mtimeMs; projectRealpath = deps.fs.realpathSync(root); }
  catch { return blocked("mcp-list-unreadable", unlisted); }
  const checked = Date.parse(data.checkedAt);
  const age = deps.clock.now() - checked;
  // Stale data is no access for anyone, coordinator included.
  if (!(age >= 0 && age <= ACCESS_MAX_AGE_MS)) return blocked("mcp-access-stale", MCP_REFRESH);
  if (checked < listMtime) return blocked("mcp-access-stale", MCP_REFRESH);
  const access = data;
  const env = options.env ?? deps.proc.env;
  const proof = options.workerAccessProof ?? WORKER_ACCESS_PROOF;
  const accessVendorOf = (vendor: string): string | undefined => Object.hasOwn(ACCESS_VENDOR, vendor) ? ACCESS_VENDOR[vendor] : undefined;
  const homeOf = (vendor: string): string | null => { const id = accessVendorOf(vendor); return id && Object.hasOwn(access.homes, id) ? access.homes[id] : null; };
  const qualifies = (vendor: string, basis: "worker-proof" | "coordinator"): boolean => {
    const id = accessVendorOf(vendor);
    if (!id) return false;
    const entry = basis === "worker-proof" && Object.hasOwn(proof, vendor) ? proof[vendor] : undefined;
    if (basis === "coordinator" ? homeOf(vendor) === null || homeOf(vendor) !== homeLabel(id, env, deps)
      : !entry || homeOf(vendor) !== entry.home || (entry.sharedCheckoutOnly && options.placement?.worktree !== undefined)) return false;
    return needs.every((server) => {
      const vendors = (listed.get(server) as RegistryServer).vendors;
      // A row for a vendor outside the server's toon `vendors` list is never read as access.
      if (vendors !== "all" && !vendors.includes(id)) return false;
      const row = access.results.find((candidate) => candidate.server === server && candidate.vendor === id);
      if (!row || row.probe.state !== "connected") return false;
      if (basis === "coordinator") return true;
      return row.declared?.state === "declared" && WORKER_SCOPES.includes(row.declared.scope) && (entry as WorkerAccessProof).scopes.includes(row.declared.scope as "project" | "user");
    });
  };
  const fixes = [...new Set(access.results.flatMap((row) => needs.includes(row.server) && row.fix !== null ? [row.fix] : []))];
  return { ok: true, checkedAt: access.checkedAt, projectRealpath, fixes, qualifies, homeOf };
}

/** Builds the optimistic admission callback for an assignment: the chosen vendor must still have the minimum load. */
function buildAdmit(assign: Assignment, runId: string | undefined, chosenVendor: string, pool: readonly string[], records: readonly LedgerRecord[]): (records: readonly LedgerRecord[]) => boolean {
  const skip = new Set(assign.skip ?? []);
  let implementer: string | undefined;
  if (assign.role === "review") {
    const reviewed = records.filter((record) => record.taskKey === taskKeyOf(assign.reviewOf as string) && REVIEW_STATES.includes(record.state));
    implementer = reviewed.length ? reviewed[reviewed.length - 1].vendor : undefined;
  }
  const eligible = pool.filter((member) => !skip.has(member) && member !== implementer);
  return (currentRecords) => {
    const load = loadOf(currentRecords, runId);
    const chosenLoad = load.get(chosenVendor) ?? 0;
    return eligible.every((member) => (load.get(member) ?? 0) >= chosenLoad);
  };
}

/**
 * Picks the worker for an assignment from the ledger and the policy pools. Pure reads: no claim, no spawn.
 * - A task that already has a live or completed attempt keeps that attempt's vendor (resume never reassigns). For a `needs` scope only an
 *   attempt the ledger says owns the task counts; a coordinator attempt is resumed while claimed and ends the task once settled.
 * - A task whose earlier attempts all failed rotates to the next pool member (pool order, after the last one tried).
 * - Otherwise the least-loaded eligible member wins, with plan position as the tie-break; a reviewer is never the scope's implementer.
 */
export function resolveAssignment(options: { root: string; coordinator: string; scopeId: string; assign: Assignment; runId?: string; deps?: RuntimeDeps; qualified?: (vendor: string) => boolean }): { vendor: string; balanced?: true; ownerUnqualified?: true; attemptKey?: string } | { outcome: DispatchOutcome } {
  const deps = options.deps ?? defaultDeps();
  const { assign, scopeId } = options;
  const shapeOk = obj(assign) === assign && (assign.role === "implementation" || assign.role === "review") && Number.isSafeInteger(assign.planIndex) && assign.planIndex >= 0
    && (assign.skip === undefined || (Array.isArray(assign.skip) && assign.skip.every((member) => typeof member === "string")))
    && (assign.role === "review" ? typeof assign.reviewOf === "string" && ID.test(assign.reviewOf) : assign.reviewOf === undefined);
  if (!shapeOk || !ID.test(scopeId)) return { outcome: { route: "normal", reason: "invalid-assignment" } };
  const policy = policyReport(options.root, options.coordinator, deps) as { pools?: unknown };
  const configured = obj(policy.pools)[assign.role];
  if (!Array.isArray(configured) || !configured.length || !configured.every((member) => typeof member === "string")) return { outcome: { route: "normal", reason: "role-pool-unconfigured" } };
  const listed = createLedger(options.root, deps).list();
  // No ledger directory yet is the first dispatch of the Run: an empty history, not an error. A refused one blocks.
  if (listed.status === "refused") return { outcome: { route: "blocked", reason: "ledger-refused" } };
  if (listed.entries.some(({ result }) => result.status !== "ok")) return { outcome: { route: "blocked", reason: "ledger-corrupt", humanAction: "inspect the unreadable ledger record before dispatching" } };
  const records = listed.entries.flatMap(({ result }) => result.status === "ok" ? [result.record] : [])
    .sort((a, b) => a.createdAt - b.createdAt || (a.attemptKey < b.attemptKey ? -1 : 1));
  const attempts = records.filter((record) => record.taskKey === taskKeyOf(scopeId));
  // A `needs` scope (`qualified` given) has an owner only while the ledger says so: a settled attempt is finished work, not an
  // owner, so its unproven vendor is never returned for a new claim; the filtered pick and the fallback apply instead.
  const owner = attempts.find(ownsTask) ?? (options.qualified ? undefined : attempts.find(holds));
  if (owner?.runner === "coordinator" && ownsTask(owner)) return { outcome: { route: "resume", reason: "task-already-owned", attemptKey: owner.attemptKey, humanAction: COORDINATOR_OWNS } };
  const finished = coordinatorFinished(attempts);
  if (finished) return { outcome: finished };
  if (owner) return options.qualified && !options.qualified(owner.vendor) ? { vendor: owner.vendor, ownerUnqualified: true, attemptKey: owner.attemptKey } : { vendor: owner.vendor };
  // A `needs` scope picks only among members with proven access, before least load and rotation (routing rule 7).
  const pool = options.qualified ? (configured as string[]).filter(options.qualified) : configured as string[];
  // `prepare` turns this stop into the coordinator fallback when the coordinator itself qualifies (rule 8).
  if (!pool.length) return { outcome: blockedAssignment("mcp-no-access", `no ${assign.role} pool member has proven access to every needed MCP server; ${MCP_REFRESH}, or run the scope where access is proven`) };

  const load = loadOf(records, options.runId);
  let implementer: string | undefined;
  if (assign.role === "review") {
    const reviewed = records.filter((record) => record.taskKey === taskKeyOf(assign.reviewOf as string) && REVIEW_STATES.includes(record.state));
    implementer = reviewed.length ? reviewed[reviewed.length - 1].vendor : undefined;
  }
  const failed = attempts.filter((record) => !holds(record) && record.runner !== "coordinator").map((record) => record.vendor);
  const skip = [...(assign.skip ?? []), ...(implementer ? [implementer] : [])];
  const pick = failed.length ? nextMember(pool, failed, skip)
    : assign.role === "review" ? pickReviewer({ pool, planIndex: assign.planIndex, implementer, skip: assign.skip, load })
      : pickImplementer({ pool, planIndex: assign.planIndex, skip: assign.skip, load });
  // `balanced` marks a pick made by load, as opposed to a recorded owner or a clean-failure rotation: only that pick is re-checked at the claim.
  if (pick.ok) return failed.length ? { vendor: pick.vendor } : { vendor: pick.vendor, balanced: true };
  if (pick.reason === "invalid-input") return { outcome: { route: "normal", reason: "invalid-assignment" } };
  if (pick.reason === "review-independence-unavailable") return { outcome: blockedAssignment(pick.reason, "no review pool member differs from the implementer; ask the user to widen the review pool or accept a same-vendor review") };
  if (pick.reason === "implementer-unknown") return { outcome: blockedAssignment(pick.reason, "the scope under review has no completed attempt; dispatch it and collect its report first") };
  return { outcome: blockedAssignment(pick.reason === "exhausted" ? "pool-exhausted" : pick.reason, "every usable pool member has been tried or skipped; a person must decide the next step") };
}

/**
 * Every outcome of a `needs` dispatch carries its evidence (rule 10) and never routes `normal`: the normal workflow would run the
 * scope on whoever happens to be the coordinator, without proven access, so it becomes `blocked` with the same reason.
 */
function needsOutcome(needs: unknown, outcome: DispatchOutcome, evidence?: McpEvidence): DispatchOutcome {
  if (needs === undefined) return outcome;
  const mcp = evidence ?? { servers: validServerIds(needs) ? [...needs] : [] };
  if (outcome.route !== "normal") return { ...outcome, mcp };
  return { ...outcome, route: "blocked", humanAction: outcome.humanAction ?? `this scope needs MCP servers, so it never falls back to the normal workflow; resolve ${outcome.reason} and dispatch again`, mcp };
}

export async function dispatchScope(options: DispatchOptions): Promise<DispatchOutcome> {
  if (options.needs === undefined) return dispatchCore(options, undefined);
  const evidence: McpEvidence = { servers: validServerIds(options.needs) ? [...options.needs] : [] };
  return needsOutcome(options.needs, await dispatchCore(options, evidence), evidence);
}

type AccessPass = { ok: false; outcome: DispatchOutcome } | { ok: true; access: Extract<McpAccessRead, { ok: true }>; qualified: (vendor: string) => boolean };

/**
 * The `needs` part of one `prepare` pass (routing rules 1-6, 9): re-read access (it may have changed since the last pass, H6), reset
 * the pass's evidence, and build the worker filter with the per-server exclusions. A caller-named vendor must qualify itself.
 */
function accessPass(options: DispatchOptions, evidence: McpEvidence, ledger: Ledger, deps: RuntimeDeps): AccessPass {
  const needs = options.needs as readonly string[];
  for (const key of Object.keys(evidence)) if (key !== "servers") delete (evidence as Partial<McpEvidence>)[key as keyof McpEvidence];
  const read = readMcpAccess({ root: options.root, needs, deps, env: options.env, placement: options.placement, workerAccessProof: options.workerAccessProof });
  if (!read.ok) return read;
  Object.assign(evidence, { checkedAt: read.checkedAt, projectRealpath: read.projectRealpath });
  // Rule 6: a worker that reported a needed server unavailable after the last check is out for that server, in every task and Run,
  // until a newer check (a later checkedAt) is fresh evidence again.
  const history = ledger.list().entries.flatMap(({ result }) => result.status === "ok" ? [result.record] : []);
  const checkedMs = Date.parse(read.checkedAt);
  const excluded = (member: string): boolean => history.some((record) => record.vendor === member && record.runner !== "coordinator"
    && record.createdAt > checkedMs && (record.mcpUnavailable ?? []).some((server) => needs.includes(server)));
  const qualified = (member: string): boolean => read.qualifies(member, "worker-proof") && !excluded(member);
  const named = options.vendor;
  if (!options.assign && !qualified(named as string)) {
    // Only a known vendor id is echoed; other caller text is never repeated.
    const who = typeof named === "string" && VENDORS.includes(named) ? named : "the named vendor";
    return { ok: false, outcome: blockedAssignment("mcp-vendor-unqualified", `${who} has no proven access to every needed MCP server; name another vendor or ${MCP_REFRESH}`) };
  }
  return { ok: true, access: read, qualified };
}

/** Rule 8, after the filtered pool came up empty: the coordinator runs the scope on its own proven access, or the dispatch stops with the fixes. */
function noWorkerQualifies(outcome: DispatchOutcome, access: Extract<McpAccessRead, { ok: true }>, coordinator: string, evidence: McpEvidence): { outcome: DispatchOutcome; fallback?: true } {
  if (access.qualifies(coordinator, "coordinator")) {
    Object.assign(evidence, { basis: "coordinator", vendor: coordinator, homeLabel: access.homeOf(coordinator) });
    return { outcome, fallback: true };
  }
  evidence.fixes = access.fixes;
  return { outcome: { ...outcome, humanAction: `${outcome.humanAction}; fix ids: ${access.fixes.join(", ") || "none recorded"}` } };
}

async function dispatchCore(options: DispatchOptions, evidence: McpEvidence | undefined): Promise<DispatchOutcome> {
  const deps = options.deps ?? defaultDeps();
  const { scope, coordinator } = options;
  if (!ID.test(scope?.id ?? "") || !ID.test(options.attemptId ?? "")) return { route: "normal", reason: "invalid-id" };
  if ((options.vendor === undefined) === (options.assign === undefined)) return { route: "normal", reason: "invalid-assignment" };
  if (options.runId !== undefined && !RUN_ID.test(options.runId)) return { route: "normal", reason: "invalid-run-id" };
  const attemptKey = attemptKeyOf(options.attemptId);
  if (!orcaMultiAgentEnabled(options.root, deps, options.env ?? deps.proc.env)) return { route: "normal", reason: "orca-multi-agent-disabled" };
  const flags = placementArgs(options.placement);
  if (!flags) return { route: "normal", reason: "invalid-placement" };
  const ledger = createLedger(options.root, deps);

  const existing = ledger.read(attemptKey);
  if (existing.status === "refused" || existing.status === "corrupt") return { route: "blocked", reason: `ledger-${existing.status}`, attemptKey };
  if (existing.status === "ok") {
    // A gate that previously approved a launch may now refuse (policy disabled, switch off, runtime drifted).
    // Re-check before handing ownership back; otherwise a resume under a forbidden policy exits the CLI as if
    // the worker had been launched, when in fact nothing is happening.
    if (!orcaMultiAgentEnabled(options.root, deps, options.env ?? deps.proc.env)) return { route: "normal", reason: "orca-multi-agent-disabled" };
    const resumeGate = evaluateLaunch({ ...options, vendor: coordinator });
    if (!resumeGate.allowed) return { route: "normal", reason: resumeGate.reason };
    return resumeExisting(ledger, existing.record, attemptKey);
  }

  // Everything up to the claim is side-effect free: unsupported delegation uses the normal workflow.
  const now = options.now ?? (() => deps.clock.perfNowMs());
  if (!(options.deadlineMs - now() >= 1)) return { route: "normal", reason: "time-budget" };
  const gateOptions: LaunchOptions = { ...options, vendor: coordinator };
  const decision = evaluateLaunch(gateOptions);
  if (!decision.allowed) return { route: "normal", reason: decision.reason };
  let vendor = options.vendor as string;
  let agentArg = vendor;
  let admit: ((records: readonly LedgerRecord[]) => boolean) | undefined;
  type Prepared = { ok: true; vendor: string; agentArg: string; admit?: (records: readonly LedgerRecord[]) => boolean }
    | { ok: false; outcome: DispatchOutcome; vendor?: string; balanced?: boolean; fallback?: true };
  // One pass of: pick the worker (a pool pick, or the caller's vendor), build the claim-time load check, resolve the OpenCode agent id,
  // and confirm the worker is configured. Nothing is claimed here.
  const prepare = (skipped: readonly string[]): Prepared => {
    let chosen = options.vendor as string;
    let check: ((records: readonly LedgerRecord[]) => boolean) | undefined;
    let balanced = false;
    const pass = evidence ? accessPass(options, evidence, ledger, deps) : undefined;
    if (pass && !pass.ok) return { ok: false, outcome: pass.outcome };
    const qualified = pass?.qualified;
    if (options.assign) {
      // Resolved after the gate (no side effects before it) and before the claim; a recorded owner wins, so resume never reassigns.
      const assign: Assignment = skipped.length ? { ...options.assign, skip: [...(options.assign.skip ?? []), ...skipped] } : options.assign;
      const resolved = resolveAssignment({ root: options.root, coordinator, scopeId: scope.id, assign, runId: options.runId, deps, ...(qualified ? { qualified } : {}) });
      if ("outcome" in resolved) {
        if (!evidence || !pass?.ok || resolved.outcome.reason !== "mcp-no-access") return { ok: false, outcome: resolved.outcome };
        return { ok: false, ...noWorkerQualifies(resolved.outcome, pass.access, coordinator, evidence) };
      }
      chosen = resolved.vendor;
      // A recorded owner that lost its access is never claimed over and never reassigned: a person inspects that attempt (rule 7).
      if (evidence && resolved.ownerUnqualified) {
        Object.assign(evidence, { vendor: chosen, ownerUnqualified: true });
        return { ok: false, outcome: { route: "resume", reason: "task-already-owned", attemptKey: resolved.attemptKey,
          humanAction: `the recorded owner ${chosen} no longer has proven access to every needed MCP server; inspect the attempt before anything else (it is never reassigned)` } };
      }
      balanced = resolved.balanced === true;
      const poolPolicy = policyReport(options.root, coordinator, deps) as { pools?: unknown };
      const pool = obj(poolPolicy.pools)[assign.role];
      const listed = createLedger(options.root, deps).list();
      // A missing ledger directory is the first dispatch of the Run: an empty history, still re-checked at the claim.
      // A refused or unreadable one leaves the check unset (balancing fails open; reserve still refuses ownership, capacity and overlap).
      if (balanced && (listed.status === "ok" || listed.status === "missing") && Array.isArray(pool)) {
        const records = listed.entries.flatMap(({ result }) => result.status === "ok" ? [result.record] : []);
        // The claim-time check compares against the same filtered pool the pick used (H5).
        check = buildAdmit(assign, options.runId, chosen, (pool as string[]).filter(qualified ?? (() => true)), records);
      }
    }
    if (evidence && pass?.ok) Object.assign(evidence, { basis: "worker-proof", vendor: chosen, homeLabel: pass.access.homeOf(chosen) });
    let agent = chosen;
    // OpenCode launches by its resolved installed agent id (opencode or opencode2), resolved before anything is claimed.
    // launchWorker re-gates with this id, which re-reads the installed list immediately before the spawn.
    if (chosen === "opencode") {
      const env = options.env ?? deps.proc.env;
      const resolvedAgent = resolveOpenCodeAgentId({ env, installedAgents: readInstalledAgents({ root: options.root, executable: decision.executable as string, env, deps, run: options.run }) });
      if (resolvedAgent.error !== undefined) return { ok: false, outcome: { route: "normal", reason: resolvedAgent.error }, vendor: chosen, balanced };
      agent = resolvedAgent.agentId;
      gateOptions.agentId = agent;
    } else if (options.agentId === undefined) {
      delete gateOptions.agentId;
    } else {
      gateOptions.agentId = options.agentId;
    }
    const workers = (policyReport(options.root, coordinator, deps) as { workers?: unknown }).workers;
    if (!Array.isArray(workers) || !workers.includes(chosen)) return { ok: false, outcome: { route: "normal", reason: "worker-not-configured" }, vendor: chosen, balanced };
    return { ok: true, vendor: chosen, agentArg: agent, ...(check ? { admit: check } : {}) };
  };
  // A pool member that cannot launch before any claim (not installed, no agent id) never gains load and would look idle forever, so a
  // load pick that fails this way is skipped and the next least-loaded member is tried. A recorded owner or a rotation is never skipped.
  const prepareSkipping = (skipped: string[]): Prepared => {
    let prepared = prepare(skipped);
    const firstFailure = prepared;
    while (!prepared.ok && prepared.balanced && prepared.vendor !== undefined && !skipped.includes(prepared.vendor)) {
      skipped.push(prepared.vendor);
      prepared = prepare(skipped);
      // Every other member is out too: report the launch failure that started this, not the pool being used up.
      if (!prepared.ok && prepared.vendor === undefined) return firstFailure;
    }
    return prepared;
  };
  // The coordinator's own attempt: it owns the task and counts for path overlap, but takes no worker slot (capacity is not checked).
  const needsField = options.needs !== undefined ? { needs: [...options.needs] } : {};
  const claimForCoordinator = (): DispatchOutcome => {
    if (!validAuthorizedPaths(scope.authorizedPaths)) return { route: "blocked", reason: "authorized-paths-invalid" };
    const claimed = ledger.reserve({ attemptKey, taskKey: taskKeyOf(scope.id), vendor: coordinator, state: "claimed", createdAt: Math.trunc(deps.clock.now()),
      authorizedPaths: [...scope.authorizedPaths], runner: "coordinator", ...(options.runId !== undefined ? { runId: options.runId } : {}), ...needsField }, Number.MAX_SAFE_INTEGER);
    if (claimed.outcome === "claimed") return { route: "coordinator", reason: "mcp-coordinator-fallback", attemptKey, humanAction: `run the scope here, then ${COORDINATOR_OWNS.slice(COORDINATOR_OWNS.indexOf("finish"))}` };
    if (claimed.outcome === "task-owned" || claimed.outcome === "replayed") return { route: "resume", reason: "task-already-owned", attemptKey: claimed.record.attemptKey,
      humanAction: "inspect the existing attempt before dispatching this task again" };
    return { route: "blocked", reason: claimed.outcome === "path-overlap" ? "authorized-paths-overlap" : `ledger-claim-${claimed.outcome}`, attemptKey };
  };
  if (!options.assign) {
    // A caller-named vendor never relaunches work the coordinator finished itself (the pool path checks this in resolveAssignment).
    const listed = ledger.list();
    const finished = coordinatorFinished(listed.entries.flatMap(({ result }) => result.status === "ok" && result.record.taskKey === taskKeyOf(scope.id) ? [result.record] : []));
    if (finished) return finished;
  }
  const skipped: string[] = [];
  const first = prepareSkipping(skipped);
  if (!first.ok) return first.fallback ? claimForCoordinator() : first.outcome;
  vendor = first.vendor;
  agentArg = first.agentArg;
  admit = first.admit;
  if (!validAuthorizedPaths(scope.authorizedPaths)) return { route: "normal", reason: "authorized-paths-invalid" };
  const brief = workerBrief({ ...scope, ownership: [...(Array.isArray(scope.ownership) ? scope.ownership : [scope.ownership]),
    `Authorized paths (exact files or directory prefixes): ${JSON.stringify(scope.authorizedPaths)}`],
  ...(evidence ? { constraints: [...(Array.isArray(scope.constraints) ? scope.constraints : [scope.constraints]), mcpBriefLine(options.needs as readonly string[])] } : {}) });
  if (!brief.ok) return { route: "normal", reason: brief.reason };
  if (options.launcher !== undefined && options.launcher !== decision.executable) return { route: "normal", reason: "launcher-refused" };

  // Task ownership, capacity and claim are one shared filesystem transaction across coordinator processes.
  const taskKey = taskKeyOf(scope.id);
  const maxWorkers = (policyReport(options.root, coordinator, deps) as { maxConcurrentWorkers?: unknown }).maxConcurrentWorkers;
  const cap = typeof maxWorkers === "number" ? maxWorkers : 0;
  const claimBase: LedgerRecord = { attemptKey, taskKey, vendor, state: "claimed", createdAt: Math.trunc(deps.clock.now()),
    authorizedPaths: [...scope.authorizedPaths], ...(options.runId !== undefined ? { runId: options.runId } : {}), ...needsField };
  let claim = ledger.reserve(claimBase, cap, admit);
  // A competing claim changed the load between the pick and the claim: pick again from the new ledger and check again.
  // The last try claims without the check, so a busy Run cannot loop; reserve still refuses ownership, capacity and overlap.
  for (let retry = 0; claim.outcome === "load-changed"; retry++) {
    if (!options.assign) return { route: "blocked", reason: "ledger-claim-load-changed", attemptKey };
    const again = prepareSkipping(skipped);
    if (!again.ok) return again.fallback ? claimForCoordinator() : again.outcome;
    vendor = again.vendor;
    agentArg = again.agentArg;
    claim = ledger.reserve({ ...claimBase, vendor }, cap, retry < LOAD_RETRIES - 1 ? again.admit : undefined);
  }
  if (claim.outcome === "replayed") return resumeExisting(ledger, claim.record, attemptKey);
  if (claim.outcome === "task-owned") return { route: "resume", reason: "task-already-owned", attemptKey: claim.record.attemptKey,
    humanAction: "inspect the existing attempt before dispatching this task again" };
  if (claim.outcome === "at-capacity") return { route: "normal", reason: "max-concurrent-workers" };
  if (claim.outcome === "path-overlap") return { route: "normal", reason: "authorized-paths-overlap" };
  if (claim.outcome !== "claimed") return { route: "blocked", reason: `ledger-claim-${claim.outcome}`, attemptKey,
    ...(claim.outcome === "busy" ? { humanAction: "inspect .project/metrics/orca-ledger/.mutation-lock and its owner; retry only after the active mutation finishes, or reconcile a crashed owner before removing its lock" } : {}) };

  const args = ["orchestration", "worker-start", "--spec", brief.brief, "--agent", agentArg, ...flags, "--json", "--full"];
  // Use the actual kill timeout computed after launchWorker's final gate, so time spent probing
  // cannot consume the margin. Below Orca's 1000 ms minimum, retain only our existing kill bound.
  const launchDeps: RuntimeDeps = { ...deps, child: { ...deps.child, run: (command, launchArgs, spawnOptions) => {
    const timeoutMs = Math.floor((spawnOptions?.timeoutMs ?? 0) - ORCA_TIMEOUT_MARGIN_MS);
    return deps.child.run(command, Number.isSafeInteger(timeoutMs) && timeoutMs >= 1000 ? [...launchArgs, "--timeout-ms", String(timeoutMs)] : launchArgs, spawnOptions);
  } } };
  const launch = await launchWorker({ ...gateOptions, deps: launchDeps, command: options.launcher, args, workerContext: false });
  // Another coordinator may hold the ledger's mutation lock for a moment (its own reserve); wait a bounded time rather than
  // report a running worker as an unrecorded one. The wait is not cut by the dispatch deadline: that budget decides whether to
  // start a worker, and once one runs, recording it matters more than finishing early. A lock that never frees still ends here.
  const recorded = async (patch: Parameters<Ledger["update"]>[1]): Promise<boolean> => {
    const until = deps.clock.monotonicMs() + LEDGER_BUSY_WAIT_MS;
    for (;;) {
      const status = ledger.update(attemptKey, patch).status;
      if (status !== "busy" || deps.clock.monotonicMs() >= until) return status === "ok";
      await deps.clock.sleep(LEDGER_BUSY_POLL_MS);
    }
  };
  const requestId = requestIdOf(launch.stdout) ?? requestIdOf(launch.stderr);
  const requestIdentity = requestId ? { requestId } : {};
  const requestAction = requestId ? `; inspect the request with orca orchestration request-show --request ${requestId}` : "";
  if ([launch.stdout, launch.stderr].some((text) => obj(receiptOf(text)?.mutation).replayed === true)) {
    await recorded({ state: "unknown-liveness", ...requestIdentity });
    return { route: "blocked", reason: "launch-replayed", attemptKey, ...requestIdentity,
      humanAction: `inspect the existing worker before dispatching this task again${requestAction}` };
  }

  if (launch.launched) {
    const dispatchId = dispatchIdOf(receiptOf(launch.stdout) ?? {});
    if (!dispatchId) {
      // The worker started but cannot be matched to its report: keep ownership and tell a person.
      await recorded({ state: "unknown-liveness", ...requestIdentity });
      return { route: "resume", reason: "launched-without-dispatch-id", attemptKey, ...requestIdentity, humanAction: "find the worker with worker-list and record its dispatch id" };
    }
    if (!await recorded({ state: "launched", dispatchId, ...requestIdentity })) return { route: "blocked", reason: "ledger-update-failed", attemptKey, dispatchId, ...requestIdentity, humanAction: "a worker is running; repair the ledger record before anything else" };
    return { route: "launched", reason: "launched", attemptKey, dispatchId, ...requestIdentity };
  }
  if (launch.reason === "launch-cleanup-unconfirmed") {
    await recorded({ state: "unknown-liveness", ...(launch.ownerPid ? { processOwnerPid: launch.ownerPid } : {}) });
    return { route: "blocked", reason: launch.reason, attemptKey, ...(launch.ownerPid ? { ownerPid: launch.ownerPid } : {}),
      humanAction: "inspect and reconcile the local process owner and its descendants before retrying or clearing its ledger ownership" };
  }
  // A timeout, overflow or signal exit means a worker may exist: ownership is preserved and the attempt is inspected, never repeated.
  const killed = launch.reason === "launch-failed" && (Boolean(launch.signal) || launch.status === null || launch.status === undefined);
  if (launch.reason === "launch-timeout" || launch.reason === "launch-output-limit" || killed) {
    await recorded({ state: "unknown-liveness", ...requestIdentity });
    return { route: "resume", reason: launch.reason, attemptKey, ...requestIdentity, humanAction: `inspect the Run with worker-list before any retry${requestAction}` };
  }
  if (launch.reason !== "launch-failed") {
    // The gate refused after the claim (version drift, deadline, launcher): nothing was spawned.
    await recorded({ state: "failed" });
    return { route: "normal", reason: launch.reason, attemptKey };
  }
  // Orca prints the failure receipt on stdout; read stderr too so a receipt on either stream is honoured.
  const receipts = [receiptOf(launch.stdout), receiptOf(launch.stderr)].filter((value): value is Record<string, unknown> => value !== undefined);
  const residual = receipts.some((receipt) => Array.isArray(receipt.residualResources) && receipt.residualResources.length > 0);
  const named = receipts.map((receipt) => receipt.failedStage).find((stage): stage is string => typeof stage === "string");
  // The stage is reported only as a plain token; any other text from the receipt is never echoed.
  const failedStage = named !== undefined && STAGE_CODE.test(named) ? named : undefined;
  // A failed stage of ANY type (an object, a number, a list) is still a failed stage: it is never positive proof of a clean failure.
  const staged = receipts.some((receipt) => receipt.failedStage !== undefined && receipt.failedStage !== null);
  if (residual || staged) {
    // A failed stage/residual receipt does not prove that every writer exited. Keep both the task and capacity.
    await recorded({ state: "unknown-liveness", ...requestIdentity });
    return { route: "blocked", reason: failedStage ? `launch-failed:${failedStage}` : residual ? "launch-failed:residual" : "launch-failed:unproven", attemptKey, ...requestIdentity,
      humanAction: `a person must resolve the blocker (trust prompt, port, funds) and clean residual resources; no automatic retry${requestAction}` };
  }
  // Positive proof of a clean failure is an explicit, empty residualResources list. Anything else (no receipt, junk,
  // a bare object, a non-list) means a worker or its resources may exist: keep ownership and have a person inspect.
  const proven = receipts.some((receipt) => Array.isArray(receipt.residualResources) && receipt.residualResources.length === 0);
  if (!proven) {
    await recorded({ state: "unknown-liveness", ...requestIdentity });
    // A structured CLI refusal ({ ok: false, error: { code } }) says why Orca stopped but does not prove that nothing was created, so
    // ownership stays unknown. Only a strict token is reported; the message and any other text from the receipt are never echoed.
    const code = receipts.map((receipt) => obj(receipt.error).code).find((value): value is string => typeof value === "string" && REFUSAL_CODE.test(value));
    if (code) return { route: "blocked", reason: `launch-failed:refused:${code}`, attemptKey, ...requestIdentity,
      humanAction: `Orca refused the start with code ${code}; that does not prove nothing was created, so ownership is kept. Inspect the Run with worker-list before dispatching this task again${requestAction}` };
    return { route: "blocked", reason: "launch-failed:unproven", attemptKey, ...requestIdentity, humanAction: `inspect the Run with worker-list before dispatching this task again${requestAction}` };
  }
  await recorded({ state: "failed", ...requestIdentity });
  return { route: "blocked", reason: "launch-failed", attemptKey, retryable: true, ...requestIdentity };
}

function resumeExisting(ledger: Ledger, record: LedgerRecord, attemptKey: string): DispatchOutcome {
  // Only a claimed coordinator attempt is still running here; a settled or failed one is finished and says so.
  if (record.runner === "coordinator") return ownsTask(record) ? { route: "resume", reason: "attempt-already-owned", attemptKey, humanAction: COORDINATOR_OWNS }
    : { route: "resume", reason: "attempt-already-finished", attemptKey,
      humanAction: record.state === "settled" ? COORDINATOR_SETTLED : "the coordinator's own attempt failed; dispatch the scope again under a new attempt id" };
  // A claim with no launch recorded may have crashed between the claim and the spawn: unknown, so inspect, never relaunch.
  if (record.state === "claimed") ledger.update(attemptKey, { state: "unknown-liveness" });
  return { route: "resume", reason: "attempt-already-owned", attemptKey, ...(record.dispatchId ? { dispatchId: record.dispatchId } : {}), ...(record.requestId ? { requestId: record.requestId } : {}) };
}

/** Bounded retries across attempts: only a retryable outcome repeats, never past min(caller, policy, 5) or the deadline. */
export async function dispatchWithRetries(options: Omit<DispatchOptions, "attemptId"> & { maxRetries: number; baseAttemptId: string }): Promise<DispatchOutcome> {
  const deps = options.deps ?? defaultDeps();
  const now = options.now ?? (() => deps.clock.perfNowMs());
  const early = (reason: string): DispatchOutcome => needsOutcome(options.needs, { route: "normal", reason });
  if (!orcaMultiAgentEnabled(options.root, deps, options.env ?? deps.proc.env)) return early("orca-multi-agent-disabled");
  if (!ID.test(options.baseAttemptId ?? "") || options.baseAttemptId.length > MAX_BASE_ID) return early("invalid-id");
  let policy: { maxRetriesPerTask?: unknown };
  try { policy = policyReport(options.root, options.coordinator, deps) as { maxRetriesPerTask?: unknown }; }
  catch { return early("invalid-vendor"); }
  const ceiling = typeof policy.maxRetriesPerTask === "number" ? policy.maxRetriesPerTask : 0;
  const requested = Number.isFinite(options.maxRetries) ? Math.max(0, Math.trunc(options.maxRetries)) : 0;
  const retries = Math.min(requested, ceiling, MAX_RETRIES);
  let outcome: DispatchOutcome = { route: "normal", reason: "no-attempt" };
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (!(options.deadlineMs - now() >= 1)) return early("time-budget");
    outcome = await dispatchScope({ ...options, attemptId: attempt === 0 ? options.baseAttemptId : `${options.baseAttemptId}-r${attempt}` });
    if (!outcome.retryable) return outcome;
  }
  return { ...outcome, retryable: false, reason: `${outcome.reason}:retries-exhausted` };
}

export interface MailMessage { id?: unknown; type?: unknown; subject?: unknown; body?: unknown; payload?: unknown }
export interface ReportOutcome { accepted: boolean; reason: string; state?: string; replayed?: boolean; summary?: string; filesModified?: string[]; mcpUnavailable?: string[] }

const SAFE_PATH = /^(?!\/)(?!.*(?:^|\/)\.\.(?:\/|$))[A-Za-z0-9._@/-]{1,200}$/;
const PROTECTED_SEGMENT = /(?:^|\/)(?:\.git|\.project)(?:\/|$)/;

function plainText(value: unknown, limit: number): string {
  let out = "";
  const text = typeof value === "string" ? value.slice(0, limit * 4) : "";
  for (let index = 0; index < text.length && out.length < limit; index++) {
    const code = text.charCodeAt(index);
    const hidden = code < 32 || (code >= 127 && code <= 159) || (code >= 0x200b && code <= 0x200f) || (code >= 0x2028 && code <= 0x202e) || (code >= 0x2060 && code <= 0x2064) || (code >= 0x2066 && code <= 0x2069) || code === 0x00ad || code === 0x061c || code === 0xfeff;
    out += hidden ? " " : text[index];
  }
  return out;
}

function parseReportPayload(value: unknown): Record<string, unknown> | undefined {
  if (typeof value === "string") return parseJson(value);
  if (typeof value !== "object" || value === null) return undefined;
  try {
    if (Array.isArray(value)) return undefined;
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) return undefined;
    return parseJson(JSON.stringify(value));
  } catch { return undefined; }
}

/** Accepts one worker_done for the attempt, or explains why not. Never throws; no other message type completes anything. */
export function collectReport(options: { root: string; attemptKey: string; message: MailMessage; deps?: RuntimeDeps }): ReportOutcome {
  const deps = options.deps ?? defaultDeps();
  const message = obj(options.message);
  if (message.type !== "worker_done") return { accepted: false, reason: "not-a-completion" };
  if (typeof message.id !== "string" || !ID.test(message.id)) return { accepted: false, reason: "invalid-message-id" };
  const payload = parseReportPayload(message.payload);
  if (!payload) return { accepted: false, reason: "invalid-payload" };
  const { dispatchId, taskId, outcome } = payload;
  if (typeof dispatchId !== "string" || !ID.test(dispatchId) || typeof taskId !== "string" || !ID.test(taskId)) return { accepted: false, reason: "invalid-payload" };
  if (outcome !== "succeeded" && outcome !== "failed") return { accepted: false, reason: "invalid-outcome" };
  const files = Array.isArray(payload.filesModified) ? payload.filesModified : [];
  if (files.length > 200 || files.some((file) => typeof file !== "string" || !SAFE_PATH.test(file) || PROTECTED_SEGMENT.test(file))) return { accepted: false, reason: "invalid-files" };

  const ledger = createLedger(options.root, deps);
  const read = ledger.read(options.attemptKey);
  if (read.status !== "ok") return { accepted: false, reason: `ledger-${read.status}` };
  const record = read.record;
  if (record.dispatchId !== dispatchId) return { accepted: false, reason: "dispatch-mismatch" };
  const data = { summary: plainText(message.body, 500), filesModified: files as string[] };
  const want = outcome === "succeeded" ? "completed" : "failed";
  // D5/H1: only the exact shape frees the servers' vendor for exclusion: an explicit empty files list is the proof nothing was edited.
  // The failure reason is matched, never echoed.
  // Only servers this attempt was dispatched to need count: a worker cannot exclude its vendor for other servers.
  const needs = record.needs;
  const unavailable = want === "failed" && payload.failureReason === "mcp-unavailable" && Array.isArray(payload.filesModified)
    && payload.filesModified.length === 0 && validServerIds(payload.unavailableServers) && needs !== undefined
    && payload.unavailableServers.every((server) => needs.includes(server)) ? [...payload.unavailableServers] : undefined;

  if (record.state === "completed") {
    if (want !== "completed") return { accepted: false, reason: "outcome-conflict" };
    if (record.reportId !== message.id) return { accepted: false, reason: "duplicate-report-different-message" };
    return { accepted: true, reason: "replayed", state: record.state, replayed: true, ...data };
  }
  if (record.state === "failed") {
    if (want !== "failed") return { accepted: false, reason: "outcome-conflict" };
    // The original failure report is not stored, so a replay confirms the state but carries none of the new message's data.
    return { accepted: true, reason: "replayed", state: record.state, replayed: true };
  }
  if (record.state === "settled") {
    if (want === "completed" && record.reportId === message.id) return { accepted: true, reason: "replayed", state: record.state, replayed: true, ...data };
    return { accepted: false, reason: "already-settled" };
  }
  const update = ledger.update(options.attemptKey, want === "completed" ? { state: "completed", reportId: message.id }
    : { state: "failed", ...(unavailable ? { mcpUnavailable: unavailable } : {}) });
  if (update.status !== "ok") return { accepted: false, reason: `ledger-${update.status}` };
  // Verify the write survived: a concurrent writer could have replaced the record after our rename.
  const after = ledger.read(options.attemptKey);
  if (after.status !== "ok" || after.record.state !== want || (want === "completed" && after.record.reportId !== message.id)) return { accepted: false, reason: "lost-update" };
  return { accepted: true, reason: "accepted", state: update.record.state, ...data, ...(unavailable ? { mcpUnavailable: unavailable } : {}) };
}

/**
 * Ends the coordinator's own attempt (route `coordinator`): `succeeded` settles it with a coordinator report id, `failed` fails it.
 * Refuses a worker attempt, a missing record, and one that is no longer `claimed` (already settled or failed).
 */
export function finishCoordinatorAttempt(options: { root: string; attemptKey: string; outcome: "succeeded" | "failed"; deps?: RuntimeDeps }): { accepted: boolean; reason: string; state?: string } {
  const deps = options.deps ?? defaultDeps();
  if (options.outcome !== "succeeded" && options.outcome !== "failed") return { accepted: false, reason: "invalid-outcome" };
  const ledger = createLedger(options.root, deps);
  const read = ledger.read(options.attemptKey);
  if (read.status !== "ok") return { accepted: false, reason: `ledger-${read.status}` };
  if (read.record.runner !== "coordinator") return { accepted: false, reason: "not-a-coordinator-attempt" };
  if (read.record.state !== "claimed") return { accepted: false, reason: "already-finished", state: read.record.state };
  const update = ledger.update(options.attemptKey, options.outcome === "succeeded" ? { state: "settled", reportId: `coordinator-${Math.trunc(deps.clock.now())}` } : { state: "failed" });
  if (update.status !== "ok") return { accepted: false, reason: `ledger-${update.status}` };
  return { accepted: true, reason: "finished", state: update.record.state };
}

export interface WorkerRow { projection?: { liveness?: { verdict?: unknown }; stage?: { dispatch?: unknown } } }
export interface LivenessAction { action: "keep" | "inspect-and-preserve" | "reassign-allowed"; reason: string }

/** Only positive proof of exit plus a settled dispatch allows reassignment; absence of evidence preserves ownership. */
export function classifyLiveness(row: WorkerRow | undefined): LivenessAction {
  const projection = obj(obj(row).projection);
  const verdict = obj(projection.liveness).verdict;
  const stage = obj(projection.stage).dispatch;
  if (verdict === "live") return { action: "keep", reason: "live" };
  if (verdict === "exited" && (stage === "failed" || stage === "completed")) return { action: "reassign-allowed", reason: "exited-and-settled" };
  return { action: "inspect-and-preserve", reason: typeof verdict === "string" ? verdict : "no-evidence" };
}

/**
 * Marks launched attempts unknown-liveness when the runtime version changed after launch (never relaunches).
 * The caller detects the version change (for example a failed `evaluateLaunch` with `runtime-version-unsupported`).
 */
export function markUnknownLiveness(options: { root: string; deps?: RuntimeDeps; attemptKeys: readonly string[] }): string[] {
  const ledger = createLedger(options.root, options.deps ?? defaultDeps());
  const marked: string[] = [];
  for (const key of options.attemptKeys) {
    const read = ledger.read(key);
    if (read.status === "ok" && read.record.state === "launched" && ledger.update(key, { state: "unknown-liveness" }).status === "ok") marked.push(key);
  }
  return marked;
}
