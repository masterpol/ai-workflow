/**
 * The multi-page /state report (pitch 11-state-multi-page). Each page is an Archify draft built only from collector facts; the
 * report map (`state.architecture.json` → `state.html`) is the entry page and drills down to every page that was built.
 *
 * Archify drilldown links are same-folder only, so every page sits flat in `.project/reports/`. A workflow page gets its Back
 * control from the `?from=` parameter the map adds; the Overview (an explainer) has none, so readers use the browser's Back.
 */

/**
 * Every draft /state may write, with the page Archify delivers it to. A draft is owned through the receipt Archify writes beside
 * that page (`<page stem>.delivery.json`). `state.explainer.json` is the pre-multi-page single-page draft, kept so existing
 * callers of `--explainer` and older deliveries keep working.
 */
export const PAGE_DRAFTS: Readonly<Record<string, string>> = Object.freeze({
  "state.architecture.json": "state.html",
  "state-overview.explainer.json": "state-overview.html",
  "state-deploy.architecture.json": "state-deploy.html",
  "state-delivery.workflow.json": "state-delivery.html",
  "state-agents.workflow.json": "state-agents.html",
  "state-incident.workflow.json": "state-incident.html",
  "state.explainer.json": "state.html",
});
/** Every delivered page with its receipt and the drafts its receipt may vouch for (bundle-sync's reset reads this). */
export function stateDeliveries(): { page: string; receipt: string; drafts: string[] }[] {
  const byPage = new Map<string, string[]>();
  for (const [draft, page] of Object.entries(PAGE_DRAFTS)) byPage.set(page, [...(byPage.get(page) ?? []), draft]);
  return [...byPage].map(([page, drafts]) => ({ page, receipt: `${page.slice(0, -".html".length)}.delivery.json`, drafts }));
}

/** One page of the report. `spec` is the Archify draft; it is present only when the page was built. */
export interface PageResult {
  key: string;
  draft: string;
  page: string;
  title: string;
  question: string;
  status: "built" | "skipped";
  reason?: string;
  spec?: Record<string, unknown>;
}

/** The pages of the report, in map order, after the Overview. The map itself is not listed. */
export const PAGES = Object.freeze([
  { key: "overview", draft: "state-overview.explainer.json", page: "state-overview.html", title: "Overview", question: "Where does the project stand?" },
  { key: "deploy", draft: "state-deploy.architecture.json", page: "state-deploy.html", title: "Deployment ownership", question: "Where does each workload run?" },
  { key: "delivery", draft: "state-delivery.workflow.json", page: "state-delivery.html", title: "Delivery workflow", question: "How does a change reach production?" },
  { key: "agents", draft: "state-agents.workflow.json", page: "state-agents.html", title: "Agent tool-call loop", question: "How do agents act in this project?" },
  { key: "incident", draft: "state-incident.workflow.json", page: "state-incident.html", title: "Incident runbook", question: "What happens when something breaks?" },
  // Not a draft: `state-star-map.mts` renders this page with Archify Code Analysis; the map only links it when it exists.
  { key: "starmap", draft: "state-star-map.html", page: "state-star-map.html", title: "Dependency star map", question: "Which source files depend on which?" },
] as const);

export type PageKey = (typeof PAGES)[number]["key"];
export const MAP_DRAFT = "state.architecture.json";
export const MAP_PAGE = "state.html";

const SKIPPED_TYPE = "external";
const TYPES: Record<PageKey, string> = { overview: "frontend", deploy: "cloud", delivery: "backend", agents: "security", incident: "messagebus", starmap: "database" };

/**
 * Builds a page result from a builder's answer, so every page carries the same name, file and title. `linked` is a page another
 * tool already rendered (the star map): it is built, but has no draft for /state to write.
 */
export function pageResult(key: PageKey, answer: { spec: Record<string, unknown> } | { reason: string } | { linked: true }): PageResult {
  const entry = PAGES.find((item) => item.key === key);
  if (!entry) throw new Error(`unknown page ${key}`);
  if ("spec" in answer) return { ...entry, status: "built", spec: answer.spec };
  if ("linked" in answer) return { ...entry, status: "built" };
  return { ...entry, status: "skipped", reason: answer.reason };
}

const STAR_MAP_RESULT = "state-star-map.json";
const STAR_MAP_CODE = /^[a-z0-9][a-z0-9/-]{0,79}$/;

/**
 * The dependency star map: linked when `state-star-map.mts` recorded a successful run and its page is a regular file beside the
 * other pages. A recorded failure shows its allow-listed reason; no record means the star map was not prepared. Never runs Archify.
 */
export function starMapPage(root: string, helpers: { read: Read }): { linked: true } | { reason: string } {
  const page = helpers.read(root, ".project/reports/state-star-map.html", 64 * 1024 * 1024);
  const recorded = helpers.read(root, `.project/reports/${STAR_MAP_RESULT}`, 4096);
  if (recorded.missing) return { reason: "Not prepared: run state-star-map.mts" };
  let result: { status?: unknown; reason?: unknown } = {};
  try {
    const parsed: unknown = recorded.text === undefined ? undefined : JSON.parse(recorded.text);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) result = parsed;
  } catch { /* unreadable record */ }
  if (result.status === "ok") return page.text !== undefined ? { linked: true } : { reason: "Star map page missing" };
  if (result.status === "failed") return { reason: `Not built: ${typeof result.reason === "string" && STAR_MAP_CODE.test(result.reason) ? result.reason : "failed"}` };
  return { reason: "Star map record unreadable" };
}

/** Archify names native child types in a drilldown; an explainer has no type there, so it is left out. */
function drilldownType(draft: string): { diagram_type?: string } {
  const match = /\.(architecture|workflow|sequence|dataflow|lifecycle)\.json$/.exec(draft);
  return match ? { diagram_type: match[1] } : {};
}

/**
 * The report map: one node per page around the project. A built page drills down to its HTML; a skipped page stays a plain node
 * whose sublabel says why. IDs are generated (`p0`, `p1`…), never taken from names. Labels must already be inert (`clean`).
 */
export function buildMap(results: PageResult[], projectLabel: string, generatedAt: string): Record<string, unknown> {
  const components: Record<string, unknown>[] = [{ id: "p0", type: "backend", label: fit(projectLabel || "Project", 28), sublabel: "state report" }];
  const connections: Record<string, unknown>[] = [];
  results.forEach((result, index) => {
    const id = `p${index + 1}`;
    const built = result.status === "built";
    components.push({
      id,
      type: built ? TYPES[result.key as PageKey] ?? "backend" : SKIPPED_TYPE,
      label: result.title,
      sublabel: fit(built ? result.question : (result.reason ?? "not built"), 40),
      ...(built ? { drilldowns: [{ href: result.page, label: `Open ${result.title}`, ...drilldownType(result.draft) }] } : {}),
    });
    connections.push({ from: "p0", to: id, variant: built ? "default" : "dashed" });
  });
  const builtCount = results.filter((result) => result.status === "built").length;
  return {
    schema_version: 1,
    diagram_type: "architecture",
    meta: {
      title: `${projectLabel || "Project"} report map`,
      locale: "en",
      subtitle: `${builtCount} of ${results.length} pages built, ${generatedAt}. Click a page to focus it; double-click opens it.`,
      output: MAP_PAGE,
      feedback_links: false,
    },
    layout: { mode: "auto" },
    components,
    connections,
  };
}

// ---------------------------------------------------------------------------------------------------------------------------
// Agent tool-call loop and incident runbook (scope S5). Both describe how the workflow runs in this project, from files the
// workflow installs. Names and counts only: no rule text, no permission strings, never `settings.local.json`.
// ---------------------------------------------------------------------------------------------------------------------------

type Read = (root: string, rel: string, maxBytes?: number) => { text?: string; missing?: true; error?: string };
type Answer = { spec: Record<string, unknown> } | { reason: string };
interface Relation { path: string; phaseDoc?: string; dispatches?: string[] }
type LoadRelations = (root: string, rel: string, optional: boolean) => { entries: Relation[]; present: boolean; fatal?: boolean; problems?: unknown[] };
interface DirFs { lstatSync(path: string): { isSymbolicLink(): boolean; isDirectory(): boolean; isFile(): boolean }; readdirSync(path: string): string[] }

export const AGENT_PHASES = Object.freeze([
  { skill: ".claude/skills/shape/SKILL.md", label: "Shape" },
  { skill: ".claude/skills/plan/SKILL.md", label: "Plan" },
  { skill: ".claude/skills/build/SKILL.md", label: "Build" },
  { skill: ".claude/skills/audit/SKILL.md", label: "Audit" },
  { skill: ".claude/skills/ship-pitch/SKILL.md", label: "Ship" },
  { skill: ".claude/skills/cooldown/SKILL.md", label: "Cooldown" },
]);
/** The phase whose fan-out also counts toward shape: /shape fires /critique before the bet. */
const FOLDED_INTO_SHAPE = ".claude/skills/critique/SKILL.md";
const RUNBOOK_NAME = /^(runbook|incident|incidents|on-?call|postmortem)[a-z0-9._-]{0,60}\.md$/i;
const RUNBOOK_DIRS = [".", "docs", "docs/runbooks", "runbooks"];
const RUNBOOK_LIMIT = 3;
const GATE_ROWS = 20;

/** Archify refuses a node whose text does not fit its box; workflow nodes hold about 30 characters of sublabel, 22 of label. */
export function fit(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}
const LABEL_MAX = 22, SUBLABEL_MAX = 30;

export function createWorkflowPages(helpers: { read: Read; clean: (text: unknown) => string; loadRelations: LoadRelations; fs: DirFs; join: (...parts: string[]) => string }) {
  const { read, clean } = helpers;
  const agentName = (file: string): string => clean(file.split("/").pop()?.replace(/\.md$/, "") ?? file);
  const workflowSpec = (title: string, subtitle: string, page: string, lanes: unknown[], nodes: unknown[], edges: unknown[], mainPath?: string[]) => ({
    schema_version: 2, diagram_type: "workflow",
    meta: { title, locale: "en", subtitle, output: page, feedback_links: false },
    lanes, nodes, edges, ...(mainPath && mainPath.length >= 2 ? { mainPath } : {}),
  });

  /** Agent tool-call loop: the six phases, the agents each phase dispatches, the permission rules and the hooks that guard them. */
  function agents(root: string): Answer {
    const manifest = helpers.loadRelations(root, "ai-framework/workflow/relations.toon", false);
    if (!manifest.present || manifest.fatal) return { reason: "Workflow relations not readable" };
    const overlay = helpers.loadRelations(root, ".project/relations.toon", true);
    const dispatches = new Map<string, Set<string>>();
    for (const entry of [...manifest.entries, ...(overlay.fatal ? [] : overlay.entries)]) {
      const key = entry.path === FOLDED_INTO_SHAPE ? AGENT_PHASES[0].skill : entry.path;
      const set = dispatches.get(key) ?? new Set<string>();
      for (const agent of entry.dispatches ?? []) if (agent.startsWith(".claude/agents/")) set.add(agent);
      dispatches.set(key, set);
    }
    const phases = AGENT_PHASES.filter((phase) => dispatches.has(phase.skill));
    if (phases.length < 2) return { reason: "Fewer than two workflow phases declared" };
    const nodes: Record<string, unknown>[] = [], edges: Record<string, unknown>[] = [];
    nodes.push({ id: "owner", lane: "owner", col: 0, type: "external", label: "Owner", sublabel: "decides at every gate" });
    phases.forEach((phase, index) => {
      const id = `ph${index + 1}`;
      nodes.push({ id, lane: "phases", col: Math.min(index, 5), type: "backend", label: phase.label, sublabel: "phase skill", explanation: `Evidence: ${phase.skill}` });
      if (index > 0) edges.push({ from: `ph${index}`, to: id, role: "main" });
      const agentsOf = [...(dispatches.get(phase.skill) ?? [])].sort();
      if (agentsOf.length) {
        const first = agentName(agentsOf[0]);
        nodes.push({ id: `ag${index + 1}`, lane: "agents", col: Math.min(index, 5), type: "security", label: `${agentsOf.length} subagent${agentsOf.length === 1 ? "" : "s"}`, sublabel: fit(agentsOf.length > 1 ? `${first} +${agentsOf.length - 1} more` : first, SUBLABEL_MAX), explanation: clean(`Evidence: ${agentsOf.join(", ")}`) });
        edges.push({ from: id, to: `ag${index + 1}`, label: "dispatches", role: "branch" });
      }
    });
    edges.push({ from: "owner", to: "ph1", label: "asks" });
    const settings = read(root, ".claude/settings.json", 256 * 1024);
    let value: Record<string, unknown> | undefined;
    if (settings.text !== undefined) { try { const parsed = JSON.parse(settings.text) as unknown; if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) value = parsed as Record<string, unknown>; } catch { /* stays unread */ } }
    const permissions = value?.permissions && typeof value.permissions === "object" ? value.permissions as Record<string, unknown> : {};
    const count = (key: string) => Array.isArray(permissions[key]) ? (permissions[key] as unknown[]).length : 0;
    const hooks = value?.hooks && typeof value.hooks === "object" && !Array.isArray(value.hooks) ? Object.keys(value.hooks as object).filter((name) => /^[A-Za-z]{1,40}$/.test(name)).sort() : [];
    const buildIndex = phases.findIndex((phase) => phase.label === "Build");
    const guardCol = Math.max(0, Math.min(buildIndex < 0 ? 1 : buildIndex, 4));
    const settingsNote = settings.text === undefined ? (settings.missing ? "no .claude/settings.json" : "settings not readable") : value ? undefined : "settings not valid JSON";
    nodes.push({ id: "perm", lane: "guards", col: guardCol, type: "security", label: "Permission rules", sublabel: settingsNote ?? `${count("allow")} allow, ${count("ask")} ask, ${count("deny")} deny`, ...(settings.text !== undefined ? { explanation: "Evidence: .claude/settings.json (counts and hook event names only)" } : {}) });
    nodes.push({ id: "hooks", lane: "guards", col: guardCol + 1, type: "messagebus", label: `${hooks.length} hook event${hooks.length === 1 ? "" : "s"}`, sublabel: settingsNote ?? (hooks.length ? fit(clean(`${hooks[0]}${hooks.length > 1 ? ` +${hooks.length - 1} more` : ""}`), SUBLABEL_MAX) : "none wired"), ...(settings.text !== undefined ? { explanation: "Evidence: .claude/settings.json (counts and hook event names only)" } : {}) });
    const guarded = `ph${(buildIndex < 0 ? 1 : buildIndex) + 1}`;
    edges.push({ from: guarded, to: "perm", label: "tool call", role: "branch" }, { from: "perm", to: "hooks", label: "allowed" });
    // Entries the relations reader refused are not drawn; the subtitle says so instead of claiming a full count.
    const refused = (manifest.problems?.length ?? 0) + (overlay.problems?.length ?? 0);
    const subtitle = `How agents act here: phase skills dispatch subagents; tool calls pass permission rules and hooks.${refused ? ` At least: ${refused} relation problem${refused === 1 ? "" : "s"} not drawn.` : ""}`;
    return { spec: workflowSpec("Agent tool-call loop", subtitle, "state-agents.html",
      [{ id: "owner", label: "Owner" }, { id: "phases", label: "Phase skills" }, { id: "agents", label: "Subagents" }, { id: "guards", label: "Guards", variant: "exception" }],
      nodes, edges, phases.map((_, index) => `ph${index + 1}`)) };
  }

  /** Lists runbook-like markdown files by path only; they are never parsed. */
  function runbookDocs(root: string): string[] {
    const found: string[] = [];
    for (const dir of RUNBOOK_DIRS) {
      const full = dir === "." ? root : helpers.join(root, dir);
      try {
        let current = root, ok = true;
        for (const part of dir === "." ? [] : dir.split("/")) { current = helpers.join(current, part); const stat = helpers.fs.lstatSync(current); if (stat.isSymbolicLink() || !stat.isDirectory()) { ok = false; break; } }
        if (!ok) continue;
        const names = helpers.fs.readdirSync(full).sort().slice(0, 2000).filter((name) => RUNBOOK_NAME.test(name));
        for (const name of names) {
          const stat = helpers.fs.lstatSync(helpers.join(full, name));
          if (!stat.isSymbolicLink() && stat.isFile()) found.push(dir === "." ? name : `${dir}/${name}`);
        }
      } catch { /* a missing or unreadable folder lists nothing */ }
    }
    return found;
  }

  /** Incident runbook: the hotfix and bug-fix columns of the workflow's adaptive gate matrix, plus runbook docs by path. */
  function incident(root: string): Answer {
    const overview = read(root, "ai-framework/workflow/overview.md", 256 * 1024);
    if (overview.text === undefined) return { reason: "Workflow gate matrix not readable" };
    const lines = overview.text.split("\n");
    const header = lines.findIndex((line) => /^\|\s*Phase\s*\|.*\bbug-fix\b.*\|.*\bhotfix\b.*\|\s*$/.test(line));
    if (header < 0) return { reason: "Workflow gate matrix not found" };
    const columns = lines[header].split("|").slice(1, -1).map((cell) => cell.trim().toLowerCase());
    const bugAt = columns.indexOf("bug-fix"), hotAt = columns.indexOf("hotfix");
    const rows: { phase: string; bug: string; hot: string }[] = [];
    for (const line of lines.slice(header + 2, header + 2 + GATE_ROWS)) {
      if (!line.startsWith("|")) break;
      const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
      if (cells.length !== columns.length) continue;
      rows.push({ phase: clean(cells[0]), bug: clean(cells[bugAt]), hot: clean(cells[hotAt]) });
    }
    const lane = (key: "hot" | "bug") => rows.filter((row) => row[key] && !/^n\/a$/i.test(row[key])).slice(0, 6);
    const hot = lane("hot"), bug = lane("bug");
    if (hot.length < 2) return { reason: "Hotfix gates not found in the matrix" };
    const nodes: Record<string, unknown>[] = [], edges: Record<string, unknown>[] = [];
    const place = (items: typeof rows, key: "hot" | "bug", prefix: string, laneId: string) => items.forEach((row, index) => {
      const gated = /gated/i.test(row[key]);
      nodes.push({ id: `${prefix}${index + 1}`, lane: laneId, col: index, type: gated ? "security" : "backend", label: fit(row.phase || "(phase)", LABEL_MAX), sublabel: fit(row[key], SUBLABEL_MAX), explanation: "Evidence: ai-framework/workflow/overview.md (adaptive gate matrix)" });
      if (index > 0) edges.push({ from: `${prefix}${index}`, to: `${prefix}${index + 1}`, role: key === "hot" ? "main" : undefined });
    });
    place(hot, "hot", "h", "hotfix");
    place(bug, "bug", "b", "bugfix");
    const docs = runbookDocs(root);
    nodes.push({ id: "docs", lane: "docs", col: 0, type: "external", label: docs.length ? `${docs.length} runbook doc${docs.length === 1 ? "" : "s"}` : "No runbook docs found",
      sublabel: docs.length ? fit(clean(`${docs[0]}${docs.length > 1 ? ` +${docs.length - 1} more` : ""}`), SUBLABEL_MAX) : "add a RUNBOOK.md",
      ...(docs.length ? { explanation: clean(`Evidence (listed, not read): ${docs.slice(0, RUNBOOK_LIMIT).join(", ")}`) } : {}) });
    edges.push({ from: "docs", to: "h1", label: "responders read", variant: "dashed" });
    for (const edge of edges) if (edge.role === undefined) delete edge.role;
    return { spec: workflowSpec("Incident runbook", "Hotfix and bug-fix gates from the workflow's adaptive gate matrix, with this project's runbook docs.", "state-incident.html",
      [{ id: "docs", label: "Runbook docs" }, { id: "hotfix", label: "Hotfix", variant: "exception" }, ...(bug.length ? [{ id: "bugfix", label: "Bug fix" }] : [])],
      nodes, edges, hot.map((_, index) => `h${index + 1}`)) };
  }

  return { agents, incident, runbookDocs };
}
