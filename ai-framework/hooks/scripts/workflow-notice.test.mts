import assert from "node:assert/strict";
import { test } from "node:test";
import { main } from "./workflow-notice.mts";
import { captureIo, createTestDeps, runScript } from "../../scripts/runtime/test-helpers.mts";

const base = createTestDeps();
function notice(input: string, platform = base.proc.platform, env: Record<string, string> = {}) {
  return captureIo({ ...base, proc: { ...base.proc, platform, env }, io: { ...base.io, stdin: { readText: async () => input } } });
}

test("development guard blocks outside tmux, passes on Windows, and never echoes the payload", async () => {
  const input = JSON.stringify({ tool_input: { command: "pnpm dev" } });
  const blocked = notice(input, "darwin");
  assert.equal(await main(["dev-server"], blocked), 2); assert.deepEqual(blocked.out, []);
  assert.match(blocked.err.join(""), /BLOCKED/);
  const windows = notice(input, "win32"); assert.equal(await main(["dev-server"], windows), 0);
  assert.deepEqual([windows.out, windows.err], [[], []]);
});

test("development guard passes the command it recommends and a session already inside tmux", async () => {
  const recommended = notice(JSON.stringify({ tool_input: { command: 'tmux new-session -d -s dev "pnpm dev"' } }), "darwin");
  assert.equal(await main(["dev-server"], recommended), 0); assert.deepEqual(recommended.err, []);
  const inside = notice(JSON.stringify({ tool_input: { command: "pnpm dev" } }), "darwin", { TMUX: "/tmp/tmux-501/default,1,0" });
  assert.equal(await main(["dev-server"], inside), 0); assert.deepEqual(inside.err, []);
  const chained = notice(JSON.stringify({ tool_input: { command: "echo tmux && pnpm dev" } }), "darwin");
  assert.equal(await main(["dev-server"], chained), 2);
});

test("PR notice gives review guidance; the retired push notice and malformed input are silent passes", async () => {
  const pr = notice(JSON.stringify({ tool_input: { command: "gh pr create" }, tool_output: { output: "https://github.com/owner/repo/pull/42" } }));
  assert.equal(await main(["pull-request"], pr), 0);
  assert.match(pr.err.join(""), /gh pr review 42 --repo owner\/repo/);
  assert.deepEqual(pr.out, []);
  for (const input of ['{"tool_input":{"command":"git push"}}', "bad JSON", "null", "{}", '{"tool_input":{"command":7}}']) {
    const quiet = notice(input); assert.equal(await main(["push"], quiet), 0);
    assert.deepEqual([quiet.out, quiet.err], [[], []]);
  }
});

test("real notice entry honors the effective runner and bounded stdin", () => {
  const script = base.path.join(import.meta.dirname, "workflow-notice.mts");
  const result = runScript(base, script, ["pull-request"], { input: JSON.stringify({ tool_input: { command: "gh pr create" }, tool_output: { output: "https://github.com/owner/repo/pull/42" } }), timeoutMs: 10_000 });
  assert.equal(result.status, 0, result.stderr); assert.match(result.stderr, /PR created/); assert.equal(result.stdout, "");
  const oversized = runScript(base, script, ["push"], { input: "x".repeat(65 * 1024), timeoutMs: 10_000 });
  assert.equal(oversized.status, 1); assert.equal(oversized.stdout, "");
});
