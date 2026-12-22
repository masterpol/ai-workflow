import type { RuntimeDeps } from "./types.mts";

export interface EntryMigration {
  path: string;
  status: "ready" | "applied" | "manual";
  reason?: string;
}
interface Change extends EntryMigration { before: string; after: string; mode: number }
const FILES = ["AGENTS.md", "CLAUDE.md", ".claude/settings.json", ".codex/hooks.json", ".opencode/opencode.json"];
const MAX_BYTES = 1024 * 1024;
const SCRIPT_NAMES = "add-skill|browser-runtime|bundle-sync|changelog|docs-links|entry-import|graphify|orca-policy|orca-preflight|pitch-archive|pitch-compress|review-bench|setup-validator|skill-compress-guard|skill-defaults|skill-registry|skill-source|skill-sync|skill-vendors|workflow-doctor";
const REFERENCES = new RegExp(`ai-framework/scripts/(?:${SCRIPT_NAMES})\\.js\\b|ai-framework/hooks/scripts/(?:metrics-lock|pre-ship-verify|stuck-uphill-detector)\\.js\\b|\\.claude/hooks/post-edit-check\\.js\\b`, "g");
// The token collector was retired (pitch 12 Track B): its hook commands are removed, never rewritten to a missing file.
const RETIRED_HOOK = /ai-framework\/hooks\/scripts\/(?:token-consumption|token-report)\.(?:m?js|mts)\b/;
// The bundle's own Codex hooks name the project root with this one fixed substitution; nothing else counts as plain.
const PROJECT_ROOT = /\$\(git rev-parse --show-toplevel\)/g;
const RETIRED_OPERAND = /^(?:\$CLAUDE_PROJECT_DIR\/|\$\{CLAUDE_PROJECT_DIR\}\/|@ROOT@\/|\.\/)?ai-framework\/hooks\/scripts\/(?:token-consumption|token-report)\.(?:m?js|mts)$/;
const RETIRED_PLUGIN = /^\.\/plugins\/token-consumption\.(?:ts|js)$/;
// Any shell control, redirection or substitution makes a command compound: it is never pruned automatically.
const SHELL_CONTROL = /[;|&<>`\r\n]|\$\(/;
const CAPTURE_PLUGIN = "./plugins/workflow-capture.ts";
const DIRECT = /^(?:[A-Z_][A-Z0-9_]*=\S*\s+)*(node|bun)(?:\s+--[\w=-]+)*\s+("[^"\r\n]+"|'[^'\r\n]+'|[^\s"']+)(?=\s|$)/;

/** Cooperating project directories are required, as for the bundle's other managed writes. */
function regular(root: string, relative: string, deps: RuntimeDeps): string {
  let current = root;
  const parts = relative.split("/");
  for (let index = 0; index < parts.length; index++) {
    current = deps.path.join(current, parts[index]);
    const stat = deps.fs.lstatSync(current);
    if (stat.isSymbolicLink() || (index < parts.length - 1 ? !stat.isDirectory() : !stat.isFile())) throw new Error("path is not a regular project file");
    if (index === parts.length - 1 && stat.size > MAX_BYTES) throw new Error("file exceeds the migration size limit");
  }
  return current;
}

function target(reference: string): string {
  return reference.replace(/\.js$/, reference.startsWith(".opencode/plugins/") ? ".ts" : ".mts");
}

function replace(value: string, sourceRoot: string, deps: RuntimeDeps): string {
  return value.replace(REFERENCES, (reference) => {
    regular(sourceRoot, target(reference), deps);
    return target(reference);
  });
}

function migrateHooks(value: unknown, sourceRoot: string, deps: RuntimeDeps): { changed: boolean; manual: boolean } {
  let changed = false;
  let manual = false;
  const visit = (item: unknown): void => {
    if (!item || typeof item !== "object") return;
    if (Array.isArray(item)) { item.forEach(visit); return; }
    const object = item as Record<string, unknown>;
    if (object.type === "command" && typeof object.command === "string") {
      const command = object.command;
      REFERENCES.lastIndex = 0;
      if (REFERENCES.test(command)) {
        // Only direct Node/Bun commands are understood. Preserve wrappers and compound shell programs.
        const direct = /^(node|bun)((?:\s+--[\w=-]+)*)(\s+)("[^"\r\n]+"|'[^'\r\n]+'|[^\s"']+)(?=\s|$)/.exec(command);
        if (!direct || /[;|\r\n]|&&/.test(command)) { manual = true; return; }
        const operand = direct[4];
        const quote = operand.startsWith('"') || operand.startsWith("'") ? operand[0] : "";
        const executable = quote ? operand.slice(1, -1) : operand;
        REFERENCES.lastIndex = 0;
        const reference = REFERENCES.exec(executable);
        // A workflow filename used as an argument is not permission to change a custom executable.
        if (!reference || reference.index + reference[0].length !== executable.length || (reference.index > 0 && executable[reference.index - 1] !== "/") || executable.startsWith("/")) { manual = true; return; }
        try {
          regular(sourceRoot, target(reference[0]), deps);
          const entry = `${quote}${executable.slice(0, reference.index)}${target(reference[0])}${quote}`;
          const flags = direct[1] === "node" && !/(?:^|\s)--experimental-strip-types(?:\s|$)/.test(direct[2]) ? `${direct[2]} --experimental-strip-types --disable-warning=ExperimentalWarning` : direct[2];
          const after = `${direct[1]}${flags}${direct[3]}${entry}${command.slice(direct[0].length)}`;
          object.command = after;
          changed ||= after !== command;
        } catch { manual = true; }
      }
    }
    Object.values(object).forEach(visit);
  };
  visit(value);
  return { changed, manual };
}

/**
 * Drops every hook whose command runs the retired token collector directly (node or bun, no compound shell), then any group
 * or event left empty. A wrapped or compound command that mentions it is left alone and reported for a manual merge.
 */
function pruneRetiredHooks(hooks: unknown): { changed: boolean; manual: boolean } {
  let changed = false, manual = false;
  if (!isRecord(hooks)) return { changed, manual };
  for (const [event, groups] of Object.entries(hooks)) {
    if (!Array.isArray(groups)) continue;
    const kept = groups.filter((group) => {
      if (!isRecord(group) || !Array.isArray(group.hooks)) return true;
      const before = group.hooks.length;
      group.hooks = group.hooks.filter((hook) => {
        const command = isRecord(hook) && typeof hook.command === "string" ? hook.command : "";
        if (!RETIRED_HOOK.test(command)) return true;
        const plain = command.replace(PROJECT_ROOT, "@ROOT@");
        const direct = DIRECT.exec(plain);
        const operand = direct ? direct[2].replace(/^(["'])(.*)\1$/, "$2") : "";
        // Only the bundle's own relative script path is pruned; an absolute or renamed path is the owner's to merge.
        if (!direct || SHELL_CONTROL.test(plain) || operand.startsWith("/") || !RETIRED_OPERAND.test(operand)) { manual = true; return true; }
        changed = true;
        return false;
      });
      return group.hooks.length > 0 || before === 0;
    });
    if (kept.length === groups.length) continue;
    changed = true;
    if (kept.length) hooks[event] = kept; else delete hooks[event];
  }
  return { changed, manual };
}

/**
 * Points OpenCode's plugin list from the retired collector plugin at the capture plugin, once. Returns "manual" when the
 * retired plugin is named in any other form (a tuple, an object, another path spelling), which is left for the owner.
 */
function migratePlugins(config: Record<string, unknown>, sourceRoot: string, deps: RuntimeDeps): boolean | "manual" {
  if (!Array.isArray(config.plugin)) return false;
  if (config.plugin.some((entry) => !(typeof entry === "string" && RETIRED_PLUGIN.test(entry)) && JSON.stringify(entry).includes("token-consumption"))) return "manual";
  if (!config.plugin.some((entry) => typeof entry === "string" && RETIRED_PLUGIN.test(entry))) return false;
  regular(sourceRoot, ".opencode/plugins/workflow-capture.ts", deps);
  const next: unknown[] = [];
  for (const entry of config.plugin) {
    const replaced = typeof entry === "string" && RETIRED_PLUGIN.test(entry) ? CAPTURE_PLUGIN : entry;
    if (!next.includes(replaced)) next.push(replaced);
  }
  config.plugin = next;
  return true;
}

const WORKFLOW_HOOK = /ai-framework\/hooks\/scripts\/([\w-]+)\.mts\b/g;
const isRecord = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);

/** Workflow hook scripts a hook group runs, by file stem (`orca-start-hook`), read from its command strings. */
function groupScripts(group: unknown): Set<string> {
  const names = new Set<string>();
  const visit = (item: unknown): void => {
    if (Array.isArray(item)) { item.forEach(visit); return; }
    if (!isRecord(item)) return;
    if (typeof item.command === "string") for (const match of item.command.matchAll(WORKFLOW_HOOK)) names.add(match[1]);
    Object.values(item).forEach(visit);
  };
  visit(group);
  return names;
}

/**
 * Adds the bundle's workflow hook groups that the instance file does not register yet (an older install has no
 * Orca start hooks, for example). A group counts as present when any instance group of the same event and matcher
 * already runs one of its workflow scripts, so a customized or wrapped command is never duplicated. Existing
 * entries are never changed or removed; groups that run no workflow script are not copied.
 */
function addMissingHooks(instance: Record<string, unknown>, source: unknown): boolean {
  if (!isRecord(source) || !isRecord(source.hooks)) return false;
  if (instance.hooks === undefined) instance.hooks = {};
  if (!isRecord(instance.hooks)) throw new Error("invalid hook configuration");
  const hooks = instance.hooks;
  let changed = false;
  for (const [event, groups] of Object.entries(source.hooks)) {
    if (!Array.isArray(groups)) continue;
    if (hooks[event] !== undefined && !Array.isArray(hooks[event])) throw new Error("invalid hook configuration");
    const present = (hooks[event] ?? []) as unknown[];
    for (const group of groups) {
      const scripts = groupScripts(group);
      if (!scripts.size) continue;
      const matcher = isRecord(group) ? group.matcher : undefined;
      const registered = present.some((existing) => (isRecord(existing) ? existing.matcher : undefined) === matcher && [...groupScripts(existing)].some((name) => scripts.has(name)));
      if (registered) continue;
      hooks[event] = [...present, structuredClone(group)];
      present.push(group);
      changed = true;
    }
  }
  return changed;
}

/**
 * Raises the timeout of an instance hook whose command is byte-identical to the bundle's own command for the same
 * event and matcher, when the bundle now ships a longer one (the Orca start budget grew from 8 s to 12 s). A
 * customized command, a missing timeout and a timeout already at or above the bundle's are left as found.
 */
function raiseOwnTimeouts(instance: Record<string, unknown>, source: unknown): boolean {
  if (!isRecord(source) || !isRecord(source.hooks) || !isRecord(instance.hooks)) return false;
  let changed = false;
  for (const [event, groups] of Object.entries(source.hooks)) {
    const present = instance.hooks[event];
    if (!Array.isArray(groups) || !Array.isArray(present)) continue;
    for (const group of groups) {
      if (!isRecord(group) || !Array.isArray(group.hooks)) continue;
      for (const shipped of group.hooks) {
        if (!isRecord(shipped) || typeof shipped.command !== "string" || typeof shipped.timeout !== "number" || !groupScripts(shipped).size) continue;
        for (const existing of present) {
          if (!isRecord(existing) || existing.matcher !== group.matcher || !Array.isArray(existing.hooks)) continue;
          for (const hook of existing.hooks) {
            if (!isRecord(hook) || hook.command !== shipped.command || typeof hook.timeout !== "number" || hook.timeout >= shipped.timeout) continue;
            hook.timeout = shipped.timeout;
            changed = true;
          }
        }
      }
    }
  }
  return changed;
}

/** The bundle's own copy of an instance hook file; absent means nothing to add. */
function sourceHooks(source: string, relative: string, deps: RuntimeDeps): unknown {
  let file: string;
  try { file = regular(source, relative, deps); }
  catch (error) { if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") return undefined; throw error; }
  return JSON.parse(deps.fs.readFileSync(file));
}

/** Return paths/statuses only: settings content and command values never enter sync output. */
export function migrateInstanceEntries(root: string, sourceRoot: string, apply: boolean, deps: RuntimeDeps): EntryMigration[] {
  const project = deps.fs.realpathSync(root);
  const source = deps.fs.realpathSync(sourceRoot);
  const result: EntryMigration[] = [];
  const changes: Change[] = [];
  for (const relative of FILES) {
    let file: string;
    try { file = regular(project, relative, deps); }
    catch (error) {
      if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") continue;
      result.push({ path: relative, status: "manual", reason: "unsafe or unreadable instance file; merge workflow paths manually" });
      continue;
    }
    try {
      const before = deps.fs.readFileSync(file);
      let after: string;
      if (relative.endsWith(".json")) {
        const parsed: unknown = JSON.parse(before);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid hook configuration");
        const config = parsed as Record<string, unknown>;
        if (relative === ".opencode/opencode.json") {
          const plugins = migratePlugins(config, source, deps);
          if (plugins === "manual") { result.push({ path: relative, status: "manual", reason: "the retired token-consumption plugin is listed in a form sync does not rewrite; replace it with ./plugins/workflow-capture.ts manually" }); continue; }
          if (!plugins) continue;
        } else {
          const retired = pruneRetiredHooks(config.hooks);
          if (retired.manual) result.push({ path: relative, status: "manual", reason: "a wrapped or compound hook still runs the retired token collector; remove it manually" });
          const migration = migrateHooks(config.hooks, source, deps);
          if (migration.manual) result.push({ path: relative, status: "manual", reason: "custom hook command or missing replacement; merge that hook manually" });
          const shipped = sourceHooks(source, relative, deps);
          const added = addMissingHooks(config, shipped);
          const raised = raiseOwnTimeouts(config, shipped);
          if (!retired.changed && !migration.changed && !added && !raised) continue;
        }
        after = `${JSON.stringify(parsed, null, 2)}\n`;
      } else after = replace(before, source, deps);
      if (after !== before) changes.push({ path: relative, status: "ready", before, after, mode: deps.fs.statSync(file).mode & 0o777 });
    } catch {
      result.push({ path: relative, status: "manual", reason: "invalid instance content or missing replacement; merge workflow paths manually" });
    }
  }
  for (const change of changes) {
    if (!apply) { result.push({ path: change.path, status: "ready" }); continue; }
    const temporary = `${change.path}.tmp-${deps.crypto.randomUUID()}`;
    let created = false;
    try {
      const destination = regular(project, change.path, deps);
      if (deps.fs.readFileSync(destination) !== change.before) throw new Error("instance file changed during sync");
      const fd = deps.fs.openSync(deps.path.join(project, temporary), "wx", change.mode);
      created = true;
      try { deps.fs.writeFileSync(fd, change.after); deps.fs.fchmodSync(fd, change.mode); }
      finally { deps.fs.closeSync(fd); }
      // Recheck both paths immediately before the atomic rename; never follow a replaced ancestor.
      regular(project, temporary, deps);
      regular(project, change.path, deps);
      if (deps.fs.readFileSync(destination) !== change.before) throw new Error("instance file changed during sync");
      deps.fs.renameSync(deps.path.join(project, temporary), destination);
      created = false;
      result.push({ path: change.path, status: "applied" });
    } catch {
      result.push({ path: change.path, status: "manual", reason: "instance file changed or could not be updated; merge workflow paths manually" });
    } finally {
      if (created) {
        // Cleanup is allowed only while its path still resolves through plain project directories.
        try { deps.fs.unlinkSync(regular(project, temporary, deps)); }
        catch { /* Leave an unsafe temporary path alone; the manual result above records the failure. */ }
      }
    }
  }
  return result;
}
