import assert from "node:assert/strict";
import { test } from "node:test";
import type { TestContext } from "node:test";
import { createNodeDeps } from "./node.mts";
import { migrateInstanceEntries } from "./migrate.mts";
import { createTestDeps, urlPath } from "./test-helpers.mts";
const testDeps = createTestDeps();
const { mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, statSync, symlinkSync, writeFileSync } = testDeps.fs;
const tmpdir = (): string => testDeps.os.tmpdir();
const { dirname, join } = testDeps.path;

function write(root: string, relative: string, text: string): void {
  const file = join(root, relative);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}
function fixture(t: TestContext) {
  const temporary = realpathSync(mkdtempSync(join(tmpdir(), "instance-entry-migration-")));
  t.after(() => rmSync(temporary, { recursive: true, force: true }));
  const root = join(temporary, "project"), source = join(temporary, "source");
  mkdirSync(root); mkdirSync(source);
  for (const relative of ["ai-framework/scripts/graphify.mts", "ai-framework/hooks/scripts/stuck-uphill-detector.mts", ".claude/hooks/post-edit-check.mts", ".opencode/plugins/workflow-capture.ts"]) write(source, relative, "export {};\n");
  const deps = createNodeDeps();
  return { root, source, deps };
}

const entry = "# Project\n\nKeep app-specific instructions.\nRun node ai-framework/scripts/graphify.js --check.\nLoad ai-framework/hooks/scripts/stuck-uphill-detector.js.\n";
const settings = {
  permissions: { allow: ["node app.js"], other: "ai-framework/scripts/graphify.js" },
  env: { CUSTOM: "instance owned" },
  hooks: { PostToolUse: [{ matcher: "Write|Edit", hooks: [
    { type: "command", command: 'node "$CLAUDE_PROJECT_DIR/.claude/hooks/post-edit-check.js" --json', timeout: 10 },
    { type: "command", command: "node app.js", timeout: 42 },
    { type: "prompt", prompt: "Keep ai-framework/scripts/graphify.js in this prompt" },
  ] }] },
};

test("reports dry-run migrations without changing entry/config bytes or creating files", (t) => {
  const { root, source, deps } = fixture(t);
  write(root, "AGENTS.md", entry);
  write(root, ".claude/settings.json", JSON.stringify(settings));
  const before = readFileSync(join(root, ".claude/settings.json"), "utf8");
  const reports = migrateInstanceEntries(root, source, false, deps);
  assert.deepEqual(reports, [{ path: "AGENTS.md", status: "ready" }, { path: ".claude/settings.json", status: "ready" }]);
  assert.equal(readFileSync(join(root, "AGENTS.md"), "utf8"), entry);
  assert.equal(readFileSync(join(root, ".claude/settings.json"), "utf8"), before);
  assert.deepEqual(readdirSync(join(root, ".claude")), ["settings.json"]);
});

test("applies exact workflow references and hook commands while preserving project prose, extras and file mode", (t) => {
  const { root, source, deps } = fixture(t);
  write(root, "AGENTS.md", entry);
  write(root, "CLAUDE.md", "@AGENTS.md\n\nKeep custom context.\nnode ai-framework/scripts/graphify.js --check\n");
  write(root, ".claude/settings.json", JSON.stringify(settings));
  deps.fs.chmodSync(join(root, ".claude/settings.json"), 0o640);
  write(root, ".codex/hooks.json", JSON.stringify({ custom: 1, hooks: { SessionEnd: [{ hooks: [{ type: "command", command: "bun ai-framework/hooks/scripts/stuck-uphill-detector.js --vendor codex" }] }] } }));
  const reports = migrateInstanceEntries(root, source, true, deps);
  assert.equal(reports.length, 4);
  assert.ok(reports.every((item) => item.status === "applied"));
  assert.equal(readFileSync(join(root, "AGENTS.md"), "utf8"), entry.replace("graphify.js", "graphify.mts").replace("stuck-uphill-detector.js", "stuck-uphill-detector.mts"));
  assert.match(readFileSync(join(root, "CLAUDE.md"), "utf8"), /^@AGENTS\.md\n\nKeep custom context\./);
  const after = JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8"));
  assert.deepEqual(after.permissions, settings.permissions);
  assert.deepEqual(after.env, settings.env);
  const hooks = after.hooks.PostToolUse[0].hooks;
  assert.deepEqual(hooks.slice(1), settings.hooks.PostToolUse[0].hooks.slice(1));
  assert.equal(hooks[0].command, 'node --experimental-strip-types --disable-warning=ExperimentalWarning "$CLAUDE_PROJECT_DIR/.claude/hooks/post-edit-check.mts" --json');
  assert.equal(hooks[0].timeout, 10);
  assert.equal(statSync(join(root, ".claude/settings.json")).mode & 0o777, 0o640);
  const codex = JSON.parse(readFileSync(join(root, ".codex/hooks.json"), "utf8"));
  assert.equal(codex.custom, 1);
  assert.equal(codex.hooks.SessionEnd[0].hooks[0].command, "bun ai-framework/hooks/scripts/stuck-uphill-detector.mts --vendor codex");
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), []);
  assert.deepEqual(readdirSync(join(root, ".claude")), ["settings.json"]);
});

test("retains explicit Node flags without duplicating them", (t) => {
  const { root, source, deps } = fixture(t);
  write(root, ".codex/hooks.json", JSON.stringify({ hooks: [{ type: "command", command: "node --experimental-strip-types --disable-warning=ExperimentalWarning ai-framework/scripts/graphify.js --check" }] }));
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [{ path: ".codex/hooks.json", status: "applied" }]);
  assert.equal(JSON.parse(readFileSync(join(root, ".codex/hooks.json"), "utf8")).hooks[0].command, "node --experimental-strip-types --disable-warning=ExperimentalWarning ai-framework/scripts/graphify.mts --check");
});

test("preserves malformed configuration and unsupported custom commands with actionable manual reports", (t) => {
  const { root, source, deps } = fixture(t);
  const broken = "{invalid INSTANCE-MARKER";
  write(root, ".claude/settings.json", broken);
  const custom = { hooks: [
    { type: "command", command: "bash -c 'node ai-framework/scripts/graphify.js --check'" },
    { type: "command", command: "node ai-framework/scripts/graphify.js --check && echo custom" },
  ] };
  const before = JSON.stringify(custom);
  write(root, ".codex/hooks.json", before);
  const reports = migrateInstanceEntries(root, source, true, deps);
  assert.deepEqual(reports.map(({ path, status }) => ({ path, status })), [{ path: ".claude/settings.json", status: "manual" }, { path: ".codex/hooks.json", status: "manual" }]);
  assert.equal(readFileSync(join(root, ".claude/settings.json"), "utf8"), broken);
  assert.equal(readFileSync(join(root, ".codex/hooks.json"), "utf8"), before);
  assert.doesNotMatch(JSON.stringify(reports), /INSTANCE-MARKER|bash -c|echo custom/);
});

test("preserves a custom hook beside an independently migratable command", (t) => {
  const { root, source, deps } = fixture(t);
  const custom = "sh wrapper ai-framework/scripts/graphify.js --check";
  write(root, ".claude/settings.json", JSON.stringify({ hooks: [{ type: "command", command: custom }, { type: "command", command: "node ai-framework/scripts/graphify.js --check" }] }));
  const reports = migrateInstanceEntries(root, source, true, deps);
  assert.deepEqual(reports.map((item) => item.status), ["manual", "applied"]);
  const after = JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8"));
  assert.equal(after.hooks[0].command, custom);
  assert.match(after.hooks[1].command, /graphify\.mts --check$/);
});

test("refuses missing replacement sources without changing entries", (t) => {
  const { root, source, deps } = fixture(t);
  const before = "node ai-framework/scripts/bundle-sync.js --apply\n";
  write(root, "AGENTS.md", before);
  const reports = migrateInstanceEntries(root, source, true, deps);
  assert.equal(reports[0].status, "manual");
  assert.equal(readFileSync(join(root, "AGENTS.md"), "utf8"), before);
});

test("refuses symlinked instance files, ancestors and replacement sources", (t) => {
  const { root, source, deps } = fixture(t);
  write(root, "outside.md", entry);
  symlinkSync(join(root, "outside.md"), join(root, "AGENTS.md"));
  write(root, "outside/settings.json", JSON.stringify(settings));
  symlinkSync(join(root, "outside"), join(root, ".claude"));
  write(root, "CLAUDE.md", "node ai-framework/scripts/graphify.js --check\n");
  deps.fs.unlinkSync(join(source, "ai-framework/scripts/graphify.mts"));
  write(source, "outside.mts", "export {};\n");
  symlinkSync(join(source, "outside.mts"), join(source, "ai-framework/scripts/graphify.mts"));
  const reports = migrateInstanceEntries(root, source, true, deps);
  assert.equal(reports.length, 3);
  assert.ok(reports.every((item) => item.status === "manual"));
  assert.equal(readFileSync(join(root, "outside.md"), "utf8"), entry);
  assert.equal(readFileSync(join(root, "outside/settings.json"), "utf8"), JSON.stringify(settings));
});

for (const timing of ["before temporary write", "after temporary write"] as const) {
  test(`preserves concurrent instance edits ${timing} and cleans up owned temporary files`, (t) => {
    const { root, source, deps } = fixture(t);
    const destination = join(root, "AGENTS.md"), concurrent = "Concurrent user edit\n";
    writeFileSync(destination, entry);
    const base = deps.fs;
    let reads = 0;
    const raced = { ...deps, fs: { ...base,
      readFileSync(file: string): string {
        if (timing === "before temporary write" && file === destination && ++reads === 2) writeFileSync(destination, concurrent);
        return base.readFileSync(file);
      },
      writeFileSync: ((file, text, options) => {
        base.writeFileSync(file, text, options);
        if (timing === "after temporary write" && typeof file === "number") writeFileSync(destination, concurrent);
      }) as typeof base.writeFileSync,
    } };
    const reports = migrateInstanceEntries(root, source, true, raced);
    assert.equal(reports[0].status, "manual");
    assert.equal(readFileSync(destination, "utf8"), concurrent);
    assert.deepEqual(readdirSync(root), ["AGENTS.md"]);
  });
}

test("never reads settings.local.json or unknown script references", (t) => {
  const { root, source, deps } = fixture(t);
  const local = JSON.stringify(settings), unknown = "node ai-framework/scripts/custom.js --check\n";
  write(root, ".claude/settings.local.json", local);
  write(root, "AGENTS.md", unknown);
  const accessed: string[] = [];
  const tracked = { ...deps, fs: { ...deps.fs, readFileSync(file: string) { accessed.push(file); return deps.fs.readFileSync(file); } } };
  assert.deepEqual(migrateInstanceEntries(root, source, true, tracked), []);
  assert.equal(accessed.some((file) => file.endsWith("settings.local.json")), false);
  assert.equal(readFileSync(join(root, ".claude/settings.local.json"), "utf8"), local);
  assert.equal(readFileSync(join(root, "AGENTS.md"), "utf8"), unknown);
});

for (const command of [
  "node ./custom.js --input ai-framework/scripts/graphify.js",
  "node ai-framework/scripts/graphify.js.backup --check",
  "node prefix-ai-framework/scripts/graphify.js --check",
]) {
  test(`preserves custom executable command ${command}`, (t) => {
    const { root, source, deps } = fixture(t);
    const before = JSON.stringify({ hooks: [{ type: "command", command }] });
    write(root, ".claude/settings.json", before);
    const reports = migrateInstanceEntries(root, source, true, deps);
    assert.equal(reports[0].status, "manual");
    assert.equal(readFileSync(join(root, ".claude/settings.json"), "utf8"), before);
  });
}

test("changes only the executable operand and leaves workflow-like arguments intact", (t) => {
  const { root, source, deps } = fixture(t);
  write(root, ".claude/settings.json", JSON.stringify({ hooks: [{ type: "command", command: "node ai-framework/scripts/graphify.js --input ai-framework/scripts/graphify.js" }] }));
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [{ path: ".claude/settings.json", status: "applied" }]);
  assert.equal(JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8")).hooks[0].command, "node --experimental-strip-types --disable-warning=ExperimentalWarning ai-framework/scripts/graphify.mts --input ai-framework/scripts/graphify.js");
});

const orcaGroup = (matcher: string) => ({ matcher, hooks: [{ type: "command", command: 'node "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/orca-start-hook.mts"', timeout: 8 }] });
const sourceSettings = { permissions: { allow: ["bundle-only"] }, hooks: {
  SubagentStop: [{ matcher: "*", hooks: [{ type: "command", command: 'node "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/stuck-uphill-detector.mts" --vendor claude' }] }],
  PreToolUse: [orcaGroup("Skill"), { matcher: "Bash", hooks: [{ type: "command", command: "echo not a workflow script" }] }],
  UserPromptExpansion: [orcaGroup("*")],
} };

test("adds bundle workflow hook groups an older instance lacks, keeping every instance entry", (t) => {
  const { root, source, deps } = fixture(t);
  write(source, ".claude/settings.json", JSON.stringify(sourceSettings));
  const instance = { env: { CUSTOM: "kept" }, hooks: { SubagentStop: [{ matcher: "*", hooks: [{ type: "command", command: 'node "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/stuck-uphill-detector.mts" --vendor claude --custom' }] }] } };
  write(root, ".claude/settings.json", JSON.stringify(instance));
  const result = migrateInstanceEntries(root, source, true, deps);
  assert.deepEqual(result, [{ path: ".claude/settings.json", status: "applied" }]);
  const after = JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8"));
  assert.deepEqual(after.env, { CUSTOM: "kept" });
  assert.equal(after.permissions, undefined, "only hook groups are copied");
  assert.deepEqual(after.hooks.SubagentStop, instance.hooks.SubagentStop, "an already registered script is not duplicated");
  assert.deepEqual(after.hooks.PreToolUse, [orcaGroup("Skill")], "a group running no workflow script is not copied");
  assert.deepEqual(after.hooks.UserPromptExpansion, [orcaGroup("*")]);
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [], "a second run is a no-op");
});

test("adds the Codex UserPromptSubmit startup hook to an older .codex/hooks.json; dry-run writes nothing", (t) => {
  const { root, source, deps } = fixture(t);
  const startup = { hooks: [{ type: "command", command: 'AI_WORKFLOW_RUNNER=node node "$workflow_root/ai-framework/hooks/scripts/orca-start-codex-hook.mts" --root "$workflow_root"', timeout: 8 }] };
  write(source, ".codex/hooks.json", JSON.stringify({ hooks: { UserPromptSubmit: [startup] } }));
  const old = JSON.stringify({ description: "old", hooks: { SubagentStop: [] } });
  write(root, ".codex/hooks.json", old);
  assert.deepEqual(migrateInstanceEntries(root, source, false, deps), [{ path: ".codex/hooks.json", status: "ready" }]);
  assert.equal(readFileSync(join(root, ".codex/hooks.json"), "utf8"), old);
  migrateInstanceEntries(root, source, true, deps);
  const after = JSON.parse(readFileSync(join(root, ".codex/hooks.json"), "utf8"));
  assert.equal(after.description, "old");
  assert.deepEqual(after.hooks.UserPromptSubmit, [startup]);
});

test("a hook registered under a different matcher, or wrapped, still counts by script and matcher", (t) => {
  const { root, source, deps } = fixture(t);
  write(source, ".claude/settings.json", JSON.stringify(sourceSettings));
  const wrapped = { hooks: { PreToolUse: [{ matcher: "Skill", hooks: [{ type: "command", command: 'wrapper -- node "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/orca-start-hook.mts"' }] }], UserPromptExpansion: [orcaGroup("Other")] } };
  write(root, ".claude/settings.json", JSON.stringify(wrapped));
  migrateInstanceEntries(root, source, true, deps);
  const after = JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8"));
  assert.equal(after.hooks.PreToolUse.length, 1, "the wrapped Skill hook is not duplicated");
  assert.deepEqual(after.hooks.UserPromptExpansion, [orcaGroup("Other"), orcaGroup("*")], "another matcher is a different registration");
});

test("propagates all capture groups once beside existing token and Orca groups, and preserves wrapped registrations", t => {
  const { root, source, deps } = fixture(t);
  const livePath = urlPath(new URL("../../../.claude/settings.json", import.meta.url));
  const canonical = JSON.parse(readFileSync(livePath, "utf8"));
  const isCapture = (group: { hooks: { command?: string }[] }): boolean => group.hooks.some(hook => hook.command?.includes("workflow-capture.mts"));
  const old = structuredClone(canonical);
  for (const event of Object.keys(old.hooks)) {
    old.hooks[event] = old.hooks[event].filter((group: { hooks: { command?: string }[] }) => !isCapture(group));
    if (old.hooks[event].length === 0) delete old.hooks[event];
  }
  write(source, ".claude/settings.json", JSON.stringify(canonical));
  write(source, "ai-framework/hooks/scripts/workflow-capture.mts", "export {};\n");
  write(root, ".claude/settings.json", JSON.stringify(old));
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [{ path: ".claude/settings.json", status: "applied" }]);
  const after = JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8"));
  let count = 0;
  for (const [event, groups] of Object.entries(canonical.hooks) as [string, { hooks: { command?: string }[] }[]][]) {
    const added = after.hooks[event].filter(isCapture), expected = groups.filter(isCapture);
    assert.deepEqual(added, expected, event); count += added.length;
    assert.deepEqual(after.hooks[event].filter((group: { hooks: { command?: string }[] }) => !isCapture(group)), old.hooks[event] ?? [], event);
  }
  assert.equal(count, 8);
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), []);
  const wrapped = structuredClone(old), registration = structuredClone(canonical.hooks.UserPromptSubmit.find(isCapture));
  registration.hooks[0].command = `wrapper -- ${registration.hooks[0].command}`;
  wrapped.hooks.UserPromptSubmit = [registration];
  write(root, ".claude/settings.json", JSON.stringify(wrapped));
  migrateInstanceEntries(root, source, true, deps);
  const migrated = JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8"));
  assert.deepEqual(migrated.hooks.UserPromptSubmit, [registration]);
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), []);
});

const collector = (form: string) => ({ type: "command", command: form, timeout: 5 });
test("removes direct retired token-collector hooks and their emptied groups and events, keeping every other hook", (t) => {
  const { root, source, deps } = fixture(t);
  const kept = { type: "command", command: "node app.js" };
  const instance = { env: { CUSTOM: "kept" }, hooks: {
    SubagentStop: [{ matcher: "*", hooks: [collector('node --experimental-strip-types "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/token-consumption.mts" --vendor claude')] }],
    SessionEnd: [{ hooks: [collector('node "$(git rev-parse --show-toplevel)/ai-framework/hooks/scripts/token-consumption.js" --vendor codex --event subagent-complete --root "$(git rev-parse --show-toplevel)"')] }],
    Stop: [{ hooks: [collector('AI_WORKFLOW_RUNNER=bun bun "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/token-consumption.js" --event session-turn'), kept] }],
  } };
  write(root, ".claude/settings.json", JSON.stringify(instance));
  const before = readFileSync(join(root, ".claude/settings.json"), "utf8");
  assert.deepEqual(migrateInstanceEntries(root, source, false, deps), [{ path: ".claude/settings.json", status: "ready" }]);
  assert.equal(readFileSync(join(root, ".claude/settings.json"), "utf8"), before, "a dry run writes nothing");
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [{ path: ".claude/settings.json", status: "applied" }]);
  const after = JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8"));
  assert.deepEqual(after, { env: { CUSTOM: "kept" }, hooks: { Stop: [{ hooks: [kept] }] } });
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [], "a second run is a no-op");
});

test("a wrapped or compound command that runs the retired collector is kept and reported for a manual merge", (t) => {
  const { root, source, deps } = fixture(t);
  const wrapped = { hooks: { Stop: [{ hooks: [collector('wrapper -- node ai-framework/hooks/scripts/token-consumption.mts'), collector('node ai-framework/hooks/scripts/token-consumption.mts; echo done'), collector('node ai-framework/hooks/scripts/token-report.mts > /dev/null'), collector('node ai-framework/hooks/scripts/token-consumption.mts & other'), collector('node ai-framework/hooks/scripts/token-consumption.mts $(other)'), collector('node ai-framework/hooks/scripts/token-consumption.mts `other`'), collector('FOO=$(x) node ai-framework/hooks/scripts/token-consumption.mts'), collector('node tools/ai-framework/hooks/scripts/token-report.mjs.wrapper.mjs --mine'), collector('node /opt/mine/ai-framework/hooks/scripts/token-consumption.mjs')] }] } };
  write(root, ".codex/hooks.json", JSON.stringify(wrapped));
  const result = migrateInstanceEntries(root, source, true, deps);
  assert.deepEqual(result.map((item) => [item.path, item.status]), [[".codex/hooks.json", "manual"]]);
  assert.match(result[0].reason!, /retired token collector/);
  assert.deepEqual(JSON.parse(readFileSync(join(root, ".codex/hooks.json"), "utf8")), wrapped);
});

test("points OpenCode's plugin list from the retired collector to the capture plugin once, keeping other plugins", (t) => {
  const { root, source, deps } = fixture(t);
  write(root, ".opencode/opencode.json", JSON.stringify({ $schema: "x", plugin: ["./plugins/token-consumption.js", "./plugins/mine.ts", "./plugins/workflow-capture.ts"] }));
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [{ path: ".opencode/opencode.json", status: "applied" }]);
  assert.deepEqual(JSON.parse(readFileSync(join(root, ".opencode/opencode.json"), "utf8")), { $schema: "x", plugin: ["./plugins/workflow-capture.ts", "./plugins/mine.ts"] });
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), []);
  write(root, ".opencode/opencode.json", JSON.stringify({ plugin: ["./plugins/mine.ts"] }));
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [], "a config without the retired plugin is left alone");
});

test("a retired plugin in a form sync does not rewrite is reported manual and left as found", (t) => {
  const { root, source, deps } = fixture(t);
  for (const plugin of [[["./plugins/token-consumption.ts", { a: 1 }]], ["plugins/token-consumption.ts"], [{ path: "./plugins/token-consumption.js" }]]) {
    const text = JSON.stringify({ plugin });
    write(root, ".opencode/opencode.json", text);
    const result = migrateInstanceEntries(root, source, true, deps);
    assert.deepEqual(result.map((item) => [item.path, item.status]), [[".opencode/opencode.json", "manual"]], text);
    assert.equal(readFileSync(join(root, ".opencode/opencode.json"), "utf8"), text);
  }
});

test("an empty hook group the project already had is kept when the retired collector is pruned elsewhere", (t) => {
  const { root, source, deps } = fixture(t);
  write(root, ".claude/settings.json", JSON.stringify({ hooks: { Stop: [{ matcher: "x", hooks: [] }, { hooks: [collector("node ai-framework/hooks/scripts/token-consumption.mts")] }] } }));
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), [{ path: ".claude/settings.json", status: "applied" }]);
  assert.deepEqual(JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8")), { hooks: { Stop: [{ matcher: "x", hooks: [] }] } });
});

test("the plugin list is not repointed when the bundle has no capture plugin", (t) => {
  const { root, source, deps } = fixture(t);
  rmSync(join(source, ".opencode/plugins/workflow-capture.ts"));
  const text = JSON.stringify({ plugin: ["./plugins/token-consumption.ts"] });
  write(root, ".opencode/opencode.json", text);
  const result = migrateInstanceEntries(root, source, true, deps);
  assert.deepEqual(result.map((item) => [item.path, item.status]), [[".opencode/opencode.json", "manual"]]);
  assert.equal(readFileSync(join(root, ".opencode/opencode.json"), "utf8"), text);
});

test("raises the timeout of the bundle's own hook command to the shipped value, and leaves a custom command or a longer timeout alone", (t) => {
  const { root, source, deps } = fixture(t);
  const own = 'node "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/orca-start-hook.mts"';
  const custom = `wrap ${own}`;
  const group = (command: string, timeout: number) => ({ matcher: "Skill", hooks: [{ type: "command", command, timeout }] });
  write(source, ".claude/settings.json", JSON.stringify({ hooks: { PreToolUse: [group(own, 12)] } }));
  write(root, ".claude/settings.json", JSON.stringify({ hooks: { PreToolUse: [group(own, 8), group(custom, 8), group(own, 30)] } }));
  const result = migrateInstanceEntries(root, source, true, deps);
  assert.deepEqual(result.map((item) => [item.path, item.status]), [[".claude/settings.json", "applied"]]);
  const hooks = JSON.parse(readFileSync(join(root, ".claude/settings.json"), "utf8")).hooks.PreToolUse;
  assert.deepEqual(hooks.map((entry: { hooks: { timeout: number }[] }) => entry.hooks[0].timeout), [12, 8, 30]);
  assert.deepEqual(migrateInstanceEntries(root, source, true, deps), []);
});
