import { nextMember, pickImplementer, pickReviewer } from "./orca-assign.mts";
import { RUN_ID_PATTERN, attemptKeyOf, createLedger, taskKeyOf, validAuthorizedPaths } from "./orca-ledger.mts";
import type { Ledger, LedgerRecord } from "./orca-ledger.mts";
import { evaluateLaunch, launchWorker, readInstalledAgents, workerBrief } from "./orca-launch-gate.mts";
import type { BriefSpec, LaunchOptions } from "./orca-launch-gate.mts";
import { report as policyReport, resolveOpenCodeAgentId } from "./orca-policy.mts";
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

export type Route = "normal" | "launched" | "resume" | "blocked";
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
}
export interface DispatchOutcome {
  route: Route; reason: string; attemptKey?: string; retryable?: boolean; humanAction?: string; dispatchId?: string; requestId?: string; ownerPid?: number;
}

/** Let Orca finish its own bounded wait before our process kill deadline. */
export const ORCA_TIMEOUT_MARGIN_MS = 5000;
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
const blockedAssignment = (reason: string, humanAction: string): DispatchOutcome => ({ route: "blocked", reason, humanAction });

const OWNING_STATES = ["claimed", "launched", "unknown-liveness", "completed"] as const;
const LIVE_STATES = ["claimed", "launched", "unknown-liveness"] as const;

/** Ownership predicate used by both `reserve()` (task-owned) and `resolveAssignment` (recorded owner). */
function holds(record: LedgerRecord): boolean {
  return record.processOwnerPid !== undefined
    || OWNING_STATES.includes(record.state as typeof OWNING_STATES[number])
    || (record.state === "settled" && record.reportId !== undefined);
}

/** Live-only predicate for load when no Run id is provided. */
function live(record: LedgerRecord): boolean {
  return record.processOwnerPid !== undefined
    || LIVE_STATES.includes(record.state as typeof LIVE_STATES[number]);
}

/** Per-vendor load for the given Run scope. Mirrors `holds`: other Runs and no-runId records never count toward a Run. */
export function loadOf(records: readonly LedgerRecord[], runId: string | undefined): Map<string, number> {
  const load = new Map<string, number>();
  for (const record of records) {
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
 * - A task that already has a live or completed attempt keeps that attempt's vendor (resume never reassigns).
 * - A task whose earlier attempts all failed rotates to the next pool member (pool order, after the last one tried).
 * - Otherwise the least-loaded eligible member wins, with plan position as the tie-break; a reviewer is never the scope's implementer.
 */
export function resolveAssignment(options: { root: string; coordinator: string; scopeId: string; assign: Assignment; runId?: string; deps?: RuntimeDeps }): { vendor: string; balanced?: true } | { outcome: DispatchOutcome } {
  const deps = options.deps ?? defaultDeps();
  const { assign, scopeId } = options;
  const shapeOk = obj(assign) === assign && (assign.role === "implementation" || assign.role === "review") && Number.isSafeInteger(assign.planIndex) && assign.planIndex >= 0
    && (assign.skip === undefined || (Array.isArray(assign.skip) && assign.skip.every((member) => typeof member === "string")))
    && (assign.role === "review" ? typeof assign.reviewOf === "string" && ID.test(assign.reviewOf) : assign.reviewOf === undefined);
  if (!shapeOk || !ID.test(scopeId)) return { outcome: { route: "normal", reason: "invalid-assignment" } };
  const policy = policyReport(options.root, options.coordinator, deps) as { pools?: unknown };
  const pool = obj(policy.pools)[assign.role];
  if (!Array.isArray(pool) || !pool.length || !pool.every((member) => typeof member === "string")) return { outcome: { route: "normal", reason: "role-pool-unconfigured" } };
  const listed = createLedger(options.root, deps).list();
  // No ledger directory yet is the first dispatch of the Run: an empty history, not an error. A refused one blocks.
  if (listed.status === "refused") return { outcome: { route: "blocked", reason: "ledger-refused" } };
  if (listed.entries.some(({ result }) => result.status !== "ok")) return { outcome: { route: "blocked", reason: "ledger-corrupt", humanAction: "inspect the unreadable ledger record before dispatching" } };
  const records = listed.entries.flatMap(({ result }) => result.status === "ok" ? [result.record] : [])
    .sort((a, b) => a.createdAt - b.createdAt || (a.attemptKey < b.attemptKey ? -1 : 1));
  const attempts = records.filter((record) => record.taskKey === taskKeyOf(scopeId));
  const owner = attempts.find(holds);
  if (owner) return { vendor: owner.vendor };

  const load = loadOf(records, options.runId);
  let implementer: string | undefined;
  if (assign.role === "review") {
    const reviewed = records.filter((record) => record.taskKey === taskKeyOf(assign.reviewOf as string) && REVIEW_STATES.includes(record.state));
    implementer = reviewed.length ? reviewed[reviewed.length - 1].vendor : undefined;
  }
  const failed = attempts.filter((record) => !holds(record)).map((record) => record.vendor);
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

export async function dispatchScope(options: DispatchOptions): Promise<DispatchOutcome> {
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
    | { ok: false; outcome: DispatchOutcome; vendor?: string; balanced?: boolean };
  // One pass of: pick the worker (a pool pick, or the caller's vendor), build the claim-time load check, resolve the OpenCode agent id,
  // and confirm the worker is configured. Nothing is claimed here.
  const prepare = (skipped: readonly string[]): Prepared => {
    let chosen = options.vendor as string;
    let check: ((records: readonly LedgerRecord[]) => boolean) | undefined;
    let balanced = false;
    if (options.assign) {
      // Resolved after the gate (no side effects before it) and before the claim; a recorded owner wins, so resume never reassigns.
      const assign: Assignment = skipped.length ? { ...options.assign, skip: [...(options.assign.skip ?? []), ...skipped] } : options.assign;
      const resolved = resolveAssignment({ root: options.root, coordinator, scopeId: scope.id, assign, runId: options.runId, deps });
      if ("outcome" in resolved) return { ok: false, outcome: resolved.outcome };
      chosen = resolved.vendor;
      balanced = resolved.balanced === true;
      const poolPolicy = policyReport(options.root, coordinator, deps) as { pools?: unknown };
      const pool = obj(poolPolicy.pools)[assign.role];
      const listed = createLedger(options.root, deps).list();
      // A missing ledger directory is the first dispatch of the Run: an empty history, still re-checked at the claim.
      // A refused or unreadable one leaves the check unset (balancing fails open; reserve still refuses ownership, capacity and overlap).
      if (balanced && (listed.status === "ok" || listed.status === "missing") && Array.isArray(pool)) {
        const records = listed.entries.flatMap(({ result }) => result.status === "ok" ? [result.record] : []);
        check = buildAdmit(assign, options.runId, chosen, pool as string[], records);
      }
    }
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
  const skipped: string[] = [];
  const first = prepareSkipping(skipped);
  if (!first.ok) return first.outcome;
  vendor = first.vendor;
  agentArg = first.agentArg;
  admit = first.admit;
  if (!validAuthorizedPaths(scope.authorizedPaths)) return { route: "normal", reason: "authorized-paths-invalid" };
  const brief = workerBrief({ ...scope, ownership: [...(Array.isArray(scope.ownership) ? scope.ownership : [scope.ownership]),
    `Authorized paths (exact files or directory prefixes): ${JSON.stringify(scope.authorizedPaths)}`] });
  if (!brief.ok) return { route: "normal", reason: brief.reason };
  if (options.launcher !== undefined && options.launcher !== decision.executable) return { route: "normal", reason: "launcher-refused" };

  // Task ownership, capacity and claim are one shared filesystem transaction across coordinator processes.
  const taskKey = taskKeyOf(scope.id);
  const maxWorkers = (policyReport(options.root, coordinator, deps) as { maxConcurrentWorkers?: unknown }).maxConcurrentWorkers;
  const cap = typeof maxWorkers === "number" ? maxWorkers : 0;
  const claimBase: LedgerRecord = { attemptKey, taskKey, vendor, state: "claimed", createdAt: Math.trunc(deps.clock.now()),
    authorizedPaths: [...scope.authorizedPaths], ...(options.runId !== undefined ? { runId: options.runId } : {}) };
  let claim = ledger.reserve(claimBase, cap, admit);
  // A competing claim changed the load between the pick and the claim: pick again from the new ledger and check again.
  // The last try claims without the check, so a busy Run cannot loop; reserve still refuses ownership, capacity and overlap.
  for (let retry = 0; claim.outcome === "load-changed"; retry++) {
    if (!options.assign) return { route: "blocked", reason: "ledger-claim-load-changed", attemptKey };
    const again = prepareSkipping(skipped);
    if (!again.ok) return again.outcome;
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
  const recorded = (patch: Parameters<Ledger["update"]>[1]): boolean => ledger.update(attemptKey, patch).status === "ok";
  const requestId = requestIdOf(launch.stdout) ?? requestIdOf(launch.stderr);
  const requestIdentity = requestId ? { requestId } : {};
  const requestAction = requestId ? `; inspect the request with orca orchestration request-show --request ${requestId}` : "";
  if ([launch.stdout, launch.stderr].some((text) => obj(receiptOf(text)?.mutation).replayed === true)) {
    recorded({ state: "unknown-liveness", ...requestIdentity });
    return { route: "blocked", reason: "launch-replayed", attemptKey, ...requestIdentity,
      humanAction: `inspect the existing worker before dispatching this task again${requestAction}` };
  }

  if (launch.launched) {
    const dispatchId = dispatchIdOf(receiptOf(launch.stdout) ?? {});
    if (!dispatchId) {
      // The worker started but cannot be matched to its report: keep ownership and tell a person.
      recorded({ state: "unknown-liveness", ...requestIdentity });
      return { route: "resume", reason: "launched-without-dispatch-id", attemptKey, ...requestIdentity, humanAction: "find the worker with worker-list and record its dispatch id" };
    }
    if (!recorded({ state: "launched", dispatchId, ...requestIdentity })) return { route: "blocked", reason: "ledger-update-failed", attemptKey, dispatchId, ...requestIdentity, humanAction: "a worker is running; repair the ledger record before anything else" };
    return { route: "launched", reason: "launched", attemptKey, dispatchId, ...requestIdentity };
  }
  if (launch.reason === "launch-cleanup-unconfirmed") {
    recorded({ state: "unknown-liveness", ...(launch.ownerPid ? { processOwnerPid: launch.ownerPid } : {}) });
    return { route: "blocked", reason: launch.reason, attemptKey, ...(launch.ownerPid ? { ownerPid: launch.ownerPid } : {}),
      humanAction: "inspect and reconcile the local process owner and its descendants before retrying or clearing its ledger ownership" };
  }
  // A timeout, overflow or signal exit means a worker may exist: ownership is preserved and the attempt is inspected, never repeated.
  const killed = launch.reason === "launch-failed" && (Boolean(launch.signal) || launch.status === null || launch.status === undefined);
  if (launch.reason === "launch-timeout" || launch.reason === "launch-output-limit" || killed) {
    recorded({ state: "unknown-liveness", ...requestIdentity });
    return { route: "resume", reason: launch.reason, attemptKey, ...requestIdentity, humanAction: `inspect the Run with worker-list before any retry${requestAction}` };
  }
  if (launch.reason !== "launch-failed") {
    // The gate refused after the claim (version drift, deadline, launcher): nothing was spawned.
    recorded({ state: "failed" });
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
    recorded({ state: "unknown-liveness", ...requestIdentity });
    return { route: "blocked", reason: failedStage ? `launch-failed:${failedStage}` : residual ? "launch-failed:residual" : "launch-failed:unproven", attemptKey, ...requestIdentity,
      humanAction: `a person must resolve the blocker (trust prompt, port, funds) and clean residual resources; no automatic retry${requestAction}` };
  }
  // Positive proof of a clean failure is an explicit, empty residualResources list. Anything else (no receipt, junk,
  // a bare object, a non-list) means a worker or its resources may exist: keep ownership and have a person inspect.
  const proven = receipts.some((receipt) => Array.isArray(receipt.residualResources) && receipt.residualResources.length === 0);
  if (!proven) {
    recorded({ state: "unknown-liveness", ...requestIdentity });
    // A structured CLI refusal ({ ok: false, error: { code } }) says why Orca stopped but does not prove that nothing was created, so
    // ownership stays unknown. Only a strict token is reported; the message and any other text from the receipt are never echoed.
    const code = receipts.map((receipt) => obj(receipt.error).code).find((value): value is string => typeof value === "string" && REFUSAL_CODE.test(value));
    if (code) return { route: "blocked", reason: `launch-failed:refused:${code}`, attemptKey, ...requestIdentity,
      humanAction: `Orca refused the start with code ${code}; that does not prove nothing was created, so ownership is kept. Inspect the Run with worker-list before dispatching this task again${requestAction}` };
    return { route: "blocked", reason: "launch-failed:unproven", attemptKey, ...requestIdentity, humanAction: `inspect the Run with worker-list before dispatching this task again${requestAction}` };
  }
  recorded({ state: "failed", ...requestIdentity });
  return { route: "blocked", reason: "launch-failed", attemptKey, retryable: true, ...requestIdentity };
}

function resumeExisting(ledger: Ledger, record: LedgerRecord, attemptKey: string): DispatchOutcome {
  // A claim with no launch recorded may have crashed between the claim and the spawn: unknown, so inspect, never relaunch.
  if (record.state === "claimed") ledger.update(attemptKey, { state: "unknown-liveness" });
  return { route: "resume", reason: "attempt-already-owned", attemptKey, ...(record.dispatchId ? { dispatchId: record.dispatchId } : {}), ...(record.requestId ? { requestId: record.requestId } : {}) };
}

/** Bounded retries across attempts: only a retryable outcome repeats, never past min(caller, policy, 5) or the deadline. */
export async function dispatchWithRetries(options: Omit<DispatchOptions, "attemptId"> & { maxRetries: number; baseAttemptId: string }): Promise<DispatchOutcome> {
  const deps = options.deps ?? defaultDeps();
  const now = options.now ?? (() => deps.clock.perfNowMs());
  if (!orcaMultiAgentEnabled(options.root, deps, options.env ?? deps.proc.env)) return { route: "normal", reason: "orca-multi-agent-disabled" };
  if (!ID.test(options.baseAttemptId ?? "") || options.baseAttemptId.length > MAX_BASE_ID) return { route: "normal", reason: "invalid-id" };
  let policy: { maxRetriesPerTask?: unknown };
  try { policy = policyReport(options.root, options.coordinator, deps) as { maxRetriesPerTask?: unknown }; }
  catch { return { route: "normal", reason: "invalid-vendor" }; }
  const ceiling = typeof policy.maxRetriesPerTask === "number" ? policy.maxRetriesPerTask : 0;
  const requested = Number.isFinite(options.maxRetries) ? Math.max(0, Math.trunc(options.maxRetries)) : 0;
  const retries = Math.min(requested, ceiling, MAX_RETRIES);
  let outcome: DispatchOutcome = { route: "normal", reason: "no-attempt" };
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (!(options.deadlineMs - now() >= 1)) return { route: "normal", reason: "time-budget" };
    outcome = await dispatchScope({ ...options, attemptId: attempt === 0 ? options.baseAttemptId : `${options.baseAttemptId}-r${attempt}` });
    if (!outcome.retryable) return outcome;
  }
  return { ...outcome, retryable: false, reason: `${outcome.reason}:retries-exhausted` };
}

export interface MailMessage { id?: unknown; type?: unknown; subject?: unknown; body?: unknown; payload?: unknown }
export interface ReportOutcome { accepted: boolean; reason: string; state?: string; replayed?: boolean; summary?: string; filesModified?: string[] }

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
  const update = ledger.update(options.attemptKey, want === "completed" ? { state: "completed", reportId: message.id } : { state: "failed" });
  if (update.status !== "ok") return { accepted: false, reason: `ledger-${update.status}` };
  // Verify the write survived: a concurrent writer could have replaced the record after our rename.
  const after = ledger.read(options.attemptKey);
  if (after.status !== "ok" || after.record.state !== want || (want === "completed" && after.record.reportId !== message.id)) return { accepted: false, reason: "lost-update" };
  return { accepted: true, reason: "accepted", state: update.record.state, ...data };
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
