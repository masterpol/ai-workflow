import { captureWorkflowEvent } from "../../ai-framework/hooks/scripts/workflow-capture.mts";

// Records workflow activity metadata (phase, scope, agent steps) for the workflow-usage report. No prompt, response,
// transcript or token text is read here; token usage comes from the pinned ccusage report (`token-tool report`).

// --- V1 types (kept for the legacy server() entrypoint) ---
interface V1ToolInput { tool?: unknown; callID?: string; sessionID?: string; args?: { name?: unknown } }
interface V1PluginContext { directory: string }

// --- V2 types (hand-mirrored so the plugin loads on V2 without a hard dependency on @opencode/plugin) ---
interface V2ToolExecuteAfterEvent { tool?: unknown; id?: string; sessionID?: string; input?: { name?: unknown } }
type V2Event = { type: string; data: unknown };
interface V2PluginContext {
  location: { directory: string };
  tool: { hook(name: "execute.after", handler: (event: V2ToolExecuteAfterEvent) => Promise<void>): Promise<void> | void };
  event: { subscribe(options: { signal: AbortSignal }): AsyncIterable<V2Event> };
}

const CAPTURED_EVENTS = new Set(["session.step.started", "session.step.ended", "session.step.failed"]);

async function recordCapture(payload: unknown, directory: string): Promise<void> {
  try { await captureWorkflowEvent("opencode", payload, directory); }
  catch { /* Capture failure must not interrupt the host. */ }
}

const skillPayload = (skill: string, sessionID: string | undefined) =>
  ({ type: "tool.execute.after", data: { tool: "skill", sessionID, input: { name: skill } } });

// --- V1 entrypoint (legacy OpenCode 1.x) ---
async function workflowCaptureV1(ctx: V1PluginContext) {
  const directory = ctx.directory;
  return {
    "tool.execute.after": async (input: V1ToolInput) => {
      if (String(input?.tool).toLowerCase() !== "skill") return;
      const skill = typeof input.args?.name === "string" ? input.args.name : null;
      if (skill) await recordCapture(skillPayload(skill, input.sessionID), directory);
    },
  };
}

// --- V2 entrypoint (OpenCode 2.x) ---
async function workflowCaptureV2(ctx: V2PluginContext): Promise<() => void> {
  const directory = ctx.location.directory;
  const controller = new AbortController();

  await ctx.tool.hook("execute.after", async (event) => {
    if (String(event.tool).toLowerCase() !== "skill") return;
    const skill = typeof event.input?.name === "string" ? event.input.name : null;
    if (skill) await recordCapture(skillPayload(skill, event.sessionID), directory);
  });

  void (async () => {
    try {
      for await (const event of ctx.event.subscribe({ signal: controller.signal })) {
        // Each event is handled independently; one malformed event must not kill the stream.
        if (CAPTURED_EVENTS.has(event?.type)) await recordCapture(event, directory);
      }
    } catch {
      // A closed or failed event stream stops capture until the plugin reloads; never propagate.
    }
  })();

  return () => controller.abort();
}

// Dual-compatible default export:
// - OpenCode V1 calls `server()`.
// - OpenCode V2 calls `setup()`.
export default {
  id: "workflow-capture",
  server: workflowCaptureV1,
  setup: workflowCaptureV2,
};
