#!/usr/bin/env node
import { runWorkflow } from "./runtime/entry.mts";
import { runDirect } from "./runtime/cli.mts";
import { inspectWorkflowEnv } from "./runtime/env.mts";
import { CONFIG_FILE, errorCodes, loadConfig } from "./runtime/config.mts";
import type { ModelsConfig } from "./runtime/config.mts";
import { validateRuntimeImports } from "./runtime/validate.mts";
/*
 * Verifies that the portable workflow is complete after installation. Checks
 * run concurrently and report as they finish. --fix restores only missing
 * files from an existing .project scaffold; it never overwrites project data.
 */

import * as skillVendors from "./skill-vendors.mts";
import { context, readRegistry, snapshot } from "./skill-registry.mts";
import * as skillDefaults from "./skill-defaults.mts";
import * as orcaPolicy from "./orca-policy.mts";
import { SNAPSHOT_PATH, checkUsedAgainstSnapshot, readSnapshotFile } from "./orca-contract.mts";
import * as docsLinks from "./docs-links.mts";
import { HOOK_EVENTS, HOOK_START, LEGACY_HOOK_EVENTS, hasRawHook, hooksDir } from "./graphify.mts";
import { CONSOLIDATION_COMMAND, MAX_TEMPLATE_BYTES, legacyInventory, readProjectBytes, readProjectText } from "./consolidation-migrate.mts";
import { isBundleSetup } from "./entry-import.mts";
import { ACCESS_PATH, LEGACY_MIGRATE_HINT, MAX_ACCESS_BYTES, expectedVendors, isAccessCheckedAt, isAccessHomes, isMcpAccessRow, projectVendors, readRegistry as readMcpRegistry } from "./mcp.mts";
import { readGuarded } from "./mcp-vendors.mts";
import { JOURNAL_PATH, LEDGER_PATH } from "./mcp-sync.mts";
import type { ProbeState } from "./mcp-vendors.mts";
import { MESSAGES as TOKEN_TOOL_MESSAGES, TOOL_DIR as TOKEN_TOOL_DIR, readVerifiedReceipt } from "./token-tool.mts";

import { MAX_SOURCE_BYTES } from "./runtime/validate.mts";
import { parseUntrusted } from "./runtime/bun.mts";
import type { RuntimeDeps } from "./runtime/types.mts";

// Both run under plain `node -e` (CommonJS) and parse TypeScript by stripping types; exit 3 means this Node cannot. Shared with setup-validator.mts.
/** One file: exits 1 with the parser message on a syntax error. */
export const TS_PARSE_SCRIPT = 'const m=require("module"),fs=require("fs");if(typeof m.stripTypeScriptTypes!=="function")process.exit(3);m.stripTypeScriptTypes(fs.readFileSync(process.argv[1],"utf8"));';
/** Every path in one process: prints the indices that parse. A file it does not list is re-checked alone, for the exact diagnosis. */
export const TS_BATCH_PARSE_SCRIPT = 'const m=require("module"),fs=require("fs");if(typeof m.stripTypeScriptTypes!=="function")process.exit(3);const parsed=[];process.argv.slice(1).forEach((f,i)=>{try{m.stripTypeScriptTypes(fs.readFileSync(f,"utf8"));parsed.push(i)}catch{}});process.stdout.write(JSON.stringify({parsed}));';
/** Indices the batch run proved parse; empty for any other exit or output, so the caller falls back to one process per file. */
export function batchParsed(code: number | null | undefined, stdout: string, count: number): number[] {
  if (code !== 0) return [];
  try {
    const parsed: unknown = (JSON.parse(stdout) as { parsed?: unknown })?.parsed;
    if (!Array.isArray(parsed) || !parsed.every((index) => Number.isInteger(index) && index >= 0 && index < count)) return [];
    return [...new Set(parsed as number[])];
  } catch { return []; }
}
const MCP_REFRESH = "run node ai-framework/scripts/mcp.mts check";
const DAY_MS = 24 * 60 * 60 * 1000;
const MCP_IGNORE_RULES = [ACCESS_PATH, LEDGER_PATH, JOURNAL_PATH] as const;
const TOKEN_TOOL_IGNORE_RULES = [".project/tools/"] as const;

/**
 * Literal .gitignore coverage for files, under Git's line rules: only CR and trailing spaces are stripped (a line with a
 * backslash never counts, so an escaped space needs no special case); comment, negation, glob and whitespace-bearing lines never
 * count. A line ending in `/` covers only paths under that folder (it never matches a file of that name); any other line covers
 * that exact path or its subtree. Negations are not interpreted, so for each file a covering line counts only after the last
 * negation that could re-include it (any glob or backslash negation, or a literal naming the file, a parent folder, or one of
 * their names): a later negation never turns into a pass. Linear in the input (no backtracking regex on an untrusted file).
 */
export function missingFileIgnoreRules(ignoreText: string, files: readonly string[]): string[] {
  const lines = ignoreText.split("\n").map((line) => {
    let end = line.endsWith("\r") ? line.length - 1 : line.length;
    while (end > 0 && line.charCodeAt(end - 1) === 32) end--;
    return line.slice(0, end);
  });
  const mayReinclude = (negation: string, file: string): boolean => {
    if (/[*?[\\]/.test(negation)) return true;
    const pattern = negation.replace(/^\//, "").replace(/\/$/, "");
    if (!pattern) return false;
    return pattern.includes("/") ? file === pattern || file.startsWith(`${pattern}/`) : file.split("/").includes(pattern);
  };
  const covers = (line: string, file: string): boolean => line.endsWith("/") ? file.startsWith(line) : file === line || file.startsWith(`${line}/`);
  return files.filter((file) => {
    let after = -1;
    lines.forEach((line, index) => { if (line.startsWith("!") && mayReinclude(line.slice(1), file)) after = index; });
    return !lines.some((line, index) => index > after && line && !/^[#!]|[*?[\\\s]/.test(line) && covers(line.replace(/^\//, ""), file));
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Runs with isolated invocation state and injected host operations. */
export async function main(argv: string[], deps: RuntimeDeps): Promise<number> {
  const { externalSkillReport } = skillVendors;
  const { fs, path } = deps;
  const fsp = fs;
  const root = deps.proc.cwd();
  const fix = argv.includes("--fix");
  const json = argv.includes("--json");
  // A pipe is usually an agent: passing lines cost context and say nothing. --verbose restores them.
  const quiet = !json && !deps.io.stdout.isTTY && !argv.includes("--verbose");
  // Colour is for a terminal: a pipe or an agent's tool call gets plain text.
  const color = !json && deps.io.stdout.isTTY && !argv.includes("--no-color") && !deps.proc.env.NO_COLOR;
  const bun = deps.proc.versions ? Boolean(deps.proc.versions.bun) : deps.runtime === "bun";
  interface CheckResult { status: string; name: string; detail: string }
  const results: CheckResult[] = [];
  const recorded = new Set<string>();

  const colors: Record<string, string> = {
    pass: "\u001b[32m",
    fixed: "\u001b[36m",
    info: "\u001b[34m",
    warn: "\u001b[33m",
    fail: "\u001b[31m",
    reset: "\u001b[0m",
    heading: "\u001b[35m",
  };

  // Single source of truth: every profile below is DERIVED from the canonical file's own
  // declared model/profile, never hardcoded per agent or skill name. That's what keeps this
  // doctor honest as agents/skills are added — a new one is checked automatically, not only
  // once someone remembers to register it here.

  // Every OpenCode route uses the OpenCode Go provider (opencode-go/*) — no OpenAI models, no
  // Zen free tier. A route through an unconnected provider errors instead of falling back, so
  // connect OpenCode Go before running the workflow. `big-pickle` is deliberately unused: it only
  // exists as `opencode/big-pickle` on OpenCode Zen, and every bundled route stays on OpenCode Go.
  // Verify ids against your own installation with `opencode models | grep opencode-go` — the catalog
  // changes over time.
  const opencodeModels = {
    fast: "opencode-go/minimax-m3.1-flash",
    standard: "opencode-go/minimax-m3",
    deep: "opencode-go/kimi-k2.7-code",
  };

  // .claude/skills/*/SKILL.md declare their profile in a "> **Recommended capability profile:**
  // `X`" line — this is the single source of truth for skill profiles. Two kinds of skill can't
  // be derived purely by regex, and are named here instead of duplicating a model:
  //   - critique: a fan-out with a distinct profile per perspective (see its own dispatch table),
  //     not one command-level profile. Its command model is critique's own synthesis step.
  //   - fix / test-strategy: their declared line names two profiles ("fast for X; standard for
  //     Y") — the command defaults to the lighter one; the skill's own text documents escalation.
  const skillProfileOverrides = {
    critique: "standard",
    fix: "fast",
    plan: "standard",
    "test-strategy": "fast",
  };

  // Most OpenCode command models derive directly from their canonical capability profile. The
  // doctor and setup-validator read broad project configuration, so they use the stronger
  // standard route; changelog is fully templated, so it uses the cheapest route (see the
  // opencodeModels comment above).
  const skillModelOverrides = {
    "workflow-doctor": "opencode-go/minimax-m3",
    "setup-validator": "opencode-go/minimax-m3",
    changelog: "opencode-go/muse-spark-1.3-contributor",
  };

  // Almost every skill mirror says "Load `.claude/skills/<name>/SKILL.md` and follow it exactly."
  // workflow-doctor is the one exception: its behavior lives entirely in a script, so its mirrors
  // correctly point at that script instead of re-reading prose. Named here rather than forcing a
  // mismatched pattern onto an otherwise-correct file.
  const skillReferencePatternOverrides = {
    "workflow-doctor": /ai-framework\/scripts\/workflow-doctor\.mts/,
    "setup-validator": /ai-framework\/scripts\/setup-validator\.mts/,
    changelog: /ai-framework\/scripts\/changelog\.mts/,
    "bundle-sync": /ai-framework\/scripts\/bundle-sync\.mts/,
  };

  function absolute(relativePath: string): string {
    return path.join(root, relativePath);
  }

  const jsonFailure = (file: string, error: unknown): string =>
    `${file}: ${error instanceof SyntaxError ? "invalid JSON" : "could not read file"}`;

  // These helpers flatten JSON parse errors to strings. Validate the same bytes before a helper can expose a parser excerpt.
  function checkSkillJson<T extends string | Uint8Array>(file: string, read: (file: string) => T): T {
    const contents = read(file);
    const relative = path.relative(fs.realpathSync(root), file).split(path.sep).join("/");
    if (/^\.project\/skills\/(registry|vendors|global)\.json$/.test(relative)) {
      try { JSON.parse(typeof contents === "string" ? contents : new TextDecoder("utf-8", { ignoreBOM: true }).decode(contents)); }
      catch (error) { throw new SyntaxError(jsonFailure(relative, error)); }
    }
    return contents;
  }
  const skillReportDeps: RuntimeDeps = { ...deps, fs: { ...fs,
    readFileSync: file => checkSkillJson(file, fs.readFileSync),
    readBytesSync: file => checkSkillJson(file, fs.readBytesSync),
  } };

  function paint(status: string, text: string): string {
    return color ? `${colors[status] || ""}${text}${colors.reset}` : text;
  }

  function record(status: string, name: string, detail: string): void {
    const safe = (text: string): string => text.replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "");
    name = safe(name); detail = safe(detail);
    // Several checks vouch for the same file; one identical line is enough.
    const key = `${status}\n${name}\n${detail}`;
    if (recorded.has(key)) return;
    recorded.add(key);
    const result = { status, name, detail };
    results.push(result);
    if (!json && !(quiet && status === "pass")) {
      deps.io.stdout.write(`${paint(status, status.toUpperCase().padEnd(5))} ${name}: ${detail}\n`);
    }
  }

  function checkRuntimeBoundary(): void {
    const sources: string[] = [];
    const skip = new Set(["node_modules", ".git", "scratchpad"]);
    const adapters = new Set(["node", "bun", "cli", "entry"].map((name) => `ai-framework/scripts/runtime/${name}.mts`));
    const testFile = (file: string): boolean => /\.test\.(mts|ts)$/.test(file);
    let visited = 0;
    const skipped: Array<{ file: string; line: number; suggestion: string }> = [];
    const refuse = (file: string, suggestion: string): void => { skipped.push({ file, line: 1, suggestion }); };
    const walk = (directory: string, depth: number): void => {
      if (depth > 64) { refuse(directory, "depth cap exceeded"); return; }
      if (visited >= 10000) { refuse(directory, "visited entry cap exceeded"); return; }
      try {
        const stat = fs.lstatSync(absolute(directory));
        if (stat.isSymbolicLink()) { refuse(directory, "directory symlink refused"); return; }
        if (!stat.isDirectory()) return;
        for (const entry of fs.readdirEntriesSync(absolute(directory)).sort((a, b) => a.name.localeCompare(b.name))) {
          if (++visited > 10000) { refuse(directory, "visited entry cap exceeded"); break; }
          if (skip.has(entry.name)) continue;
          const file = `${directory}/${entry.name}`;
          const child = fs.lstatSync(absolute(file));
          if (child.isSymbolicLink()) { refuse(file, "child symlink refused"); continue; }
          if (child.isDirectory()) walk(file, depth + 1);
          else if (child.isFile() && /\.(ts|mts)$/.test(file)) sources.push(file);
        }
      } catch { refuse(directory, "unreadable path"); }
    };
    for (const directory of ["ai-framework", ".claude", ".opencode"]) {
      if (fs.existsSync(absolute(directory))) walk(directory, 0);
    }
    const findings = validateRuntimeImports(root, sources.sort(), { adapters, testFile, includeGlobals: true }, deps);
    const imports = findings.filter((item) => item.kind !== "global" && item.kind !== "dynamic-computed" && item.kind !== "unparsed");
    const production = imports.filter((item) => !testFile(item.file));
    const tests = imports.filter((item) => testFile(item.file));
    const unparsedProduction = [...findings.filter((item) => item.kind === "unparsed"), ...skipped].filter((item) => !testFile(item.file));
    record(production.length || unparsedProduction.length ? "fail" : "pass", "Runtime boundary", `production: ${production.length} violations, ${unparsedProduction.length} unparsed${unparsedProduction.length ? `; ${unparsedProduction.slice(0, 5).map((item) => `${item.file}:${item.line} ${item.suggestion}`).join("; ")}` : ""}${production.length ? `; ${production.slice(0, 5).map((item) => `${item.file}:${item.line} imports ${item.module ?? "(non-literal)"}; use ${item.suggestion}`).join("; ")}` : ""}`);
    if (tests.length) {
      const files = [...new Set(tests.map((item) => item.file))];
      const modules = new Map<string, number>();
      for (const item of tests) {
        const module = item.module ?? "(non-literal)";
        modules.set(module, (modules.get(module) ?? 0) + 1);
      }
      const top = [...modules].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 3);
      record("warn", "Runtime boundary", `tests: ${files.length} files, ${tests.length} violations; top modules: ${top.map(([name, count]) => `${name} (${count})`).join(", ")}; first files: ${files.slice(0, 5).join(", ")}`);
    }
    const unparsed = findings.filter((item) => item.kind === "unparsed").length;
    const globals = findings.filter((item) => item.kind === "global").length;
    const computed = findings.filter((item) => item.kind === "dynamic-computed").length;
    if (unparsed || globals || computed || skipped.length) record(unparsed || skipped.length ? "warn" : "info", "Runtime boundary", `advisory: ${unparsed} unparsed sources, ${globals} process globals, ${computed} computed imports, ${skipped.length} unreadable or skipped paths`);
  }

  async function exists(target) {
    try {
      await fsp.access(target);
      return true;
    } catch {
      return false;
    }
  }

  async function requireFile(relativePath, reportPresent = true) {
    if (await exists(absolute(relativePath))) {
      if (reportPresent) record("pass", relativePath, "present");
      return true;
    }
    record("fail", relativePath, "missing");
    return false;
  }

  // Passes when the file is absent or does not match; fails with `problem` when it still matches.
  async function lacks(relativePath, expression, message, problem) {
    let content;
    try { content = await fsp.readFile(absolute(relativePath)); } catch { return; }
    if (expression.test(content)) record("fail", relativePath, `${relativePath}: ${problem}`);
    else record("pass", relativePath, message);
  }

  async function matches(relativePath, expression, message) {
    if (!(await requireFile(relativePath))) return;
    try {
      const content = await fsp.readFile(absolute(relativePath));
      record(expression.test(content) ? "pass" : "fail", relativePath, message);
    } catch {
      record("fail", relativePath, `${relativePath}: could not read file`);
    }
  }

  // README.md is the docs index: it must link every topic doc, and every relative link must resolve.
  async function docsLinkCheck(docFiles) {
    const readme = absolute("README.md");
    const targets = [readme, ...docFiles.map((doc) => absolute(`ai-framework/docs/${doc}.md`))].filter((file) => fs.existsSync(file));
    let broken;
    try { ({ broken } = docsLinks.checkLinks(targets, deps)); } catch (error) {
      record("fail", "README.md", `docs links could not be checked: ${error.message}`);
      return;
    }
    const readmeText = await fsp.readFile(readme).catch(() => "");
    const unlinked = docFiles.filter((doc) => !readmeText.includes(`ai-framework/docs/${doc}.md`));
    if (broken.length || unlinked.length) {
      record("fail", "README.md", `docs links: ${broken.length} broken${unlinked.length ? `, not linked: ${unlinked.join(", ")}` : ""}`);
    } else record("pass", "README.md", "links every topic doc; all doc links resolve");
  }

  async function parseJson(relativePath) {
    if (!(await requireFile(relativePath))) return;
    try {
      JSON.parse(await fsp.readFile(absolute(relativePath)));
      record("pass", relativePath, "valid JSON");
    } catch (error) {
      record("fail", relativePath, jsonFailure(relativePath, error));
    }
  }

  // The Codex host wiring is structural: the hook file exists, the JSON is valid, and the
  // UserPromptSubmit registration points at the adapter with the exact Node runner, flags, root
  // argument, and timeout required by the coordinator contract. This is separate from live host
  // activation, which can only be verified by a trusted Codex session.
  async function checkCodexStartupWiring() {
    const name = "Codex startup wiring";
    const relativePath = ".codex/hooks.json";
    let content: string;
    try {
      content = await fsp.readFile(absolute(relativePath));
    } catch (error) {
      record("fail", name, error.code === "ENOENT" ? `${relativePath} missing` : jsonFailure(relativePath, error));
      return;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch (error) {
      record("fail", name, jsonFailure(relativePath, error));
      return;
    }

    if (!parsed || typeof parsed !== "object" || !("hooks" in parsed)) {
      record("fail", name, "missing top-level hooks object");
      return;
    }
    const hooks = (parsed as Record<string, unknown>).hooks;
    if (!hooks || typeof hooks !== "object") {
      record("fail", name, "hooks is not an object");
      return;
    }

    const userPrompt = (hooks as Record<string, unknown>).UserPromptSubmit;
    if (!Array.isArray(userPrompt) || userPrompt.length === 0) {
      record("fail", name, "UserPromptSubmit not registered");
      return;
    }

    const candidateHooks: unknown[] = [];
    for (const registration of userPrompt) {
      if (registration && typeof registration === "object" && Array.isArray((registration as Record<string, unknown>).hooks)) {
        candidateHooks.push(...(registration as Record<string, unknown>).hooks as unknown[]);
      }
    }

    const commandEntry = candidateHooks.find(
      (entry) =>
        entry &&
        typeof entry === "object" &&
        typeof (entry as Record<string, unknown>).command === "string" &&
        String((entry as Record<string, unknown>).command).includes("ai-framework/hooks/scripts/orca-start-codex-hook.mts")
    );
    if (!commandEntry) {
      record("fail", name, "UserPromptSubmit does not reference ai-framework/hooks/scripts/orca-start-codex-hook.mts");
      return;
    }

    const command = String((commandEntry as Record<string, unknown>).command);
    const problems: string[] = [];
    if ((commandEntry as Record<string, unknown>).type !== "command") {
      problems.push("startup handler is not a command hook");
    }
    if (!/\bAI_WORKFLOW_RUNNER=node\s+node\s+--experimental-strip-types\s+--disable-warning=ExperimentalWarning\b/.test(command)) {
      problems.push("missing AI_WORKFLOW_RUNNER=node prefix with Node compatibility flags");
    }
    const gitRoot = "$(git rev-parse --show-toplevel)";
    const adapter = "/ai-framework/hooks/scripts/orca-start-codex-hook.mts";
    const inlineRoot = command.includes(`"${gitRoot}${adapter}" --root "${gitRoot}"`);
    const assignedRoot = command.includes("workflow_root=$(git rev-parse --show-toplevel 2>/dev/null)")
      && command.includes(`"$workflow_root${adapter}" --root "$workflow_root"`);
    if (!inlineRoot && !assignedRoot) {
      problems.push("missing trusted --root argument");
    }
    // Recognize executable registrations, not examples echoed or commented in shell text.
    // This is a conservative wiring check; host activation still needs separate evidence.
    const runner = "AI_WORKFLOW_RUNNER=node node --experimental-strip-types --disable-warning=ExperimentalWarning";
    const inlineCommand = `${runner} "${gitRoot}${adapter}" --root "${gitRoot}"`;
    const assignedCommand = `${runner} "$workflow_root${adapter}" --root "$workflow_root"`;
    const guardedAssignment = /^workflow_root=\$\(git rev-parse --show-toplevel 2>\/dev\/null\) \|\| (?:exit 2; |\{ printf '%s\\n' '[^'\u0000-\u001f]*' >&2; exit 2; \}; )$/;
    const executable = command === inlineCommand
      || command.endsWith(assignedCommand) && guardedAssignment.test(command.slice(0, -assignedCommand.length));
    if (!executable) {
      problems.push("startup command does not execute the adapter with supported wiring");
    }
    if ((commandEntry as Record<string, unknown>).timeout !== 12) {
      problems.push("timeout is not 12");
    }

    if (problems.length) {
      record("fail", name, problems.join("; "));
      return;
    }
    record("pass", name, "UserPromptSubmit wired to orca-start-codex-hook.mts with Node runner, root argument, and 12s timeout");
  }

  // Claude Code counterpart of the Codex wiring check: the Orca start hook must be registered for both the Skill
  // PreToolUse gate and every UserPromptExpansion, and must force the Node runner so a configured Bun that is missing
  // cannot skip the readiness gate (orca-vendors.md, "Automatic start"). A wrapped or bun-wired command is a failure.
  async function checkClaudeStartupWiring() {
    const name = "Claude startup wiring";
    const relativePath = ".claude/settings.json";
    let parsed: unknown;
    try { parsed = JSON.parse(await fsp.readFile(absolute(relativePath))); } catch (error) {
      record("fail", name, jsonFailure(relativePath, error));
      return;
    }
    const hooks = parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>).hooks : undefined;
    const expected = 'AI_WORKFLOW_RUNNER=node node --experimental-strip-types --disable-warning=ExperimentalWarning "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/orca-start-hook.mts"';
    const problems: string[] = [];
    for (const [event, matcher] of [["PreToolUse", "Skill"], ["UserPromptExpansion", "*"]] as const) {
      const groups = hooks && typeof hooks === "object" ? (hooks as Record<string, unknown>)[event] : undefined;
      const entries = (Array.isArray(groups) ? groups : []).flatMap((group) => {
        if (!group || typeof group !== "object" || !Array.isArray((group as Record<string, unknown>).hooks)) return [];
        return ((group as Record<string, unknown>).hooks as unknown[]).map((hook) => ({ matcher: (group as Record<string, unknown>).matcher, hook: hook as Record<string, unknown> }));
      }).filter(({ hook }) => hook && typeof hook.command === "string" && hook.command.includes("ai-framework/hooks/scripts/orca-start-hook.mts"));
      if (!entries.length) { problems.push(`${event} does not register orca-start-hook.mts`); continue; }
      const wired = entries.find(({ matcher: m, hook }) => m === matcher && hook.type === "command" && hook.command === expected && hook.timeout === 12);
      if (!wired) problems.push(`${event} (matcher ${JSON.stringify(matcher)}) must run exactly AI_WORKFLOW_RUNNER=node node --experimental-strip-types --disable-warning=ExperimentalWarning "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/orca-start-hook.mts" with timeout 8`);
    }
    if (problems.length) { record("fail", name, problems.join("; ")); return; }
    record("pass", name, "PreToolUse (Skill) and UserPromptExpansion wired to orca-start-hook.mts with the Node runner and 12s timeout");
  }

  async function checkClaudeCaptureWiring() {
    const name = "Claude capture wiring";
    let parsed: unknown;
    try { parsed = JSON.parse(await fsp.readFile(absolute(".claude/settings.json"))); } catch (error) {
      record("fail", name, jsonFailure(".claude/settings.json", error));
      return;
    }
    const hooks = parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>).hooks : undefined;
    const expected = 'AI_WORKFLOW_RUNNER=node node --experimental-strip-types --disable-warning=ExperimentalWarning "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/workflow-capture.mts" --vendor claude --root "$CLAUDE_PROJECT_DIR"';
    const events = new Map<string, string>([
      ["SessionStart", "*"], ["UserPromptSubmit", "*"], ["Stop", "*"], ["SessionEnd", "*"],
      ["SubagentStart", "*"], ["SubagentStop", "*"], ["UserPromptExpansion", "*"], ["PostToolUse", "Skill"],
    ]);
    const entries: { event: string; matcher: unknown; hook: Record<string, unknown> }[] = [];
    for (const [event, groups] of Object.entries(hooks && typeof hooks === "object" ? hooks : {})) {
      if (!Array.isArray(groups)) continue;
      for (const group of groups) {
        if (!group || typeof group !== "object" || !Array.isArray(group.hooks)) continue;
        for (const hook of group.hooks) {
          if (hook && typeof hook === "object" && typeof hook.command === "string" && hook.command.includes("workflow-capture.mts")) {
            entries.push({ event, matcher: group.matcher, hook });
          }
        }
      }
    }
    if (!entries.length) {
      record("warn", name, "automatic workflow capture is not wired");
      return;
    }
    const problems: string[] = [];
    for (const [event, matcher] of events) {
      const registrations = entries.filter((entry) => entry.event === event);
      if (registrations.length !== 1) {
        problems.push(`${event} must register workflow-capture.mts exactly once`);
        continue;
      }
      const entry = registrations[0];
      if (entry.matcher !== matcher || entry.hook.type !== "command" || entry.hook.command !== expected || entry.hook.timeout !== 5) {
        problems.push(`${event} must use the exact Node capture command, matcher ${JSON.stringify(matcher)}, and timeout 5`);
      }
    }
    if (entries.some((entry) => !events.has(entry.event))) problems.push("unexpected event registers workflow-capture.mts");
    record(problems.length ? "fail" : "pass", name, problems.length ? problems.join("; ") : "eight capture events wired exactly once with the Node runner and 5s timeout");
  }

  async function runProcess(command: string, args: string[], options: { timeout?: number; env?: RuntimeDeps["proc"]["env"] } = {}): Promise<{ code?: number | null; stdout: string; stderr: string; error?: Error & { code?: string } }> {
    try {
      const spawnOptions = { cwd: root, timeoutMs: options.timeout ?? 15000, killSignal: "SIGTERM", env: options.env } as const;
      const result = await (command === deps.proc.execPath ? runWorkflow(deps, args, spawnOptions) : deps.child.run(command, args, spawnOptions));
      return { code: result.status, stdout: result.stdout, stderr: result.stderr };
    } catch (error) {
      return { error: error instanceof Error ? error : new Error(String(error)), stdout: "", stderr: "" };
    }
  }

  async function listDirNames(relativePath) {
    try {
      const entries = await fsp.readdirEntries(absolute(relativePath));
      return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
    } catch (error) {
      if (error.code === "ENOENT") return [];
      throw error;
    }
  }

  async function listMdFileStems(relativePath) {
    try {
      const entries = await fsp.readdirEntries(absolute(relativePath));
      return entries
        .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
        .map((entry) => entry.name.replace(/\.md$/, ""))
        .sort();
    } catch (error) {
      if (error.code === "ENOENT") return [];
      throw error;
    }
  }

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function extractSkillProfile(content, name) {
    if (skillProfileOverrides[name]) return skillProfileOverrides[name];
    const match = content.match(/Recommended capability profile:\*\*\s*`([a-z]+)`/);
    return match ? match[1] : null;
  }

  // Reads the agent's declared capability profile from a YAML frontmatter `profile:` key.
  // The previous implementation derived the profile from a `claude-haiku-` / `claude-sonnet-` /
  // `claude-opus-` model-name prefix, which coupled profile detection to the hardcoded model
  // string. After the `models` block moved to `ai-workflow.toon`, profile detection reads the
  // explicit `profile:` frontmatter key the canonical agent declares (per the pinned decision
  // `profile-detection-lives-in-frontmatter-not-in-the-model-id`). The legacy `claude-haiku-` /
  // `sonnet-` / `opus-` model-prefix fallback was removed at the end of Bet 2 (the decision's
  // "When to Revisit" clause); a canonical agent without `profile:` returns `null` and emits a
  // `warn` from `checkAgent`.
  const AGENT_PROFILE_KEYS = new Set(["fast", "standard", "deep"]);
  function extractAgentProfile(content) {
    const profileMatch = content.match(/^profile:\s*(\S+)$/m);
    if (profileMatch && AGENT_PROFILE_KEYS.has(profileMatch[1])) return profileMatch[1];
    return null;
  }

  async function checkSyntax(scripts: string[]): Promise<void> {
    const env = { ...deps.proc.env, AI_WORKFLOW_RUNNER: "node" };
    // One process parses every TypeScript file; only a file it does not clear gets its own process below.
    const typed = bun ? [] : scripts.filter((file) => /\.(mts|ts)$/.test(file));
    const present = await Promise.all(typed.map((file) => exists(absolute(file))));
    const typedFiles = typed.filter((_, index) => present[index]);
    const cleared = new Set<string>();
    if (typedFiles.length > 1) {
      const batch = await runProcess(deps.proc.execPath, ["-e", TS_BATCH_PARSE_SCRIPT, ...typedFiles.map(absolute)], { env });
      for (const index of batchParsed(batch.code, batch.stdout, typedFiles.length)) cleared.add(typedFiles[index]);
    }
    const skipped = await Promise.all(scripts.map(async (file) => {
      if (!(await requireFile(file, false))) return false;
      if (cleared.has(file)) {
        record("pass", file, "present");
        record("pass", file, "valid Node.js syntax");
        return false;
      }
      if (bun) {
        // This read is in-process, so links, special files and oversized files stay unchecked.
        const source = await Promise.resolve().then(() => readProjectText(root, file, MAX_SOURCE_BYTES, deps)).catch(() => null);
        const parsed = source === null ? "unchecked" : parseUntrusted(source, file);
        if (parsed === "unchecked") return true;
        record("pass", file, "present");
        record(parsed === "ok" ? "pass" : "fail", file, parsed === "ok" ? "valid syntax (Bun parser, macros disabled)" : "invalid syntax (Bun parser, macros disabled)");
        return false;
      }
      const typed = /\.(mts|ts)$/.test(file);
      // Node may treat plain .ts as CommonJS with --check. Strip types directly for TypeScript.
      const args = typed ? ["-e", TS_PARSE_SCRIPT, absolute(file)] : ["--check", absolute(file)];
      const { code } = await runProcess(deps.proc.execPath, args, { env });
      if (typed && code === 3) return true;
      record("pass", file, "present");
      if (code === 0) record("pass", file, "valid Node.js syntax");
      else record("fail", file, `invalid Node.js syntax (${code == null ? "check did not exit normally" : `exit ${code}`})`);
      return false;
    }));
    const count = skipped.filter(Boolean).length;
    if (count > 0) {
      const reason = bun ? " under Bun. Run with AI_WORKFLOW_RUNNER=node to check syntax." : ": this Node has no module.stripTypeScriptTypes";
      record("warn", "Syntax check", `${count} file(s) not parse-checked${reason}`);
    }
  }

  async function statOrNull(target) {
    try {
      return await fsp.lstat(target);
    } catch (error) {
      if (error.code === "ENOENT") return null;
      throw error;
    }
  }

  async function isSafeProjectPath(project, target) {
    const relative = path.relative(project, target);
    if (relative.startsWith("..") || path.isAbsolute(relative)) {
      record("fail", path.relative(root, target), "repair path escapes .project");
      return false;
    }
    let current = project;
    for (const part of relative.split(path.sep).filter(Boolean)) {
      if ((await statOrNull(current))?.isSymbolicLink()) {
        record("fail", path.relative(root, current), "repair refuses symbolic links");
        return false;
      }
      current = path.join(current, part);
    }
    if ((await statOrNull(current))?.isSymbolicLink()) {
      record("fail", path.relative(root, current), "repair refuses symbolic links");
      return false;
    }
    return true;
  }

  type Template = { relative: string; bytes: Uint8Array | null };
  async function templatePaths(directory, relative = "") {
    let entries;
    try {
      if (!(await isSafeProjectPath(root, directory))) return [];
      entries = fsp.readdirEntriesSync(directory);
    } catch {
      record("fail", path.relative(root, directory), "refused unsafe scaffold template");
      return [];
    }
    const paths = await Promise.all(entries.filter((entry) => entry.name !== ".DS_Store").map(async (entry) => {
      const child = path.join(directory, entry.name);
      const childRelative = path.join(relative, entry.name);
      if (entry.isDirectory()) return await templatePaths(child, childRelative);
      const source = path.relative(root, child).split(path.sep).join("/");
      try {
        const bytes = readProjectBytes(root, source, MAX_TEMPLATE_BYTES, deps);
        if (bytes !== null) return [{ relative: childRelative, bytes }];
      } catch { /* Keep filesystem error details out of the report. */ }
      record("fail", source, "refused unsafe scaffold template: it must be a plain file with no other hard link, at most 64 KiB");
      return [];
    }));
    if (relative) paths.unshift([{ relative, bytes: null }]);
    return paths.flat();
  }

  async function copyMissing(entries: Template[], project: string) {
    for (const { relative, bytes } of entries) {
      const to = path.join(project, relative);
      if (!(await isSafeProjectPath(project, to))) continue;
      if (bytes === null) {
        if (!(await exists(to))) {
          await fsp.mkdir(to, { recursive: true });
          record("fixed", path.relative(root, to), "created directory from template");
        }
      } else if (!(await exists(to))) {
        try { await fsp.writeFile(to, bytes, { flag: "wx" }); }
        catch (error) { if (error.code === "EEXIST") continue; throw error; }
        record("fixed", path.relative(root, to), "restored missing template file");
      }
    }
  }

  async function checkConsolidation() {
    if (!(await exists(absolute(".project")))) return;
    try {
      const { legacy, pitches } = legacyInventory(root, deps);
      record("info", "Consolidation legacy records", `${pitches} legacy compacted pitch(es): ${legacy.ledgers} v1 ledgers, ${legacy.entries} legacy entries, ${legacy.decisions} status-less decisions; dual-read remains valid. Scaffold migration: ${CONSOLIDATION_COMMAND} (dry run, then reviewed --apply); legacy content upgrades are separately gated.`);
    } catch {
      record("warn", "Consolidation legacy records", `inventory refused; no legacy count claimed. Inspect unsafe, oversized or unsupported records before running ${CONSOLIDATION_COMMAND}.`);
    }
  }

  async function checkProjectScaffold() {
    const project = absolute(".project");
    const template = absolute("ai-framework/templates/project");
    const scaffoldPaths = await templatePaths(template);
    for (const { relative } of scaffoldPaths) record("pass", `ai-framework/templates/project/${relative}`, "present");
    if (!(await exists(project))) {
      record("info", ".project", "not installed; scaffold template is ready for approved setup");
      return;
    }
    if ((await statOrNull(project))?.isSymbolicLink()) {
      record("fail", ".project", "repair refuses a symbolic-link project directory");
      return;
    }
    if (fix) await copyMissing(scaffoldPaths, project);
    await Promise.all(scaffoldPaths.map(({ relative }) => requireFile(`.project/${relative}`)));

    const followups = absolute(".project/pitches/_followups.md");
    if (!(await exists(followups)) && fix) {
      if (!(await isSafeProjectPath(project, followups))) return;
      await fsp.mkdir(path.dirname(followups), { recursive: true });
      await fsp.writeFile(followups, "# Followups\n");
      record("fixed", ".project/pitches/_followups.md", "created empty backlog");
    }
    await requireFile(".project/pitches/_followups.md");
  }

  // Structural, not just "valid JSON": a malformed catalog would silently strip an entry from
  // skill-defaults.mts's report()/resolveMode() rather than fail loudly (found while building the
  // caveman-modes scope — a plain parseJson() call would only catch broken syntax, not a broken
  // shape).
  async function checkSkillDefaults() {
    const relativePath = "ai-framework/integrations/skill-defaults.json";
    if (!(await requireFile(relativePath))) return;
    try {
      const catalog = JSON.parse(await fsp.readFile(absolute(relativePath)));
      const valid = catalog && catalog.schemaVersion === 1 && Array.isArray(catalog.defaults) && catalog.defaults.length > 0 &&
        catalog.defaults.every((entry) => entry && typeof entry.id === "string" && /^[^/]+\/[^/]+\/[^/]+$/.test(entry.id) && typeof entry.path === "string" && typeof entry.purpose === "string" &&
          (entry.runtime === null || entry.runtime === undefined || (Array.isArray(entry.runtime?.check) && entry.runtime.check.every((item) => typeof item === "string"))) &&
          (entry.recommendedPhases === undefined || (Array.isArray(entry.recommendedPhases) && entry.recommendedPhases.every((item) => typeof item === "string"))));
      record(valid ? "pass" : "fail", relativePath, valid ? `${catalog.defaults.length} default skill(s) declared` : "malformed catalog: schemaVersion/defaults/id/path/purpose/runtime shape invalid");
    } catch (error) {
      record("fail", relativePath, jsonFailure(relativePath, error));
    }
  }

  // What the caveman instruction in every skill/agent/entry file will actually do right now. The
  // instruction itself is enforced file-by-file elsewhere; this reports the live state behind it so
  // "carries the instruction" is never mistaken for "is active" — and a malformed mode file, which
  // would make every one of those instructions' commands fail loudly, is caught here first.
  async function checkCavemanState() {
    const name = "Caveman mode";
    let modes;
    try { modes = skillDefaults.loadModes(root, deps); } catch (error) {
      const file = error.message.startsWith("ai-workflow.toon") ? "ai-workflow.toon" : skillDefaults.MODES_FILE;
      record("fail", file, `invalid: ${error instanceof SyntaxError ? jsonFailure(file, error) : error.message}`); return;
    }
    const status = skillDefaults.report(root, skillReportDeps);
    if (status.registryError) { record("warn", name, `skill registry unreadable, cannot tell whether caveman is installed: ${status.registryError}`); return; }
    const caveman = status.defaults.find((entry) => entry.id.endsWith("/caveman"));
    if (!caveman?.installed) { record("info", name, "instruction present in every skill/agent but caveman is not installed, so it is inert; install with /add-skill juliusbrussee/caveman/caveman"); return; }
    if (!caveman.enabled) { record("warn", name, "caveman is installed but disabled in the registry; every skill/agent instruction will skip it"); return; }
    if (caveman.phaseGap.length) { record("warn", name, `installed wrapper does not list recommended phase(s): ${caveman.phaseGap.join(", ")}; it tells agents not to activate outside its listed phases (re-run add-skill update --phases ...)`); return; }
    if (modes?.caveman?.enabled === false) { record("info", name, "installed and covered, but persistently disabled in the caveman mode config (ai-workflow.toon skills.modes.caveman: off, or legacy modes.json enabled: false)"); return; }
    record("pass", name, `active: installed, enabled, covers all recommended phases; default ${modes?.caveman?.default || skillDefaults.CATALOG.defaults.find((entry) => entry.id.endsWith("/caveman")).defaultMode}`);
  }

  // The runner and the Orca switch come from ai_workflow_env.json (never .env). A typo there would silently fall back to
  // the defaults, so say what would actually be used.
  function checkWorkflowSettings() {
    const name = "Workflow settings";
    const config = loadConfig(root, deps); // never throws: failures are refusal results, handled below
    if (!("status" in config)) {
      if (config.problems.length) { record("fail", name, `${CONFIG_FILE} invalid; settings ignored (see the Workflow config check)`); return; }
      record("pass", name, `governed by ${CONFIG_FILE}: runner ${config.model.runtime.runner}; Orca ${config.model.integrations.orca.enabled && config.model.integrations.orca.multiAgent ? "on" : "off"}; process environment overrides the file`);
      return;
    }
    if (config.status !== "missing") { record("fail", name, `${CONFIG_FILE} refused (${config.code}); settings governed by it are not applied and the legacy file is not consulted`); return; }
    const result = inspectWorkflowEnv(deps.fs, deps.path, root);
    if (result.status === "missing") { record("info", name, `${CONFIG_FILE} and ai_workflow_env.json absent; defaults: runner node, Orca off (copy ai-framework/templates/ai-workflow.example.toon to ${CONFIG_FILE} to set them)`); return; }
    if (result.status === "refused") { record("fail", name, `ai_workflow_env.json ignored: ${result.problems.join("; ")}`); return; }
    if (result.status === "invalid") { record("fail", name, `ai_workflow_env.json has problems and is partly or wholly ignored: ${result.problems.join("; ")}`); return; }
    const ignored = result.ignoredKeys.length ? `; ignored keys: ${result.ignoredKeys.slice(0, 5).join(", ")}` : "";
    record(result.ignoredKeys.length ? "warn" : "pass", name, `runner ${result.values.AI_WORKFLOW_RUNNER || "node (default)"}; Orca ${result.values.AI_WORKFLOW_ORCA_MULTI_AGENT?.trim().toLowerCase() === "true" ? "on" : "off"}${ignored}; process environment overrides the file`);
  }

  // Runtime-boundary-shaped check for ai-workflow.toon: one library call (loadConfig), one severity ladder.
  // Every integrations.<name> slot other than the built-in integrations.orca must be registered through
  // registerIntegrationValidator in runtime/config.mts (integrations.orca.engine goes through registerEngineValidator); an unregistered slot is a fail, never a silent pass.
  // Coordinator slots (registerCoordinatorValidator) are optional by contract, so they cannot be reported
  // as unregistered here. Legacy files alone are informational: the migrator (config-migrate) owns them.
  function checkConfigValidators() {
    const name = "Config validators";
    const legacy = ["ai_workflow_env.json", ".project/orchestration.json", ".project/workflow-doctor.json"].filter((file) => deps.fs.existsSync(absolute(file)));
    const legacyNote = legacy.length ? `; legacy file(s) still present: ${legacy.join(", ")} (migrate with config-migrate)` : "";
    const result = loadConfig(root, deps);
    if ("status" in result) {
      if (result.status === "missing") { record("info", name, `${CONFIG_FILE} absent; no validator slots in use${legacyNote}`); return; }
      record("fail", name, `${CONFIG_FILE} refused (${result.code}): ${result.text}`);
      return;
    }
    const unregistered = result.problems.filter((item) => item.code === errorCodes.parserUnrecognized && /^unknown integration /.test(item.text));
    if (unregistered.length) { record("fail", name, `unregistered validator slot(s): ${unregistered.slice(0, 5).map((item) => item.text).join("; ")}; register with registerIntegrationValidator`); return; }
    if (result.problems.length) { record("fail", name, `${result.problems.length} problem(s): ${result.problems.slice(0, 5).map((item) => `${item.code} ${item.text}`).join("; ")}`); return; }
    const { orca, ...others } = result.model.integrations;
    const orcaState = orca.enabled && orca.multiAgent ? "on" : "off";
    record("pass", name, `integrations.orca (engine ${orca.engine || "unset"}, ${orcaState}) and ${Object.keys(others).length} other integration(s) in use, all registered${legacyNote}`);
  }

  /** Offline: parses the committed snapshot and checks USED_CONTRACT against it. Never runs Orca; the live diff is `bun ai-framework/scripts/orca-contract.mts --check`. */
  function checkOrcaContract(): void {
    const name = "Orca contract";
    const snapshot = readSnapshotFile(deps, root);
    if (snapshot.status === "failed") { record("fail", name, `${SNAPSHOT_PATH}: ${snapshot.reason}; regenerate with bun ai-framework/scripts/orca-contract.mts`); return; }
    const used = checkUsedAgainstSnapshot(snapshot.snapshot);
    record(used.ok ? "pass" : "fail", name, used.ok
      ? "committed snapshot covers every command and flag our scripts send and none is Retired (offline; the live CLI is checked by bun ai-framework/scripts/orca-contract.mts --check)"
      : `${used.problems.join("; ")}; update the callers, then regenerate with bun ai-framework/scripts/orca-contract.mts`);
  }

  function checkOrcaPolicy() {
    // Optional local policy is inspected without importing preflight or touching executables.
    const result = orcaPolicy.readPolicy(root, deps);
    const details = {
      missing: "optional policy absent; normal workflow; no Orca checks",
      disabled: "policy disabled; normal workflow; no Orca checks",
      valid: "policy opted in; runtime unverified; normal workflow; dispatch disabled",
      malformed: "malformed policy; normal workflow; correct JSON and routing schema",
      "unsupported-schema": "unsupported policy schema; normal workflow; expected schemaVersion 1",
      refused: "policy path or read refused; normal workflow; use a regular local file under .project",
    };
    const status = result.status === "valid" ? "pass"
      : ["missing", "disabled"].includes(result.status) ? "info" : "fail";
    record(status, "Orca policy", details[result.status]);
  }

  async function checkOpenCodeResolution() {
    if (!argv.includes("--live-opencode")) {
      record("info", "OpenCode", "static adapter checks completed; live configuration was not checked because OpenCode can run project plugins. Use --live-opencode only in a trusted project.");
      return;
    }
    if (bun) {
      record("info", "OpenCode", "static adapter checks completed; run with Node to resolve live OpenCode config");
      return;
    }
    const result = await runProcess("opencode", ["debug", "config"]);
    if (result.error?.code === "ENOENT") {
      record("info", "OpenCode", "not installed; static adapter checks completed");
      return;
    }
    if (result.code !== 0) {
      record("warn", "OpenCode", result.stderr.trim() || "could not resolve config");
      return;
    }
    try {
      JSON.parse(result.stdout);
      record("pass", "OpenCode", "debug config resolves");
    } catch {
      record("fail", "OpenCode", "debug config did not return JSON");
    }
  }

  async function checkKnowledgeGraph() {
    const knowledge = absolute(".project/knowledge");
    if (!(await exists(knowledge))) {
      record("info", "Knowledge graph", "knowledge scaffold not installed; templates and graph generator were validated");
      return;
    }

    const graphify = path.join(import.meta.dirname, "graphify.mts");
    const report = await runProcess(deps.proc.execPath, ["--experimental-strip-types", "--disable-warning=ExperimentalWarning", graphify, "--check", "--json"]);
    if (report.code !== 0) {
      record("fail", "Knowledge graph", report.stderr.trim() || "graphify reported invalid knowledge entries");
      return;
    }

    let graphReport;
    try {
      graphReport = JSON.parse(report.stdout);
      const warnings = graphReport.problems?.filter((problem) => problem.level === "warn") ?? [];
      record(warnings.length > 0 ? "warn" : "pass", "Knowledge graph", warnings.length > 0 ? `graphify found ${warnings.length} warning(s)` : `graphify validated ${graphReport.stats.total} entry(ies)`);
    } catch {
      record("fail", "Knowledge graph", "graphify did not return JSON");
      return;
    }

    const graphPath = absolute("graphify-out/graph.json");
    const indexPath = path.join(knowledge, "index.md");
    const hint = "run node ai-framework/scripts/graphify.mts (needs uv: https://docs.astral.sh/uv/)";
    if (await exists(path.join(knowledge, "graph.json"))) {
      record("warn", "Knowledge graph", `legacy .project/knowledge/graph.json is still present; ${hint} to migrate it into graphify-out/graph.json`);
    }
    if (!(await exists(absolute(".graphifyignore")))) record("warn", "Graphify", `.graphifyignore is missing, so generated and archived trees would be indexed; ${hint}`);
    if (!(await exists(graphPath)) || !(await exists(indexPath))) {
      record("warn", "Knowledge graph", `graphify-out/graph.json or knowledge/index.md is missing; ${hint}`);
      return;
    }

    try {
      const graph = JSON.parse(await fsp.readFile(graphPath));
      const nodes = Array.isArray(graph.nodes) ? graph.nodes : [];
      const links = Array.isArray(graph.links) ? graph.links : [];
      const ids = new Set(nodes.map((node) => node.id));
      const knowledgeNodes = nodes.filter((node) => node.node_kind === "knowledge");
      const edgesValid = links.every((edge) => ids.has(edge.source) && ids.has(edge.target));
      const statsValid = graph.graph?.workflow?.stats?.total === knowledgeNodes.length && knowledgeNodes.length === graphReport.stats.total;
      const index = await fsp.readFile(indexPath);
      const indexValid = index.startsWith("# Knowledge Index");
      const ok = edgesValid && statsValid && indexValid;
      record(ok ? "pass" : "fail", "Knowledge graph", ok ? "graphify-out/graph.json carries every knowledge entry and its links; index is consistent" : `graphify-out/graph.json is out of date with the knowledge entries or structurally inconsistent; ${hint}`);
    } catch (error) {
      record("fail", "Knowledge graph", error instanceof SyntaxError ? jsonFailure("graphify-out/graph.json", error) : "could not read derived artifacts (graphify-out/graph.json or .project/knowledge/index.md)");
    }
    const uv = await runProcess("uv", ["--version"]).catch(() => ({ code: 1 }));
    record(uv.code === 0 ? "pass" : "warn", "Graphify runtime", uv.code === 0 ? "uv available; graphify runs as `uv tool run --from graphifyy`" : "uv is not installed (https://docs.astral.sh/uv/); the graph cannot be rebuilt until it is, or GRAPHIFY_BIN points at a graphify executable");
  }

  // A raw `graphify hook install` block rebuilds graph.json without the knowledge overlay, so every commit would leave the
  // graph out of date for the check above. Hooks are optional; only that raw block (without the workflow's) is reported.
  function checkGraphHooks(): void {
    const dir = hooksDir(root, deps);
    if (!dir) return;
    const raw: string[] = [];
    const older: string[] = [];
    let ours = 0;
    for (const event of [...HOOK_EVENTS, ...LEGACY_HOOK_EVENTS]) {
      let text: string;
      try { text = deps.fs.readFileSync(deps.path.join(dir, event)); } catch { continue; }
      // An after-commit rebuild (the workflow's older one or graphify's own) leaves the rebuilt graph uncommitted.
      if ((LEGACY_HOOK_EVENTS as readonly string[]).includes(event)) { if (text.includes(HOOK_START) || hasRawHook(text)) older.push(event); continue; }
      if (hasRawHook(text)) raw.push(event);
      else if (text.includes(HOOK_START)) ours++;
    }
    if (raw.length) record("warn", "Graphify hooks", `${raw.join(" and ")} ${raw.length > 1 ? "hooks run" : "hook runs"} graphify's own rebuild, which drops the knowledge overlay and leaves graph.json out of date after each commit; run node ai-framework/scripts/graphify.mts setup to replace them`);
    else if (older.length) record("warn", "Graphify hooks", `${older.join(" and ")} rebuilds the graph after the commit, which leaves graphify-out/ uncommitted; run node ai-framework/scripts/graphify.mts setup to rebuild it before the commit instead`);
    else if (ours) record("pass", "Graphify hooks", `pre-commit/post-checkout rebuild through graphify.mts (knowledge overlay kept; the commit includes the graph)`);
  }

  // fs.access is case-insensitive on macOS/Windows, so a `skill.md` would pass there but be
  // invisible to harnesses on case-sensitive Linux. Compare the real directory entry instead.
  async function requireExactSkillFilename(directory) {
    const entries = await fsp.readdir(absolute(directory)).catch(() => []);
    const near = entries.find((entry) => entry.toLowerCase() === "skill.md");
    if (near && near !== "SKILL.md") {
      record("fail", `${directory}/${near}`, "must be named exactly SKILL.md (case-sensitive filesystems will not discover it)");
    }
  }

  // `doctor.modelRouting` in ai-workflow.toon lets a project own its model routing: "bundle" (the default) enforces the
  // bundled OpenCode and Codex routes below; "project" only requires that a declared route is well formed, so a
  // deliberate local routing policy is not reported as a failure. The legacy `.project/workflow-doctor.json`
  // ({"schemaVersion":1,"modelRouting":...}) is read only when there is no ai-workflow.toon; a toon that is refused or
  // has problems keeps the bundled routes enforced (the mandatory toon check reports why).
  let modelRouting: "bundle" | "project" = "bundle";
  async function checkModelRouting(): Promise<void> {
    const legacyFile = ".project/workflow-doctor.json";
    const name = "Model routing";
    const describe = (source: string): string => (modelRouting === "project"
      ? `project-owned (${source}): declared OpenCode and Codex routes are checked for syntax, not against the bundled routes`
      : `bundled routes enforced (${source})`);
    const loaded = loadConfig(root, deps);
    if (!("status" in loaded)) {
      if (loaded.problems.length) { record("info", name, "bundled routes enforced: ai-workflow.toon has problems"); return; }
      modelRouting = loaded.model.doctor.modelRouting === "project" ? "project" : "bundle";
      const legacy = await exists(absolute(legacyFile));
      record("info", name, `${describe("ai-workflow.toon doctor.modelRouting")}${legacy ? `; legacy ${legacyFile} is ignored while ai-workflow.toon exists (config-migrate carries its value)` : ""}`);
      return;
    }
    if (loaded.status !== "missing") { record("info", name, "bundled routes enforced: ai-workflow.toon is refused"); return; }
    if (!(await exists(absolute(legacyFile)))) return;
    try {
      const value: unknown = JSON.parse(await fsp.readFile(absolute(legacyFile)));
      const record_ = value !== null && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
      if (!record_ || record_.schemaVersion !== 1 || (record_.modelRouting !== "bundle" && record_.modelRouting !== "project")) {
        record("fail", name, `${legacyFile} must be {"schemaVersion":1,"modelRouting":"bundle"|"project"}; the bundled routes are enforced`);
        return;
      }
      modelRouting = record_.modelRouting;
      record("info", name, describe(`legacy ${legacyFile}`));
    } catch (error) {
      record("fail", name, `${jsonFailure(legacyFile, error)}; the bundled routes are enforced`);
    }
  }

  // Project-owned routing: a missing model inherits the harness configuration; a declared one must be provider/model.
  async function checkProjectOpenCodeRoute(relativePath: string): Promise<void> {
    if (!(await requireFile(relativePath))) return;
    const content = await fsp.readFile(absolute(relativePath));
    const line = content.match(/^model:[ \t]*(.*)$/m);
    if (!line) { record("pass", relativePath, "model inherits the user-selected harness configuration"); return; }
    const valid = /^[A-Za-z0-9_-]+\/\S+$/.test(line[1].trim().replace(/^(["'])(.*)\1$/, "$2"));
    record(valid ? "pass" : "fail", relativePath, valid ? "model uses provider/model syntax; runtime availability is separate" : "model must be a provider/model id");
  }

  async function checkSkill(name) {
    const canonical = `.claude/skills/${name}/SKILL.md`;
    await Promise.all([
      requireExactSkillFilename(`.claude/skills/${name}`),
      requireExactSkillFilename(`.agents/skills/${name}`),
    ]);
    if (!(await requireFile(canonical))) return;
    // Every canonical skill (registry-managed external skills are filtered out before this runs)
    // must carry the caveman-mode instruction, so a newly added skill can't silently opt out.
    await matches(canonical, /\*\*Caveman mode:\*\*/, "carries the caveman mode instruction");
    const content = await fsp.readFile(absolute(canonical));
    const referencePattern =
      skillReferencePatternOverrides[name] ?? new RegExp(`\\.claude/skills/${escapeRegExp(name)}/SKILL\\.md`);

    const codexSkill = `.agents/skills/${name}/SKILL.md`;
    await requireFile(codexSkill);
    await matches(codexSkill, referencePattern, "loads canonical skill");

    const profile = extractSkillProfile(content, name);
    if (!profile) {
      record(
        "warn",
        canonical,
        'no declared capability profile — add a "> **Recommended capability profile:** `fast|standard|deep`" line, or register an override in workflow-doctor.mts if it genuinely has more than one'
      );
      return;
    }

    const command = `.opencode/commands/${name}.md`;
    // Resolve the expected model id from the toon `models` block, preserving the per-skill
    // `skillModelOverrides` table as a deliberate exception (workflow-doctor / setup-validator /
    // changelog run on a fixed route regardless of profile).
    const toonOverride = skillModelOverrides[name] ? undefined : (await loadModelsBlock())?.opencode?.[profile as "fast" | "standard" | "deep"]?.model;
    const expectedModel = skillModelOverrides[name] ?? toonOverride ?? opencodeModels[profile];
    if (modelRouting === "project") {
      await checkProjectOpenCodeRoute(command);
    } else {
      await requireFile(command);
      await matches(command, new RegExp(`^model: ${escapeRegExp(expectedModel)}$`, "m"), `expected OpenCode model (${profile} profile; source: ${skillModelOverrides[name] ? `skillModelOverrides.${name}` : toonOverride ? `models.opencode.${profile}.model` : `opencodeModels.${profile} (toon block has no opencode.${profile} entry)`})`);
    }
    await matches(command, referencePattern, "loads canonical skill");
  }

  // Reads the project-root `ai-workflow.toon` `models` block once per validate() pass and
  // returns it (or undefined if absent / refused). The doctor is the independent witness of
  // the toon block, per `a-gate-must-not-audit-its-own-instrument`; the agent files do not
  // own the model id any more.
  const REQUIRED_VENDORS = ["claude", "opencode", "codex"];
  const REQUIRED_PROFILES = ["fast", "standard", "deep"];
  let cachedModelsBlock: ModelsConfig | undefined;
  let modelsBlockLoaded = false;
  async function loadModelsBlock(): Promise<ModelsConfig | undefined> {
    if (modelsBlockLoaded) return cachedModelsBlock;
    modelsBlockLoaded = true;
    const result = loadConfig(root, deps);
    if ("status" in result || result.problems.length) return undefined;
    cachedModelsBlock = result.model.models;
    return cachedModelsBlock;
  }

  // Hard rule: a project-root `ai-workflow.toon` is mandatory. Every agent check below reads
  // the toon `models` block; a missing or invalid toon breaks all 16 agent validations with
  // a per-agent message. This dedicated check fires once, ahead of the agent loop, with a
  // single clear "copy this file" instruction so a first install sees one top-level failure
  // instead of 16.
  async function checkToonMandatory() {
    const name = "ai-workflow.toon (mandatory)";
    const result = loadConfig(root, deps);
    if ("status" in result) {
      if (result.status === "missing") {
        record("fail", name, `${CONFIG_FILE} is absent and is mandatory: it holds the \`models\` block the doctor uses to validate every agent. Create it with \`node ai-framework/scripts/config-migrate.mts --apply --root .\` (keeps legacy settings, adds the default models block) or copy ai-framework/templates/ai-workflow.example.toon and edit it for your project.`);
        return;
      }
      record("fail", name, `${CONFIG_FILE} is present but refused (${result.code}): ${result.text}. Fix the file or run \`node ai-framework/scripts/config-migrate.mts --apply --root .\` to migrate an older version.`);
      return;
    }
    if (result.problems.length) {
      const codes = result.problems.slice(0, 5).map((item: { code: string; text: string }) => `${item.code} ${item.text}`).join("; ");
      record("fail", name, `${CONFIG_FILE} has problems: ${codes}. The \`models\` block must define claude/opencode/codex with fast/standard/deep entries.`);
      return;
    }
    if (!result.model.models) {
      record("fail", name, `${CONFIG_FILE} is present and valid but has no \`models\` block; the block is mandatory. See ai-framework/templates/ai-workflow.example.toon for the shape.`);
      return;
    }
    for (const vendor of REQUIRED_VENDORS) {
      const profiles = result.model.models[vendor];
      if (!profiles || typeof profiles !== "object") {
        record("fail", name, `${CONFIG_FILE} models.${vendor} is missing or not an object; required.`);
        return;
      }
      for (const p of REQUIRED_PROFILES) {
        const entry = profiles[p as "fast" | "standard" | "deep"];
        if (!entry || typeof entry.model !== "string" || entry.model.length === 0) {
          record("fail", name, `${CONFIG_FILE} models.${vendor}.${p} is missing or has no model id; required.`);
          return;
        }
      }
    }
    record("pass", name, `${CONFIG_FILE} present, schemaVersion ${result.model.schemaVersion}, \`models\` block complete for ${REQUIRED_VENDORS.length} vendor(s) × ${REQUIRED_PROFILES.length} profile(s)`);
  }

  // Local eval data (runs, judge cache) must never be committed; the dataset specs at
  // `.project/evals/datasets/` are intentional project records and stay tracked.
  async function checkGitignore() {
    const name = ".gitignore (eval data)";
    const gitignorePath = absolute(".gitignore");
    let content: string;
    try {
      content = await fsp.readFile(gitignorePath);
    } catch {
      record("info", name, "no .gitignore found; ensure .project/evals/runs/ and .project/evals/.cache/ are ignored");
      return;
    }
    const required = [
      { pattern: /\.project\/evals\/runs\//, text: ".project/evals/runs/" },
      { pattern: /\.project\/evals\/\.cache\//, text: ".project/evals/.cache/" },
    ];
    const missing = required.filter((item) => !item.pattern.test(content)).map((item) => item.text);
    if (missing.length) {
      record("fail", name, `missing ignore rule(s): ${missing.join(", ")}; eval runs and judge cache are local instance data`);
    } else {
      record("pass", name, "eval runs and judge cache are ignored");
    }
  }

  // Installed skill packages and their wrappers are upstream content that must not be committed.
  function checkSkillGitignore(): void {
    const name = ".gitignore (skill packages)";
    let ctx: ReturnType<typeof context>;
    let rules: string[];
    try {
      ctx = context(root, "project", undefined, deps);
      const entries = Object.values(readRegistry(ctx, deps).registry.skills).filter((entry) => entry.scope === "project");
      if (!entries.length) {
        record("pass", name, "no installed project skills");
        return;
      }
      try { rules = skillVendors.skillIgnoreRules(entries); }
      catch {
        record("fail", name, "a recorded wrapper directory contains Git pattern characters, so no literal ignore rule can cover it; fix .project/skills/vendors.json");
        return;
      }
    } catch {
      // The external-skill report already fails on this registry; its error text is not repeated here.
      record("info", name, "skill-package rules were not checked because the registry could not be read");
      return;
    }
    let ignoreText: string;
    try {
      const stored = snapshot(ctx, ".gitignore", "target", deps);
      ignoreText = stored ? Buffer.from(stored.data, "base64").toString() : "";
    } catch {
      record("fail", name, ".gitignore could not be read safely; it must be a regular file, not a symbolic link");
      return;
    }
    const missing = skillVendors.missingSkillIgnoreRules(ignoreText, rules);
    if (missing.length) {
      record("fail", name, `missing ignore rule(s): ${missing.join(", ")}; run \`node ai-framework/scripts/add-skill.mts update <id> --scope project --apply\` or add the lines by hand; already-tracked files also need \`git rm -r --cached <path>\``);
    } else {
      record("pass", name, "a literal ignore rule covers every installed skill package and wrapper directory (negation lines are not interpreted)");
    }
  }

  // MCP access results, the ownership ledger and the removal journal are machine-local; bundle-sync never edits a project's
  // .gitignore, so an installed project must carry these rules itself (a committed ledger clones without 0600 and is refused).
  function checkMcpGitignore(): void {
    const name = ".gitignore (MCP data)";
    const fix = "add each missing path as its own line in .gitignore (or `.project/mcp/` to cover all three); files already committed also need `git rm --cached <path>`";
    let ignoreText: string;
    try {
      const stored = snapshot(context(root, "project", undefined, deps), ".gitignore", "target", deps);
      if (!stored) {
        record("fail", name, `no .gitignore found; ${fix}`);
        return;
      }
      ignoreText = Buffer.from(stored.data, "base64").toString();
    } catch {
      record("fail", name, ".gitignore could not be read safely; it must be a regular file, not a symbolic link");
      return;
    }
    const missing = missingFileIgnoreRules(ignoreText, MCP_IGNORE_RULES);
    if (missing.length) {
      record("fail", name, `missing ignore rule(s): ${missing.join(", ")}; ${fix}`);
    } else {
      record("pass", name, "a literal ignore rule covers the MCP access results, ownership ledger and removal journal, with no later negation that could re-include them");
    }
  }

  // The pinned ccusage unpacked by `token-tool install` is local instance data; a project must ignore it itself (bundle-sync never edits .gitignore).
  function checkTokenToolGitignore(): void {
    const name = ".gitignore (token tool)";
    const fix = "add `.project/tools/` as its own line in .gitignore; files already committed also need `git rm -r --cached .project/tools`";
    let ignoreText: string;
    try {
      const stored = snapshot(context(root, "project", undefined, deps), ".gitignore", "target", deps);
      if (!stored) {
        record("fail", name, `no .gitignore found; ${fix}`);
        return;
      }
      ignoreText = Buffer.from(stored.data, "base64").toString();
    } catch {
      record("fail", name, ".gitignore could not be read safely; it must be a regular file, not a symbolic link");
      return;
    }
    const missing = missingFileIgnoreRules(ignoreText, TOKEN_TOOL_IGNORE_RULES);
    if (missing.length) {
      record("fail", name, `missing ignore rule(s): ${missing.join(", ")}; ${fix}`);
    } else {
      record("pass", name, "a literal ignore rule covers the pinned token tool folder, with no later negation that could re-include it");
    }
  }

  // Offline: reads the receipt and re-hashes the unpacked files. It never runs the binary (the live use is `token-tool.mts`).
  function checkTokenTool(): void {
    const name = "token tool";
    const result = readVerifiedReceipt(root, deps);
    if (result.ok) {
      record("pass", name, `ccusage ${result.receipt.version} installed; ${result.receipt.files.length} file(s) match the receipt`);
    } else if (result.code === "not-installed") {
      record("info", name, `not installed; run node ai-framework/scripts/token-tool.mts install (${TOKEN_TOOL_DIR})`);
    } else {
      record("fail", name, `${TOKEN_TOOL_MESSAGES[result.code]}${result.count ? ` (${result.count} file(s))` : ""}`);
    }
  }

  function checkMcpAccess(): void {
    const name = "MCP access";
    const registry = readMcpRegistry(root, deps);
    if (registry.status === "absent") {
      // A readable legacy registry file means 09a data is still on disk; it is never read as the list.
      if (registry.legacy === true) record("warn", name, LEGACY_MIGRATE_HINT);
      else record("info", name, `no MCP registry in ${CONFIG_FILE} (integrations.mcp); no servers expected`);
      return;
    }
    if (registry.status === "registry-unreadable") {
      record("warn", name, `registry-unreadable (${registry.code})`);
      return;
    }
    if (!registry.servers.length) {
      record("pass", name, "0 servers");
      return;
    }

    const access = readGuarded(root, ACCESS_PATH, MAX_ACCESS_BYTES, deps);
    if (access.status === "absent") {
      record("warn", name, `no access results; ${MCP_REFRESH}`);
      return;
    }
    if (access.status === "refused") {
      record("warn", name, "access-unreadable");
      return;
    }

    let data: unknown;
    try { data = JSON.parse(access.text); }
    catch {
      record("warn", name, "access-invalid");
      return;
    }
    if (!isRecord(data) || data.schemaVersion !== 1) {
      record("warn", name, "access-schema");
      return;
    }
    const { checkedAt, homes, results } = data;
    const counts: Record<ProbeState, number> = {
      connected: 0, "needs-auth": 0, "needs-approval": 0, failed: 0,
      unsupported: 0, "not-declared": 0, unknown: 0,
    };
    // Shared with the `--vendor` merge in mcp.mts, so the snapshot it writes is always the one accepted here.
    if (!isAccessCheckedAt(checkedAt) || !isAccessHomes(homes) || !Array.isArray(results) || !results.every((row) => isMcpAccessRow(row))) {
      record("warn", name, "access-invalid");
      return;
    }
    const timestamp = Date.parse(checkedAt);

    const ageDays = (deps.clock.now() - timestamp) / DAY_MS;
    if (ageDays > 7) {
      record("warn", name, `access results are ${Math.floor(ageDays)} days old; ${MCP_REFRESH}`);
      return;
    }
    const vendors = projectVendors(root, deps);
    const reported = new Set(results.map((row) => `${row.server}/${row.vendor}`));
    const missing = registry.servers.flatMap((server) => expectedVendors(server, vendors)
      .map((vendor) => `${server.id}/${vendor}`).filter((pair) => !reported.has(pair)));
    if (missing.length) {
      record("warn", name, `no access results for ${missing.join(", ")}; ${MCP_REFRESH}`);
      return;
    }
    if (vendors.status === "unresolved" && registry.servers.some((server) => server.vendors === "all")) {
      record("warn", name, "vendors unresolved; servers expecting all vendors cannot be checked");
      return;
    }
    // Count each expected server and vendor pair once; rows for pairs no longer expected are ignored.
    const expected = new Set(registry.servers.flatMap((server) => expectedVendors(server, vendors).map((vendor) => `${server.id}/${vendor}`)));
    for (const row of results) {
      const pair = `${row.server}/${row.vendor}`;
      if (expected.delete(pair)) counts[row.probe.state]++;
    }
    const summary = Object.entries(counts).map(([state, count]) => `${state}=${count}`).join(", ");
    record("pass", name, `${registry.servers.length} servers (${summary})`);
  }

  async function checkAgent(name) {
    const claude = `.claude/agents/${name}.md`;
    if (!(await requireFile(claude))) return;
    const content = await fsp.readFile(absolute(claude));

    await matches(claude, /\*\*Caveman mode:\*\*/, "carries the caveman mode instruction");
    await matches(claude, /Sub-agent dispatch:/, "documents nested sub-agent dispatch");

    const profile = extractAgentProfile(content);
    if (!profile) {
      record(
        "warn",
        claude,
        'no declared capability profile — add a `profile: fast|standard|deep` frontmatter key. The legacy `claude-haiku-/sonnet-/opus-` model-prefix fallback was removed in 2.28.0; a `model:` line is no longer sufficient.'
      );
      return;
    }

    // The toon block is authoritative for the model id. Under `modelRouting: project` a project
    // can still ship its own per-file model override on the mirrors; the toon-block presence
    // checks still run because the toon is the project's source of truth. The top-level
    // `checkToonMandatory` check is the single `fail` for a missing/invalid toon; here we
    // emit an informational `warn` naming the agent that could not be validated, so the
    // operator sees one clear mandatory failure plus per-agent context (not 17 `fail`s).
    const models = await loadModelsBlock();
    if (!models) {
      record("warn", CONFIG_FILE, `${CONFIG_FILE} is absent or has problems; cannot validate ${name} against the toon \`models\` block. The "ai-workflow.toon (mandatory)" check above names the fix.`);
      return;
    }
    for (const vendor of REQUIRED_VENDORS) {
      if (!models[vendor] || typeof models[vendor] !== "object") {
        record("fail", CONFIG_FILE, `models.${vendor} is missing or not an object; required for the doctor to validate agent/profile routing`);
        return;
      }
      for (const p of REQUIRED_PROFILES) {
        const entry = models[vendor]?.[p as "fast" | "standard" | "deep"];
        if (!entry || typeof entry.model !== "string" || entry.model.length === 0) {
          record("fail", CONFIG_FILE, `models.${vendor}.${p} is missing or has no model id; required for the doctor to validate agent/profile routing`);
          return;
        }
      }
    }

    // Per-agent consistency: the canonical agent's profile maps to a single toon entry per
    // vendor. The mirror files must not hardcode a model id that conflicts with the toon —
    // and under `bundle` (default) routing they must not hardcode any model id at all, because
    // the toon is the source of truth.
    const opencode = `.opencode/agents/${name}.md`;
    const codex = `.codex/agents/${name}.toml`;
    const opencodeEntry = models.opencode?.[profile as "fast" | "standard" | "deep"];
    const codexEntry = models.codex?.[profile as "fast" | "standard" | "deep"];

    if (modelRouting === "project") {
      // Project-owned routing: declared routes are checked for syntax, not against the toon.
      // The toon-block presence checks above already ran.
      await checkProjectOpenCodeRoute(opencode);
      await requireFile(codex);
    } else {
      // Bundle routing: the mirrors must carry the toon's model id, and must not hardcode a
      // conflicting one. Under Bet 3 the canonical agents themselves will lose their `model:`
      // line; until then the canonical agent's model id is informational, not authoritative.
      if (opencodeEntry?.model) {
        await matches(opencode, new RegExp(`^model: ${escapeRegExp(opencodeEntry.model)}$`, "m"), `expected OpenCode model to match models.opencode.${profile}.model (${opencodeEntry.model})`);
      } else {
        await matches(opencode, new RegExp(`^model: .+$`, "m"), "OpenCode mirror should declare a model (toon block missing an opencode entry for this profile)");
      }
      if (codexEntry?.model) {
        await matches(codex, new RegExp(`^model = "${escapeRegExp(codexEntry.model)}"`, "m"), `expected Codex model to match models.codex.${profile}.model (${codexEntry.model})`);
      } else {
        await matches(codex, /^model = ".+"$/m, "Codex mirror should declare a model (toon block missing a codex entry for this profile)");
      }
      if (profile === "deep" && codexEntry?.effort) {
        await matches(codex, new RegExp(`^model_reasoning_effort = "${escapeRegExp(codexEntry.effort)}"$`, "m"), `expected Codex reasoning effort to match models.codex.${profile}.effort (${codexEntry.effort})`);
      }
    }
    // Unconditional: every OpenCode mirror must reference the canonical agent, regardless of
    // routing. `checkSkill` enforces the same invariant for skill mirrors; this is the agent
    // analog. Without it, a project-owned OpenCode mirror could silently stop loading
    // `.claude/agents/<name>.md`.
    await matches(opencode, new RegExp(`\\.claude/agents/${escapeRegExp(name)}\\.md`), "loads canonical role prompt");
  }

  async function validate() {
    const [skillNames, agentFiles, phaseFiles, ruleFiles] = await Promise.all([
      listDirNames(".claude/skills"),
      listMdFileStems(".claude/agents"),
      listMdFileStems("ai-framework/workflow/phases"),
      listMdFileStems("ai-framework/rules"),
    ]);

    // SETUP.md and README.md's *content* (the readmeChecks below) belong to the portable bundle
    // repo itself, not to a target project it's installed into — SETUP.md is intentionally not
    // copied per its own Step 1, and an installed project's README.md is that project's own,
    // unrelated file. Detect which context this run is in so those two checks don't misfire
    // against a real target project (found by testing this doctor against one).
    // A target project may have its own SETUP.md, so the bundle's title decides, as in setup-validator.
    let setupText: string | null = null;
    try { setupText = readProjectText(root, "SETUP.md", 1024 * 1024, deps); } catch { setupText = null; }
    const inPortableBundleRepo = isBundleSetup(setupText);

    const coreFiles = ["AGENTS.md", "CLAUDE.md", "README.md", "ai-framework/workflow/overview.md", "ai-framework/integrations/harnesses.md", "ai-framework/rules/model-routing.md", "ai-framework/hooks/hooks.json", ".claude/settings.json", ".codex/hooks.json", ".opencode/plugins/workflow-capture.ts", "ai-framework/integrations/skill-defaults.md"];
    if (inPortableBundleRepo) coreFiles.push("SETUP.md");
    // bundle-sync.mts and skill-sync.mts were missing from this list (found while adding
    // skill-defaults.mts here) — every other script this doctor knows about gets a syntax check.
    const scripts = [".claude/hooks/post-edit-check.mts", "ai-framework/hooks/scripts/pre-ship-verify.mts", "ai-framework/hooks/scripts/stuck-uphill-detector.mts", "ai-framework/hooks/scripts/opencode-plugin.test.mts", "ai-framework/hooks/scripts/orca-start-codex-hook.mts", "ai-framework/hooks/scripts/orca-start-codex-hook.test.mts", "ai-framework/scripts/graphify.mts", "ai-framework/scripts/workflow-doctor.mts", "ai-framework/scripts/setup-validator.mts", "ai-framework/scripts/entry-import.mts", "ai-framework/scripts/entry-import.test.mts", "ai-framework/scripts/add-skill.mts", "ai-framework/scripts/skill-registry.mts", "ai-framework/scripts/skill-source.mts", "ai-framework/scripts/skill-vendors.mts", "ai-framework/scripts/skill-sync.mts", "ai-framework/scripts/bundle-sync.mts", "ai-framework/scripts/skill-defaults.mts", "ai-framework/scripts/skill-compress-guard.mts", "ai-framework/scripts/browser-runtime.mts", "ai-framework/scripts/pitch-compress.mts", "ai-framework/scripts/pitch-archive.mts", "ai-framework/scripts/review-bench.mts", "ai-framework/scripts/workspace-report.mts", "ai-framework/scripts/workspace-report.test.mts"];
    scripts.push("ai-framework/scripts/docs-links.mts", "ai-framework/scripts/docs-links.test.mts");
    scripts.push("ai-framework/hooks/scripts/workflow-capture.mts", "ai-framework/hooks/scripts/workflow-capture.test.mts");
    scripts.push("ai-framework/scripts/orca-policy.mts", "ai-framework/scripts/orca-preflight.mts");
    scripts.push("ai-framework/scripts/runtime/entry.mts", "ai-framework/scripts/runtime/cli.mts", ".opencode/plugins/workflow-capture.ts");
    // Kept-complete list gains the config validity library (config-validate role) and the migrator (b1: unconditional).
    scripts.push("ai-framework/scripts/runtime/config.mts", "ai-framework/scripts/config-migrate.mts");
    scripts.push("ai-framework/scripts/facts-gather.mts", "ai-framework/scripts/facts-gather.test.mts", "ai-framework/scripts/facts-project.mts", "ai-framework/scripts/facts-project.test.mts", "ai-framework/scripts/facts-sql.mts", "ai-framework/scripts/facts-sql.test.mts", "ai-framework/scripts/secret-patterns.mts");
    scripts.push("ai-framework/scripts/facts-pages.mts", "ai-framework/scripts/facts-pages.test.mts", "ai-framework/scripts/facts-ci.mts", "ai-framework/scripts/facts-ci.test.mts", "ai-framework/scripts/facts-deploy.mts", "ai-framework/scripts/facts-deploy.test.mts");
    scripts.push("ai-framework/scripts/phase-commands.mts", "ai-framework/scripts/phase-commands.test.mts", "ai-framework/scripts/command-name-guard.test.mts");
    scripts.push("ai-framework/scripts/project-state.mts", "ai-framework/scripts/project-state.test.mts");
    // The README is now an index; each documented topic lives in ai-framework/docs/.
    const docsChecks = [
      ["setup", /^# Set up$/m, "documents setup"],
      ["workflow-doctor", /^# Workflow Doctor$/m, "documents workflow diagnostics"],
      ["workflow-doctor", /--fix/, "documents safe repair"],
      ["workflow-doctor", /--json/, "documents machine-readable diagnostics"],
      ["workflow-doctor", /--no-color/, "documents plain-text diagnostics"],
      ["knowledge-graph", /^# Knowledge Graph$/m, "documents knowledge graph"],
      ["workflow-doctor", /graphify\.mts --check/, "documents knowledge dry run"],
      ["setup", /OpenCode model setup/, "documents OpenCode provider setup"],
      ["vendors", /^# One source, every vendor$/m, "documents the canonical/mirror architecture"],
      ["extending", /^# How to improve this flow$/m, "documents workflow extension"],
    ];
    const docFiles = ["setup", "token-consumption", "workflow-doctor", "setup-validator", "knowledge-graph", "versioning-and-sync", "what-you-get", "vendors", "pipeline", "extending", "design-notes"];

    // Generated `.project/rules/*.md` companions are only useful if something in the pipeline
    // actually tells an agent to read them — found by testing on a real project where /setup had
    // generated them correctly but every phase only ever named the generic ai-framework/rules/.
    // These four are where code actually gets written or reviewed; keep them honest.
    const rulesConsumers = [
      ".claude/skills/shape/SKILL.md",
      ".claude/skills/plan/SKILL.md",
      ".claude/skills/build/SKILL.md",
      ".claude/skills/audit/SKILL.md",
    ];

    // Skills installed by add-skill own wrappers under .claude/skills but are upstream content: they
    // are checked against registry ownership and vendor coverage, not canonical mirror/profile rules.
    let external;
    try {
      external = externalSkillReport(fs.realpathSync(root), skillReportDeps);
    } catch (error) {
      external = { managed: new Set(), results: [{ status: "fail", name: ".project/skills", detail: error.message }] };
    }
    for (const result of external.results) record(result.status, result.name, result.detail);

    await checkModelRouting();
    await Promise.all([
      ...coreFiles.map(requireFile),
      ...(inPortableBundleRepo ? docsChecks.map(([doc, expression, detail]) => matches(`ai-framework/docs/${doc}.md`, expression, detail)) : []),
      ...(inPortableBundleRepo ? [docsLinkCheck(docFiles)] : []),
      // The cross-vendor entry files are the template new installs copy: the main session agent of
      // every vendor gets its caveman instruction from here, so the source bundle must carry it.
      ...(inPortableBundleRepo ? ["AGENTS.md", "CLAUDE.md"].map((file) => matches(file, /^## Response style \(caveman mode\)$/m, "carries the caveman response-style section")) : []),
      ...phaseFiles.map((phase) => requireFile(`ai-framework/workflow/phases/${phase}.md`)),
      ...ruleFiles.map((rule) => requireFile(`ai-framework/rules/${rule}.md`)),
      ...rulesConsumers.map((file) => matches(file, /\.project\/rules/, "references the generated .project/rules companions")),
      ...skillNames.filter((name) => !external.managed.has(name)).map(checkSkill),
      ...agentFiles.map(checkAgent),
      parseJson(".opencode/opencode.json"),
      parseJson("ai-framework/hooks/hooks.json"),
      parseJson(".claude/settings.json"),
      parseJson(".codex/hooks.json"),
      matches(".opencode/plugins/workflow-capture.ts", /captureWorkflowEvent/, "wires workflow capture"),
      ...[".claude/settings.json", "ai-framework/hooks/hooks.json", ".codex/hooks.json", ".opencode/opencode.json"].map((file) => lacks(file, /(?:token-consumption|token-report|transcript-usage)\.(?:m?ts|m?js)\b/,
        "no retired token collector wiring", "still wires the retired token collector (token-consumption); remove those hook entries or run bundle-sync --apply")),
      checkSyntax(scripts),
      checkOpenCodeResolution(),
      checkSkillDefaults(),
      checkCavemanState(),
      checkWorkflowSettings(),
      checkRuntimeBoundary(),
      checkConfigValidators(),
      checkOrcaPolicy(),
      ...(inPortableBundleRepo ? [Promise.resolve(checkOrcaContract())] : []),
      checkCodexStartupWiring(),
      checkClaudeStartupWiring(),
      checkClaudeCaptureWiring(),
      checkToonMandatory(),
      checkGitignore(),
      checkSkillGitignore(),
      checkMcpGitignore(),
      checkTokenToolGitignore(),
      checkTokenTool(),
      checkMcpAccess(),
    ]);
    await checkProjectScaffold();
    await checkConsolidation();
    await checkKnowledgeGraph();
    checkGraphHooks();
  }

  async function execute(): Promise<number> {
    if (!json) deps.io.stdout.write(`${paint("heading", "Workflow doctor: running checks concurrently...\n")}`);
    await validate();
    const failures = results.filter((result) => result.status === "fail");
    const fixed = results.filter((result) => result.status === "fixed");
    const warnings = results.filter((result) => result.status === "warn");
    if (json) {
      deps.io.stdout.write(`${JSON.stringify({ results, failures: failures.length, fixed: fixed.length }, null, 2)}\n`);
    } else {
      if (failures.length > 0) {
        deps.io.stdout.write(`\n${paint("fail", `Workflow status: NEEDS ATTENTION (${failures.length} blocking issue(s))`)}\n`);
        deps.io.stdout.write("Next: fix the listed workflow artifacts, then run the doctor again. Use --fix only to restore missing files in an existing .project scaffold.\n");
      } else if (warnings.length > 0) {
        deps.io.stdout.write(`\n${paint("warn", `Workflow status: READY WITH WARNINGS (${warnings.length})`)}\n`);
        deps.io.stdout.write("Next: review the warnings before relying on the affected harness integration.\n");
      } else {
        deps.io.stdout.write(`\n${paint("pass", "Workflow status: READY")}\n`);
        deps.io.stdout.write("All workflow contracts, adapters, hooks, model routes, and scaffold templates passed.\n");
      }
      if (warnings.some((result) => result.name === "Syntax check")) {
        deps.io.stdout.write("Syntax check: some files were not parse-checked.\n");
      }
      if (fixed.length > 0) deps.io.stdout.write(`${paint("fixed", `Repairs: restored ${fixed.length} missing scaffold artifact(s).`)} Run the doctor again to confirm a clean state.\n`);
      if (results.some((result) => result.name === ".project" && result.status === "info")) {
        deps.io.stdout.write("Setup: no .project is installed yet. Run /setup in the target application and approve its generated context files before starting the pipeline.\n");
      }
      const passed = results.filter((result) => result.status === "pass").length;
      if (quiet && passed > 0) deps.io.stdout.write(`${passed} passing checks hidden; --verbose shows them.\n`);
      deps.io.stdout.write(`Validated ${passed} checks. Use --json for machine-readable output or --no-color for plain text.\n`);
    }
    return failures.length > 0 ? 1 : 0;
  }

  try {
    return await execute();
  } catch (error) {
    const detail = error instanceof Error ? error.stack || error.message : String(error);
    deps.io.stderr.write(`Workflow doctor failed unexpectedly: ${detail}\n`);
    return 2;
  }
}

runDirect(import.meta.url, main);
