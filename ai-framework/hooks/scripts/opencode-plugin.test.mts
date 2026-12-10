import assert from "node:assert/strict";
import test from "node:test";

import { nodeFs } from "../../scripts/runtime/node.mts";
import { createTestDeps, fileUrl, urlPath } from "../../scripts/runtime/test-helpers.mts";
import type { UsageState } from "../../scripts/workflow-metrics-state.mts";
const testDeps = createTestDeps();
const fs = testDeps.fs;
const os = testDeps.os;
const path = testDeps.path;
const here = path.dirname(urlPath(import.meta.url));

type Event = Record<string, unknown>;
type ToolHook = (input: Event, output?: Event) => Promise<void>;
interface V1Hooks { "tool.execute.after": ToolHook }
interface V1Plugin { id: string; server(ctx: { directory: string }): Promise<V1Hooks>; setup(ctx: unknown): Promise<() => void> }
interface PluginRun {
  v1?: { hooks: V1Hooks; root: string };
  v2?: { emit(event: Event): Promise<void>; toolHook(event: Event): Promise<void>; root: string };
}

const pluginUrl = fileUrl(path.join(here, "..", "..", "..", ".opencode", "plugins", "workflow-capture.ts"));

async function withPlugin(action: (run: PluginRun) => Promise<void>): Promise<void> {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "workflow-capture-"));
  fs.mkdirSync(path.join(root, ".project"));
  try {
    const { default: plugin } = (await import(pluginUrl)) as { default: V1Plugin };
    assert.ok(plugin && typeof plugin === "object", "OpenCode loads an exported plugin definition");
    assert.equal(plugin.id, "workflow-capture", "plugin id is stable");
    assert.equal(typeof plugin.server, "function", "V1 entrypoint is exported as server()");
    assert.equal(typeof plugin.setup, "function", "V2 entrypoint is exported as setup()");

    const v1Hooks = await plugin.server({ directory: root });
    assert.equal(Object.hasOwn(v1Hooks, "event"), false, "V1 completions carry no workflow activity, so no event hook");
    assert.equal(typeof v1Hooks["tool.execute.after"], "function");

    const run: PluginRun = {
      v1: { hooks: v1Hooks, root },
    };

    // V2 setup: capture the registrations the plugin makes on the context.
    const v2Events: Event[] = [];
    const acknowledgments = new Map<Event, () => void>();
    let acknowledge: (() => void) | undefined;
    let pendingResolve: ((result: IteratorResult<Event>) => void) | null = null;
    let v2ToolHandler: ((event: Event) => Promise<void>) | undefined;
    const controller = new AbortController();
    const v2Ctx = {
      location: { directory: root },
      tool: {
        hook: async (name: string, handler: (event: Event) => Promise<void>) => {
          assert.equal(name, "execute.after", "V2 registers the tool execute.after hook");
          v2ToolHandler = handler;
        },
      },
      event: {
        subscribe: ({ signal }: { signal: AbortSignal }) => ({
          [Symbol.asyncIterator]() {
            return {
              async next() {
                acknowledge?.();
                acknowledge = undefined;
                if (signal.aborted) return { done: true, value: undefined };
                const event = v2Events.shift();
                if (event) {
                  acknowledge = acknowledgments.get(event);
                  acknowledgments.delete(event);
                  return { done: false, value: event };
                }
                return new Promise<IteratorResult<Event>>((resolve) => {
                  pendingResolve = resolve;
                  signal.addEventListener("abort", () => {
                    if (pendingResolve === resolve) {
                      pendingResolve = null;
                      resolve({ done: true, value: undefined });
                    }
                  });
                });
              },
            };
          },
        }),
      },
    };

    const cleanup = await plugin.setup(v2Ctx);
    assert.equal(typeof cleanup, "function", "V2 setup returns a cleanup function");
    assert.ok(v2ToolHandler, "V2 registers a tool hook handler");

    run.v2 = {
      emit: async (event) => {
        const processed = new Promise<void>((resolve) => acknowledgments.set(event, resolve));
        v2Events.push(event);
        if (pendingResolve) {
          const resolve = pendingResolve;
          pendingResolve = null;
          v2Events.shift();
          acknowledge = acknowledgments.get(event);
          acknowledgments.delete(event);
          resolve({ done: false, value: event });
        }
        await processed;
      },
      toolHook: v2ToolHandler!,
      root,
    };

    try {
      await action(run);
    } finally {
      cleanup();
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function v2Step(sessionID: string, assistantMessageID: string, extra: Record<string, unknown> = {}): Event {
  return {
    type: "session.step.started",
    data: {
      sessionID,
      assistantMessageID,
      agent: "build",
      model: { providerID: "opencode-go", id: "kimi-k2.7-code" },
      ...extra,
    },
  };
}

function v2StepEnded(sessionID: string, assistantMessageID: string, extra: Record<string, unknown> = {}): Event {
  return {
    type: "session.step.ended",
    data: {
      sessionID,
      assistantMessageID,
      tokens: { input: 5, output: 5, reasoning: 0, cache: { read: 0, write: 0 } },
      cost: 0.01,
      finish: "stop",
      ...extra,
    },
  };
}

function usageOf(root: string): UsageState {
  return JSON.parse(fs.readFileSync(path.join(root, ".project/metrics/workflow-usage.json"), "utf8"));
}

test("V2 capture matches completed and failed step intervals without inferring turns or wait", async () => {
  await withPlugin(async ({ v2 }) => {
    assert.ok(v2);
    await v2.emit(v2Step("s1", "done"));
    await new Promise((resolve) => setTimeout(resolve, 5));
    await v2.emit(v2StepEnded("s1", "done"));
    await v2.emit(v2Step("s1", "failed"));
    await v2.emit({ type: "session.step.failed", data: { sessionID: "s1", assistantMessageID: "failed" } });
    const state = usageOf(v2.root);
    assert.equal(state.totals.matchedFinishes, 2);
    assert.equal(state.totals.outcomes.completed, 1);
    assert.equal(state.totals.outcomes.failed, 1);
    assert.equal(state.totals.unknownFinishes, 2);
    assert.deepEqual(Object.keys(state.pending), []);
    assert.deepEqual(Object.keys(state.usage.sessions), []);
    assert.ok(state.usage.total.activeMs > 0);
    assert.equal(state.usage.total.waitMs, 0);
    assert.equal(state.usage.total.turnsStarted, 0);
  });
});

test("unverified user events never create workflow intervals", async () => {
  await withPlugin(async ({ v2 }) => {
    assert.ok(v2);
    await v2.emit({ type: "message.updated", data: { role: "user", sessionID: "s1", text: "CAPTURE-TEXT-MARKER" } });
    assert.equal(fs.existsSync(path.join(v2.root, ".project/metrics/workflow-usage.json")), false);
  });
});

for (const version of ["v1", "v2"] as const) {
  test(`${version} capture resolves a phase skill and ignores its text arguments`, async () => {
    await withPlugin(async (run) => {
      const host = run[version]; assert.ok(host);
      const root = host.root;
      const hook = version === "v1" ? run.v1!.hooks["tool.execute.after"] : run.v2!.toolHook;
      await hook({ tool: "Skill", sessionID: "s1", callID: "c1", id: "c1",
        args: { name: "plan", prompt: "CAPTURE-TEXT-MARKER" }, input: { name: "plan", text: "CAPTURE-TEXT-MARKER" } });
      const state = usageOf(root);
      assert.equal(state.totals.events["phase.started"], 1);
      const phase = Object.values(state.pending)[0];
      assert.equal(phase.phase, "plan");
      assert.equal(phase.pitch, "(unattributed)");
      assert.equal(phase.scope, "(none)");
      for (const file of fs.readdirSync(path.join(root, ".project/metrics"))) {
        const name = path.join(root, ".project/metrics", file);
        if (fs.statSync(name).isFile()) assert.doesNotMatch(fs.readFileSync(name, "utf8"), /CAPTURE-TEXT-MARKER/);
      }
    });
  });
}

test("V2 capture never persists message text from step events", async () => {
  await withPlugin(async ({ v2 }) => {
    assert.ok(v2);
    await v2.emit(v2Step("s1", "m1", { text: "CAPTURE-TEXT-MARKER", prompt: "CAPTURE-TEXT-MARKER" }));
    await v2.emit(v2StepEnded("s1", "m1", { text: "CAPTURE-TEXT-MARKER", response: "CAPTURE-TEXT-MARKER" }));
    for (const file of fs.readdirSync(path.join(v2.root, ".project/metrics"))) {
      const name = path.join(v2.root, ".project/metrics", file);
      if (fs.statSync(name).isFile()) assert.doesNotMatch(fs.readFileSync(name, "utf8"), /CAPTURE-TEXT-MARKER/);
    }
    assert.equal(usageOf(v2.root).totals.matchedFinishes, 1);
  });
});

test("plugin contains rejected capture calls and forwards only workflow events", () => {
  // Compile the real plugin in memory with only its module boundary replaced.
  // Node supplies the TypeScript stripper for both Node and Bun test runs.
  const script = `
    import assert from 'node:assert/strict';
    import fs from 'node:fs';
    import {stripTypeScriptTypes} from 'node:module';
    const source = fs.readFileSync(process.argv[1], 'utf8');
    const js = stripTypeScriptTypes(source).replace(/^import .*;$/gm, '').replace('export default', 'return');
    const seen = [];
    const capture = async (_vendor, payload) => { seen.push(payload.type); throw new Error('rejected workflow writer'); };
    const plugin = new Function('captureWorkflowEvent', js)(capture);
    const v1 = await plugin.server({directory: '/unused'});
    await v1['tool.execute.after']({tool: 'skill', sessionID: 's', args: {name: 'plan'}});
    await v1['tool.execute.after']({tool: 'bash', sessionID: 's', args: {name: 'plan'}});
    assert.deepEqual(seen, ['tool.execute.after']);
    seen.length = 0;
    let tool;
    let finished;
    const done = new Promise(resolve => { finished = resolve; });
    const cleanup = await plugin.setup({location: {directory: '/unused'},
      tool: {hook: (_, handler) => { tool = handler; }},
      event: {subscribe: async function* () {
        yield {type: 'session.step.started', data: {sessionID: 's', assistantMessageID: 'a'}};
        yield {type: 'message.updated', data: {sessionID: 's'}};
        yield {type: 'session.step.ended', data: {sessionID: 's', assistantMessageID: 'a'}};
        yield {type: 'session.step.failed', data: null};
        finished();
      }}});
    await done; cleanup();
    assert.deepEqual(seen, ['session.step.started', 'session.step.ended', 'session.step.failed']);
    seen.length = 0;
    await tool({tool: 'skill', sessionID: 's', input: {name: 'plan'}});
    assert.deepEqual(seen, ['tool.execute.after']);
  `;
  const result = testDeps.child.runSync("node", ["--disable-warning=ExperimentalWarning", "--input-type=module", "-e", script, urlPath(pluginUrl)], { timeoutMs: 5000 });
  assert.equal(result.status, 0, result.stderr);
});

test("the plugin imports only the workflow capture module", () => {
  const source = fs.readFileSync(path.resolve(here, "../../../.opencode/plugins/workflow-capture.ts"), "utf8");
  assert.deepEqual(source.match(/^import .*$/gm), ['import { captureWorkflowEvent } from "../../ai-framework/hooks/scripts/workflow-capture.mts";']);
});
