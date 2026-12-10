import { NODE_FLAGS } from "./runtime/entry.mts";
const RUNTIME_FLAGS = process.versions.bun ? [] : NODE_FLAGS;
import assert from "node:assert/strict";
const testDeps = createTestDeps();
const fs = testDeps.fs;
const os = testDeps.os;
const path = testDeps.path;
import { test } from "node:test";
import type { TestContext } from "node:test";

import { CALL_TIMEOUT_MS, DEFAULT_ENGINE_RANGE, GENERIC_CALLER_REFUSAL, MAX_OUTPUT_BYTES, REQUIRED_RUNTIME_CAPABILITIES, SUPPORTED_VERSION, TOTAL_TIMEOUT_MS, engineRange, executablePresent, isSupportedVersion, main, report, selectExecutable } from "./orca-preflight.mts";
import { parseRange } from "./runtime/semver-range.mts";
import { ownedPaths } from "./skill-sync.mts";
import type { Receipt, ReportOptions, RunOptions } from "./orca-preflight.mts";
import { createNodeDeps } from "./runtime/node.mts";
import { orcaPolicyToonText, createTestDeps, copyTree, spawnSync, stripTypes } from "./runtime/test-helpers.mts";
import type { FsDeps, RuntimeDeps } from "./runtime/types.mts";

const HERE = import.meta.dirname;
const EXAMPLE = path.resolve(HERE, "../integrations/orca-vendors.example.json");
const SCRIPT = path.join(HERE, "orca-preflight.mts");
const nodeDeps = createNodeDeps();

type Obj = Record<string, unknown>;
type Values = Obj[];
function fixture(t: TestContext, enabled = true): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "orca-preflight-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, ".project"));
  const policy = JSON.parse(fs.readFileSync(EXAMPLE, "utf8")) as Obj;
  policy["use-orca-orchestration"] = enabled;
  fs.writeFileSync(path.join(root, ".project/orchestration.json"), JSON.stringify(policy));
  return root;
}
function receipts(): Values {
  return [
    { name: "orca-cli", markdown: "worktree current; terminal" },
    { name: "orchestration", markdown: "worker-start; worker_done; orchestration check" },
    { ok: true, result: { target: { kind: "local" }, runtime: { reachable: true, state: "ready", appVersion: "1.4.224" },
      caller: { live: true, orcaSessionId: "fixture-session" } } },
  ];
}
function probe(values: Values = receipts()) {
  const calls: Array<{ command: string; args: string[]; options: RunOptions }> = [];
  const options: ReportOptions & { env: Record<string, string | undefined> } = { probe: true, env: { ORCA_AGENT_SESSION_ID: "fixture-session", AI_WORKFLOW_ORCA_MULTI_AGENT: "true" }, platform: "darwin",
    present: () => true, run: (command: string, args: string[], options: RunOptions) => {
      calls.push({ command, args, options });
      return { status: 0, signal: null, stdout: JSON.stringify(values[calls.length - 1]), stderr: "" };
    } };
  return { calls, options };
}
const assertNormal = (result: Obj): void => {
  assert.equal(result.route, "normal");
  assert.equal(result.dispatchReady, false);
  assert.equal(result.authentication, "unverified");
};

// Captured 2026-11-23 with `orca status --json`, appVersion 1.4.271:
// {ok:true,result:{target:{kind:"local"},runtime:{state:"ready",reachable:true,
// appVersion:"1.4.271",capabilities:[...,"orchestration.contract.v1",...]}}}.
// Keep only the contract we consume; identity comes from the existing receipts factory.
function capabilityReceipts(): Values {
  const values = receipts();
  values[2].result.runtime = { reachable: true, state: "ready", appVersion: "1.4.271",
    capabilities: ["orchestration.contract.v1"] };
  return values;
}

async function capabilityMutant(before: string, after: string): Promise<typeof report> {
  let source = fs.readFileSync(SCRIPT, "utf8");
  assert.equal(source.split(before).length, 2, "mutation anchor must be unique");
  source = source.replace(before, after).replace(/from "(\.\/[^\"]+)"/g,
    (_match, relative: string) => `from "${new URL(relative, import.meta.url).href}"`);
  const module = await import(`data:text/javascript;base64,${Buffer.from(stripTypes(source)).toString("base64")}`);
  return module.report;
}

test("uses guide markers when the runtime capability list is absent, rejecting a mutant that requires it", async (t) => {
  const root = fixture(t);
  const verify = (inspect: typeof report) => {
    const result = inspect(root, "codex", probe().options);
    assert.equal(result.reason, "orchestration-unverified");
    assert.equal(result.session, "verified");
    assertNormal(result);
  };
  verify(report);
  const mutant = await capabilityMutant('if (result.runtime && Object.hasOwn(result.runtime, "capabilities"))', 'if (result.runtime)');
  assert.throws(() => verify(mutant), { code: "ERR_ASSERTION" });
});

test("accepts the short required capability set without guide markers, rejecting a guide-only mutant", async (t) => {
  assert.deepEqual(REQUIRED_RUNTIME_CAPABILITIES, ["orchestration.contract.v1"]);
  const root = fixture(t);
  const verify = (inspect: typeof report) => {
    const values = capabilityReceipts();
    values[1] = { name: "orchestration", markdown: "changed prose" };
    // This diagnostic must have no effect on capability evidence or launch authority.
    for (const dispatchReady of [true, false]) {
      values[2].result.dispatchReady = dispatchReady;
      const result = inspect(root, "codex", probe(values).options);
      assert.equal(result.reason, "orchestration-unverified");
      assert.equal(result.session, "verified");
      assertNormal(result);
    }
  };
  verify(report);
  const mutant = await capabilityMutant('if (result.runtime && Object.hasOwn(result.runtime, "capabilities"))', 'if (false)');
  assert.throws(() => verify(mutant), { code: "ERR_ASSERTION" });
});

test("denies a missing named capability without falling back to either valid or invalid guide words", async (t) => {
  const root = fixture(t);
  const verify = (inspect: typeof report) => {
    for (const markdown of ["worker-start; worker_done", "changed prose"]) {
      const values = capabilityReceipts();
      values[1].markdown = markdown;
      values[2].result.runtime.capabilities = ["hostile\nSECRET_MARKER"];
      const result = inspect(root, "codex", probe(values).options);
      assert.equal(result.reason, "runtime-capability-missing:orchestration.contract.v1");
      assert.ok(!JSON.stringify(result).includes("SECRET_MARKER"));
      assertNormal(result);
    }
  };
  verify(report);
  const mutant = await capabilityMutant('if (missing) return', 'if (false) return');
  assert.throws(() => verify(mutant), { code: "ERR_ASSERTION" });
});

test("denies absent capability lists with missing guide markers, rejecting a skipped-guide mutant", async (t) => {
  const root = fixture(t);
  const verify = (inspect: typeof report) => {
    for (const markdown of ["changed prose", "worker-start", "worker_done"]) {
      const values = receipts();
      values[1].markdown = markdown;
      const result = inspect(root, "codex", probe(values).options);
      assert.equal(result.reason, "orchestration-guide-unsupported");
      assertNormal(result);
    }
  };
  verify(report);
  const mutant = await capabilityMutant('} else if (!verifyGuide(guide.value, "orchestration", ["worker-start", "worker_done"])) {', '} else if (false) {');
  assert.throws(() => verify(mutant), { code: "ERR_ASSERTION" });
});

test("denies malformed present capability lists instead of using guide markers", (t) => {
  const root = fixture(t);
  for (const capabilities of [null, false, "orchestration.contract.v1", {}, [1, "orchestration.contract.v1"]]) {
    const values = capabilityReceipts();
    values[2].result.runtime.capabilities = capabilities;
    const result = report(root, "codex", probe(values).options);
    assert.equal(result.reason, "runtime-capabilities-invalid");
    assertNormal(result);
  }
});

test("skips all Orca checks when false or missing, including explicit probe requests", (t: TestContext) => {
  const root = fixture(t, false);
  const options = { probe: true, present: () => { throw Error("availability must not run"); }, run: () => { throw Error("probe must not run"); },
    get env() { throw Error("environment must not be inspected"); }, get platform() { throw Error("platform must not be inspected"); } };
  assertNormal(report(root, "codex", options));
  assert.equal(report(root, "codex", options).reason, "policy-disabled");
  const file = path.join(root, ".project/orchestration.json");
  const policy = JSON.parse(fs.readFileSync(file, "utf8"));
  delete policy["use-orca-orchestration"];
  fs.writeFileSync(file, JSON.stringify(policy));
  assert.equal(report(root, "codex", options).reason, "policy-disabled");
  fs.unlinkSync(file);
  assertNormal(report(root, "codex", options));
});

test("probe child gets only absolute PATH entries and dot-only override names are refused", (t: TestContext) => {
  const root = fixture(t);
  const file = path.join(root, ".project/orchestration.json");
  const value = JSON.parse(fs.readFileSync(file, "utf8")) as Obj;
  value["use-orca-orchestration"] = true;
  fs.writeFileSync(file, JSON.stringify(value));
  const harness = probe();
  harness.options.env.PATH = ["", ".", "rel", "/usr/bin"].join(path.delimiter);
  report(root, "codex", harness.options);
  assert.ok(harness.calls.length > 0);
  for (const call of harness.calls) assert.equal(call.options.env.PATH, "/usr/bin");
  for (const name of ["..", "."]) {
    const result = report(root, "codex", { env: { ORCA_CLI_COMMAND: name, PATH: "/usr/bin" }, platform: "darwin", present: () => true });
    assert.equal(result.reason, "executable-selection-unsupported");
  }
});

test("skips all checks for malformed/refused policy and unconfigured or empty routes", (t: TestContext) => {
  const root = fixture(t);
  const options: ReportOptions = { get env() { throw Error("must not inspect environment"); } };
  const file = path.join(root, ".project/orchestration.json");
  fs.writeFileSync(file, "not json");
  assert.equal(report(root, "codex", options).reason, "policy-malformed");
  assertNormal(report(root, "codex", options));
  fs.unlinkSync(file);
  fs.mkdirSync(file);
  assert.equal(report(root, "codex", options).reason, "policy-refused");
  assertNormal(report(root, "codex", options));
  fs.rmdirSync(file);
  for (const coordinators of [{}, { codex: { workers: [], roles: {} } }]) {
    const value = JSON.parse(fs.readFileSync(EXAMPLE, "utf8")) as Obj;
    value["use-orca-orchestration"] = true;
    value.coordinators = coordinators;
    fs.writeFileSync(file, JSON.stringify(value));
    assert.equal(report(root, "codex", options).eligible, false);
    assertNormal(report(root, "codex", options));
  }
});

test("keeps worker ownership ahead of coordinator auto-selection without probing", (t: TestContext) => {
  const root = fixture(t);
  const result = report(root, "claude", { workerContext: true, probe: true, get env() { throw Error("must not inspect environment"); } });
  assert.equal(result.role, "worker");
  assert.equal(result.reason, "worker-context");
  assert.equal(result.eligible, false);
  assert.equal(result.candidate, false);
  assertNormal(result);
});

test("selects one launcher by session/platform precedence and never interprets shell syntax", () => {
  assert.equal(selectExecutable({ ORCA_CLI_COMMAND: "/Application Support/Orca/bin/orca", ORCA_DEV_REPO_ROOT: "/dev" }, "darwin"), "/Application Support/Orca/bin/orca");
  assert.equal(selectExecutable({ ORCA_CLI_COMMAND: "orca-custom" }, "linux"), "orca-custom");
  assert.equal(selectExecutable({ ORCA_DEV_REPO_ROOT: "/dev" }, "darwin"), "orca-dev");
  assert.equal(selectExecutable({}, "linux"), "orca-ide");
  assert.equal(selectExecutable({ ORCA_TERMINAL_HANDLE: "fixture" }, "linux"), "orca");
  assert.equal(selectExecutable({ ORCA_AGENT_SESSION_ID: "fixture" }, "linux"), "orca");
  assert.equal(selectExecutable({}, "darwin"), "orca");
  assert.equal(selectExecutable({}, "win32"), "orca");
  assert.equal(selectExecutable({}, "unsupported"), null);
  for (const command of [42 as unknown as string, "orca --json", "orca;whoami", "orca\n", "orca\0", "x".repeat(4097)]) {
    assert.equal(selectExecutable({ ORCA_CLI_COMMAND: command }, "darwin"), null);
  }
});

test("checks executable presence without launching it or using relative PATH entries", (t: TestContext) => {
  const root = fixture(t);
  const file = path.join(root, "orca");
  fs.writeFileSync(file, "unused");
  fs.chmodSync(file, 0o755);
  assert.equal(executablePresent("orca", { PATH: root }, process.platform), true);
  assert.equal(executablePresent(file, {}, process.platform), true);
  assert.equal(executablePresent("missing", { PATH: root }, process.platform), false);
  assert.equal(executablePresent("orca", { PATH: "." }, process.platform), false);
  fs.mkdirSync(path.join(root, "directory"));
  assert.equal(executablePresent("directory", { PATH: root }, process.platform), false);
  fs.renameSync(file, `${file}.exe`);
  assert.equal(executablePresent("orca", { PATH: root }, "win32"), true);
  assert.equal(executablePresent("missing", {}, "win32"), false);
});

test("reports candidates statically without starting a process", (t: TestContext) => {
  const root = fixture(t);
  for (const vendor of ["claude", "codex", "opencode"]) {
    const result = report(root, vendor, { platform: "darwin", env: {}, present: (command) => command !== "opencode", run: () => { throw Error("static report must not probe"); } });
    assert.equal(result.vendor, vendor);
    assert.equal(result.candidate, true);
    assert.equal(result.reason, "runtime-not-probed");
    assert.equal(result.runtime, "not-checked");
    assertNormal(result);
  }
});

test("falls back for unavailable launchers/workers and unsupported selection", (t: TestContext) => {
  const root = fixture(t);
  assert.equal(report(root, "codex", { env: {}, platform: "unsupported" }).reason, "executable-selection-unsupported");
  assert.equal(report(root, "codex", { env: {}, platform: "darwin", present: () => false }).reason, "orca-unavailable");
  assert.equal(report(root, "codex", { env: {}, platform: "darwin", present: (name) => name === "orca" }).reason, "no-available-workers");
});

test("probes only fixed read-only argv with one executable and bounded process options", (t: TestContext) => {
  const root = fixture(t);
  const { calls, options } = probe();
  options.env.ORCA_CLI_COMMAND = "/fixture/Orca launcher";
  const result = report(root, "codex", options);
  assert.deepEqual(calls.map((entry) => entry.args), [
    ["skills", "get", "orca-cli", "--json"], ["skills", "get", "orchestration", "--json"], ["status", "--json"],
  ]);
  for (const entry of calls) {
    assert.equal(entry.command, "/fixture/Orca launcher");
    assert.equal(entry.options.shell, false);
    assert.ok(entry.options.timeout > 0 && entry.options.timeout <= 5000);
    assert.equal(entry.options.maxBuffer, 262144);
    assert.equal(entry.options.killSignal, "SIGKILL");
    assert.equal(entry.options.cwd, root);
  }
  assert.equal(result.candidate, true);
  assert.equal(result.session, "verified");
  assert.equal(result.capabilities, "documented");
  assert.equal(result.orchestration, "unverified");
  assert.equal(result.reason, "orchestration-unverified");
  assert.equal(result.runtimeVersion, "1.4.224");
  assertNormal(result);
});

test("stops on broken launcher or process failure without switching executables or exposing errors", (t: TestContext) => {
  const root = fixture(t);
  const scenarios: unknown[] = [
    ["probe-failed", () => ({ status: 1, stdout: "", stderr: "Unable to determine Orca.app path from symlink: /usr/local/bin/orca" })],
    ["probe-failed", () => { throw Error("SECRET_MARKER"); }],
    ["probe-timeout", () => ({ status: null, stdout: "", stderr: "", error: { code: "ETIMEDOUT", message: "SECRET_MARKER" } })],
    ["probe-output-limit", () => ({ status: null, stdout: "", stderr: "", error: { code: "ENOBUFS" } })],
    ["probe-failed", () => ({ status: null, stdout: "", stderr: "", error: { code: "ENOENT" } })],
    ["probe-failed", () => ({ status: 0, signal: "SIGTERM", stdout: "{}", stderr: "" })],
    ["probe-invalid-output", () => ({ status: 0, stdout: "SECRET_MARKER", stderr: "" })],
    ["probe-invalid-output", () => null],
    ["probe-output-limit", () => ({ status: 0, stdout: "x".repeat(262145), stderr: "" })],
    ["probe-output-limit", () => ({ status: 0, stdout: "{}", stderr: "x".repeat(262145) })],
  ];
  for (const [reason, run] of scenarios as Array<[string, (...args: unknown[]) => Receipt | null]>) {
    let count = 0;
    const result = report(root, "codex", { ...probe().options, run: (...args: unknown[]) => { count++; return run(...args); } });
    assert.equal(result.reason, reason);
    assert.equal(count, 1);
    assert.ok(!JSON.stringify(result).includes("SECRET_MARKER"));
    assertNormal(result);
  }
});

test("refuses unsupported guides and unproven runtime/caller receipts", (t: TestContext) => {
  const root = fixture(t);
  const cases: Array<[string, (values: Values) => void]> = [
    ["cli-guide-unsupported", (values: Values) => { values[0].name = "other"; }],
    ["cli-guide-unsupported", (values: Values) => { values[0].markdown = "terminal"; }],
    ["orchestration-guide-unsupported", (values: Values) => { values[1].markdown = "worker-start"; }],
    ["runtime-unverified", (values: Values) => { values[2].ok = false; }],
    ["runtime-unverified", (values: Values) => { values[2].result.target.kind = "remote"; }],
    ["runtime-unreachable", (values: Values) => { values[2].result.runtime.reachable = false; }],
    ["runtime-unreachable", (values: Values) => { values[2].result.runtime.state = "starting"; }],
    ["runtime-version-unsupported", (values: Values) => { delete values[2].result.runtime.appVersion; }],
    ["runtime-version-unsupported", (values: Values) => { values[2].result.runtime.appVersion = "1.4.223"; }],
    ["caller-unverified", (values: Values) => { delete values[2].result.caller; }],
    ["caller-unverified", (values: Values) => { values[2].result.caller.live = false; }],
    ["caller-unverified", (values: Values) => { values[2].result.caller.orcaSessionId = "stale-session"; }],
  ];
  for (const [reason, change] of cases) {
    const values = receipts();
    change(values);
    const result = report(root, "codex", probe(values).options);
    assert.equal(result.reason, reason);
    assertNormal(result);
  }
  const options = probe().options;
  options.env = { AI_WORKFLOW_ORCA_MULTI_AGENT: "true" };
  assert.equal(report(root, "codex", options).reason, "caller-unverified");
});

// Captured 2026-11-23 with ORCA_AGENT_SESSION_ID=bogus-x and `orca status --json`, appVersion 1.4.271:
// result.caller = {live:false, refusal:{code:"session_caller_unknown", message:"..."}}; with no session id, caller is null.
test("carries a closed-shape caller refusal code into diagnostics and labels an external coordinator", (t: TestContext) => {
  const root = fixture(t);
  const run = (change: (v: Values) => void, env?: Record<string, string | undefined>) => {
    const values = receipts(); change(values);
    const p = probe(values); if (env) p.options.env = env;
    return report(root, "codex", p.options);
  };
  const real = (v: Values) => { v[2].result.caller = { live: false, refusal: { code: "session_caller_unknown", message: "x" } }; };
  const known = run(real);
  assert.equal(known.reason, "caller-unverified");
  assert.equal(known.callerRefusal, "session_caller_unknown");
  assert.equal(known.callerKind, "orca-session");
  const external = run((v) => { delete v[2].result.caller; }, { AI_WORKFLOW_ORCA_MULTI_AGENT: "true" });
  assert.equal(external.reason, "caller-unverified");
  assert.equal(external.callerKind, "external-coordinator");
  assert.equal("callerRefusal" in external, false);
  const hostile: unknown[] = ["bad\u001b[31mcode", "a".repeat(65), "x", "Upper_case", "../etc/passwd", "worker-agent claude; rm", 42, { code: "x" }, null, ["ab"]];
  for (const code of hostile) {
    const result = run((v) => { v[2].result.caller = { live: false, refusal: { code, message: "SECRET-MESSAGE" } }; });
    assert.equal(result.reason, "caller-unverified");
    assert.equal(result.callerRefusal, GENERIC_CALLER_REFUSAL);
    assert.equal(JSON.stringify(result).includes("SECRET-MESSAGE"), false);
    if (typeof code === "string" && code.length > 3) assert.equal(JSON.stringify(result).includes(JSON.stringify(code).slice(1, -1)), false);
  }
  for (const refusal of ["text", 5, null, [] ]) {
    assert.equal(run((v) => { v[2].result.caller = { live: false, refusal }; }).callerRefusal, GENERIC_CALLER_REFUSAL);
  }
  assert.equal("callerRefusal" in run((v) => { v[2].result.caller = { live: false }; }), false);
});

test("does not infer launch authority from an unpinned experimental feature field", (t: TestContext) => {
  const root = fixture(t);
  for (const enabled of [false, true]) {
    const values = receipts();
    values[2].result.runtime.orchestrationEnabled = enabled;
    const result = report(root, "codex", probe(values).options);
    assert.equal(result.orchestration, "unverified");
    assert.equal(result.reason, "orchestration-unverified");
    assertNormal(result);
  }
});

test("isSupportedVersion accepts the floor and later strict x.y.z versions only", () => {
  for (const version of ["1.4.224", "1.4.225", "1.4.1000", "1.5.0", "2.0.0", "999999.0.0"]) assert.equal(isSupportedVersion(version), true, version);
  for (const version of ["1.4.223", "1.3.999", "0.9.300", "01.4.224", "1.04.224", "1.4", "1.4.224.1", "1.4.224-beta", "v1.4.224",
    " 1.4.224", "1.4.224\n", "", `1.4.${"9".repeat(400)}`, "1000000.0.0"]) assert.equal(isSupportedVersion(version), false, JSON.stringify(version));
  for (const value of [undefined, null, 1.4, 10424, ["1.4.224"], { version: "1.4.224" }]) assert.equal(isSupportedVersion(value), false, String(value));
});

test("a later runtime version passes the probe and reports the observed version", (t: TestContext) => {
  const values = receipts();
  values[2].result.runtime.appVersion = "1.4.227";
  const result = report(fixture(t), "codex", probe(values).options);
  assert.equal(result.reason, "orchestration-unverified");
  assert.equal(result.runtimeVersion, "1.4.227");
});

test("bounds the complete probe and reduces per-call timeout to remaining budget", (t: TestContext) => {
  const root = fixture(t);
  assert.equal(CALL_TIMEOUT_MS, 5000);
  assert.equal(TOTAL_TIMEOUT_MS, 20000);
  assert.equal(MAX_OUTPUT_BYTES, 262144);
  assert.equal(SUPPORTED_VERSION, "1.4.224");
  const { options, calls } = probe();
  let time = 0;
  options.now = () => time;
  const original = options.run;
  options.run = (...args: Parameters<NonNullable<ReportOptions["run"]>>) => { const receipt = original(...args); time = 19999; return receipt; };
  assert.equal(report(root, "codex", options).reason, "orchestration-unverified");
  assert.equal(calls[1].options.timeout, 1);
  const expired = probe().options;
  let readings = 0;
  expired.now = () => readings++ === 0 ? 0 : 20000;
  expired.run = () => { throw Error("must not execute with expired budget"); };
  assert.equal(report(root, "codex", expired).reason, "probe-time-budget");
  const fractional = probe().options;
  let fractionalReadings = 0;
  fractional.now = () => fractionalReadings++ === 0 ? 0 : 19999.5;
  fractional.run = () => { throw Error("must not execute with a zero millisecond timeout"); };
  assert.equal(report(root, "codex", fractional).reason, "probe-time-budget");
  const overshot = probe().options;
  time = 0;
  overshot.now = () => time;
  overshot.run = () => { time = 20000; return { status: 0, stdout: "{}", stderr: "" }; };
  assert.equal(report(root, "codex", overshot).reason, "probe-failed");
});

test("terminates slow/oversized real fixture processes within fixed limits", { skip: process.platform === "win32" }, (t: TestContext) => {
  const root = fixture(t);
  const fixtureRunner = (_command: string, _args: string[], options: RunOptions) => spawnSync(process.execPath,
    ["-e", "setTimeout(() => {}, 2000)"], { ...options, timeout: 50 });
  assert.equal(report(root, "codex", { ...probe().options, run: fixtureRunner }).reason, "probe-timeout");
  const overflowRunner = (_command: string, _args: string[], options: RunOptions) => spawnSync(process.execPath,
    ["-e", "process.stdout.write('x'.repeat(300000))"], options);
  assert.equal(report(root, "codex", { ...probe().options, run: overflowRunner }).reason, "probe-output-limit");
});

test("keeps public CLI default/probe/worker diagnostics read-only and normal", (t: TestContext) => {
  const root = fixture(t, false);
  for (const args of [[], ["--probe"], ["--worker-context"]]) {
    const result = spawnSync(process.execPath, [...RUNTIME_FLAGS, SCRIPT, "report", "--root", root, "--vendor", "codex", "--json", ...args], { encoding: "utf8" });
    assert.equal(result.status, 0);
    assertNormal(JSON.parse(result.stdout));
  }
  const plain = spawnSync(process.execPath, [...RUNTIME_FLAGS, SCRIPT, "report", "--root", root, "--vendor", "codex"], { encoding: "utf8" });
  assert.equal(plain.status, 0);
  assert.match(plain.stdout, /policy-disabled; normal workflow/);
  const cwd = spawnSync(process.execPath, [...RUNTIME_FLAGS, SCRIPT, "report", "--vendor", "codex", "--json"], { cwd: root, encoding: "utf8" });
  assert.equal(cwd.status, 0);
  for (const args of [[], ["invalid"], ["report"], ["report", "--vendor", "cursor"], ["report", "--root"],
    ["report", "--vendor", "--json"], ["report", "--unknown"], ["report", "--probe", "--probe"]]) {
    const result = spawnSync(process.execPath, [...RUNTIME_FLAGS, SCRIPT, ...args], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.equal(result.stderr, "orca-preflight: invalid invocation or internal failure\n");
  }
});

function copyDoctorFixture(bundle: string, root: string): void {
  const trees = [".claude", ".agents", ".codex", ".cursor", ".opencode", "ai-framework"];
  // SETUP.md and the bundle README may be absent in an installed project.
  const topLevelFiles = ["AGENTS.md", "CLAUDE.md", "README.md", "SETUP.md"];
  const shipped = fs.readFileSync(path.join(bundle, "ai-framework/templates/shipped-files.txt"));
  const files = new Set(shipped.split(/\r?\n/).filter(Boolean));
  const directories = new Set<string>();
  for (const file of files) {
    for (let dir = path.posix.dirname(file); dir !== "." && dir !== "/"; dir = path.posix.dirname(dir)) {
      directories.add(dir);
    }
  }
  for (const file of topLevelFiles) files.add(file);

  // Exclude local configuration and wrappers of skills installed through the host registry.
  const skip = new Set(["node_modules", "caveman", "settings.local.json", "credentials.json", ".aws",
    "ai_workflow_env.json", "ai-workflow.toon"]);
  const hostOwned = new Set([...ownedPaths(bundle)].flatMap((file) => [file, path.dirname(file)]));
  const filter = (source: string): boolean => {
    const name = path.basename(source);
    const relative = path.relative(bundle, source).split(path.sep).join("/");
    if (skip.has(name) || name.startsWith(".env") || hostOwned.has(relative.toLowerCase())) return false;
    const stat = fs.lstatSync(source);
    return (stat.isDirectory() && directories.has(relative)) || (stat.isFile() && files.has(relative));
  };
  for (const item of [...trees, ...topLevelFiles]) {
    const source = path.join(bundle, item);
    if (fs.existsSync(source)) copyTree(testDeps, source, path.join(root, item), filter);
  }
}

test("doctor fixture copies only shipped files inside the bundle trees", (t: TestContext) => {
  const parent = fs.mkdtempSync(path.join(os.tmpdir(), "orca-doctor-filter-"));
  t.after(() => fs.rmSync(parent, { recursive: true, force: true }));
  const bundle = path.join(parent, "bundle");
  const root = path.join(parent, "fixture");
  const listed = "ai-framework/rules/shipped-example.md";
  const removed = ".claude/skills/removed-example/SKILL.md";
  const unlisted = [
    ".claude/skills/project-example/SKILL.md",
    ".codex/agents/project-example.toml",
    "ai-framework/rules/project-example.md",
    "ai-framework/rules/example-signing.key",
  ];
  const write = (file: string, content: string) => {
    const target = path.join(bundle, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  };
  write("ai-framework/templates/shipped-files.txt", `${listed}\n${removed}\n`);
  for (const file of [listed, ...unlisted]) write(file, "fixture marker");

  copyDoctorFixture(bundle, root);

  assert.equal(fs.readFileSync(path.join(root, listed)), "fixture marker");
  assert.equal(fs.existsSync(path.join(root, removed)), false);
  for (const file of unlisted) assert.equal(fs.existsSync(path.join(root, file)), false, file);
});

// The Orca policy comes from `ai-workflow.toon` (`integrations.orca`); a legacy `.project/orchestration.json` is only
// read when the toon is absent, and the doctor (whose mandatory check needs the toon) never reads it then either.
test("doctor validates the toon Orca policy without probing, creating or rewriting it", { skip: process.platform === "win32", timeout: 60000 }, (t: TestContext) => {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "orca-doctor-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const bundle = path.resolve(HERE, "../..");
  copyDoctorFixture(bundle, root);
  // No project-local registry/packages or their external wrappers belong to this bundle fixture.
  fs.rmSync(path.join(root, ".opencode/skills"), { recursive: true, force: true });
  // An installed project carries the MCP local-data ignore rules (SETUP.md step 2); the doctor fails without them.
  fs.writeFileSync(path.join(root, ".gitignore"), ".project/evals/runs/\n.project/evals/.cache/\n.project/mcp/\n.project/tools/\n");
  const toonFile = path.join(root, "ai-workflow.toon");
  const example = fs.readFileSync(path.join(bundle, "ai-framework/templates/ai-workflow.example.toon"));
  // Project-owned routing keeps this Orca-policy test independent of the host's own agent model routes.
  const toon = (enabled: boolean, extra = (text: string) => text) => extra(example.replace(/^(\s*)enabled: (true|false)/m, `$1enabled: ${enabled}`).replace(/^(\s*)modelRouting: \w+/m, "$1modelRouting: project"));
  const bin = path.join(root, "fixture-bin");
  fs.mkdirSync(bin);
  const marker = path.join(root, "orca-was-executed");
  const launcher = path.join(bin, "orca");
  const sentinel = `#!/bin/sh\necho executed > ${JSON.stringify(marker)}\n`;
  for (const vendor of ["orca", "orca-dev", "orca-ide", "claude", "codex"]) {
    fs.writeFileSync(path.join(bin, vendor), sentinel, { mode: 0o755 });
  }
  const env = { ...process.env, PATH: bin, ORCA_CLI_COMMAND: launcher, NO_COLOR: "1", AI_WORKFLOW_RUNNER: "node", AI_WORKFLOW_ORCA_MULTI_AGENT: "true" };
  // This fixture deliberately validates the Node runner with a restricted PATH.
  const nodeExecutable = spawnSync("node", ["-p", "process.execPath"], { encoding: "utf8" }).stdout.trim();
  const run = (...args: string[]) => spawnSync(nodeExecutable, [...NODE_FLAGS, "ai-framework/scripts/workflow-doctor.mts", "--json", ...args],
    { cwd: root, encoding: "utf8", env, timeout: 20000, maxBuffer: 1024 * 1024 });
  // `exit` undefined: assert only the Orca policy result (before the scaffold exists, a host's own routing file cannot apply).
  const assertDoctor = (status: string, exit: number | undefined, args: string[] = []) => {
    const result = run(...args);
    const report = JSON.parse(result.stdout);
    const policy = report.results.find((item: Obj) => item.name === "Orca policy");
    if (exit !== undefined) {
      assert.equal(result.status, exit, result.stderr || JSON.stringify(report.results.filter((item: Obj) => item.status === "fail")));
      assert.equal(exit === 0 ? report.failures === 0 : report.failures > 0, true);
    }
    assert.equal(policy.status, status, JSON.stringify(policy));
    assert.equal(fs.existsSync(marker), false, "doctor must never execute Orca or alternate vendors");
    assert.ok(!result.stdout.includes("SECRET_MARKER"));
    return policy as Obj;
  };

  fs.writeFileSync(toonFile, toon(false));
  assert.match(String(assertDoctor("info", undefined, ["--fix"]).detail), /policy disabled; normal workflow/);
  assert.equal(fs.existsSync(path.join(root, ".project")), false, "--fix does not scaffold a project");
  fs.mkdirSync(path.join(root, ".project"));
  copyTree(testDeps, path.join(root, "ai-framework/templates/project"), path.join(root, ".project"));
  fs.writeFileSync(path.join(root, ".project/pitches/_followups.md"), "# Follow-ups\n");
  // A host that owns its model routing keeps that choice in the fixture (its agent mirrors carry its own routes).
  const routing = path.join(bundle, ".project/workflow-doctor.json");
  if (fs.existsSync(routing)) fs.copyFileSync(routing, path.join(root, ".project/workflow-doctor.json"));
  const legacy = path.join(root, ".project/orchestration.json");
  assertDoctor("info", 0, ["--fix"]);
  assert.equal(fs.existsSync(legacy), false, "doctor must not create a legacy policy in an installed project");

  fs.writeFileSync(toonFile, toon(true));
  assert.match(String(assertDoctor("pass", 0).detail), /runtime unverified; normal workflow; dispatch disabled/);
  // A legacy file next to a valid toon is ignored, not merged or rewritten.
  const legacyText = JSON.stringify({ ...JSON.parse(fs.readFileSync(EXAMPLE)) as Obj, "use-orca-orchestration": false });
  fs.writeFileSync(legacy, legacyText);
  assertDoctor("pass", 0, ["--fix"]);
  assert.equal(fs.readFileSync(legacy), legacyText);
  fs.unlinkSync(legacy);

  for (const broken of [toon(true, (text) => text.replace(/maxConcurrentWorkers: \d+/, "maxConcurrentWorkers: 99")), toon(true, (text) => text.replace(/^schemaVersion: 3/m, "schemaVersion: 2")), "SECRET_MARKER\n"]) {
    fs.writeFileSync(toonFile, broken);
    assertDoctor("fail", 1, ["--fix"]);
    assert.equal(fs.readFileSync(toonFile), broken, "doctor must not rewrite an invalid toon");
  }
  const target = path.join(root, "outside-policy.toon");
  fs.writeFileSync(target, toon(true));
  fs.rmSync(toonFile);
  fs.symlinkSync(target, toonFile);
  assertDoctor("fail", 1, ["--fix"]);
  assert.equal(fs.lstatSync(toonFile).isSymbolicLink(), true);
  assert.equal(fs.readFileSync(target), toon(true));
});

// ---- main() and the default probe runner against injected RuntimeDeps ------------------------------------

const withFs = (overrides: Partial<FsDeps>): RuntimeDeps => ({ ...nodeDeps, fs: { ...nodeDeps.fs, ...overrides } });

interface Harness { deps: RuntimeDeps; out: string[]; err: string[]; spawned: Array<{ command: string; args: string[]; timeoutMs?: number }> }
/** Real policy files, but executables, child processes, environment and clock are all injected. */
function harness(root: string, run: (call: number) => { status: number | null; signal: string | null; stdout: string; stderr: string },
  env: Record<string, string | undefined> = { ORCA_AGENT_SESSION_ID: "fixture-session", PATH: "/fixture/bin", AI_WORKFLOW_ORCA_MULTI_AGENT: "true" }, clock: () => number = () => 0): Harness {
  const h: Harness = { deps: nodeDeps, out: [], err: [], spawned: [] };
  h.deps = {
    ...withFs({
      statSync: (file) => (file.startsWith("/fixture/bin/") ? ({ isFile: () => true } as ReturnType<FsDeps["statSync"]>) : nodeDeps.fs.statSync(file)),
      accessSync: (file, mode) => { if (!file.startsWith("/fixture/bin/")) nodeDeps.fs.accessSync(file, mode); },
    }),
    child: { runSync: (command, args, options) => { h.spawned.push({ command, args, timeoutMs: options?.timeoutMs }); return run(h.spawned.length); }, run: () => { throw new Error("async run unused"); } },
    clock: { ...nodeDeps.clock, perfNowMs: clock },
    io: { ...nodeDeps.io, stdout: { write: (text) => { h.out.push(text); }, isTTY: false }, stderr: { write: (text) => { h.err.push(text); }, isTTY: false } },
    proc: { ...nodeDeps.proc, env, platform: "darwin", cwd: () => root },
  };
  return h;
}
const okRun = (call: number) => ({ status: 0, signal: null, stdout: JSON.stringify(receipts()[call - 1]), stderr: "" });

test("main prints the JSON report from injected env, platform and child runner", (t: TestContext) => {
  const root = fixture(t);
  const h = harness(root, okRun);
  assert.equal(main(["report", "--root", root, "--vendor", "codex", "--json", "--probe"], h.deps), 0);
  assert.equal(h.err.length, 0);
  const result = JSON.parse(h.out.join(""));
  assert.equal(result.reason, "orchestration-unverified");
  assert.equal(result.runtimeVersion, SUPPORTED_VERSION);
  assert.deepEqual(h.spawned.map((call) => call.args), [["skills", "get", "orca-cli", "--json"], ["skills", "get", "orchestration", "--json"], ["status", "--json"]]);
  assert.ok(h.spawned.every((call) => call.command === "orca" && call.timeoutMs === CALL_TIMEOUT_MS));
});

test("main prints the plain line and defaults the root to the working directory", (t: TestContext) => {
  const root = fixture(t, false);
  const h = harness(root, okRun);
  assert.equal(main(["report", "--vendor", "codex"], h.deps), 0);
  assert.equal(h.out.join(""), "Orca preflight: policy-disabled; normal workflow; dispatch disabled.\n");
  assert.equal(h.spawned.length, 0);
});

test("main returns 1 with the fixed stderr line for any invalid invocation", (t: TestContext) => {
  const root = fixture(t);
  for (const argv of [[], ["bad"], ["report"], ["report", "--vendor", "cursor"], ["report", "--probe", "--probe"], ["report", "--root"], ["report", "--unknown"]]) {
    const h = harness(root, okRun);
    assert.equal(main(argv, h.deps), 1, argv.join(" "));
    assert.equal(h.out.length, 0);
    assert.equal(h.err.join(""), "orca-preflight: invalid invocation or internal failure\n");
  }
});

test("default runner preserves byte/time budgets and adapter failure codes", (t: TestContext) => {
  const root = fixture(t);
  for (const [errorCode, reason] of [["ETIMEDOUT", "probe-timeout"], ["ENOBUFS", "probe-output-limit"], ["EIO", "probe-failed"]]) {
    const { run: _injectedRunner, ...options } = probe().options;
    const calls: Array<Parameters<RuntimeDeps["child"]["runSync"]>> = [];
    const deps: RuntimeDeps = { ...nodeDeps, child: { ...nodeDeps.child,
      runSync: (...args) => { calls.push(args); return { status: null, signal: "SIGKILL", stdout: "", stderr: "", errorCode }; },
    } };
    assert.equal(report(root, "codex", options, deps).reason, reason);
    assert.equal(calls.length, 1);
    const limits = calls[0][2]!;
    assert.equal(limits.cwd, root);
    assert.equal(limits.shell, false);
    assert.equal(limits.encoding, "utf8");
    assert.equal(limits.killSignal, "SIGKILL");
    assert.equal(limits.maxBufferBytes, MAX_OUTPUT_BYTES);
    assert.ok(limits.timeoutMs! > 0 && limits.timeoutMs! <= CALL_TIMEOUT_MS);
  }
});

test("default runner maps a signal before the timeout, a spawn failure and oversized output", (t: TestContext) => {
  const root = fixture(t);
  const reasonFor = (run: Parameters<typeof harness>[1]): string => {
    const h = harness(root, run);
    main(["report", "--root", root, "--vendor", "codex", "--json", "--probe"], h.deps);
    return JSON.parse(h.out.join("")).reason;
  };
  assert.equal(reasonFor(() => ({ status: null, signal: "SIGTERM", stdout: "", stderr: "" })), "probe-failed");
  assert.equal(reasonFor(() => { throw Object.assign(new Error("SECRET_MARKER"), { code: "ENOENT" }); }), "probe-failed");
  assert.equal(reasonFor(() => ({ status: 1, signal: null, stdout: "", stderr: "" })), "probe-failed");
  assert.equal(reasonFor(() => ({ status: 0, signal: null, stdout: "x".repeat(MAX_OUTPUT_BYTES + 1), stderr: "" })), "probe-output-limit");
  assert.equal(reasonFor(() => ({ status: 0, signal: null, stdout: "not json", stderr: "" })), "probe-invalid-output");
});

test("default clock drives the probe budget when no now() is injected", (t: TestContext) => {
  const root = fixture(t);
  let time = 0;
  const h = harness(root, okRun, undefined, () => { const value = time; time = TOTAL_TIMEOUT_MS; return value; });
  main(["report", "--root", root, "--vendor", "codex", "--json", "--probe"], h.deps);
  assert.equal(JSON.parse(h.out.join("")).reason, "probe-time-budget");
  assert.equal(h.spawned.length, 0);
});

test("executablePresent uses the injected filesystem and requires the execute bit off Windows", () => {
  const seen: Array<[string, number | undefined]> = [];
  const deps = withFs({
    statSync: () => ({ isFile: () => true } as ReturnType<FsDeps["statSync"]>),
    accessSync: (file, mode) => { seen.push([file, mode]); if (file.endsWith("denied")) throw new Error("EACCES"); },
  });
  assert.equal(executablePresent("orca", { PATH: "/a:rel:/b" }, "darwin", deps), true);
  assert.deepEqual(seen, [["/a/orca", nodeDeps.fs.constants.X_OK]]);
  assert.equal(executablePresent("denied", { PATH: "/a" }, "darwin", deps), false);
  seen.length = 0;
  assert.equal(executablePresent("orca", { PATH: "/a" }, "win32", deps), true);
  assert.deepEqual(seen, [["/a/orca", nodeDeps.fs.constants.F_OK]]);
});

test("without the multi-agent switch --probe never contacts Orca", (t: TestContext) => {
  const root = fixture(t, false);
  const file = path.join(root, ".project/orchestration.json");
  const value = JSON.parse(fs.readFileSync(file, "utf8")) as Obj;
  value["use-orca-orchestration"] = true;
  fs.writeFileSync(file, JSON.stringify(value));
  for (const flag of [undefined, "false", "yes"]) {
    const harness = probe();
    harness.options.env = { ORCA_AGENT_SESSION_ID: "fixture-session", AI_WORKFLOW_ORCA_MULTI_AGENT: flag };
    const result = report(root, "codex", harness.options);
    assert.equal(result.reason, "orca-multi-agent-disabled", String(flag));
    assert.equal(harness.calls.length, 0, String(flag));
  }
});

// ---- loadConfig reader branches: TOON-first, legacy fallback, fail closed ----
function toonFixture(t: TestContext, enabled = true, legacyToo = false): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "orca-preflight-toon-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, "ai-workflow.toon"), orcaPolicyToonText(enabled));
  if (legacyToo) {
    fs.mkdirSync(path.join(root, ".project"));
    const policy = JSON.parse(fs.readFileSync(EXAMPLE, "utf8")) as Obj;
    policy["use-orca-orchestration"] = true;
    fs.writeFileSync(path.join(root, ".project/orchestration.json"), JSON.stringify(policy));
  }
  return root;
}

test("loadConfig branch: ai-workflow.toon and the legacy policy file give identical preflight reports", (t: TestContext) => {
  const options = { env: { PATH: "/usr/bin" }, platform: "darwin", present: () => false };
  for (const enabled of [true, false]) {
    const viaLegacy = report(fixture(t, enabled), "codex", options);
    const viaToon = report(toonFixture(t, enabled), "codex", options);
    assert.deepEqual(viaToon, viaLegacy, `enabled=${enabled}`);
    assert.equal(String(viaToon.reason).startsWith("policy-"), !enabled, `enabled=${enabled} reason ${String(viaToon.reason)}`);
  }
});

test("loadConfig branch: a present but invalid ai-workflow.toon is policy-bound normal workflow, never the legacy file", (t: TestContext) => {
  const root = toonFixture(t, true, true);
  const options = { probe: true, present: () => { throw Error("availability must not run"); }, run: () => { throw Error("probe must not run"); } };
  assert.equal(report(root, "codex", { env: { PATH: "/usr/bin" }, platform: "darwin", present: () => false }).reason !== "policy-disabled", true);
  fs.writeFileSync(path.join(root, "ai-workflow.toon"), "schemaVersion: 99\n");
  const result = report(root, "codex", options);
  assert.match(String(result.reason), /^policy-(malformed|refused)$/);
  assertNormal(result);
});

test("isSupportedVersion honors a parsed range and engineRange falls back to the floor or reports an invalid range", () => {
  const ranged = engineRange(fs.mkdtempSync(path.join(os.tmpdir(), "orca-engine-")));
  assert.ok("range" in ranged);
  assert.equal(ranged.text, DEFAULT_ENGINE_RANGE);
  assert.equal(isSupportedVersion("1.4.223", ranged.range), false);
  assert.equal(isSupportedVersion("1.4.224", ranged.range), true);
  for (const [text, version, expected] of [[">=1.4.224 <1.6.0", "1.6.0", false], [">=1.4.224 <1.6.0", "1.5.0", true], ["1.4.x", "1.5.0", false]] as const) {
    const parsed = parseRange(text);
    assert.ok(parsed.ok);
    assert.equal(isSupportedVersion(version, parsed.ok ? parsed.range : undefined), expected, `${text} ${version}`);
  }
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "orca-engine-"));
  fs.writeFileSync(path.join(root, "ai-workflow.toon"), orcaPolicyToonText(true).replace('engine: ">=1.4.224"', 'engine: "^^1"'));
  assert.deepEqual(engineRange(root), { invalid: true, text: "^^1" });
});
