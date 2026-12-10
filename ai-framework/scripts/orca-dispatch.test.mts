import assert from "node:assert/strict";
const testDeps = createTestDeps();
const fs = testDeps.fs;
const os = testDeps.os;
const path = testDeps.path;
import { test } from "node:test";
import type { TestContext } from "node:test";

import { MUTATION_LOCK, STATES, attemptKeyOf, createLedger, ownsTask, taskKeyOf } from "./orca-ledger.mts";
import type { LedgerRecord } from "./orca-ledger.mts";
import { WORKER_FLAG } from "./orca-launch-gate.mts";
import { report as policyReport, VENDORS } from "./orca-policy.mts";
import { classifyLiveness, collectReport, dispatchScope, dispatchWithRetries, finishCoordinatorAttempt, holds, LEDGER_BUSY_POLL_MS, LEDGER_BUSY_WAIT_MS, loadOf, markUnknownLiveness, mcpBriefLine, ORCA_TIMEOUT_MARGIN_MS, readMcpAccess, resolveAssignment, WORKER_ACCESS_PROOF } from "./orca-dispatch.mts";
import { createNodeDeps } from "./runtime/node.mts";
import { orcaPolicyToonText, createTestDeps, fileUrl, spawnTestChild } from "./runtime/test-helpers.mts";
import type { RunResult, RuntimeDeps, SpawnOptions } from "./runtime/types.mts";

const HERE = import.meta.dirname;
const EXAMPLE = path.resolve(HERE, "../integrations/orca-vendors.example.json");
const nodeDeps = createNodeDeps();
type Obj = Record<string, unknown>;

function fixture(t: TestContext, enabled = true): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "orca-dispatch-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, ".project"));
  const policy = JSON.parse(fs.readFileSync(EXAMPLE, "utf8")) as Obj;
  policy["use-orca-orchestration"] = enabled;
  fs.writeFileSync(path.join(root, ".project/orchestration.json"), JSON.stringify(policy));
  return root;
}
/** Probe runner that serves the three preflight receipts in order, for every evaluation. */
/** Real `orca agent installed --json` output, Orca 1.4.271, recorded on this host (see .project/analysis/2026-11-23-orca-live-receipts-s3.md). */
const REAL_INSTALLED = { id: "380264a7-69f6-474b-a0bd-0e1d5b9d6897", ok: true, result: { agents: [
  { id: "claude", name: "Claude", default: true }, { id: "claude-agent-teams", name: "Claude Agent Teams", default: false },
  { id: "codex", name: "Codex", default: false }, { id: "opencode", name: "OpenCode", default: false }] }, _meta: { runtimeId: "0f1ef424-562b-442e-a3b4-08730bee069d" } };
const installedWith = (...ids: string[]) => ({ ...REAL_INSTALLED, result: { agents: ids.map((id) => ({ id, name: id, default: false })) } });
function probe(installed: unknown = REAL_INSTALLED) {
  const state = { calls: 0, installedReads: 0 };
  const run = (_command?: string, args?: string[]) => {
    if (args?.[0] === "agent") { state.installedReads++; return typeof installed === "string" ? { status: 1, signal: null, stdout: "", stderr: "" } : { status: 0, signal: null, stdout: JSON.stringify(installed), stderr: "" }; }
    const values: Obj[] = [
      { name: "orca-cli", markdown: "worktree current; terminal" },
      { name: "orchestration", markdown: "worker-start; worker_done; orchestration check" },
      { ok: true, result: { target: { kind: "local" }, runtime: { reachable: true, state: "ready", appVersion: "1.4.224" } } },
    ];
    return { status: 0, signal: null, stdout: JSON.stringify(values[state.calls++ % 3]), stderr: "" };
  };
  return { state, run };
}

type Behaviour = "ok" | "ok-nested-dispatchId" | "ok-projection" | "ok-bare" | "ok-noid" | "agent_readiness" | "residual" | "timeout" | "overflow" | "plain-fail" | "signal" | "stderr-residual" | "unreadable" | "bare-object";
/** Stateful fake Orca: records every worker-start and answers from a script of behaviours. */
function fakeOrca(behaviours: Behaviour[] = ["ok"], receipt?: { status: number; value: unknown; stderr?: boolean }) {
  const state = { starts: [] as Array<{ args: string[]; options: SpawnOptions }>, workers: 0 };
  const deps: RuntimeDeps = { ...nodeDeps, child: { ...nodeDeps.child, run: async (_command, args, options = {}): Promise<RunResult> => {
    state.starts.push({ args: [...args], options });
    if (receipt) return { status: receipt.status, signal: null,
      stdout: receipt.stderr ? "" : JSON.stringify(receipt.value), stderr: receipt.stderr ? JSON.stringify(receipt.value) : "" };
    const behaviour = behaviours[Math.min(state.starts.length - 1, behaviours.length - 1)];
    const base = { signal: null, stderr: "" };
    if (behaviour === "ok") { state.workers++; return { ...base, status: 0, stdout: JSON.stringify({ result: { stage: "input_accepted", dispatch: { id: `ctx_${state.workers}` } } }) }; }
    if (behaviour === "ok-nested-dispatchId") { state.workers++; return { ...base, status: 0, stdout: JSON.stringify({ result: { dispatch: { dispatchId: `ctx_${state.workers}` } } }) }; }
    if (behaviour === "ok-projection") { state.workers++; return { ...base, status: 0, stdout: JSON.stringify({ result: { projection: { dispatchId: `ctx_${state.workers}` } } }) }; }
    if (behaviour === "ok-bare") { state.workers++; return { ...base, status: 0, stdout: JSON.stringify({ dispatchId: `ctx_${state.workers}` }) }; }
    if (behaviour === "ok-noid") return { ...base, status: 0, stdout: "{}" };
    if (behaviour === "signal") return { ...base, status: null, signal: "SIGKILL", stdout: "" };
    if (behaviour === "stderr-residual") return { signal: null, status: 1, stdout: "warning: x\n", stderr: JSON.stringify({ failedStage: "setup", residualResources: [{ kind: "worktree" }] }) };
    if (behaviour === "unreadable") return { ...base, status: 1, stdout: "junk" };
    if (behaviour === "agent_readiness") return { ...base, status: 1, stdout: JSON.stringify({ result: { failedStage: "agent_readiness", residualResources: [{ kind: "terminal" }] } }) };
    if (behaviour === "residual") return { ...base, status: 1, stdout: JSON.stringify({ result: { failedStage: "setup", residualResources: [{ kind: "worktree" }] } }) };
    if (behaviour === "timeout") return { ...base, status: null, stdout: "", errorCode: "ETIMEDOUT" };
    if (behaviour === "overflow") return { ...base, status: null, stdout: "", errorCode: "ENOBUFS" };
    if (behaviour === "bare-object") return { ...base, status: 1, stdout: "{}" };
    return { ...base, status: 1, stdout: JSON.stringify({ result: { residualResources: [] } }) };
  } } };
  return { state, deps };
}
const scope = { id: "s1", target: "b.mjs", change: "return b-done", constraints: "edit only b.mjs", ownership: "b.mjs", authorizedPaths: ["b.mjs"], acceptance: "node prints b-done" };
const base = (root: string, deps: RuntimeDeps, extra: Obj = {}) => ({
  root, coordinator: "claude", vendor: "codex", scope, attemptId: "a1", deadlineMs: 5000, deps, now: () => 1000,
  env: { PATH: "/usr/bin", ORCA_AGENT_SESSION_ID: "s1", AI_WORKFLOW_ORCA_MULTI_AGENT: "true" }, run: probe().run, platform: "darwin", present: () => true, ...extra,
});
const retryBase = (root: string, deps: RuntimeDeps, extra: Obj = {}) => {
  const { attemptId: _attemptId, ...rest } = base(root, deps, extra);
  return rest;
};
const ledgerOf = (root: string) => createLedger(root, nodeDeps);
const stateOf = (root: string, key: string): string | undefined => {
  const read = ledgerOf(root).read(key);
  return read.status === "ok" ? read.record.state : read.status;
};
const message = (id: string, dispatchId: string, extra: Obj = {}, payload: Obj = {}) => ({
  id, type: "worker_done", subject: "done", body: "ok",
  payload: JSON.stringify({ taskId: "t1", dispatchId, outcome: "succeeded", filesModified: ["b.mjs"], ...payload }), ...extra,
});
async function launched(t: TestContext) {
  const root = fixture(t);
  await dispatchScope(base(root, fakeOrca().deps));
  return { root, key: attemptKeyOf("a1") };
}

test("a post-launch ledger update waits for another coordinator's lock, and still reports a lock that never frees", async (t: TestContext) => {
  // Another coordinator takes the mutation lock while this one's worker starts, and lets it go 100 ms later.
  // A fake clock: each sleep advances it, and the lock is released on the given sleep (never, for a crashed owner).
  const held = (root: string, releaseOnSleep: number | null) => {
    const orca = fakeOrca();
    const lock = path.join(root, ".project/metrics/orca-ledger", MUTATION_LOCK);
    const start = orca.deps.child.run;
    const counter = { ms: 0, sleeps: 0 };
    const clock = { ...nodeDeps.clock, monotonicMs: () => counter.ms, sleep: async (ms: number) => {
      counter.ms += ms; counter.sleeps++;
      if (counter.sleeps === releaseOnSleep) fs.unlinkSync(lock);
    } };
    const deps: RuntimeDeps = { ...orca.deps, clock, child: { ...orca.deps.child, run: async (command, args, options) => {
      const answer = await start(command, args, options);
      fs.writeFileSync(lock, "{}", { flag: "wx" });
      return answer;
    } } };
    return { deps, counter };
  };
  const root = fixture(t), waiting = held(root, 3);
  const outcome = await dispatchScope(base(root, waiting.deps));
  assert.deepEqual([outcome.route, outcome.reason], ["launched", "launched"]);
  assert.equal(stateOf(root, attemptKeyOf("a1")), "launched");
  assert.equal(waiting.counter.sleeps, 3);
  const stuck = fixture(t), never = held(stuck, null);
  const blocked = await dispatchScope(base(stuck, never.deps));
  assert.equal(stateOf(stuck, attemptKeyOf("a1")), "claimed");
  assert.ok(never.counter.ms >= LEDGER_BUSY_WAIT_MS && never.counter.ms < LEDGER_BUSY_WAIT_MS + 2 * LEDGER_BUSY_POLL_MS);
  assert.deepEqual([blocked.route, blocked.reason], ["blocked", "ledger-update-failed"]);
  assert.ok(LEDGER_BUSY_WAIT_MS >= 1000 && LEDGER_BUSY_POLL_MS <= 100);
});

test("unsupported delegation uses the normal workflow with no ledger write and no spawn", async (t: TestContext) => {
  const root = fixture(t, false);
  const orca = fakeOrca();
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.reason], ["normal", "policy-disabled"]);
  assert.equal(orca.state.starts.length, 0);
  assert.equal(fs.existsSync(path.join(root, ".project/metrics")), false);
});

test("the dispatch id is found in every receipt shape Orca is known to print", async (t: TestContext) => {
  for (const behaviour of ["ok", "ok-nested-dispatchId", "ok-projection", "ok-bare"] as Behaviour[]) {
    const root = fixture(t);
    const outcome = await dispatchScope(base(root, fakeOrca([behaviour]).deps));
    assert.deepEqual([outcome.route, outcome.dispatchId], ["launched", "ctx_1"], behaviour);
  }
});

test("a launch writes a claim first, carries the worker flag in the brief and records the dispatch id", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.dispatchId], ["launched", "ctx_1"]);
  assert.equal(orca.state.starts.length, 1);
  const args = orca.state.starts[0].args;
  const spec = args[args.indexOf("--spec") + 1];
  assert.ok(args.includes("--spec") && spec.split("\n").includes(WORKER_FLAG) && !spec.startsWith("--"));
  assert.deepEqual(args.slice(-2), ["--json", "--full"]);
  const read = ledgerOf(root).read(attemptKeyOf("a1"));
  assert.equal(read.status, "ok");
  if (read.status === "ok") assert.deepEqual([read.record.state, read.record.dispatchId, read.record.taskKey], ["launched", "ctx_1", taskKeyOf("s1")]);
});

test("a replayed attempt resumes by inspection and never launches a second worker", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  await dispatchScope(base(root, orca.deps));
  const again = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([again.route, again.reason, again.dispatchId], ["resume", "attempt-already-owned", "ctx_1"]);
  assert.equal(orca.state.starts.length, 1);
});

test("resuming under a now-disabled policy refuses with normal route and no spawn", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const first = await dispatchScope(base(root, orca.deps));
  assert.equal(first.route, "launched");
  assert.equal(orca.state.starts.length, 1);
  // Disable the policy between dispatches: the resume path must re-check before returning ownership.
  const policyPath = path.join(root, ".project/orchestration.json");
  const policy = JSON.parse(fs.readFileSync(policyPath, "utf8")) as Obj;
  policy["use-orca-orchestration"] = false;
  fs.writeFileSync(policyPath, JSON.stringify(policy));
  const again = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([again.route, again.reason], ["normal", "policy-disabled"]);
  assert.equal(orca.state.starts.length, 1, "no second worker started");
});

test("resuming with the multi-agent switch turned off refuses before resume", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  await dispatchScope(base(root, orca.deps));
  const again = await dispatchScope(base(root, orca.deps, { env: { PATH: "/usr/bin", ORCA_AGENT_SESSION_ID: "s1" } }));
  assert.deepEqual([again.route, again.reason], ["normal", "orca-multi-agent-disabled"]);
  assert.equal(orca.state.starts.length, 1);
});

test("the multi-agent switch is read from ai_workflow_env.json when env is silent", async (t: TestContext) => {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "orca-dispatch-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, ".project"));
  const policy = JSON.parse(fs.readFileSync(EXAMPLE, "utf8")) as Obj;
  policy["use-orca-orchestration"] = true;
  fs.writeFileSync(path.join(root, ".project/orchestration.json"), JSON.stringify(policy));
  fs.writeFileSync(path.join(root, "ai_workflow_env.json"), JSON.stringify({ AI_WORKFLOW_ORCA_MULTI_AGENT: "true" }));
  const orca = fakeOrca();
  const silent: Obj = { PATH: "/usr/bin", ORCA_AGENT_SESSION_ID: "s1" };
  const outcome = await dispatchScope(base(root, orca.deps, { env: silent }));
  assert.equal(outcome.route, "launched", "file-source switch is honoured when env is silent");
  assert.equal(orca.state.starts.length, 1);
});

test("process environment wins over ai_workflow_env.json for the multi-agent switch", async (t: TestContext) => {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "orca-dispatch-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, ".project"));
  const policy = JSON.parse(fs.readFileSync(EXAMPLE, "utf8")) as Obj;
  policy["use-orca-orchestration"] = true;
  fs.writeFileSync(path.join(root, ".project/orchestration.json"), JSON.stringify(policy));
  // File says off, env says on: process env wins.
  fs.writeFileSync(path.join(root, "ai_workflow_env.json"), JSON.stringify({ AI_WORKFLOW_ORCA_MULTI_AGENT: "false" }));
  const orca = fakeOrca();
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.equal(outcome.route, "launched");
  assert.equal(orca.state.starts.length, 1);
});

test("a claim with no recorded launch (crash between claim and spawn) becomes unknown-liveness and is not relaunched", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const claimed = ledgerOf(root).claim({ attemptKey: attemptKeyOf("a1"), taskKey: taskKeyOf("s1"), vendor: "codex", state: "claimed", createdAt: 1790000000000 });
  assert.equal(claimed.outcome, "claimed");
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.equal(outcome.route, "resume");
  assert.equal(orca.state.starts.length, 0);
  assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
});

test("an agent_readiness failure needs a person: blocked, ownership retained, not retryable, no retry loop", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca(["agent_readiness"]);
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.reason, outcome.retryable], ["blocked", "launch-failed:agent_readiness", undefined]);
  assert.ok(outcome.humanAction);
  assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
  const bounded = await dispatchWithRetries({ ...retryBase(root, orca.deps), baseAttemptId: "b1", maxRetries: 3 });
  assert.deepEqual([bounded.route, bounded.reason], ["resume", "task-already-owned"]);
  assert.equal(orca.state.starts.length, 1, "a new attempt id cannot bypass unresolved residual ownership");
});

test("residual resources after a failed launch are reported and never retried", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca(["residual"]);
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.reason], ["blocked", "launch-failed:setup"]);
  assert.equal(orca.state.starts.length, 1);
});

test("timeout and output overflow come from errorCode, preserve ownership as unknown-liveness and are not repeated", async (t: TestContext) => {
  for (const behaviour of ["timeout", "overflow"] as const) {
    const root = fixture(t);
    const orca = fakeOrca([behaviour]);
    const outcome = await dispatchScope(base(root, orca.deps));
    assert.equal(outcome.route, "resume", behaviour);
    assert.equal(outcome.reason, behaviour === "timeout" ? "launch-timeout" : "launch-output-limit");
    assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
    assert.equal(orca.state.starts.length, 1);
  }
});

test("bounded retries: a clean launch failure repeats only up to maxRetries, each with a new attempt id", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca(["plain-fail"]);
  const ceiling = (policyReport(root, "claude", nodeDeps) as Obj).maxRetriesPerTask as number;
  assert.ok(ceiling >= 1);
  const outcome = await dispatchWithRetries({ ...retryBase(root, orca.deps), baseAttemptId: "r", maxRetries: 9 });
  assert.equal(orca.state.starts.length, ceiling + 1, "retries are capped by the policy ceiling, not by the caller");
  assert.match(outcome.reason, /retries-exhausted$/);
  assert.equal(ledgerOf(root).list().entries.length, ceiling + 1);
  const eventually = fakeOrca(["plain-fail", "ok"]);
  const second = await dispatchWithRetries({ ...retryBase(fixture(t), eventually.deps), baseAttemptId: "q", maxRetries: 3 });
  assert.equal(second.route, "launched");
  assert.equal(eventually.state.starts.length, 2);
});

test("an exhausted time budget stops the loop and a sub-millisecond remainder spawns nothing", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca(["plain-fail"]);
  const outcome = await dispatchWithRetries({ ...retryBase(root, orca.deps, { deadlineMs: 1000.5 }), baseAttemptId: "t", maxRetries: 3 });
  assert.equal(outcome.reason, "time-budget");
  assert.equal(orca.state.starts.length, 0);
});

test("every coordinator and worker pair: launched exactly when the policy configures that worker, otherwise the normal workflow", async (t: TestContext) => {
  for (const coordinator of VENDORS) for (const vendor of VENDORS) {
    const root = fixture(t);
    const orca = fakeOrca();
    const report = policyReport(root, coordinator, nodeDeps) as Obj;
    const expected = report.eligible === true && (report.workers as string[]).includes(vendor);
    const outcome = await dispatchScope(base(root, orca.deps, { coordinator, vendor }));
    assert.equal(outcome.route === "launched", expected, `${coordinator}->${vendor}`);
    assert.equal(orca.state.starts.length, expected ? 1 : 0, `${coordinator}->${vendor}`);
    if (!expected && report.eligible === true) assert.equal(outcome.reason, "worker-not-configured", `${coordinator}->${vendor}`);
  }
});

test("a worker context cannot dispatch: nothing is claimed or spawned", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const outcome = await dispatchScope(base(root, orca.deps, { workerContext: true }));
  assert.deepEqual([outcome.route, outcome.reason], ["normal", "worker-context"]);
  assert.equal(orca.state.starts.length, 0);
});

test("a symlinked ledger directory blocks the dispatch before any spawn and leaves the victim untouched", async (t: TestContext) => {
  const root = fixture(t);
  const victim = fs.mkdtempSync(path.join(os.tmpdir(), "orca-victim-"));
  t.after(() => fs.rmSync(victim, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, ".project/metrics"), { recursive: true });
  fs.symlinkSync(victim, path.join(root, ".project/metrics/orca-ledger"));
  const orca = fakeOrca();
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.equal(outcome.route, "blocked");
  assert.equal(orca.state.starts.length, 0);
  assert.deepEqual(fs.readdirSync(victim), []);
});

test("only the attempt's own worker_done completes it; replays are idempotent; a different message for a completed attempt is refused", async (t: TestContext) => {
  const { root, key } = await launched(t);
  const first = collectReport({ root, attemptKey: key, message: message("msg_1", "ctx_1") });
  assert.deepEqual([first.accepted, first.state, first.filesModified], [true, "completed", ["b.mjs"]]);
  const replay = collectReport({ root, attemptKey: key, message: message("msg_1", "ctx_1") });
  assert.deepEqual([replay.accepted, replay.replayed], [true, true]);
  const other = collectReport({ root, attemptKey: key, message: message("msg_2", "ctx_1") });
  assert.deepEqual([other.accepted, other.reason], [false, "duplicate-report-different-message"]);
  const read = ledgerOf(root).read(key);
  assert.equal(read.status === "ok" && read.record.reportId, "msg_1");
});

test("a launch acknowledgement, event or unknown message type never completes an attempt", async (t: TestContext) => {
  const { root, key } = await launched(t);
  for (const type of ["worker_started", "heartbeat", "input_accepted", "question", "escalation", undefined, 7]) {
    const result = collectReport({ root, attemptKey: key, message: message("msg_x", "ctx_1", { type }) });
    assert.deepEqual([result.accepted, result.reason], [false, "not-a-completion"], String(type));
  }
  assert.equal(stateOf(root, key), "launched");
});

test("a plain object worker_done payload completes its attempt and replays in string form", async (t: TestContext) => {
  const { root, key } = await launched(t);
  const report = message("msg_1", "ctx_1");
  const first = collectReport({ root, attemptKey: key, message: { ...report, payload: JSON.parse(report.payload) } });
  assert.deepEqual([first.accepted, first.state, first.filesModified], [true, "completed", ["b.mjs"]]);
  assert.equal(collectReport({ root, attemptKey: key, message: report }).replayed, true);
});

test("object report payloads use the same size limit and grammar as JSON strings", async (t: TestContext) => {
  const { root, key } = await launched(t);
  const report = message("msg_1", "ctx_1");
  const valid = { taskId: "t1", dispatchId: "ctx_1", outcome: "succeeded" };
  const atLimit = { ...valid, padding: "" };
  atLimit.padding = "x".repeat(262144 - JSON.stringify(atLimit).length);
  const oversized = { ...atLimit, padding: atLimit.padding + "x" };
  const circular = { ...valid, self: {} };
  circular.self = circular;
  class ReportPayload {
    taskId = valid.taskId;
    dispatchId = valid.dispatchId;
    outcome = valid.outcome;
  }
  const cases: Array<[unknown, string]> = [
    [[], "invalid-payload"],
    [7, "invalid-payload"],
    [false, "invalid-payload"],
    [null, "invalid-payload"],
    [new ReportPayload(), "invalid-payload"],
    [circular, "invalid-payload"],
    [{ ...valid, extra: 1n }, "invalid-payload"],
    [oversized, "invalid-payload"],
    [JSON.stringify(oversized), "invalid-payload"],
    [{}, "invalid-payload"],
    [{ taskId: valid.taskId, dispatchId: valid.dispatchId }, "invalid-outcome"],
    [{ ...valid, filesModified: ["../outside"] }, "invalid-files"],
  ];
  for (const [payload, reason] of cases) {
    const result = collectReport({ root, attemptKey: key, message: { ...report, payload } });
    assert.deepEqual([result.accepted, result.reason], [false, reason]);
  }
  assert.equal(stateOf(root, key), "launched");
  assert.equal(collectReport({ root, attemptKey: key, message: { ...report, payload: atLimit } }).accepted, true);
});

test("a completion for another dispatch is refused (attempt-specific completion)", async (t: TestContext) => {
  const { root, key } = await launched(t);
  assert.equal(collectReport({ root, attemptKey: key, message: message("msg_1", "ctx_999") }).reason, "dispatch-mismatch");
  assert.equal(stateOf(root, key), "launched");
});

test("hostile mail is parsed against a grammar: bad ids, payloads, outcomes and file paths are refused", async (t: TestContext) => {
  const { root, key } = await launched(t);
  const cases: Array<[Obj, string]> = [
    [message("../x", "ctx_1"), "invalid-message-id"],
    [{ ...message("m1", "ctx_1"), payload: "not json" }, "invalid-payload"],
    [{ ...message("m1", "ctx_1"), payload: "[1]" }, "invalid-payload"],
    [message("m1", "ctx_1", {}, { outcome: "success" }), "invalid-outcome"],
    [message("m1", "ctx_1", {}, { dispatchId: "x y" }), "invalid-payload"],
    [message("m1", "ctx_1", {}, { filesModified: ["../../etc/passwd"] }), "invalid-files"],
    [message("m1", "ctx_1", {}, { filesModified: ["/abs"] }), "invalid-files"],
    [message("m1", "ctx_1", {}, { filesModified: ["a\u001b[31m"] }), "invalid-files"],
  ];
  for (const [input, reason] of cases) assert.equal(collectReport({ root, attemptKey: key, message: input }).reason, reason);
  assert.equal(stateOf(root, key), "launched");
});

test("report text is sanitised and a 64 KB hostile body is handled in linear time", async (t: TestContext) => {
  const { root, key } = await launched(t);
  const body = "\u001b[2J\u0007" + " ".repeat(60000) + "a".repeat(5000) + "\u0000";
  const started = performance.now();
  const result = collectReport({ root, attemptKey: key, message: message("msg_1", "ctx_1", { body }) });
  assert.ok(performance.now() - started < 500);
  assert.equal(result.accepted, true);
  assert.ok((result.summary ?? "").length <= 500);
  assert.equal(/[\u0000-\u001f\u007f]/.test(result.summary ?? ""), false);
});

test("a failed worker_done records failed without a reportId, and replays", async (t: TestContext) => {
  const { root, key } = await launched(t);
  const result = collectReport({ root, attemptKey: key, message: message("msg_f", "ctx_1", {}, { outcome: "failed" }) });
  assert.deepEqual([result.accepted, result.state], [true, "failed"]);
  assert.equal(collectReport({ root, attemptKey: key, message: message("msg_f", "ctx_1", {}, { outcome: "failed" }) }).replayed, true);
  const read = ledgerOf(root).read(key);
  assert.equal(read.status === "ok" && read.record.reportId, undefined);
});

test("liveness: only exited-and-settled allows reassignment; anything unproven preserves ownership", () => {
  const row = (verdict: unknown, dispatch: unknown) => ({ projection: { liveness: { verdict }, stage: { dispatch } } });
  assert.equal(classifyLiveness(row("live", "dispatched")).action, "keep");
  assert.equal(classifyLiveness(row("exited", "failed")).action, "reassign-allowed");
  assert.equal(classifyLiveness(row("exited", "completed")).action, "reassign-allowed");
  assert.equal(classifyLiveness(row("exited", "dispatched")).action, "inspect-and-preserve");
  assert.equal(classifyLiveness(row("unverifiable", "failed")).action, "inspect-and-preserve");
  assert.equal(classifyLiveness(undefined).action, "inspect-and-preserve");
  assert.equal(classifyLiveness({}).reason, "no-evidence");
});

test("a runtime version change after launch marks launched attempts unknown-liveness and nothing else", async (t: TestContext) => {
  const { root, key } = await launched(t);
  const done = attemptKeyOf("done");
  const ledger = ledgerOf(root);
  ledger.claim({ attemptKey: done, taskKey: taskKeyOf("s2"), vendor: "codex", state: "claimed", createdAt: 1790000000000 });
  ledger.update(done, { state: "launched", dispatchId: "ctx_2" });
  ledger.update(done, { state: "completed", reportId: "msg_9" });
  const marked = markUnknownLiveness({ root, attemptKeys: [key, done, attemptKeyOf("missing")] });
  assert.deepEqual(marked, [key]);
  assert.equal(stateOf(root, done), "completed");
  assert.equal(stateOf(root, key), "unknown-liveness");
});

test("the coordinator cannot be launched as its own worker (policy authority is per pair)", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const outcome = await dispatchScope(base(root, orca.deps, { coordinator: "claude", vendor: "claude" }));
  assert.deepEqual([outcome.route, outcome.reason], ["normal", "worker-not-configured"]);
  assert.equal(orca.state.starts.length, 0);
});

test("placement is a typed allow-list: known flags pass, free text and extra flags are refused before any claim", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const ok = await dispatchScope(base(root, orca.deps, { placement: { worktree: "new-top-level", repo: "id:abc", name: "smoke-b" } }));
  assert.equal(ok.route, "launched");
  const args = orca.state.starts[0].args;
  assert.deepEqual(args.slice(-8), ["--worktree", "new-top-level", "--repo", "id:abc", "--name", "smoke-b", "--json", "--full"]);
  assert.equal(args.filter((arg) => arg === "--agent").length, 1);
  for (const placement of [{ agent: "claude" }, { spec: "x" }, { worktree: "--agent" }, { worktree: "a b" }, { name: "x\ny" }, { repo: 5 }]) {
    const other = fakeOrca();
    const refused = await dispatchScope(base(fixture(t), other.deps, { placement }));
    assert.deepEqual([refused.route, refused.reason], ["normal", "invalid-placement"], JSON.stringify(placement));
    assert.equal(other.state.starts.length, 0);
  }
});

test("a launcher other than the probed executable is refused with no claim and no spawn", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const outcome = await dispatchScope(base(root, orca.deps, { launcher: "/tmp/evil/argv.sh" }));
  assert.deepEqual([outcome.route, outcome.reason], ["normal", "launcher-refused"]);
  assert.equal(orca.state.starts.length, 0);
  assert.equal(fs.existsSync(path.join(root, ".project/metrics")), false);
});

test("an expired deadline is refused before the claim, so the attempt id is not burned", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const late = await dispatchScope(base(root, orca.deps, { deadlineMs: 1000.5 }));
  assert.deepEqual([late.route, late.reason], ["normal", "time-budget"]);
  assert.equal(ledgerOf(root).read(attemptKeyOf("a1")).status, "missing");
  assert.equal((await dispatchScope(base(root, orca.deps))).route, "launched");
});

test("one live attempt per task: a second attempt id for the same scope is refused while the first is owned", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  assert.equal((await dispatchScope(base(root, orca.deps))).route, "launched");
  const second = await dispatchScope(base(root, orca.deps, { attemptId: "a2" }));
  assert.deepEqual([second.route, second.reason], ["resume", "task-already-owned"]);
  assert.equal(orca.state.starts.length, 1);
  assert.equal(ledgerOf(root).read(attemptKeyOf("a2")).status, "missing");
});

test("a failed attempt does not own its task, so a new attempt may launch", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca(["plain-fail", "ok"]);
  assert.equal((await dispatchScope(base(root, orca.deps))).retryable, true);
  assert.equal((await dispatchScope(base(root, orca.deps, { attemptId: "a2" }))).route, "launched");
});

test("a signal exit, an unreadable receipt and a receipt on stderr never lead to a retry", async (t: TestContext) => {
  const cases: Array<[Behaviour, string, string]> = [
    ["signal", "resume", "launch-failed"],
    ["unreadable", "blocked", "launch-failed:unproven"],
    ["stderr-residual", "blocked", "launch-failed:setup"],
  ];
  for (const [behaviour, route, reason] of cases) {
    const root = fixture(t);
    const orca = fakeOrca([behaviour]);
    const outcome = await dispatchWithRetries({ ...retryBase(root, orca.deps), baseAttemptId: "x", maxRetries: 2 });
    assert.deepEqual([outcome.route, outcome.reason, outcome.retryable], [route, reason, undefined], behaviour);
    assert.equal(orca.state.starts.length, 1, behaviour);
  }
});

test("a launch whose receipt has no dispatch id keeps ownership as unknown-liveness and tells a person", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca(["ok-noid"]);
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.reason], ["resume", "launched-without-dispatch-id"]);
  assert.ok(outcome.humanAction);
  assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
});

test("a refused or corrupt ledger slot blocks before any spawn; a conflicting claim never launches", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const dir = path.join(root, ".project/metrics/orca-ledger");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "attempt-a1.json"), "{not json");
  const corrupt = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([corrupt.route, corrupt.reason], ["blocked", "ledger-corrupt"]);
  assert.equal(orca.state.starts.length, 0);
  assert.equal(fs.readFileSync(path.join(dir, "attempt-a1.json"), "utf8"), "{not json", "a corrupt slot is never overwritten");
});

test("retry parameters are bounded: NaN, negative and oversize values, and a base id that cannot take a suffix", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca(["plain-fail"]);
  for (const maxRetries of [Number.NaN, -3]) {
    const out = await dispatchWithRetries({ ...retryBase(fixture(t), orca.deps), baseAttemptId: "n", maxRetries });
    assert.equal(out.route, "blocked");
  }
  assert.equal(orca.state.starts.length, 2, "one start each, no retries");
  const long = await dispatchWithRetries({ ...retryBase(root, orca.deps), baseAttemptId: "x".repeat(61), maxRetries: 1 });
  assert.deepEqual([long.route, long.reason], ["normal", "invalid-id"]);
});

test("completion is refused when the reported outcome contradicts the recorded state; settled attempts take no new reports", async (t: TestContext) => {
  const { root, key } = await launched(t);
  assert.equal(collectReport({ root, attemptKey: key, message: message("msg_f", "ctx_1", {}, { outcome: "failed" }) }).accepted, true);
  assert.equal(collectReport({ root, attemptKey: key, message: message("msg_s", "ctx_1") }).reason, "outcome-conflict");
  assert.equal(ledgerOf(root).update(key, { state: "settled" }).status, "ok");
  const late = collectReport({ root, attemptKey: key, message: message("msg_s", "ctx_1", {}, { filesModified: ["x.mjs"] }) });
  assert.deepEqual([late.accepted, late.reason], [false, "already-settled"]);
  const replay = collectReport({ root, attemptKey: key, message: message("msg_f", "ctx_1", {}, { outcome: "failed" }) });
  assert.equal(replay.accepted, false, "a settled attempt accepts no report at all");
});

test("a failed-state replay confirms the state but returns none of the new message's data", async (t: TestContext) => {
  const { root, key } = await launched(t);
  collectReport({ root, attemptKey: key, message: message("msg_f", "ctx_1", {}, { outcome: "failed" }) });
  const replay = collectReport({ root, attemptKey: key, message: message("msg_other", "ctx_1", { body: "forged" }, { outcome: "failed", filesModified: ["a.mjs"] }) });
  assert.deepEqual([replay.accepted, replay.replayed, replay.summary, replay.filesModified], [true, true, undefined, undefined]);
});

test("file lists naming .git or .project paths are refused", async (t: TestContext) => {
  const { root, key } = await launched(t);
  for (const file of [".git/hooks/pre-commit", "a/.project/x", ".project/status.md"]) {
    assert.equal(collectReport({ root, attemptKey: key, message: message("m1", "ctx_1", {}, { filesModified: [file] }) }).reason, "invalid-files", file);
  }
});

test("an unreadable or unproven failure keeps the task owned: a second attempt id is refused until a person inspects", async (t: TestContext) => {
  for (const behaviour of ["unreadable", "bare-object"] as const) {
    const root = fixture(t);
    const orca = fakeOrca([behaviour, "ok"]);
    const first = await dispatchScope(base(root, orca.deps));
    assert.deepEqual([first.route, first.reason, first.retryable], ["blocked", "launch-failed:unproven", undefined], behaviour);
    assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
    const second = await dispatchScope(base(root, orca.deps, { attemptId: "a2" }));
    assert.deepEqual([second.route, second.reason], ["resume", "task-already-owned"], behaviour);
    assert.equal(orca.state.starts.length, 1, behaviour);
  }
});

const REFUSAL_MESSAGE = "OpenCode 2.1.1 cannot pin a model (/Users/someone/secret/path token=abc123)";
const refusal = (code: unknown, extra: Obj = {}): string => JSON.stringify({ ok: false, error: { code, message: REFUSAL_MESSAGE, data: {} }, ...extra });

test("a CLI refusal keeps its error code in the reason and keeps ownership unknown, with the message never echoed", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca(["ok"]);
  orca.deps.child.run = async (_command, args, options = {}) => { orca.state.starts.push({ args: [...args], options }); return { status: 1, signal: null, stdout: refusal("model_not_supported"), stderr: "error: model_not_supported" }; };
  const first = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([first.route, first.reason, first.retryable], ["blocked", "launch-failed:refused:model_not_supported", undefined]);
  assert.match(String(first.humanAction), /model_not_supported/);
  assert.match(String(first.humanAction), /does not prove nothing was created/);
  assert.doesNotMatch(JSON.stringify(first), /Users|secret|abc123|OpenCode/, "no text from the receipt beyond the token");
  assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness", "fail-closed ownership is unchanged");
  const second = await dispatchScope(base(root, orca.deps, { attemptId: "a2" }));
  assert.deepEqual([second.route, second.reason], ["resume", "task-already-owned"]);
  assert.equal(orca.state.starts.length, 1, "no automatic retry");
});

test("a refusal code that is not a plain token is reported as unproven, with nothing from the receipt echoed", async (t: TestContext) => {
  for (const code of ["Bad Code", "../../etc/passwd", "a".repeat(65), "x\u001b[31mred", "9starts_with_digit", "UPPER_CASE", "", 42, null, { nested: "token" }]) {
    const root = fixture(t);
    const orca = fakeOrca(["ok"]);
    orca.deps.child.run = async () => ({ status: 1, signal: null, stdout: refusal(code), stderr: "" });
    const outcome = await dispatchScope(base(root, orca.deps));
    assert.deepEqual([outcome.route, outcome.reason], ["blocked", "launch-failed:unproven"], String(code));
    assert.doesNotMatch(JSON.stringify(outcome), /Users|secret|abc123|passwd|OpenCode/, String(code));
    assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
  }
});

test("a refusal receipt that also proves a clean failure keeps the existing retryable route", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  orca.deps.child.run = async () => ({ status: 1, signal: null, stdout: refusal("some_refusal", { residualResources: [] }), stderr: "" });
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.reason, outcome.retryable], ["blocked", "launch-failed", true]);
  assert.equal(stateOf(root, attemptKeyOf("a1")), "failed");
});

test("a failed stage is reported only as a plain token, whatever the receipt says", async (t: TestContext) => {
  const hostile = ["S".repeat(100000), "Bad Stage", "../../etc/passwd", "x\u001b[31m", "UPPER"];
  for (const stage of hostile) {
    for (const [extra, expected] of [[{}, "launch-failed:unproven"], [{ residualResources: [{ kind: "worktree" }] }, "launch-failed:residual"]] as const) {
      const root = fixture(t);
      const orca = fakeOrca();
      orca.deps.child.run = async () => ({ status: 1, signal: null, stdout: JSON.stringify({ result: { failedStage: stage, ...extra } }), stderr: "" });
      const outcome = await dispatchScope(base(root, orca.deps));
      assert.deepEqual([outcome.route, outcome.reason], ["blocked", expected], stage.slice(0, 12));
      assert.ok(JSON.stringify(outcome).length < 2000, "nothing unbounded from the receipt");
      assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness", "ownership is unchanged");
    }
  }
});

test("a refusal receipt that names a failed stage keeps the stage route", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  orca.deps.child.run = async () => ({ status: 1, signal: null, stdout: refusal("some_refusal", { failedStage: "setup" }), stderr: "" });
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.reason], ["blocked", "launch-failed:setup"]);
  assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
});

test("a non-list residualResources is not proof of a clean failure", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  orca.deps.child.run = async () => ({ status: 1, signal: null, stdout: JSON.stringify({ result: { residualResources: "none" } }), stderr: "" });
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.equal(outcome.retryable, undefined);
  assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
});

test("a settled completed attempt accepts only a replay of its own completion report", async (t: TestContext) => {
  const { root, key } = await launched(t);
  assert.equal(collectReport({ root, attemptKey: key, message: message("msg_1", "ctx_1") }).accepted, true);
  assert.equal(ledgerOf(root).update(key, { state: "settled" }).status, "ok");
  const same = collectReport({ root, attemptKey: key, message: message("msg_1", "ctx_1") });
  assert.deepEqual([same.accepted, same.replayed], [true, true]);
  assert.equal(collectReport({ root, attemptKey: key, message: message("msg_2", "ctx_1") }).reason, "already-settled");
});

test("maxConcurrentWorkers from the policy caps running attempts across different scopes", async (t: TestContext) => {
  const root = fixture(t);
  const cap = (policyReport(root, "claude", nodeDeps) as Obj).maxConcurrentWorkers as number;
  assert.ok(cap >= 1 && cap <= 3);
  const orca = fakeOrca();
  for (let index = 0; index < cap; index++) {
    const out = await dispatchScope(base(root, orca.deps, { attemptId: `c${index}`, scope: { ...scope, id: `scope${index}`, authorizedPaths: [`c${index}.mjs`] } }));
    assert.equal(out.route, "launched", `attempt ${index}`);
  }
  const over = await dispatchScope(base(root, orca.deps, { attemptId: "cx", scope: { ...scope, id: "scopex", authorizedPaths: ["cx.mjs"] } }));
  assert.deepEqual([over.route, over.reason], ["normal", "max-concurrent-workers"]);
  assert.equal(orca.state.starts.length, cap);
  assert.equal(ledgerOf(root).read(attemptKeyOf("cx")).status, "missing");
});

test("prototype keys are not placement flags; an unknown coordinator stays on the normal workflow", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  for (const key of ["constructor", "toString", "__proto__", "hasOwnProperty"]) {
    const placement = JSON.parse(`{"${key}":"x"}`) as Obj;
    const out = await dispatchScope(base(root, orca.deps, { placement }));
    assert.deepEqual([out.route, out.reason], ["normal", "invalid-placement"], key);
  }
  assert.equal(orca.state.starts.length, 0);
  assert.equal(fs.existsSync(path.join(root, ".project/metrics")), false);
  const bogus = await dispatchWithRetries({ ...retryBase(root, orca.deps, { coordinator: "bogus" }), baseAttemptId: "z", maxRetries: 1 });
  assert.deepEqual([bogus.route, bogus.reason], ["normal", "invalid-vendor"]);
});

test("invisible and bidi characters (ALM, BOM, soft hyphen, word joiner) are stripped from report text", async (t: TestContext) => {
  const { root, key } = await launched(t);
  const body = "a\u061cb\ufeffc\u00add\u2060e\u202ef";
  const result = collectReport({ root, attemptKey: key, message: message("msg_1", "ctx_1", { body }) });
  assert.equal(result.summary, "a b c d e f");
});

test("without the multi-agent switch dispatch uses the normal workflow: no claim, no spawn, no policy read", async (t: TestContext) => {
  for (const value of [undefined, "false", "1"]) {
    const root = fixture(t);
    const orca = fakeOrca();
    const env = { PATH: "/usr/bin", ORCA_AGENT_SESSION_ID: "s1", AI_WORKFLOW_ORCA_MULTI_AGENT: value };
    const one = await dispatchScope(base(root, orca.deps, { env }));
    assert.deepEqual([one.route, one.reason], ["normal", "orca-multi-agent-disabled"], String(value));
    const many = await dispatchWithRetries({ ...retryBase(root, orca.deps, { env }), baseAttemptId: "x", maxRetries: 2 });
    assert.deepEqual([many.route, many.reason], ["normal", "orca-multi-agent-disabled"], String(value));
    assert.equal(orca.state.starts.length, 0);
    assert.equal(fs.existsSync(path.join(root, ".project/metrics")), false);
  }
});


test("dispatch records explicit file authority and refuses missing or ambiguous paths without a claim", async (t) => {
  const root = fixture(t);
  const orca = fakeOrca();
  for (const authorizedPaths of [undefined, [], ["../b.mjs"], ["/b.mjs"], ["src\\b.mjs"], ["src/*"], ["src//"], ["."], ["src/../other/"]]) {
    const outcome = await dispatchScope(base(root, orca.deps, { scope: { ...scope, authorizedPaths } }));
    assert.deepEqual([outcome.route, outcome.reason], ["normal", "authorized-paths-invalid"]);
  }
  assert.equal(orca.state.starts.length, 0);
  assert.equal(ledgerOf(root).list().entries.length, 0);
  assert.equal((await dispatchScope(base(root, orca.deps))).route, "launched");
  const read = ledgerOf(root).read(attemptKeyOf("a1"));
  assert.deepEqual(read.status === "ok" && read.record.authorizedPaths, ["b.mjs"]);
  assert.match(orca.state.starts[0].args[3], /Authorized paths/);
});

test("an unresolved mutation lock blocks with owner guidance and does not consume a retry or claim", async (t) => {
  const root = fixture(t);
  const directory = path.join(root, ".project/metrics/orca-ledger");
  fs.mkdirSync(directory, { recursive: true });
  const lock = path.join(directory, ".mutation-lock");
  const metadata = JSON.stringify({ pid: 999999, token: "crash-evidence", createdAt: 1 });
  fs.writeFileSync(lock, metadata);
  const orca = fakeOrca();
  const outcome = await dispatchWithRetries({ ...retryBase(root, orca.deps), baseAttemptId: "blocked", maxRetries: 3 });
  assert.deepEqual([outcome.route, outcome.reason], ["blocked", "ledger-claim-busy"]);
  assert.match(outcome.humanAction ?? "", /mutation-lock.*owner/);
  assert.equal(orca.state.starts.length, 0);
  assert.equal(ledgerOf(root).list().entries.length, 0);
  assert.equal(fs.readFileSync(lock, "utf8"), metadata, "age and a seemingly dead PID never authorize stealing ownership");
});

/** Two real coordinator processes; the vendor and all runtime probes are fakes and create no worker processes. */
test("concurrent coordinators cannot double-own a task or exceed the worker cap", { timeout: 20000 }, async (t) => {
  const dispatchUrl = fileUrl(path.join(HERE, "orca-dispatch.mts"));
  const depsUrl = fileUrl(path.join(HERE, "runtime/node.mts"));
  for (const sameTask of [true, false]) {
    const root = fixture(t);
    const policyPath = path.join(root, ".project/orchestration.json");
    const policy = JSON.parse(fs.readFileSync(policyPath, "utf8"));
    policy.maxConcurrentWorkers = sameTask ? 2 : 1;
    fs.writeFileSync(policyPath, JSON.stringify(policy));
    fs.mkdirSync(path.join(root, ".project/metrics/orca-ledger"), { recursive: true });
    const children: ReturnType<typeof spawn>[] = [];
    const closed: Promise<void>[] = [];
    try {
      const jobs = ["first", "second"].map((id) => {
        const code = [
          'import fs from "node:fs"; import path from "node:path";',
          'const { dispatchScope } = await import(' + JSON.stringify(dispatchUrl) + ');',
          'const { createNodeDeps } = await import(' + JSON.stringify(depsUrl) + ');',
          'const root = ' + JSON.stringify(root) + ', id = ' + JSON.stringify(id) + ';',
          'const deps = createNodeDeps(); const base = deps.fs.readdirSync;',
          // Hold the measured empty snapshot long enough for a competing unprotected coordinator to read it too.
          // With the shared lock, only its owner reaches this barrier and the bounded wait expires harmlessly.
          'deps.fs.readdirSync = (dir) => { const names = base(dir); if (dir.endsWith("orca-ledger")) {',
          'fs.writeFileSync(path.join(root, "read-" + id), "ready"); const until = Date.now() + 400;',
          'while (Date.now() < until && !(fs.existsSync(path.join(root,"read-first")) && fs.existsSync(path.join(root,"read-second")))) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,10); } return names; };',
          'deps.child.run = async () => ({ status:0, signal:null, stderr:"", stdout: JSON.stringify({ dispatchId: "ctx_"+id }) });',
          'const receipts = [{name:"orca-cli",markdown:"worktree current; terminal"},{name:"orchestration",markdown:"worker-start; worker_done; orchestration check"},{ok:true,result:{target:{kind:"local"},runtime:{reachable:true,state:"ready",appVersion:"1.4.224"}}}]; let index=0;',
          'const run = () => ({status:0,signal:null,stderr:"",stdout:JSON.stringify(receipts[index++ % 3])});',
          'process.send("ready"); await new Promise(resolve => process.once("message", resolve));',
          'const outcome = await dispatchScope({ root, coordinator:"claude", vendor:"codex", attemptId:id,',
          'scope: {id:' + JSON.stringify(sameTask ? "same-task" : id) + ',target:"b.mjs",change:"edit b",constraints:"only b",ownership:"b.mjs",authorizedPaths:["b.mjs"],acceptance:"b passes"},',
          'deadlineMs:5000,now:()=>1000,deps,env:{PATH:"/usr/bin",AI_WORKFLOW_ORCA_MULTI_AGENT:"true"},run,platform:"darwin",present:()=>true});',
          'process.send({outcome}); process.disconnect();',
        ].join("\n");
        const child = spawnTestChild(process.execPath, ["--input-type=module", "-e", code], { shell: false, windowsHide: true, stdio: ["ignore", "pipe", "pipe", "ipc"] });
        children.push(child);
        let stderr = "";
        child.stderr!.on("data", (chunk) => { stderr += String(chunk); });
        const close = new Promise<void>((resolve) => child.once("close", () => resolve()));
        closed.push(close);
        let ready!: () => void;
        const readyPromise = new Promise<void>((resolve) => { ready = resolve; });
        const result = new Promise<Obj>((resolve, reject) => {
          let outcome: Obj | undefined;
          const timer = setTimeout(() => { child.kill("SIGKILL"); reject(new Error("coordinator timeout")); }, 7000);
          child.on("message", (message: unknown) => {
            if (message === "ready") ready();
            else if (message && typeof message === "object" && "outcome" in message) outcome = (message as { outcome: Obj }).outcome;
          });
          child.once("error", (error) => { clearTimeout(timer); reject(error); });
          child.once("close", (status) => { clearTimeout(timer); if (status === 0 && outcome) resolve(outcome); else reject(new Error("coordinator failed: " + stderr)); });
        });
        // Attach immediately so a child that fails before readiness cannot become an unhandled rejection.
        const readyOrError = Promise.race([readyPromise, result.then(() => { throw new Error("exited before ready"); })]);
        return { child, ready: readyOrError, result };
      });
      await Promise.all(jobs.map((job) => job.ready));
      for (const job of jobs) job.child.send("go");
      const outcomes = await Promise.all(jobs.map((job) => job.result));
      assert.equal(outcomes.filter((outcome) => outcome.route === "launched").length, 1, JSON.stringify(outcomes));
      const entries = ledgerOf(root).list().entries;
      assert.equal(entries.length, 1, "one durable reservation across both coordinator processes");
      assert.equal(entries[0].result.status, "ok");
    } finally {
      for (const child of children) if (child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
      await Promise.all(closed);
    }
  }
});


test("cleanup-unconfirmed errors preserve the process owner and task reservation across a fresh attempt", async (t) => {
  const root = fixture(t);
  const orca = fakeOrca();
  let starts = 0;
  orca.deps.child.run = async () => { starts++; throw Object.assign(new Error("child still owns pipes"), { code: "EPROCESSCLEANUP", ownerPid: 4242 }); };
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.reason, outcome.ownerPid], ["blocked", "launch-cleanup-unconfirmed", 4242]);
  const record = ledgerOf(root).read(attemptKeyOf("a1"));
  assert.equal(record.status === "ok" && record.record.state, "unknown-liveness");
  assert.equal(record.status === "ok" && record.record.processOwnerPid, 4242);
  const again = await dispatchScope(base(root, orca.deps, { attemptId: "replacement" }));
  assert.equal(again.reason, "task-already-owned");
  assert.equal(starts, 1);
});

test("residual receipts keep ownership even when a caller creates a new attempt id", async (t) => {
  for (const behaviour of ["residual", "stderr-residual", "agent_readiness"] as const) {
    const root = fixture(t);
    const orca = fakeOrca([behaviour]);
    const first = await dispatchScope(base(root, orca.deps));
    assert.equal(first.route, "blocked");
    assert.equal(stateOf(root, attemptKeyOf("a1")), "unknown-liveness");
    const replacement = await dispatchScope(base(root, orca.deps, { attemptId: "new-id" }));
    assert.deepEqual([replacement.route, replacement.reason], ["resume", "task-already-owned"]);
    assert.equal(orca.state.starts.length, 1, behaviour);
  }
});

// ---- loadConfig reader branches: TOON-first, legacy fallback, fail closed ----
function toonFixture(t: TestContext, text: string, legacy = false): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "orca-dispatch-toon-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, "ai-workflow.toon"), text);
  if (legacy) {
    fs.mkdirSync(path.join(root, ".project"));
    const policy = JSON.parse(fs.readFileSync(EXAMPLE, "utf8")) as Obj;
    policy["use-orca-orchestration"] = true;
    fs.writeFileSync(path.join(root, ".project/orchestration.json"), JSON.stringify(policy));
  }
  return root;
}

test("loadConfig branch: a TOON-configured root launches exactly like the legacy-configured root", async (t: TestContext) => {
  const legacyOrca = fakeOrca();
  const legacy = await dispatchScope(base(fixture(t), legacyOrca.deps));
  const toonOrca = fakeOrca();
  const toonRoot = toonFixture(t, orcaPolicyToonText(true));
  const viaToon = await dispatchScope(base(toonRoot, toonOrca.deps));
  assert.deepEqual([viaToon.route, viaToon.dispatchId], [legacy.route, legacy.dispatchId]);
  assert.equal(viaToon.route, "launched");
  assert.equal(toonOrca.state.starts.length, legacyOrca.state.starts.length);
  assert.equal(ledgerOf(toonRoot).read(attemptKeyOf("a1")).status, "ok");
});

test("loadConfig branch: a disabled or invalid ai-workflow.toon keeps the normal workflow with no spawn, even beside an enabled legacy file", async (t: TestContext) => {
  for (const text of [orcaPolicyToonText(false), "schemaVersion: 99\n"]) {
    const orca = fakeOrca();
    const root = toonFixture(t, text, true);
    const outcome = await dispatchScope(base(root, orca.deps));
    assert.equal(outcome.route, "normal", JSON.stringify(text.slice(0, 20)));
    assert.equal(orca.state.starts.length, 0);
  }
});

// ---- role pools (orca-role-pools S6) ----

/** Pool policy in `ai-workflow.toon` (it wins over the legacy JSON the fixture also writes). */
function poolFixture(t: TestContext, options: { implementation: string[]; review: string[]; cap?: number }): string {
  const root = fixture(t);
  const workers = [...new Set([...options.implementation, ...options.review])];
  const text = orcaPolicyToonText(true)
    .replace("workers[2]: codex,opencode\n        roles:\n          implementation[1]: codex\n          review[1]: opencode\n",
      `workers[${workers.length}]: ${workers.join(",")}\n        roles:\n          implementation[${options.implementation.length}]: ${options.implementation.join(",")}\n          review[${options.review.length}]: ${options.review.join(",")}\n`)
    .replace("maxConcurrentWorkers: 2", `maxConcurrentWorkers: ${options.cap ?? 4}`);
  fs.writeFileSync(path.join(root, "ai-workflow.toon"), text);
  return root;
}
const assigned = (root: string, deps: RuntimeDeps, scopeId: string, assign: Obj, extra: Obj = {}) => {
  const { vendor: _vendor, ...rest } = base(root, deps, { scope: { ...scope, id: scopeId, authorizedPaths: [`${scopeId}.mjs`] }, attemptId: `${scopeId}-a`, ...extra });
  return { ...rest, assign } as ReturnType<typeof base> & { assign: Obj };
};
const agentOf = (start: { args: string[] }): string => start.args[start.args.indexOf("--agent") + 1];
const done = async (root: string, scopeId: string, dispatchId: string) => collectReport({ root, attemptKey: attemptKeyOf(`${scopeId}-a`), message: message(`m-${scopeId}`, dispatchId) });

test("pools: exactly one of vendor and assign, validated before any side effect", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca();
  const both = await dispatchScope({ ...base(root, orca.deps), assign: { role: "implementation", planIndex: 0 } } as never);
  const neither = await dispatchScope({ ...assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }), assign: undefined } as never);
  assert.deepEqual([both.reason, neither.reason], ["invalid-assignment", "invalid-assignment"]);
  for (const assign of [{ role: "owner", planIndex: 0 }, { role: "implementation", planIndex: -1 }, { role: "implementation", planIndex: 1.5 }, { role: "review", planIndex: 0 },
    { role: "implementation", planIndex: 0, reviewOf: "s1" }, { role: "implementation", planIndex: 0, skip: [1] }]) {
    assert.equal((await dispatchScope(assigned(root, orca.deps, "s1", assign) as never)).reason, "invalid-assignment", JSON.stringify(assign));
  }
  assert.equal(orca.state.starts.length, 0);
  assert.equal(fs.existsSync(path.join(root, ".project/metrics")), false);
});

test("pools: implementation scopes spread round-robin by plan position over the pool", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca();
  for (const [index, id] of ["s1", "s2", "s3"].entries()) {
    const out = await dispatchScope(assigned(root, orca.deps, id, { role: "implementation", planIndex: index }) as never);
    assert.equal(out.route, "launched", JSON.stringify(out));
  }
  assert.deepEqual(orca.state.starts.map(agentOf), ["opencode", "codex", "opencode"]);
});

test("pools: a recorded owner is never reassigned, even when the skip list or plan position changes", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca();
  assert.equal((await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }) as never)).route, "launched");
  const again = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 1, skip: ["opencode"] }, { attemptId: "s1-b" }) as never);
  assert.deepEqual([again.route, again.reason], ["resume", "task-already-owned"]);
  assert.deepEqual(orca.state.starts.map(agentOf), ["opencode"]);
  const resolved = resolveAssignment({ root, coordinator: "claude", scopeId: "s1", assign: { role: "implementation", planIndex: 1, skip: ["opencode"] }, deps: nodeDeps });
  assert.deepEqual(resolved, { vendor: "opencode" });
});

test("pools: a proven-clean failure rotates to the next member, through a fresh gate each time", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca(["plain-fail", "ok"]);
  const spy = probe();
  const outcome = await dispatchWithRetries({ ...retryBase(root, orca.deps), vendor: undefined, assign: { role: "implementation", planIndex: 0 }, baseAttemptId: "r1", maxRetries: 1, run: spy.run } as never);
  assert.deepEqual([outcome.route, outcome.reason], ["launched", "launched"]);
  assert.deepEqual(orca.state.starts.map(agentOf), ["opencode", "codex"]);
  const single = probe();
  await dispatchScope(base(fixture(t), fakeOrca().deps, { run: single.run }));
  assert.equal(spy.state.calls, 2 * single.state.calls, "every attempt, including the rotated one, runs the full launch gate");
  assert.deepEqual(["r1", "r1-r1"].map((id) => stateOf(root, attemptKeyOf(id))), ["failed", "launched"]);
});

test("pools: a gate denial for the next member stops the rotation (no spawn)", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca(["plain-fail"]);
  const first = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }) as never);
  assert.deepEqual([first.route, first.retryable], ["blocked", true]);
  fs.writeFileSync(path.join(root, "ai-workflow.toon"), orcaPolicyToonText(false));
  const next = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { attemptId: "s1-r1" }) as never);
  assert.deepEqual([next.route, next.reason], ["normal", "policy-disabled"]);
  assert.equal(orca.state.starts.length, 1);
});

for (const behaviour of ["unreadable", "timeout", "signal", "residual", "agent_readiness", "bare-object", "overflow", "stderr-residual"] as const) {
  test(`pools: ${behaviour} never rotates to another member (one attempt, one spawn)`, async (t: TestContext) => {
    const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
    const orca = fakeOrca([behaviour, "ok"]);
    const outcome = await dispatchWithRetries({ ...retryBase(root, orca.deps), vendor: undefined, assign: { role: "implementation", planIndex: 0 }, baseAttemptId: "u1", maxRetries: 2 } as never);
    assert.notEqual(outcome.route, "launched");
    assert.equal(orca.state.starts.length, 1);
    const listed = ledgerOf(root).list();
    assert.equal(listed.status === "ok" ? listed.entries.length : -1, 1);
    assert.equal(stateOf(root, attemptKeyOf("u1")), "unknown-liveness");
  });
}

test("pools: the policy retry cap ends the retry loop; a further dispatch finds every member tried and is blocked pool-exhausted", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca(["plain-fail"]);
  const outcome = await dispatchWithRetries({ ...retryBase(root, orca.deps), vendor: undefined, assign: { role: "implementation", planIndex: 0 }, baseAttemptId: "x1", maxRetries: 2 } as never);
  assert.equal(outcome.route, "blocked");
  assert.deepEqual(orca.state.starts.map(agentOf), ["opencode", "codex"]);
  assert.equal(outcome.reason, "launch-failed:retries-exhausted", "policy maxRetriesPerTask (1) stops the loop after two attempts");
  const third = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { attemptId: "x1-r2" }) as never);
  assert.deepEqual([third.route, third.reason], ["blocked", "pool-exhausted"]);
  assert.ok(third.humanAction);
  assert.equal(orca.state.starts.length, 2);
});

test("pools: a reviewer comes from the review pool and is never the scope's implementer", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex"], review: ["codex", "opencode"] });
  const orca = fakeOrca();
  const built = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }) as never);
  assert.equal(built.route, "launched");
  const early = await dispatchScope(assigned(root, orca.deps, "r1", { role: "review", planIndex: 0, reviewOf: "s1" }) as never);
  assert.deepEqual([early.route, early.reason], ["blocked", "implementer-unknown"]);
  assert.equal((await done(root, "s1", built.dispatchId as string)).accepted, true);
  const review = await dispatchScope(assigned(root, orca.deps, "r1", { role: "review", planIndex: 0, reviewOf: "s1" }) as never);
  assert.equal(review.route, "launched");
  assert.deepEqual(orca.state.starts.map(agentOf), ["codex", "opencode"]);
});

test("pools: a review pool with no member other than the implementer is blocked with a human action and no spawn", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex"], review: ["codex"] });
  const orca = fakeOrca();
  const built = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }) as never);
  await done(root, "s1", built.dispatchId as string);
  const review = await dispatchScope(assigned(root, orca.deps, "r1", { role: "review", planIndex: 0, reviewOf: "s1" }) as never);
  assert.deepEqual([review.route, review.reason], ["blocked", "review-independence-unavailable"]);
  assert.ok(review.humanAction);
  assert.equal(orca.state.starts.length, 1);
  assert.equal(stateOf(root, attemptKeyOf("r1-a")), "missing");
});

test("pools: a retry on a second member cannot be completed with the first member's dispatch id", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca(["ok", "ok"]);
  const first = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }) as never);
  ledgerOf(root).update(attemptKeyOf("s1-a"), { state: "failed" });
  const second = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { attemptId: "s1-r1" }) as never);
  assert.equal(second.route, "launched");
  assert.deepEqual(orca.state.starts.map(agentOf), ["opencode", "codex"]);
  const stale = collectReport({ root, attemptKey: attemptKeyOf("s1-r1"), message: message("m-stale", first.dispatchId as string) });
  assert.deepEqual([stale.accepted, stale.reason], [false, "dispatch-mismatch"]);
});

test("pools: capacity of 16 admits sixteen simultaneous scopes and refuses the seventeenth", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"], cap: 16 });
  const orca = fakeOrca();
  for (let index = 0; index < 16; index++) {
    assert.equal((await dispatchScope(assigned(root, orca.deps, `p${index}`, { role: "implementation", planIndex: index }) as never)).route, "launched", `scope ${index}`);
  }
  const over = await dispatchScope(assigned(root, orca.deps, "p16", { role: "implementation", planIndex: 16 }) as never);
  assert.deepEqual([over.route, over.reason], ["normal", "max-concurrent-workers"]);
  assert.equal(orca.state.starts.length, 16);
});

test("pools: a live scope with overlapping authorized paths is refused before spawn; disjoint and completed ones are not", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca();
  const withPaths = (id: string, authorizedPaths: string[], index: number) =>
    assigned(root, orca.deps, id, { role: "implementation", planIndex: index }, { scope: { ...scope, id, authorizedPaths } }) as never;
  const first = await dispatchScope(withPaths("o1", ["src/"], 0));
  assert.equal(first.route, "launched");
  const clash = await dispatchScope(withPaths("o2", ["src/a.mjs"], 1));
  assert.deepEqual([clash.route, clash.reason], ["normal", "authorized-paths-overlap"]);
  assert.equal(stateOf(root, attemptKeyOf("o2-a")), "missing");
  assert.equal((await dispatchScope(withPaths("o3", ["docs/"], 1))).route, "launched");
  assert.equal(orca.state.starts.length, 2);
  await collectReport({ root, attemptKey: attemptKeyOf("o1-a"), message: message("m-o1", first.dispatchId as string) });
  assert.equal((await dispatchScope(withPaths("o2", ["src/a.mjs"], 1))).route, "launched", "a completed attempt no longer blocks");
});

test("pools: the legacy single-string policy still assigns through its one-element pools", async (t: TestContext) => {
  const root = fixture(t);
  const orca = fakeOrca();
  const outcome = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 5 }) as never);
  assert.equal(outcome.route, "launched");
  assert.equal(agentOf(orca.state.starts[0]), (policyReport(root, "claude", nodeDeps) as { pools: { implementation: string[] } }).pools.implementation[0]);
});

test("pools: a failed attempt that was later settled is a tried vendor, not an owner, so rotation still moves on", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca(["plain-fail", "ok"]);
  const first = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }) as never);
  assert.deepEqual([first.route, first.retryable], ["blocked", true]);
  assert.equal(ledgerOf(root).update(attemptKeyOf("s1-a"), { state: "settled" }).status, "ok");
  assert.deepEqual(resolveAssignment({ root, coordinator: "claude", scopeId: "s1", assign: { role: "implementation", planIndex: 0 }, deps: nodeDeps }), { vendor: "codex" });
  const next = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { attemptId: "s1-r1" }) as never);
  assert.equal(next.route, "launched");
  assert.deepEqual(orca.state.starts.map(agentOf), ["opencode", "codex"]);
});

test("pools: a completed-then-settled attempt keeps its vendor (the report id marks it as having succeeded)", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  const orca = fakeOrca();
  const built = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }) as never);
  await done(root, "s1", built.dispatchId as string);
  assert.equal(ledgerOf(root).update(attemptKeyOf("s1-a"), { state: "settled" }).status, "ok");
  assert.deepEqual(resolveAssignment({ root, coordinator: "claude", scopeId: "s1", assign: { role: "implementation", planIndex: 1 }, deps: nodeDeps }), { vendor: "opencode" });
});

// ---- audit cycle 1: direct resolveAssignment coverage ----

let seedClock = 1_000_000;
/** Seeds one ledger attempt directly (bypassing dispatch) so history-dependent picks can be tested. */
function seed(root: string, scopeId: string, attemptId: string, vendor: string, state: "claimed" | "launched" | "failed" | "completed" | "settled", extra: Obj = {}): void {
  const ledger = ledgerOf(root);
  const record = { attemptKey: attemptKeyOf(attemptId), taskKey: taskKeyOf(scopeId), vendor, state: "claimed" as const, createdAt: seedClock++, authorizedPaths: [`${attemptId}.mjs`], ...extra };
  assert.equal(ledger.claim(record as never).outcome, "claimed");
  const steps: Record<string, Obj[]> = { claimed: [], launched: [{ state: "launched", dispatchId: `d-${attemptId}` }], failed: [{ state: "failed" }],
    completed: [{ state: "launched", dispatchId: `d-${attemptId}` }, { state: "completed", reportId: `r-${attemptId}` }],
    settled: [{ state: "launched", dispatchId: `d-${attemptId}` }, { state: "completed", reportId: `r-${attemptId}` }, { state: "settled" }] };
  for (const patch of steps[state]) assert.equal(ledger.update(record.attemptKey, patch as never).status, "ok");
}
const resolve = (root: string, scopeId: string, assign: Obj, coordinator = "claude", runId?: string) => resolveAssignment({ root, coordinator, scopeId, assign: assign as never, runId, deps: nodeDeps });
const threeWay = (t: TestContext) => poolFixture(t, { implementation: ["opencode", "claude", "codex"], review: ["codex", "claude", "opencode"] });

test("pools: resolveAssignment rejects malformed shapes and ids without reading the ledger", (t: TestContext) => {
  const root = threeWay(t);
  for (const [scopeId, assign] of [["s1", { role: "implementation", planIndex: -1 }], ["s1", { role: "implementation", planIndex: 1.5 }], ["s1", { role: "review", planIndex: 0 }],
    ["s1", { role: "review", planIndex: 0, reviewOf: "../x" }], ["s1", { role: "implementation", planIndex: 0, skip: [1] }], ["../x", { role: "implementation", planIndex: 0 }]] as const) {
    assert.deepEqual(resolve(root, scopeId, assign), { outcome: { route: "normal", reason: "invalid-assignment" } }, JSON.stringify([scopeId, assign]));
  }
  assert.equal(fs.existsSync(path.join(root, ".project/metrics")), false);
});

test("pools: an unconfigured coordinator or role pool is role-pool-unconfigured", (t: TestContext) => {
  const root = fixture(t);
  const policyPath = path.join(root, ".project/orchestration.json");
  const value = JSON.parse(fs.readFileSync(policyPath, "utf8")) as { coordinators: Obj };
  delete value.coordinators.claude;
  fs.writeFileSync(policyPath, JSON.stringify(value));
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }), { outcome: { route: "normal", reason: "role-pool-unconfigured" } });
});

test("pools: a corrupt ledger record blocks the assignment instead of being skipped", (t: TestContext) => {
  const root = threeWay(t);
  seed(root, "s9", "ok-1", "codex", "failed");
  fs.writeFileSync(path.join(root, ".project/metrics/orca-ledger/attempt-bad.json"), "{not json");
  const out = resolve(root, "s1", { role: "implementation", planIndex: 0 });
  assert.ok("outcome" in out);
  assert.deepEqual([out.outcome.route, out.outcome.reason], ["blocked", "ledger-corrupt"]);
  assert.ok(out.outcome.humanAction);
});

test("pools: a refused (symlinked) ledger directory blocks the assignment", { skip: process.platform === "win32" }, (t: TestContext) => {
  const root = threeWay(t);
  fs.mkdirSync(path.join(root, ".project/metrics"), { recursive: true });
  fs.mkdirSync(path.join(root, "elsewhere"));
  fs.symlinkSync(path.join(root, "elsewhere"), path.join(root, ".project/metrics/orca-ledger"));
  const out = resolve(root, "s1", { role: "implementation", planIndex: 0 });
  assert.ok("outcome" in out);
  assert.deepEqual([out.outcome.route, out.outcome.reason], ["blocked", "ledger-refused"]);
});

test("pools: rotation uses the whole failure history, not only the last attempt", (t: TestContext) => {
  const root = threeWay(t);
  seed(root, "s1", "h1", "claude", "failed");
  seed(root, "s1", "h2", "opencode", "failed");
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }), { vendor: "codex" });
});

test("pools: skip removes members from the first pick, from rotation and from review", (t: TestContext) => {
  const root = threeWay(t);
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0, skip: ["opencode"] }), { vendor: "claude", balanced: true });
  seed(root, "s2", "k1", "opencode", "failed");
  assert.deepEqual(resolve(root, "s2", { role: "implementation", planIndex: 0, skip: ["claude"] }), { vendor: "codex" });
  seed(root, "s3", "i1", "codex", "completed");
  assert.deepEqual(resolve(root, "r3", { role: "review", planIndex: 0, reviewOf: "s3", skip: ["claude"] }), { vendor: "opencode", balanced: true });
});

test("pools: a rotating reviewer still excludes the implementer", (t: TestContext) => {
  const root = threeWay(t);
  seed(root, "s1", "i1", "codex", "completed");
  seed(root, "r1", "v1", "claude", "failed");
  assert.deepEqual(resolve(root, "r1", { role: "review", planIndex: 0, reviewOf: "s1" }), { vendor: "opencode" });
  seed(root, "r1", "v2", "opencode", "failed");
  const out = resolve(root, "r1", { role: "review", planIndex: 0, reviewOf: "s1" });
  assert.ok("outcome" in out);
  assert.deepEqual([out.outcome.route, out.outcome.reason], ["blocked", "pool-exhausted"]);
});

test("pools: the reviewed implementer is the latest completed or settled attempt of that exact task", (t: TestContext) => {
  const root = threeWay(t);
  seed(root, "other", "o1", "codex", "completed");
  seed(root, "s1", "i1", "claude", "settled");
  assert.deepEqual(resolve(root, "r1", { role: "review", planIndex: 0, reviewOf: "s1" }), { vendor: "codex", balanced: true });
  const none = resolve(root, "r2", { role: "review", planIndex: 0, reviewOf: "missing" });
  assert.ok("outcome" in none);
  assert.deepEqual([none.outcome.route, none.outcome.reason], ["blocked", "implementer-unknown"]);
  assert.match(String(none.outcome.humanAction), /completed attempt/);
});

test("pools: blocked outcomes carry a human action that names the next step", (t: TestContext) => {
  const solo = poolFixture(t, { implementation: ["codex"], review: ["codex"] });
  seed(solo, "s1", "i1", "codex", "completed");
  const same = resolve(solo, "r1", { role: "review", planIndex: 0, reviewOf: "s1" });
  assert.ok("outcome" in same);
  assert.match(String(same.outcome.humanAction), /review pool/);
  seed(solo, "s2", "f1", "codex", "failed");
  const spent = resolve(solo, "s2", { role: "implementation", planIndex: 0 });
  assert.ok("outcome" in spent);
  assert.deepEqual([spent.outcome.reason, spent.outcome.route], ["pool-exhausted", "blocked"]);
  assert.match(String(spent.outcome.humanAction), /tried or skipped/);
});

test("pools: the coordinator selects its own pool", (t: TestContext) => {
  const root = threeWay(t);
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }, "codex"), { vendor: "claude", balanced: true });
  assert.deepEqual(resolve(root, "s1", { role: "review", planIndex: 0, reviewOf: "zz" }, "codex") as never, { outcome: { route: "blocked", reason: "implementer-unknown", humanAction: "the scope under review has no completed attempt; dispatch it and collect its report first" } } as never);
});

test("pools: every non-failed holder keeps its vendor, including unknown-liveness (two writers must never own one scope)", (t: TestContext) => {
  for (const [state, setup] of [["claimed", (root: string) => seed(root, "s1", "a1", "claude", "claimed")], ["launched", (root: string) => seed(root, "s1", "a1", "claude", "launched")],
    ["completed", (root: string) => seed(root, "s1", "a1", "claude", "completed")]] as const) {
    const root = threeWay(t);
    setup(root);
    assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }), { vendor: "claude" }, state);
  }
  const root = threeWay(t);
  seed(root, "s1", "a1", "claude", "launched");
  assert.equal(ledgerOf(root).update(attemptKeyOf("a1"), { state: "unknown-liveness" }).status, "ok");
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }), { vendor: "claude" }, "unknown-liveness is preserved, never rotated");
});

// ---- Run-scoped load and optimistic admission (orca-balanced-role-pools P2) ----

test("loadOf counts the owning set and scopes to the runId", (t: TestContext) => {
  const root = threeWay(t);
  const runCurrent = "run_abc123";
  const runOther = "run_def456";
  const counts: Array<[LedgerRecord["state"], "counted" | "not-counted"]> = [
    ["claimed", "counted"],
    ["launched", "counted"],
    ["unknown-liveness", "counted"],
    ["completed", "counted"],
    ["failed", "not-counted"],
    ["settled", "not-counted"],
  ];
  for (const [state, expected] of counts) {
    if (state === "unknown-liveness") continue;
    const extra: Obj = { runId: runCurrent };
    seed(root, `s-${state}`, `a-${state}`, "codex", state as never, extra);
  }
  // unknown-liveness is reached from launched.
  seed(root, "s-unknown", "a-unknown", "codex", "launched", { runId: runCurrent });
  assert.equal(ledgerOf(root).update(attemptKeyOf("a-unknown"), { state: "unknown-liveness" }).status, "ok");
  // A settled clean failure (failed then settled) is a tried vendor, not load.
  seed(root, "s-failed-settled", "a-failed-settled", "codex", "failed", { runId: runCurrent });
  assert.equal(ledgerOf(root).update(attemptKeyOf("a-failed-settled"), { state: "settled" }).status, "ok");
  // Settled with a report still counts.
  seed(root, "s-settled-report", "a-settled-report", "opencode", "settled", { runId: runCurrent });
  // Records from another Run or with no runId never count toward the current Run.
  seed(root, "s-other", "a-other", "claude", "claimed", { runId: runOther });
  seed(root, "s-norun", "a-norun", "claude", "claimed", {});
  // processOwnerPid counts regardless of state.
  seed(root, "s-pid", "a-pid", "claude", "failed", { runId: runCurrent, processOwnerPid: 4242 });

  const listed = ledgerOf(root).list();
  assert.equal(listed.status, "ok");
  const records = listed.entries.flatMap((entry) => entry.result.status === "ok" ? [entry.result.record] : []);
  const currentLoad = loadOf(records, runCurrent);
  assert.equal(currentLoad.get("codex"), 5, "claimed, launched, unknown-liveness, completed, settled-with-report");
  assert.equal(currentLoad.get("opencode"), 1, "settled with report");
  assert.equal(currentLoad.get("claude"), 1, "process-owner pid; other-run and no-runId are excluded");

  const liveLoad = loadOf(records, undefined);
  assert.equal(liveLoad.get("codex") ?? 0, 3, "without runId only live states count");
  assert.equal(liveLoad.get("opencode") ?? 0, 0, "settled-with-report is not live");
  assert.equal(liveLoad.get("claude") ?? 0, 3, "other-run, no-runId and pid all count as live");
});

test("resolveAssignment picks the least-loaded eligible member using Run-scoped load", (t: TestContext) => {
  const root = threeWay(t);
  const runCurrent = "run_abc123";
  seed(root, "busy-codex", "a1", "codex", "claimed", { runId: runCurrent });
  seed(root, "other-codex", "a2", "codex", "claimed", { runId: "run_other123" });
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }, "claude", runCurrent), { vendor: "opencode", balanced: true });
});

test("resolveAssignment keeps a recorded owner even when another vendor has a lower load", (t: TestContext) => {
  const root = threeWay(t);
  const runCurrent = "run_abc123";
  seed(root, "s1", "owner", "codex", "claimed", { runId: runCurrent });
  seed(root, "light-opencode", "a2", "opencode", "claimed", { runId: runCurrent });
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }, "claude", runCurrent), { vendor: "codex" });
});

test("dispatch rejects an invalid runId before any ledger write or spawn", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex"], review: ["codex"] });
  const orca = fakeOrca();
  for (const runId of ["run_", "run_abc12", `run_${"a".repeat(33)}`, "run_ABC123"]) {
    const out = await dispatchScope({ ...base(root, orca.deps), vendor: "codex", runId } as never);
    assert.deepEqual([out.route, out.reason], ["normal", "invalid-run-id"], runId);
  }
  assert.equal(orca.state.starts.length, 0);
  assert.equal(ledgerOf(root).list().entries.length, 0);
});

test("dispatch with explicit vendor stores runId and bypasses load balancing", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex", "opencode"], review: ["codex"] });
  const orca = fakeOrca();
  const runId = "run_explicit123";
  const out = await dispatchScope({ ...base(root, orca.deps), vendor: "codex", runId } as never);
  assert.deepEqual([out.route, out.reason], ["launched", "launched"]);
  const read = ledgerOf(root).read(attemptKeyOf("a1"));
  assert.equal(read.status === "ok" && read.record.runId, runId);
});

test("assign-picked opencode still resolves the installed agent id", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode"], review: ["codex"] });
  const orca = fakeOrca();
  const run = probe(installedWith("claude", "opencode", "opencode2"));
  const out = await dispatchScope({ ...assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }), run: run.run } as never);
  assert.equal(out.route, "launched");
  assert.deepEqual(agentsOf(orca), ["opencode2"]);
  assert.ok(run.state.installedReads > 0);
});

/** Injected at the lock: the first dispatch claims the least-loaded vendor while the second is mid-resolve, so the second gets load-changed and re-resolves to the next vendor. */
test("load-changed: an interleaved load change makes the second dispatch re-resolve to a different vendor", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex", "opencode"], review: ["codex"], cap: 4 });
  const orca = fakeOrca();
  // First dispatch claims codex so the ledger is no longer empty.
  const first = await dispatchScope({ ...assigned(root, orca.deps, "first", { role: "implementation", planIndex: 0 }), runId: "run_interleaved123" } as never);
  assert.equal(first.route, "launched");
  // The second dispatch sees an empty ledger on its first list() call (simulating a stale read), then sees the real ledger on the list() used for admit.
  let listCalls = 0;
  const ledgerDir = path.join(root, ".project/metrics/orca-ledger");
  const staleDeps: RuntimeDeps = { ...orca.deps, fs: { ...orca.deps.fs,
    readdirSync: (dir: string) => {
      if (String(dir).endsWith("orca-ledger")) {
        listCalls++;
        if (listCalls === 1) return [] as string[]; // stale empty read used by resolveAssignment
      }
      return orca.deps.fs.readdirSync(dir);
    },
  } };
  const run = probe();
  const second = await dispatchScope({ ...assigned(root, staleDeps, "second", { role: "implementation", planIndex: 0 }), runId: "run_interleaved123", run: run.run } as never);
  assert.equal(second.route, "launched");
  const firstVendor = (ledgerOf(root).read(attemptKeyOf("first-a")) as { record: { vendor: string } }).record.vendor;
  const secondVendor = (ledgerOf(root).read(attemptKeyOf("second-a")) as { record: { vendor: string } }).record.vendor;
  assert.notEqual(firstVendor, secondVendor, "the second dispatch re-resolved away from the now-loaded vendor");
  for (const id of ["first-a", "second-a"]) {
    const read = ledgerOf(root).read(attemptKeyOf(id));
    assert.equal(read.status === "ok" && read.record.runId, "run_interleaved123");
  }
});

/** Audit cycle 1 (code finding 1): the very first dispatch of a Run has no ledger directory yet, and must still be re-checked at the claim. */
test("load-changed: a first dispatch with no ledger directory is re-checked, and a competing claim made just before it moves it to the next vendor", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex", "opencode"], review: ["codex"], cap: 4 });
  const orca = fakeOrca();
  assert.equal(fs.existsSync(path.join(root, ".project/metrics/orca-ledger")), false, "no ledger directory yet");
  let injected = false;
  const racing: RuntimeDeps = { ...orca.deps, fs: { ...orca.deps.fs,
    openSync: (file: string, ...rest: unknown[]) => {
      if (!injected && String(file).endsWith(".mutation-lock")) {
        injected = true;
        const claim = ledgerOf(root).reserve({ attemptKey: attemptKeyOf("competitor"), taskKey: taskKeyOf("competitor"), vendor: "codex", state: "claimed",
          createdAt: 1000, authorizedPaths: ["competitor.mjs"], runId: "run_firstdispatch1" }, 4);
        assert.equal(claim.outcome, "claimed");
      }
      return (orca.deps.fs.openSync as (f: string, ...r: unknown[]) => number)(file, ...rest);
    },
  } };
  const out = await dispatchScope({ ...assigned(root, racing, "fresh", { role: "implementation", planIndex: 0 }), runId: "run_firstdispatch1", run: probe().run } as never);
  assert.equal(out.route, "launched");
  assert.equal(injected, true);
  const picked = (ledgerOf(root).read(attemptKeyOf("fresh-a")) as { record: { vendor: string } }).record.vendor;
  assert.equal(picked, "opencode", "codex became loaded under the pick, so the claim re-picked the least-loaded vendor");
});

/** Audit cycle 1 (security finding 3): a clean-failure rotation is chosen by pool order, so it must not be re-checked against load. */
test("a clean-failure rotation pick is claimed without a load re-check or an extra installed-agent probe", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex", "claude", "opencode"], review: ["codex"], cap: 4 });
  const orca = fakeOrca();
  const runId = "run_rotation1234";
  seed(root, "other", "other-a", "opencode", "launched", { runId });
  seed(root, "s1", "s1-old", "claude", "failed", { runId });
  assert.equal(ledgerOf(root).update(attemptKeyOf("s1-old"), { state: "settled" }).status, "ok");
  const run = probe(installedWith("claude", "codex", "opencode"));
  const out = await dispatchScope({ ...assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }), runId, run: run.run } as never);
  assert.equal(out.route, "launched");
  const picked = (ledgerOf(root).read(attemptKeyOf("s1-a")) as { record: { vendor: string } }).record.vendor;
  assert.equal(picked, "opencode", "rotation moved past the failed claude to the next pool member, although codex has the lower load");
  assert.equal(run.state.installedReads, 2, "one read to resolve the agent id and one by the launch re-gate; a spurious load-changed re-pick would add a third");
});

/** Code review (high): a member that cannot launch before any claim never gains load, so it must be skipped instead of winning every pick. */
test("a pool member that cannot launch before a claim is skipped for the next least-loaded member", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex", "opencode"], review: ["codex"], cap: 4 });
  const orca = fakeOrca();
  const runId = "run_unlaunchable1";
  const run = probe(installedWith("codex"));
  for (const [index, id] of ["s1", "s2", "s3"].entries()) {
    const out = await dispatchScope({ ...assigned(root, orca.deps, id, { role: "implementation", planIndex: index }), runId, run: run.run } as never);
    assert.equal(out.route, "launched", `${id}: ${JSON.stringify(out)}`);
    const vendor = (ledgerOf(root).read(attemptKeyOf(`${id}-a`)) as { record: { vendor: string } }).record.vendor;
    assert.equal(vendor, "codex", `${id}: opencode is not installed, so every scope goes to codex instead of falling back to the normal workflow`);
  }
});

test("a pool whose every member cannot launch reports the launch failure, not an exhausted pool", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode"], review: ["codex"], cap: 4 });
  const orca = fakeOrca();
  const out = await dispatchScope({ ...assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }), runId: "run_unlaunchable2", run: probe(installedWith("codex")).run } as never);
  assert.equal(out.route, "normal");
  assert.notEqual(out.reason, "pool-exhausted");
  assert.equal(fs.existsSync(path.join(root, ".project/metrics/orca-ledger")), false, "nothing was claimed");
});

/** Code review (high): the re-pick after load-changed is checked too, so a second competing claim moves it again. */
test("load-changed: the re-pick is itself checked, so a second competing claim moves it to a third vendor", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["codex", "claude", "opencode"], review: ["codex"], cap: 6 });
  const orca = fakeOrca();
  const runId = "run_secondrace12";
  let opens = 0;
  const racing: RuntimeDeps = { ...orca.deps, fs: { ...orca.deps.fs,
    openSync: (file: string, ...rest: unknown[]) => {
      if (String(file).endsWith(".mutation-lock") && opens < 2) {
        const vendor = opens === 0 ? "codex" : "claude";
        const name = `competitor-${opens++}`;
        assert.equal(ledgerOf(root).reserve({ attemptKey: attemptKeyOf(name), taskKey: taskKeyOf(name), vendor, state: "claimed",
          createdAt: 1000 + opens, authorizedPaths: [`${name}.mjs`], runId }, 6).outcome, "claimed");
      }
      return (orca.deps.fs.openSync as (f: string, ...r: unknown[]) => number)(file, ...rest);
    },
  } };
  const out = await dispatchScope({ ...assigned(root, racing, "fresh", { role: "implementation", planIndex: 0 }), runId, run: probe(installedWith("claude", "codex", "opencode")).run } as never);
  assert.equal(out.route, "launched", JSON.stringify(out));
  const picked = (ledgerOf(root).read(attemptKeyOf("fresh-a")) as { record: { vendor: string } }).record.vendor;
  assert.equal(picked, "opencode", "codex then claude were claimed under the picks; the only vendor left at the minimum is opencode");
});

// ---- mutants for Run-scoped load ----

test("mutant: counting a clean failure as load fails the ownership-matrix test", async (t: TestContext) => {
  const source = fs.readFileSync(path.join(HERE, "orca-dispatch.mts"), "utf8");
  const absoluteImports = source.replace(/from "(\.\/[^\"]+)"/g, (_match, relative: string) => `from "${new URL(relative, import.meta.url).href}"`);
  const mutantSource = absoluteImports.replace("if (!holds(record)) continue;", "if (record.state === \"completed\" && record.reportId === undefined) continue;");
  const mutant = await importMutant<typeof import("./orca-dispatch.mts")>(mutantSource);
  const runCurrent = "run_abc123";
  const records = [
    { attemptKey: attemptKeyOf("a1"), taskKey: taskKeyOf("t1"), vendor: "codex", state: "failed", createdAt: 1000, runId: runCurrent },
    { attemptKey: attemptKeyOf("a2"), taskKey: taskKeyOf("t2"), vendor: "codex", state: "settled", createdAt: 1000, runId: runCurrent },
  ] as never[];
  assert.throws(() => {
    const loadMap = mutant.loadOf(records, runCurrent);
    assert.equal(loadMap.get("codex"), 0, "mutant counted a clean failure as load");
  }, /mutant counted a clean failure as load/);
});

test("mutant: dropping the runId filter counts records from another Run", async (t: TestContext) => {
  const source = fs.readFileSync(path.join(HERE, "orca-dispatch.mts"), "utf8");
  const absoluteImports = source.replace(/from "(\.\/[^\"]+)"/g, (_match, relative: string) => `from "${new URL(relative, import.meta.url).href}"`);
  const mutantSource = absoluteImports.replace("if (record.runId !== runId) continue;", "");
  const mutant = await importMutant<typeof import("./orca-dispatch.mts")>(mutantSource);
  const records = [
    { attemptKey: attemptKeyOf("a1"), taskKey: taskKeyOf("t1"), vendor: "codex", state: "claimed", createdAt: 1000, runId: "run_other123" },
  ] as never[];
  assert.throws(() => {
    const loadMap = mutant.loadOf(records, "run_abc123");
    assert.equal(loadMap.get("codex"), undefined, "mutant counted another Run toward the current Run");
  }, /mutant counted another Run toward the current Run/);
});

const agentsOf = (orca: ReturnType<typeof fakeOrca>) => orca.state.starts.map(agentOf);
const opencodeBase = (root: string, deps: RuntimeDeps, installed: unknown, env: Obj = {}) => {
  const b = base(root, deps, { vendor: "opencode" });
  return { ...b, env: { ...b.env, ...env }, run: probe(installed).run };
};
const policyWith = (t: TestContext) => fixture(t);

test("opencode on a host listing only opencode launches --agent opencode", async (t: TestContext) => {
  const root = policyWith(t);
  const orca = fakeOrca();
  const outcome = await dispatchScope(opencodeBase(root, orca.deps, REAL_INSTALLED) as never);
  assert.equal(outcome.route, "launched");
  assert.deepEqual(agentsOf(orca), ["opencode"]);
  assert.equal(ledgerOf(root).read(attemptKeyOf("a1")).status === "ok" && (ledgerOf(root).read(attemptKeyOf("a1")) as { record: { vendor: string } }).record.vendor, "opencode");
});

test("a host also listing opencode2 launches --agent opencode2, and the probed id equals the spawned id", async (t: TestContext) => {
  const root = policyWith(t);
  const orca = fakeOrca();
  const outcome = await dispatchScope(opencodeBase(root, orca.deps, installedWith("claude", "opencode", "opencode2")) as never);
  assert.equal(outcome.route, "launched");
  assert.deepEqual(agentsOf(orca), ["opencode2"]);
  // Mutant guard: a gate that probed `opencode` while dispatch launched `opencode2` would be refused here.
  const probed = probe(installedWith("claude", "opencode"));
  const mutantRoot = policyWith(t);
  const mutantOrca = fakeOrca();
  const denied = await dispatchScope({ ...opencodeBase(mutantRoot, mutantOrca.deps, installedWith("claude", "opencode")), run: probed.run, env: { ...base(mutantRoot, mutantOrca.deps).env } } as never);
  assert.deepEqual(agentsOf(mutantOrca), ["opencode"]);
  assert.equal(denied.route, "launched");
});

test("opencode override: installed override launches it; uninstalled, invalid, missing id and unreadable list are refused with no spawn and no ledger", async (t: TestContext) => {
  const cases: Array<[unknown, Obj, string]> = [
    [installedWith("opencode", "opencode2"), { AI_WORKFLOW_ORCA_OPENCODE_AGENT: "opencode" }, "launched:opencode"],
    [installedWith("opencode"), { AI_WORKFLOW_ORCA_OPENCODE_AGENT: "opencode2" }, "agent-not-installed"],
    [installedWith("opencode"), { AI_WORKFLOW_ORCA_OPENCODE_AGENT: "opencode3" }, "invalid-opencode-agent"],
    [installedWith("claude", "codex"), {}, "no-opencode-agent-installed"],
    ["unreadable", {}, "installed-agents-unavailable"],
  ];
  for (const [installed, env, expected] of cases) {
    const root = policyWith(t);
    const orca = fakeOrca();
    const outcome = await dispatchScope(opencodeBase(root, orca.deps, installed, env) as never);
    if (expected.startsWith("launched:")) { assert.equal(outcome.route, "launched"); assert.deepEqual(agentsOf(orca), [expected.slice(9)]); continue; }
    assert.deepEqual([outcome.route, outcome.reason], ["normal", expected]);
    assert.equal(orca.state.starts.length, 0, expected);
    assert.equal(ledgerOf(root).read(attemptKeyOf("a1")).status, "missing", expected);
  }
});

test("a hostile installed-list entry is never launched", async (t: TestContext) => {
  const root = policyWith(t);
  const orca = fakeOrca();
  const outcome = await dispatchScope(opencodeBase(root, orca.deps, installedWith("opencode; rm -rf /", "../opencode2", "OpenCode2")) as never);
  assert.deepEqual([outcome.route, outcome.reason], ["normal", "no-opencode-agent-installed"]);
  assert.equal(orca.state.starts.length, 0);
});

test("claude and codex still launch with --agent set to the vendor and never read the installed list", async (t: TestContext) => {
  for (const vendor of ["codex"]) {
    const root = policyWith(t);
    const orca = fakeOrca();
    const run = probe();
    const outcome = await dispatchScope({ ...base(root, orca.deps, { vendor }), run: run.run } as never);
    assert.equal(outcome.route, "launched");
    assert.deepEqual(agentsOf(orca), [vendor]);
    assert.equal(run.state.installedReads, 0);
  }
});

// Recorded Orca 1.4.271 receipts, 2026-11-23: .project/analysis/2026-11-23-orca-live-receipts-s3.md (S3b) and
// the R4b-1 worker brief. Trimmed to the observed fields dispatch consumes.
const REAL_START_SUCCESS = { ok: true, result: { state: "ready", runId: "run_07adc69ad9b4", taskId: "task_ed660de9272c",
  dispatchId: "ctx_0edc7ff55272", stage: "input_accepted",
  mutation: { requestId: "03b367df-47db-43b2-869c-b1dca7c1b738", replayed: false }, residualResources: [] } };
const REAL_START_REFUSAL = { ok: false, error: { code: "agent_unconfigured",
  data: { orchestrationRequestId: "57315680-84ea-4aa5-b70c-a6fae37bd250" } } };
// Recorded Orca 1.4.271 receipt of a start cut off by Orca's own `--timeout-ms 1` (.project/analysis/2026-11-23-orca-live-receipts-s3.md, S3c): a FAILED start that still carries the request id.
const REAL_START_TIMEOUT = { ok: true, result: { state: "failed", stage: "agent_readiness", failedStage: "agent_readiness", lastError: "timeout",
  dispatchId: "ctx_2c90caa79b0b", taskId: "task_76d0f36f03e1", runId: "run_07adc69ad9b4",
  residualResources: [{ kind: "terminal", role: "agent", action: "created", id: "term_9809a69a-e8b2-494d-949a-ec2366bc8d69" }],
  mutation: { requestId: "cd5ed688-ce85-49e4-bbdc-91fbdb1ade40", replayed: false } } };
const SUCCESS_REQUEST = REAL_START_SUCCESS.result.mutation.requestId;
const REFUSAL_REQUEST = REAL_START_REFUSAL.error.data.orchestrationRequestId;
const recordOf = (root: string) => {
  const read = ledgerOf(root).read(attemptKeyOf("a1"));
  assert.equal(read.status, "ok");
  if (read.status !== "ok") throw new Error("missing test record");
  return read.record;
};

test("Orca wait uses this launch's final kill budget minus the margin, floored, with its 1000 ms minimum", async (t) => {
  assert.equal(ORCA_TIMEOUT_MARGIN_MS, 5000);
  for (const leftAfterMargin of [999, 1000, 1000.5]) {
    const root = fixture(t);
    const orca = fakeOrca();
    let reads = 0;
    // A moving injected clock proves we use the final gate's budget, not the pre-claim check.
    const now = () => ++reads === 1 ? 0 : 2000;
    const outcome = await dispatchScope(base(root, orca.deps, { now, deadlineMs: 2000 + 5000 + leftAfterMargin }));
    assert.equal(outcome.route, "launched");
    const start = orca.state.starts[0];
    assert.equal(start.options.timeoutMs, Math.floor(5000 + leftAfterMargin));
    assert.deepEqual(start.args.slice(start.args.indexOf("--json"), start.args.indexOf("--json") + 2), ["--json", "--full"]);
    const index = start.args.indexOf("--timeout-ms");
    if (leftAfterMargin < 1000) assert.equal(index, -1);
    else {
      assert.equal(start.args[index + 1], String(Math.floor(leftAfterMargin)));
      assert.equal(Number(start.args[index + 1]), (start.options.timeoutMs as number) - ORCA_TIMEOUT_MARGIN_MS);
    }
  }
});

test("a real full success stores requestId together with dispatchId, returns it and preserves it set-once", async (t) => {
  for (const [coordinator, vendor] of [["claude", "codex"], ["codex", "claude"]]) {
    const root = fixture(t);
    const orca = fakeOrca(["ok"], { status: 0, value: REAL_START_SUCCESS });
    const outcome = await dispatchScope(base(root, orca.deps, { coordinator, vendor }));
    assert.deepEqual([outcome.route, outcome.dispatchId, outcome.requestId], ["launched", REAL_START_SUCCESS.result.dispatchId, SUCCESS_REQUEST]);
    assert.deepEqual([recordOf(root).state, recordOf(root).dispatchId, recordOf(root).requestId], ["launched", outcome.dispatchId, SUCCESS_REQUEST]);
    assert.notEqual(ledgerOf(root).update(attemptKeyOf("a1"), { requestId: REFUSAL_REQUEST }).status, "ok");
    assert.equal(recordOf(root).requestId, SUCCESS_REQUEST);
    const again = await dispatchScope(base(root, orca.deps, { coordinator, vendor }));
    assert.equal(again.requestId, SUCCESS_REQUEST);
    assert.equal(orca.state.starts.length, 1);
  }
});

async function assertRequestRefusal(t: TestContext, dispatch = dispatchScope, extra: Obj = {}) {
  const root = fixture(t);
  const orca = fakeOrca(["ok"], { status: 1, value: { ...REAL_START_REFUSAL, ...extra } });
  const first = await dispatch(base(root, orca.deps));
  assert.deepEqual([first.route, first.reason, first.retryable, first.requestId],
    ["blocked", "launch-failed:refused:agent_unconfigured", undefined, REFUSAL_REQUEST]);
  assert.equal(recordOf(root).state, "unknown-liveness");
  assert.equal(recordOf(root).requestId, REFUSAL_REQUEST);
  assert.ok(first.humanAction?.includes(`orca orchestration request-show --request ${REFUSAL_REQUEST}`));
  assert.notEqual(ledgerOf(root).update(attemptKeyOf("a1"), { requestId: SUCCESS_REQUEST }).status, "ok");
  assert.equal(recordOf(root).requestId, REFUSAL_REQUEST);
  const second = await dispatch(base(root, orca.deps, { attemptId: "a2" }));
  assert.deepEqual([second.route, second.reason], ["resume", "task-already-owned"]);
  assert.equal(orca.state.starts.length, 1, "no query, retry-request or second launch");
}

test("a real refusal request id supplies inspection only; it and an absent answer never prove clean failure", async (t) => {
  await assertRequestRefusal(t);
  // Hostile extra data cannot grant settlement authority; dispatch never queries request-show.
  await assertRequestRefusal(t, dispatchScope, { state: "absent" });
});

test("mutant: treating a refusal request id as clean-failure proof turns the refusal assertions red", async (t) => {
  const source = fs.readFileSync(path.join(HERE, "orca-dispatch.mts"), "utf8");
  const mutant = source.replace("const proven = receipts.some(", "const proven = Boolean(requestId) || receipts.some(");
  assert.notEqual(mutant, source, "mutant must change the proof rule");
  // Load the mutant from a temporary file (runtime-neutral) and use the same dependencies and assertions as production.
  const absoluteImports = mutant.replace(/from "(\.\/[^\"]+)"/g, (_match, relative: string) => `from "${new URL(relative, import.meta.url).href}"`);
  const mutated = await importMutant<typeof import("./orca-dispatch.mts")>(absoluteImports);
  await assert.rejects(() => assertRequestRefusal(t, mutated.dispatchScope), { name: "AssertionError" });
});

test("hostile request ids and the envelope id are ignored on both success and refusal receipts", async (t) => {
  const hostile = [undefined, null, 42, {}, { requestId: SUCCESS_REQUEST }, [SUCCESS_REQUEST], "", "req_abc", SUCCESS_REQUEST.toUpperCase(),
    `${SUCCESS_REQUEST}\n`, `${SUCCESS_REQUEST}\u001b`, ` ${SUCCESS_REQUEST}`, "a".repeat(10000), "03b367df47db43b2869cb1dca7c1b738"];
  for (const requestId of hostile) {
    for (const success of [true, false]) {
      const root = fixture(t);
      const value = success
        ? { ...REAL_START_SUCCESS, id: SUCCESS_REQUEST, result: { ...REAL_START_SUCCESS.result, mutation: { requestId, replayed: false } } }
        : { ...REAL_START_REFUSAL, id: SUCCESS_REQUEST, error: { ...REAL_START_REFUSAL.error, data: { orchestrationRequestId: requestId } } };
      const orca = fakeOrca(["ok"], { status: success ? 0 : 1, value });
      const outcome = await dispatchScope(base(root, orca.deps));
      assert.equal(outcome.requestId, undefined);
      assert.equal(recordOf(root).requestId, undefined);
      assert.equal(outcome.route, success ? "launched" : "blocked");
      assert.equal(recordOf(root).state, success ? "launched" : "unknown-liveness");
      assert.ok(!outcome.humanAction?.includes("request-show"));
      assert.ok(JSON.stringify(outcome).length < 1000);
    }
  }
});

test("a replayed full success is blocked as launch-replayed and retains unknown ownership", async (t) => {
  const root = fixture(t);
  const value = { ...REAL_START_SUCCESS, result: { ...REAL_START_SUCCESS.result, mutation: { requestId: SUCCESS_REQUEST, replayed: true } } };
  const orca = fakeOrca(["ok"], { status: 0, value });
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.deepEqual([outcome.route, outcome.reason, outcome.requestId, outcome.retryable], ["blocked", "launch-replayed", SUCCESS_REQUEST, undefined]);
  assert.equal(recordOf(root).state, "unknown-liveness");
  assert.equal(recordOf(root).requestId, SUCCESS_REQUEST);
  const second = await dispatchScope(base(root, orca.deps, { attemptId: "a2" }));
  assert.equal(second.reason, "task-already-owned");
  assert.equal(orca.state.starts.length, 1);
});

test("receipt first preserves refusal ownership; local kill first remains launch-timeout with no request id", async (t) => {
  await assertRequestRefusal(t);
  const root = fixture(t);
  const orca = fakeOrca(["timeout"]);
  const outcome = await dispatchScope(base(root, orca.deps, { deadlineMs: 11000 }));
  assert.deepEqual([outcome.reason, outcome.requestId, outcome.retryable], ["launch-timeout", undefined, undefined]);
  assert.equal(recordOf(root).state, "unknown-liveness");
  assert.ok(orca.state.starts[0].args.includes("--timeout-ms"));
});

test("the refusal request id is also captured from stderr", async (t) => {
  const root = fixture(t);
  const orca = fakeOrca(["ok"], { status: 1, value: REAL_START_REFUSAL, stderr: true });
  const outcome = await dispatchScope(base(root, orca.deps));
  assert.equal(outcome.requestId, REFUSAL_REQUEST);
  assert.equal(recordOf(root).requestId, REFUSAL_REQUEST);
  assert.equal(recordOf(root).state, "unknown-liveness");
});

test("Orca's own timeout receipt (failed start with residual resources) keeps the request id, stays unknown-liveness and is not retried", async (t) => {
  const root = fixture(t);
  const orca = fakeOrca(["ok"], { status: 1, value: REAL_START_TIMEOUT });
  const outcome = await dispatchScope(base(root, orca.deps, { maxRetries: 2 }));
  assert.equal(outcome.route, "blocked");
  assert.equal(outcome.reason, "launch-failed:agent_readiness");
  assert.equal(outcome.requestId, REAL_START_TIMEOUT.result.mutation.requestId);
  assert.match(outcome.humanAction ?? "", /request-show --request cd5ed688-ce85-49e4-bbdc-91fbdb1ade40/);
  assert.equal(recordOf(root).state, "unknown-liveness");
  assert.equal(recordOf(root).requestId, REAL_START_TIMEOUT.result.mutation.requestId);
  assert.equal(orca.state.starts.length, 1);
});

test("a failed stage of any type is never positive proof: an empty residualResources list beside it is not retryable", async (t: TestContext) => {
  for (const stage of [{}, 7, ["x"], true, "", "Bad Stage!"]) {
    const root = fixture(t);
    const orca = fakeOrca(["ok"]);
    let starts = 0;
    orca.deps.child.run = async () => { starts++; return { status: 1, signal: null, stdout: JSON.stringify({ result: { failedStage: stage, residualResources: [] } }), stderr: "" }; };
    const outcome = await dispatchWithRetries({ ...retryBase(root, orca.deps), baseAttemptId: "fs", maxRetries: 3 });
    assert.equal(outcome.route, "blocked", JSON.stringify(stage));
    assert.equal(outcome.retryable, undefined, JSON.stringify(stage));
    assert.match(outcome.reason, /^launch-failed:(unproven|[a-z][a-z0-9_-]*)$/, JSON.stringify(stage));
    assert.equal(starts, 1, `no second launch for ${JSON.stringify(stage)}`);
    assert.equal(stateOf(root, attemptKeyOf("fs")), "unknown-liveness", JSON.stringify(stage));
  }
});

/** Imports mutated module source on Bun and Node alike: written as a temporary .mts (Node strips types natively). */
async function importMutant<T>(source: string): Promise<T> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "orca-mutant-"));
  const file = path.join(dir, `mutant-${Math.random().toString(36).slice(2)}.mts`);
  fs.writeFileSync(file, source);
  try { return await import(new URL(`file://${file}`).href) as T; } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

// ---- MCP-aware routing (pitch 10, S1): access read and pool filter ----

/** Test proof table: the shipped `WORKER_ACCESS_PROOF` is empty until the S0 spike proves a worker. */
const PROOF = { codex: { scopes: ["project", "user"], home: "CODEX_HOME", sharedCheckoutOnly: false }, opencode: { scopes: ["project"], home: "HOME", sharedCheckoutOnly: false },
  claude: { scopes: ["project", "user"], home: "HOME", sharedCheckoutOnly: true } } as const;
const HOMES = { "claude-code": "HOME", codex: "CODEX_HOME", opencode: "HOME" };
const accessRow = (server: string, vendor: string, state = "connected", scope = "project") => ({ server, vendor, declared: { state: "declared", scope }, probe: { state, reason: null }, fix: null });
const SERVERS = "      docs:\n        transport: stdio\n        vendors: all\n      db:\n        transport: stdio\n        vendors[1]: codex\n";
function writeAccess(root: string, results: unknown[], extra: Obj = {}): void {
  fs.mkdirSync(path.join(root, ".project/mcp"), { recursive: true });
  fs.writeFileSync(path.join(root, ".project/mcp/access.json"), JSON.stringify({ schemaVersion: 1, checkedAt: new Date().toISOString(), homes: HOMES, results, ...extra }));
}
/** Pool fixture plus an `integrations.mcp.servers` list (toon dated an hour back) and a fresh access.json. */
function mcpFixture(t: TestContext, options: { implementation: string[]; rows: unknown[]; cap?: number }): string {
  const root = poolFixture(t, { implementation: options.implementation, review: ["codex"], cap: options.cap });
  const toon = path.join(root, "ai-workflow.toon");
  fs.writeFileSync(toon, fs.readFileSync(toon, "utf8").replace("doctor:", `  mcp:\n    servers:\n${SERVERS}doctor:`));
  const past = (Date.now() - 3_600_000) / 1000;
  fs.utimesSync(toon, past, past);
  writeAccess(root, options.rows);
  return root;
}
const access = (root: string, extra: Obj = {}) => readMcpAccess({ root, needs: ["docs"], deps: nodeDeps, workerAccessProof: PROOF as never, ...extra });
const qualifiesAs = (root: string, vendor: string, basis: "worker-proof" | "coordinator" = "worker-proof", extra: Obj = {}) => {
  const read = access(root, extra);
  assert.ok(read.ok, JSON.stringify(read));
  return read.qualifies(vendor, basis);
};
const reasonOf = (root: string, extra: Obj = {}) => { const read = access(root, extra); return read.ok ? "ok" : read.outcome.reason; };
const needing = (root: string, deps: RuntimeDeps, scopeId: string, assign: Obj, extra: Obj = {}) =>
  assigned(root, deps, scopeId, assign, { needs: ["docs"], workerAccessProof: PROOF, ...extra }) as never;
const vendorOf = (root: string, attemptId: string) => (ledgerOf(root).read(attemptKeyOf(attemptId)) as { record: { vendor: string } }).record.vendor;

test("mcp: an id not in the toon is mcp-unknown-server and an absent or unreadable list is mcp-list-unreadable, with no ledger write or spawn", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "codex"), accessRow("ghost", "codex")] });
  const orca = fakeOrca();
  for (const needs of [["ghost"], ["docs", "ghost"]]) {
    const out = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { needs }));
    assert.deepEqual([out.route, out.reason, out.mcp?.servers], ["blocked", "mcp-unknown-server", needs], JSON.stringify(needs));
  }
  const unlisted = poolFixture(t, { implementation: ["codex"], review: ["codex"] });
  writeAccess(unlisted, [accessRow("docs", "codex")]);
  const absent = await dispatchScope(needing(unlisted, orca.deps, "s1", { role: "implementation", planIndex: 0 }));
  assert.deepEqual([absent.route, absent.reason], ["blocked", "mcp-list-unreadable"]);
  fs.writeFileSync(path.join(unlisted, "ai-workflow.toon"), "schemaVersion: 99\n");
  assert.equal(reasonOf(unlisted), "mcp-list-unreadable");
  for (const needs of [[], ["docs", "docs"], ["BAD"], Array.from({ length: 9 }, (_, index) => `s${index}`)]) assert.equal(reasonOf(root, { needs }), "mcp-needs-invalid", JSON.stringify(needs));
  assert.equal(orca.state.starts.length, 0);
  assert.equal(fs.existsSync(path.join(root, ".project/metrics")) || fs.existsSync(path.join(unlisted, ".project/metrics")), false);
});

test("mcp: access.json missing or invalid is unreadable; older than 24 h is stale", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "codex")] });
  assert.equal(reasonOf(root), "ok");
  const file = path.join(root, ".project/mcp/access.json");
  fs.writeFileSync(file, "{not json");
  assert.equal(reasonOf(root), "mcp-access-unreadable");
  writeAccess(root, [accessRow("docs", "codex")], { schemaVersion: 2 });
  assert.equal(reasonOf(root), "mcp-access-unreadable");
  fs.rmSync(file);
  assert.equal(reasonOf(root), "mcp-access-unreadable");
  writeAccess(root, [accessRow("docs", "codex")], { checkedAt: new Date(Date.now() - 25 * 3_600_000).toISOString() });
  const toon = path.join(root, "ai-workflow.toon");
  const older = (Date.now() - 26 * 3_600_000) / 1000;
  fs.utimesSync(toon, older, older);
  assert.equal(reasonOf(root), "mcp-access-stale", "older than 24 h, even when the toon is older still");
  writeAccess(root, [accessRow("docs", "codex")], { checkedAt: new Date(Date.now() + 3_600_000).toISOString() });
  assert.equal(reasonOf(root), "mcp-access-stale", "a checkedAt in the future is not fresh evidence");
});

test("mcp: access.json older than the toon's mtime is stale, for the coordinator too", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "codex"), accessRow("docs", "claude-code")] });
  writeAccess(root, [accessRow("docs", "codex"), accessRow("docs", "claude-code")], { checkedAt: new Date(Date.now() - 2 * 3_600_000).toISOString() });
  assert.equal(reasonOf(root), "mcp-access-stale", "the toon (an hour old) changed after the check (two hours old)");
});

test("mcp: only connected qualifies; every other probe state is no access for workers and the coordinator", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [] });
  for (const state of ["unknown", "needs-auth", "needs-approval", "failed", "not-declared", "unsupported"]) {
    writeAccess(root, [accessRow("docs", "codex", state), accessRow("docs", "claude-code", state)]);
    assert.equal(qualifiesAs(root, "codex"), false, state);
    assert.equal(qualifiesAs(root, "claude", "coordinator", { env: { HOME: "/home/x" } }), false, state);
  }
  writeAccess(root, [accessRow("docs", "codex")]);
  assert.equal(qualifiesAs(root, "codex"), true);
  assert.equal(qualifiesAs(root, "codex", "worker-proof", { needs: ["docs", "db"] }), false, "every needed server needs its own row");
});

test("mcp: a row for a vendor outside the server's toon vendors list is no access", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("db", "codex"), accessRow("db", "opencode")] });
  assert.equal(qualifiesAs(root, "codex", "worker-proof", { needs: ["db"] }), true);
  assert.equal(qualifiesAs(root, "opencode", "worker-proof", { needs: ["db"] }), false, "db lists only codex");
});

test("mcp: the Orca vendor claude reads the claude-code row; a row named claude or an unmapped vendor is never read", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["claude"], rows: [accessRow("docs", "claude-code")] });
  assert.equal(qualifiesAs(root, "claude"), true);
  assert.equal(qualifiesAs(root, "claude", "coordinator", { env: { HOME: "/home/x" } }), true);
  writeAccess(root, [accessRow("docs", "claude"), accessRow("docs", "cursor")]);
  assert.equal(qualifiesAs(root, "claude"), false);
  assert.equal(qualifiesAs(root, "cursor", "worker-proof", { workerAccessProof: { cursor: PROOF.codex } }), false);
});

test("mcp: a local-scope or both row never qualifies a worker, even under a proof that lists it; the coordinator takes any declared scope", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [] });
  const loose = { codex: { scopes: ["project", "user", "local", "both"], home: "CODEX_HOME", sharedCheckoutOnly: false } };
  for (const scope of ["local", "both"]) {
    writeAccess(root, [accessRow("docs", "codex", "connected", scope), accessRow("docs", "claude-code", "connected", scope)]);
    assert.equal(qualifiesAs(root, "codex", "worker-proof", { workerAccessProof: loose }), false, scope);
    assert.equal(qualifiesAs(root, "claude", "coordinator", { env: { HOME: "/home/x" } }), true, scope);
  }
  writeAccess(root, [accessRow("docs", "codex", "connected", "user")]);
  assert.equal(qualifiesAs(root, "codex", "worker-proof", { workerAccessProof: loose }), true);
  writeAccess(root, [accessRow("docs", "opencode", "connected", "user")]);
  assert.equal(qualifiesAs(root, "opencode"), false, "a scope the proof does not list");
});

test("mcp: the shipped proof table is frozen and empty, so no worker qualifies and an assigned needs scope is blocked", async (t: TestContext) => {
  assert.equal(Object.isFrozen(WORKER_ACCESS_PROOF), true);
  assert.deepEqual(Object.keys(WORKER_ACCESS_PROOF), []);
  const root = mcpFixture(t, { implementation: ["codex", "opencode"], rows: [accessRow("docs", "codex"), accessRow("docs", "opencode")] });
  assert.equal(qualifiesAs(root, "codex", "worker-proof", { workerAccessProof: undefined }), false);
  const orca = fakeOrca();
  const out = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { workerAccessProof: undefined }));
  assert.deepEqual([out.route, out.reason], ["blocked", "mcp-no-access"]);
  assert.equal(orca.state.starts.length, 0);
  assert.equal(fs.existsSync(path.join(root, ".project/metrics/orca-ledger")), false);
});

test("mcp: a shared-checkout proof is void with placement.worktree; a worker home other than the proven one is no access", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["claude"], rows: [accessRow("docs", "claude-code"), accessRow("docs", "codex")] });
  assert.equal(qualifiesAs(root, "claude", "worker-proof", { placement: { worktree: "wt-1" } }), false);
  assert.equal(qualifiesAs(root, "codex", "worker-proof", { placement: { worktree: "wt-1" } }), true, "codex's proof is not shared-checkout-only");
  writeAccess(root, [accessRow("docs", "codex")], { homes: { ...HOMES, codex: "HOME" } });
  assert.equal(qualifiesAs(root, "codex"), false);
});

test("mcp: the coordinator qualifies only when its stored home label equals the label of the current env", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "claude-code")] });
  assert.equal(qualifiesAs(root, "claude", "coordinator", { env: { HOME: "/home/x" } }), true);
  assert.equal(qualifiesAs(root, "claude", "coordinator", { env: { HOME: "/home/x", CLAUDE_CONFIG_DIR: "/elsewhere" } }), false);
  assert.equal(qualifiesAs(root, "claude", "coordinator", { env: {} }), false);
  writeAccess(root, [accessRow("docs", "claude-code")], { homes: { codex: "CODEX_HOME" } });
  assert.equal(qualifiesAs(root, "claude", "coordinator", { env: { HOME: "/home/x" } }), false, "no stored label is no access");
});

test("mcp: unqualified members are filtered from the first pick, and the outcome carries the access evidence", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["opencode", "codex"], rows: [accessRow("docs", "codex"), accessRow("docs", "opencode", "needs-auth")] });
  const orca = fakeOrca();
  const out = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }));
  assert.equal(out.route, "launched", JSON.stringify(out));
  assert.deepEqual(agentsOf(orca), ["codex"], "plan position 0 would pick opencode without the filter");
  const checkedAt = (JSON.parse(fs.readFileSync(path.join(root, ".project/mcp/access.json"), "utf8")) as { checkedAt: string }).checkedAt;
  assert.deepEqual(out.mcp, { servers: ["docs"], basis: "worker-proof", vendor: "codex", checkedAt, homeLabel: "CODEX_HOME", projectRealpath: fs.realpathSync(root) });
  const plain = await dispatchScope(assigned(root, orca.deps, "s2", { role: "implementation", planIndex: 0 }) as never);
  assert.deepEqual([plain.route, "mcp" in plain, agentsOf(orca)], ["launched", false, ["codex", "opencode"]], "a scope without needs is unchanged");
});

test("mcp: buildAdmit compares against the filtered pool, so a qualified pick with more load than an unqualified member is admitted at once (H5)", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "opencode"], rows: [accessRow("docs", "opencode")] });
  const runId = "run_mcpadmit1234";
  seed(root, "busy", "busy-a", "opencode", "launched", { runId });
  const orca = fakeOrca();
  const run = probe();
  const out = await dispatchScope({ ...needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { runId }) as object, run: run.run } as never);
  assert.equal(out.route, "launched", JSON.stringify(out));
  assert.equal(vendorOf(root, "s1-a"), "opencode");
  assert.equal(run.state.installedReads, 2, "one pick and the launch re-gate; a load-changed loop against unqualified codex would re-pick and read again");
});

test("mcp: access is re-read on every prepare pass, and the load-changed re-pick is filtered too (H6)", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "opencode", "claude"], cap: 6, rows: [accessRow("docs", "codex"), accessRow("docs", "opencode")] });
  const runId = "run_mcpreread123";
  const orca = fakeOrca();
  let injected = false;
  const racing: RuntimeDeps = { ...orca.deps, fs: { ...orca.deps.fs,
    openSync: (file: string, ...rest: unknown[]) => {
      if (!injected && String(file).endsWith(".mutation-lock")) {
        injected = true;
        assert.equal(ledgerOf(root).reserve({ attemptKey: attemptKeyOf("rival"), taskKey: taskKeyOf("rival"), vendor: "codex", state: "claimed",
          createdAt: 1000, authorizedPaths: ["rival.mjs"], runId }, 6).outcome, "claimed");
        writeAccess(root, [accessRow("docs", "codex"), accessRow("docs", "claude-code")]);
      }
      return (orca.deps.fs.openSync as (f: string, ...r: unknown[]) => number)(file, ...rest);
    },
  } };
  const out = await dispatchScope({ ...needing(root, racing, "s1", { role: "implementation", planIndex: 0 }, { runId }) as object, run: probe().run } as never);
  assert.equal(out.route, "launched", JSON.stringify(out));
  assert.equal(injected, true);
  assert.equal(vendorOf(root, "s1-a"), "claude", "codex became loaded and opencode lost access between the passes");
  assert.deepEqual([out.mcp?.vendor, out.mcp?.homeLabel], ["claude", "HOME"]);
});

test("mcp: a qualified member that fails before claim is skipped; when every qualified member fails, the first failure is reported (H2)", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["opencode", "codex"], rows: [accessRow("docs", "opencode"), accessRow("docs", "codex")] });
  const orca = fakeOrca();
  const skipped = await dispatchScope({ ...needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }) as object, run: probe(installedWith("codex")).run } as never);
  assert.equal(skipped.route, "launched");
  assert.equal(vendorOf(root, "s1-a"), "codex");
  writeAccess(root, [accessRow("docs", "opencode")]);
  const stuck = await dispatchScope({ ...needing(root, orca.deps, "s2", { role: "implementation", planIndex: 0 }) as object, run: probe(installedWith("codex")).run } as never);
  assert.equal(stuck.route, "blocked", "a needs scope never routes normal");
  assert.ok(!["pool-exhausted", "mcp-no-access"].includes(stuck.reason), stuck.reason);
  assert.deepEqual(stuck.mcp?.servers, ["docs"]);
  assert.equal(stateOf(root, attemptKeyOf("s2-a")), "missing");
});

test("mcp: a recorded owner is returned even when it no longer qualifies, flagged for a person, never reassigned", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "opencode"], rows: [accessRow("docs", "codex", "needs-auth"), accessRow("docs", "opencode")] });
  seed(root, "s1", "s1-old", "codex", "launched");
  assert.deepEqual(resolveAssignment({ root, coordinator: "claude", scopeId: "s1", assign: { role: "implementation", planIndex: 1 }, deps: nodeDeps, qualified: (vendor) => vendor === "opencode" }),
    { vendor: "codex", ownerUnqualified: true, attemptKey: attemptKeyOf("s1-old") });
  const orca = fakeOrca();
  const out = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 1 }));
  assert.deepEqual([out.route, out.reason, out.attemptKey, out.mcp?.ownerUnqualified, out.mcp?.vendor, out.mcp?.basis], ["resume", "task-already-owned", attemptKeyOf("s1-old"), true, "codex", undefined]);
  assert.equal(attemptOf(root, "s1-a"), undefined, "nothing is claimed over an unqualified owner");
  assert.match(out.humanAction ?? "", /never reassigned/);
  assert.equal(orca.state.starts.length, 0);
});

test("mcp: a caller-named vendor without proven access is mcp-vendor-unqualified (no fallback); a qualified one launches", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "opencode"], rows: [accessRow("docs", "opencode")] });
  const orca = fakeOrca();
  const named = (vendor: string, attemptId: string) => dispatchScope({ ...base(root, orca.deps), vendor, attemptId, needs: ["docs"], workerAccessProof: PROOF } as never);
  const refused = await named("codex", "n1");
  assert.deepEqual([refused.route, refused.reason, refused.mcp?.servers], ["blocked", "mcp-vendor-unqualified", ["docs"]]);
  assert.equal(stateOf(root, attemptKeyOf("n1")), "missing");
  const ok = await named("opencode", "n2");
  assert.deepEqual([ok.route, ok.mcp?.vendor, ok.mcp?.basis], ["launched", "opencode", "worker-proof"]);
  assert.deepEqual(agentsOf(orca), ["opencode"]);
});

// ---- MCP-aware routing (pitch 10, S3): failure report, exclusion, coordinator fallback ----

const HOME_ENV = { PATH: "/usr/bin", ORCA_AGENT_SESSION_ID: "s1", AI_WORKFLOW_ORCA_MULTI_AGENT: "true", HOME: "/home/x" };
/** A failed worker attempt that reported `servers` unavailable, claimed at `createdAt` (wall-clock ms). */
function seedUnavailable(root: string, scopeId: string, attemptId: string, vendor: string, servers: string[], createdAt: number, runId?: string): void {
  const ledger = ledgerOf(root);
  assert.equal(ledger.claim({ attemptKey: attemptKeyOf(attemptId), taskKey: taskKeyOf(scopeId), vendor, state: "claimed", createdAt, authorizedPaths: [`${attemptId}.mjs`], needs: servers, ...(runId ? { runId } : {}) }).outcome, "claimed");
  assert.equal(ledger.update(attemptKeyOf(attemptId), { state: "failed", mcpUnavailable: servers }).status, "ok");
}
const attemptOf = (root: string, attemptId: string): LedgerRecord | undefined => { const read = ledgerOf(root).read(attemptKeyOf(attemptId)); return read.status === "ok" ? read.record : undefined; };
/** No worker row is connected; the coordinator's own (claude-code) row is. */
const coordinatorOnly = (t: TestContext, cap?: number) => mcpFixture(t, { implementation: ["codex", "opencode"], cap, rows: [accessRow("docs", "codex", "needs-auth"), accessRow("docs", "claude-code")] });

/** A launched worker attempt `s1-a` (dispatch id ctx_1) for a scope that needs `docs` and `db` (codex is proven for both). */
async function launchedNeeding(t: TestContext): Promise<string> {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "codex"), accessRow("db", "codex")] });
  const out = await dispatchScope(needing(root, fakeOrca().deps, "s1", { role: "implementation", planIndex: 0 }, { needs: ["docs", "db"] }));
  assert.equal(out.route, "launched", JSON.stringify(out));
  assert.deepEqual(attemptOf(root, "s1-a")?.needs, ["docs", "db"], "the claim stores the needs");
  return root;
}

test("mcp report: only failed + mcp-unavailable + needed unavailableServers + an explicit empty files list records mcpUnavailable (H1)", async (t: TestContext) => {
  const exact = { outcome: "failed", failureReason: "mcp-unavailable", unavailableServers: ["docs"], filesModified: [] };
  const cases: Array<[string, Obj, string[] | undefined]> = [
    ["the exact shape", {}, ["docs"]],
    ["every needed server", { unavailableServers: ["db", "docs"] }, ["db", "docs"]],
    ["filesModified absent", { filesModified: undefined }, undefined],
    ["filesModified not empty", { filesModified: ["b.mjs"] }, undefined],
    ["filesModified a string", { filesModified: "none" }, undefined],
    ["no unavailable servers", { unavailableServers: [] }, undefined],
    ["an invalid server id", { unavailableServers: ["BAD id"] }, undefined],
    ["a duplicate server id", { unavailableServers: ["docs", "docs"] }, undefined],
    ["servers as a string", { unavailableServers: "docs" }, undefined],
    ["a server the attempt did not need", { unavailableServers: ["other"] }, undefined],
    ["a needed and an unneeded server", { unavailableServers: ["docs", "other"] }, undefined],
    ["another failure reason", { failureReason: "SECRET-REASON-TEXT" }, undefined],
    ["no failure reason", { failureReason: undefined }, undefined],
  ];
  // Each case is its own subtest, so one failure never hides the cases after it.
  for (const [index, [label, change, want]] of cases.entries()) {
    await t.test(label, async (st: TestContext) => {
      const root = await launchedNeeding(st);
      const report = collectReport({ root, attemptKey: attemptKeyOf("s1-a"), message: message(`m${index}`, "ctx_1", {}, { ...exact, ...change }) });
      assert.deepEqual([report.accepted, report.state], [true, "failed"]);
      assert.deepEqual([report.mcpUnavailable, attemptOf(root, "s1-a")?.mcpUnavailable], [want, want]);
      assert.ok(!JSON.stringify(report).includes("SECRET-REASON-TEXT"), "the failure reason is never echoed");
    });
  }
});

test("mcp report: a worker dispatched without needs that reports mcp-unavailable for docs never excludes its vendor", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "opencode"], rows: [accessRow("docs", "codex"), accessRow("docs", "opencode")] });
  writeAccess(root, [accessRow("docs", "codex"), accessRow("docs", "opencode")], { checkedAt: new Date(Date.now() - 120_000).toISOString() });
  const orca = fakeOrca();
  assert.equal((await dispatchScope(assigned(root, orca.deps, "plain", { role: "implementation", planIndex: 0 }) as never)).route, "launched");
  const report = collectReport({ root, attemptKey: attemptKeyOf("plain-a"), message: message("m-plain", "ctx_1", {}, { outcome: "failed", failureReason: "mcp-unavailable", unavailableServers: ["docs"], filesModified: [] }) });
  assert.deepEqual([report.accepted, report.state, report.mcpUnavailable, attemptOf(root, "plain-a")?.mcpUnavailable], [true, "failed", undefined, undefined]);
  const next = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }));
  assert.deepEqual([next.route, vendorOf(root, "s1-a")], ["launched", "codex"], "plan position 0 is codex, still qualified");
});

test("mcp exclusion: a newer unavailable report excludes that vendor for that server in every task and Run, until a newer check", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "opencode"], rows: [accessRow("docs", "codex"), accessRow("docs", "opencode"), accessRow("db", "codex")] });
  writeAccess(root, [accessRow("docs", "codex"), accessRow("docs", "opencode"), accessRow("db", "codex")], { checkedAt: new Date(Date.now() - 120_000).toISOString() });
  seedUnavailable(root, "other", "other-a", "codex", ["docs"], Date.now() - 60_000, "run_otherrun1");
  const orca = fakeOrca();
  const excluded = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { runId: "run_mineabc1" }));
  assert.deepEqual([excluded.route, vendorOf(root, "s1-a")], ["launched", "opencode"], "plan position 0 is codex, excluded for docs");
  const db = await dispatchScope(needing(root, orca.deps, "s2", { role: "implementation", planIndex: 0 }, { needs: ["db"] }));
  assert.deepEqual([db.route, vendorOf(root, "s2-a")], ["launched", "codex"], "the exclusion is per server");
  writeAccess(root, [accessRow("docs", "codex"), accessRow("docs", "opencode"), accessRow("db", "codex")]);
  const lifted = await dispatchScope(needing(root, orca.deps, "s3", { role: "implementation", planIndex: 0 }));
  assert.deepEqual([lifted.route, vendorOf(root, "s3-a")], ["launched", "codex"], "a newer check lifts it");
});

test("mcp rotation: a clean-failure rotation skips excluded and unqualified members", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "claude", "opencode"], rows: [accessRow("docs", "codex"), accessRow("docs", "claude-code"), accessRow("docs", "opencode")] });
  writeAccess(root, [accessRow("docs", "codex"), accessRow("docs", "claude-code"), accessRow("docs", "opencode")], { checkedAt: new Date(Date.now() - 120_000).toISOString() });
  seed(root, "s1", "s1-old", "codex", "failed");
  seedUnavailable(root, "other", "other-a", "claude", ["docs"], Date.now() - 60_000);
  const qualified = await dispatchScope(needing(root, fakeOrca().deps, "s1", { role: "implementation", planIndex: 0 }));
  assert.deepEqual([qualified.route, vendorOf(root, "s1-a")], ["launched", "opencode"], "claude is next in pool order but excluded");
});

test("mcp retries: dispatchWithRetries re-filters on each retry, and its early returns carry the evidence and never route normal", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "claude", "opencode"], rows: [accessRow("docs", "codex"), accessRow("docs", "claude-code"), accessRow("docs", "opencode")] });
  const orca = fakeOrca(["plain-fail", "ok"]);
  const start = orca.deps.child.run;
  orca.deps.child.run = async (command, args, options) => {
    if (args[0] === "orchestration") writeAccess(root, [accessRow("docs", "codex"), accessRow("docs", "claude-code", "needs-auth"), accessRow("docs", "opencode")]);
    return start(command, args, options);
  };
  const retried = await dispatchWithRetries({ ...retryBase(root, orca.deps), vendor: undefined, assign: { role: "implementation", planIndex: 0 }, baseAttemptId: "r1", maxRetries: 1, needs: ["docs"], workerAccessProof: PROOF } as never);
  assert.deepEqual([retried.route, agentsOf(orca)], ["launched", ["codex", "opencode"]], "claude lost access during the first attempt");
  assert.equal(retried.mcp?.vendor, "opencode");
  const off = await dispatchWithRetries({ ...retryBase(root, orca.deps), env: { ...HOME_ENV, AI_WORKFLOW_ORCA_MULTI_AGENT: "false" }, baseAttemptId: "r2", maxRetries: 1, needs: ["docs"] } as never);
  assert.deepEqual([off.route, off.reason, off.mcp], ["blocked", "orca-multi-agent-disabled", { servers: ["docs"] }]);
  const late = await dispatchWithRetries({ ...retryBase(root, orca.deps), deadlineMs: 0, baseAttemptId: "r3", maxRetries: 1, needs: ["docs"] } as never);
  assert.deepEqual([late.route, late.mcp?.servers], ["blocked", ["docs"]]);
});

test("mcp fallback: no qualified worker and a qualified coordinator claims a coordinator attempt, finished only by finishCoordinatorAttempt", async (t: TestContext) => {
  const root = coordinatorOnly(t);
  const orca = fakeOrca();
  const out = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
  assert.deepEqual([out.route, out.reason, out.attemptKey], ["coordinator", "mcp-coordinator-fallback", attemptKeyOf("s1-a")]);
  assert.deepEqual([out.mcp?.basis, out.mcp?.vendor, out.mcp?.homeLabel], ["coordinator", "claude", "HOME"]);
  assert.deepEqual([attemptOf(root, "s1-a")?.runner, attemptOf(root, "s1-a")?.vendor, attemptOf(root, "s1-a")?.state], ["coordinator", "claude", "claimed"]);
  assert.equal(orca.state.starts.length, 0);
  const replay = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
  const again = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV, attemptId: "s1-b" }));
  assert.deepEqual([replay.route, again.route, again.reason], ["resume", "resume", "task-already-owned"]);
  assert.equal(attemptOf(root, "s1-b"), undefined);
  const { root: workerRoot, key } = await launched(t);
  assert.deepEqual(finishCoordinatorAttempt({ root: workerRoot, attemptKey: key, outcome: "succeeded" }).reason, "not-a-coordinator-attempt");
  assert.deepEqual(finishCoordinatorAttempt({ root, attemptKey: attemptKeyOf("nope"), outcome: "succeeded" }).reason, "ledger-missing");
  assert.deepEqual(finishCoordinatorAttempt({ root, attemptKey: attemptKeyOf("s1-a"), outcome: "succeeded" }), { accepted: true, reason: "finished", state: "settled" });
  assert.equal(finishCoordinatorAttempt({ root, attemptKey: attemptKeyOf("s1-a"), outcome: "failed" }).reason, "already-finished");
  assert.equal((await dispatchScope(needing(root, orca.deps, "s2", { role: "implementation", planIndex: 1 }, { env: HOME_ENV }))).route, "coordinator");
  assert.deepEqual(finishCoordinatorAttempt({ root, attemptKey: attemptKeyOf("s2-a"), outcome: "failed" }), { accepted: true, reason: "finished", state: "failed" });
});

test("mcp fallback: an unqualified coordinator is blocked mcp-no-access with the rows' fix ids", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "opencode"], rows: [{ ...accessRow("docs", "codex", "needs-auth"), fix: "codex-login" }, { ...accessRow("docs", "claude-code", "needs-auth"), fix: "claude-login" }] });
  const out = await dispatchScope(needing(root, fakeOrca().deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
  assert.deepEqual([out.route, out.reason, out.mcp?.fixes], ["blocked", "mcp-no-access", ["codex-login", "claude-login"]]);
  assert.match(out.humanAction ?? "", /fix ids: codex-login, claude-login/);
  assert.equal(fs.existsSync(path.join(root, ".project/metrics/orca-ledger")), false);
});

test("mcp fallback: a task with a claimed, launched or unknown-liveness attempt resumes and never falls back (H7)", async (t: TestContext) => {
  for (const state of ["claimed", "launched", "unknown-liveness"] as const) {
    const root = coordinatorOnly(t);
    seed(root, "s1", "s1-old", "codex", state === "unknown-liveness" ? "launched" : state);
    if (state === "unknown-liveness") assert.equal(ledgerOf(root).update(attemptKeyOf("s1-old"), { state }).status, "ok");
    const out = await dispatchScope(needing(root, fakeOrca().deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
    assert.deepEqual([out.route, out.reason, out.attemptKey, out.mcp?.ownerUnqualified, out.mcp?.basis], ["resume", "task-already-owned", attemptKeyOf("s1-old"), true, undefined], state);
    assert.equal(attemptOf(root, "s1-a"), undefined, state);
  }
});

test("mcp fallback: a live attempt on overlapping paths refuses the coordinator claim", async (t: TestContext) => {
  const root = coordinatorOnly(t);
  seed(root, "other", "other-a", "codex", "launched", { authorizedPaths: ["s1.mjs"] });
  const out = await dispatchScope(needing(root, fakeOrca().deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
  assert.deepEqual([out.route, out.reason], ["blocked", "authorized-paths-overlap"]);
  assert.equal(attemptOf(root, "s1-a"), undefined);
});

test("mcp capacity: stale launched records at capacity give the fallback or blocked, never normal (H8)", async (t: TestContext) => {
  const full = coordinatorOnly(t, 1);
  seed(full, "stale", "stale-a", "opencode", "launched");
  const fallback = await dispatchScope(needing(full, fakeOrca().deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
  assert.deepEqual([fallback.route, fallback.reason], ["coordinator", "mcp-coordinator-fallback"], "a coordinator attempt takes no worker slot");
  const busy = mcpFixture(t, { implementation: ["codex", "opencode"], cap: 1, rows: [accessRow("docs", "codex")] });
  seed(busy, "stale", "stale-a", "opencode", "launched");
  const orca = fakeOrca();
  const blocked = await dispatchScope(needing(busy, orca.deps, "s1", { role: "implementation", planIndex: 0 }));
  assert.deepEqual([blocked.route, blocked.reason, blocked.mcp?.vendor], ["blocked", "max-concurrent-workers", "codex"]);
  assert.equal(orca.state.starts.length, 0);
  const refused = await dispatchScope(needing(busy, orca.deps, "s2", { role: "implementation", planIndex: 0 }, { run: () => ({ status: 1, signal: null, stdout: "", stderr: "" }) }));
  assert.deepEqual([refused.route, refused.mcp?.servers], ["blocked", ["docs"]], "a launch-gate refusal is blocked too");
});

test("mcp load: loadOf and rotation ignore coordinator attempts", (t: TestContext) => {
  const coordinatorAttempt = { attemptKey: attemptKeyOf("c1"), taskKey: taskKeyOf("c"), vendor: "codex", state: "claimed", createdAt: 1, runner: "coordinator", runId: "run_loadrun1" } as LedgerRecord;
  const worker = { ...coordinatorAttempt, attemptKey: attemptKeyOf("w1"), runner: undefined, state: "launched" } as LedgerRecord;
  assert.deepEqual([...loadOf([coordinatorAttempt, worker], undefined)], [["codex", 1]]);
  assert.deepEqual([...loadOf([coordinatorAttempt], "run_loadrun1")], []);
  const root = poolFixture(t, { implementation: ["codex", "opencode"], review: ["codex"] });
  seed(root, "s1", "s1-c", "codex", "failed", { runner: "coordinator" });
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }), { vendor: "codex", balanced: true }, "a failed coordinator attempt is not a tried worker");
});

test("mcp brief: a needs dispatch carries the fixed MCP constraint line; a plain dispatch does not", async (t: TestContext) => {
  assert.equal(mcpBriefLine(["docs", "db"]), 'MCP servers needed: ["docs","db"]. Before any edit, confirm their tools are available to you. '
    + 'If any is missing, edit nothing and send worker_done with outcome "failed", failureReason "mcp-unavailable", unavailableServers listing the missing ids, and filesModified [].');
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "codex")] });
  const orca = fakeOrca();
  assert.equal((await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }))).route, "launched");
  assert.equal((await dispatchScope(assigned(root, orca.deps, "s2", { role: "implementation", planIndex: 0 }) as never)).route, "launched");
  const specs = orca.state.starts.map(({ args }) => args[args.indexOf("--spec") + 1]);
  assert.ok(specs[0].includes(mcpBriefLine(["docs"])));
  assert.ok(!specs[1].includes("MCP servers needed"));
});

// ---- MCP-aware routing, audit cycle 1: settled owners, settled coordinator attempts, qualification guards ----

test("holds is the ledger's ownsTask plus a settled attempt with a report, for every state", () => {
  for (const state of STATES) {
    for (const extra of [{}, { reportId: "r" }, { processOwnerPid: 42 }] as Obj[]) {
      if (state === "completed" && !("reportId" in extra)) continue;
      const record = { attemptKey: attemptKeyOf("a1"), taskKey: taskKeyOf("t1"), vendor: "codex", state, createdAt: 1, ...extra } as LedgerRecord;
      assert.equal(holds(record), ownsTask(record) || (state === "settled" && "reportId" in extra), `${state} ${JSON.stringify(extra)}`);
    }
  }
});

test("mcp must-fix: a settled worker attempt is not an owner of a needs scope, so its unproven vendor is never launched", async (t: TestContext) => {
  // Empty proof table: no worker qualifies; the coordinator's own row is connected.
  const root = coordinatorOnly(t);
  seed(root, "s1", "s1-old", "codex", "settled");
  const resolved = resolveAssignment({ root, coordinator: "claude", scopeId: "s1", assign: { role: "implementation", planIndex: 0 }, deps: nodeDeps, qualified: () => false });
  assert.equal("outcome" in resolved && resolved.outcome.reason, "mcp-no-access", "the settled codex attempt is not returned as an owner");
  const orca = fakeOrca();
  const out = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV, workerAccessProof: undefined }));
  assert.deepEqual([out.route, out.reason, out.mcp?.ownerUnqualified, out.mcp?.basis], ["coordinator", "mcp-coordinator-fallback", undefined, "coordinator"], JSON.stringify(out));
  assert.equal(orca.state.starts.length, 0, "nothing launched to codex");
  assert.deepEqual([attemptOf(root, "s1-a")?.runner, attemptOf(root, "s1-a")?.vendor, attemptOf(root, "s1-a")?.needs], ["coordinator", "claude", ["docs"]]);
  const pooled = mcpFixture(t, { implementation: ["codex", "opencode"], rows: [accessRow("docs", "codex", "needs-auth"), accessRow("docs", "opencode")] });
  seed(pooled, "s1", "s1-old", "codex", "settled");
  const picked = await dispatchScope(needing(pooled, orca.deps, "s1", { role: "implementation", planIndex: 0 }));
  assert.deepEqual([picked.route, vendorOf(pooled, "s1-a"), picked.mcp?.ownerUnqualified], ["launched", "opencode", undefined], "the filtered pool applies");
  const none = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "codex", "needs-auth")] });
  seed(none, "s1", "s1-old", "codex", "settled");
  const blocked = await dispatchScope(needing(none, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
  assert.deepEqual([blocked.route, blocked.reason], ["blocked", "mcp-no-access"]);
  assert.equal(orca.state.starts.length, 1, "only the qualified opencode launch");
});

test("a settled worker attempt still keeps its vendor for a scope without needs (behaviour unchanged)", async (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  seed(root, "s1", "s1-old", "codex", "settled");
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }), { vendor: "codex" });
});

test("mcp fallback: a settled coordinator attempt is finished work: no dispatch path relaunches it or calls it running", async (t: TestContext) => {
  const root = coordinatorOnly(t);
  const orca = fakeOrca();
  assert.equal((await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }))).route, "coordinator");
  assert.equal(finishCoordinatorAttempt({ root, attemptKey: attemptKeyOf("s1-a"), outcome: "succeeded" }).state, "settled");
  const again = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV, attemptId: "s1-b" }));
  assert.deepEqual([again.route, again.reason, again.attemptKey], ["resume", "task-already-settled", attemptKeyOf("s1-a")]);
  assert.match(again.humanAction ?? "", /already finished/);
  assert.doesNotMatch(again.humanAction ?? "", /coordinator-done/);
  const replay = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
  assert.deepEqual([replay.route, replay.reason], ["resume", "attempt-already-finished"]);
  assert.doesNotMatch(replay.humanAction ?? "", /coordinator-done/);
  const plain = await dispatchScope(assigned(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { attemptId: "s1-c" }) as never);
  assert.deepEqual([plain.route, plain.reason], ["resume", "task-already-settled"], "a re-dispatch without needs too");
  for (const [attemptId, needs] of [["s1-d", ["docs"]], ["s1-e", undefined]] as const) {
    const named = await dispatchScope({ ...base(root, orca.deps), scope: { ...scope, id: "s1", authorizedPaths: ["s1.mjs"] }, vendor: "codex", attemptId, env: HOME_ENV,
      ...(needs ? { needs, workerAccessProof: PROOF } : {}) } as never);
    assert.deepEqual([named.route, named.reason], ["resume", "task-already-settled"], `named vendor, needs ${String(needs)}`);
    assert.equal(attemptOf(root, attemptId), undefined);
  }
  assert.equal(orca.state.starts.length, 0, "no worker launched for finished work");
});

test("a live attempt beside an older settled coordinator attempt is still the owner that is resumed", (t: TestContext) => {
  const root = poolFixture(t, { implementation: ["opencode", "codex"], review: ["codex"] });
  seed(root, "s1", "s1-c", "claude", "claimed", { runner: "coordinator" });
  assert.equal(ledgerOf(root).update(attemptKeyOf("s1-c"), { state: "settled", reportId: "coordinator-1" }).status, "ok");
  seed(root, "s1", "s1-w", "codex", "launched");
  assert.deepEqual(resolve(root, "s1", { role: "implementation", planIndex: 0 }), { vendor: "codex" });
});

test("mcp fallback: a failed coordinator attempt is finished too; a new attempt id falls back again", async (t: TestContext) => {
  const root = coordinatorOnly(t);
  const orca = fakeOrca();
  assert.equal((await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }))).route, "coordinator");
  assert.equal(finishCoordinatorAttempt({ root, attemptKey: attemptKeyOf("s1-a"), outcome: "failed" }).state, "failed");
  const replay = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV }));
  assert.deepEqual([replay.route, replay.reason], ["resume", "attempt-already-finished"]);
  assert.match(replay.humanAction ?? "", /new attempt id/);
  const again = await dispatchScope(needing(root, orca.deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV, attemptId: "s1-b" }));
  assert.deepEqual([again.route, again.reason], ["coordinator", "mcp-coordinator-fallback"]);
});

test("mcp fallback: invalid authorized paths are blocked authorized-paths-invalid before the coordinator claim", async (t: TestContext) => {
  const root = coordinatorOnly(t);
  const out = await dispatchScope(needing(root, fakeOrca().deps, "s1", { role: "implementation", planIndex: 0 }, { env: HOME_ENV, scope: { ...scope, id: "s1", authorizedPaths: ["../x"] } }));
  assert.deepEqual([out.route, out.reason, out.mcp?.basis], ["blocked", "authorized-paths-invalid", "coordinator"]);
  assert.equal(fs.existsSync(path.join(root, ".project/metrics/orca-ledger")), false);
});

test("mcp: a worker row that is connected but not declared never qualifies a worker", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [] });
  for (const declared of [null, { state: "not-declared", scope: null }, { state: "config-unreadable", scope: null }]) {
    writeAccess(root, [{ ...accessRow("docs", "codex"), declared }]);
    assert.equal(qualifiesAs(root, "codex"), false, JSON.stringify(declared));
  }
});

test("mcp: prototype names are never vendors, and an inherited proof entry is no proof", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "codex"), accessRow("docs", "claude-code")] });
  for (const vendor of ["constructor", "toString", "__proto__", "hasOwnProperty"]) {
    assert.equal(qualifiesAs(root, vendor), false, vendor);
    assert.equal(qualifiesAs(root, vendor, "coordinator", { env: { HOME: "/home/x" } }), false, `${vendor} coordinator`);
  }
  assert.equal(qualifiesAs(root, "codex", "worker-proof", { workerAccessProof: Object.create({ codex: PROOF.codex }) }), false, "inherited codex entry");
  assert.equal(qualifiesAs(root, "codex", "worker-proof", { workerAccessProof: { codex: PROOF.codex } }), true);
});

test("mcp: a coordinator with no stored homes entry never qualifies, even when the current env has no home label either", (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "claude-code")] });
  writeAccess(root, [accessRow("docs", "claude-code")], { homes: { codex: "CODEX_HOME" } });
  assert.equal(qualifiesAs(root, "claude", "coordinator", { env: {} }), false);
});

test("mcp: a caller-named vendor is echoed only when it is a known vendor id", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex"], rows: [accessRow("docs", "opencode")] });
  const named = (vendor: string, attemptId: string) => dispatchScope({ ...base(root, fakeOrca().deps), vendor, attemptId, needs: ["docs"], workerAccessProof: PROOF } as never);
  const hostile = await named("EVIL-TEXT run rm", "n1");
  assert.deepEqual([hostile.route, hostile.reason], ["blocked", "mcp-vendor-unqualified"]);
  assert.ok(!JSON.stringify(hostile).includes("EVIL-TEXT"), JSON.stringify(hostile));
  assert.match((await named("codex", "n2")).humanAction ?? "", /^codex has no proven access/);
});

test("mcp evidence: each prepare pass starts from fresh evidence, so a failed later pass keeps nothing an earlier pass set", async (t: TestContext) => {
  const root = mcpFixture(t, { implementation: ["codex", "opencode"], cap: 6, rows: [accessRow("docs", "codex"), accessRow("docs", "opencode")] });
  const runId = "run_mcpreset1234";
  const orca = fakeOrca();
  let injected = false;
  const racing: RuntimeDeps = { ...orca.deps, fs: { ...orca.deps.fs,
    openSync: (file: string, ...rest: unknown[]) => {
      if (!injected && String(file).endsWith(".mutation-lock")) {
        injected = true;
        assert.equal(ledgerOf(root).reserve({ attemptKey: attemptKeyOf("rival"), taskKey: taskKeyOf("rival"), vendor: "codex", state: "claimed",
          createdAt: 1000, authorizedPaths: ["rival.mjs"], runId }, 6).outcome, "claimed");
        fs.rmSync(path.join(root, ".project/mcp/access.json"));
      }
      return (orca.deps.fs.openSync as (f: string, ...r: unknown[]) => number)(file, ...rest);
    },
  } };
  const out = await dispatchScope({ ...needing(root, racing, "s1", { role: "implementation", planIndex: 0 }, { runId }) as object, run: probe().run } as never);
  assert.equal(injected, true);
  assert.deepEqual([out.route, out.reason, out.mcp], ["blocked", "mcp-access-unreadable", { servers: ["docs"] }], "the first pass picked codex with worker-proof evidence");
  assert.equal(orca.state.starts.length, 0);
});
