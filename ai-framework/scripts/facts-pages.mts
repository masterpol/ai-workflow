/**
 * The multi-page /state report (pitch 11-state-multi-page). Each page is an Archify draft built only from collector facts; the
 * report map (`state.architecture.json` → `state.html`) is the entry page and drills down to every page that was built.
 *
 * Archify drilldown links are same-folder only, so every page sits flat in `.project/reports/`. A workflow page gets its Back
 * control from the `?from=` parameter the map adds; the Overview (an explainer) has none, so readers use the browser's Back.
 */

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
] as const);

export type PageKey = (typeof PAGES)[number]["key"];
export const MAP_DRAFT = "state.architecture.json";
export const MAP_PAGE = "state.html";

const SKIPPED_TYPE = "external";
const TYPES: Record<PageKey, string> = { overview: "frontend", deploy: "cloud", delivery: "backend", agents: "security", incident: "messagebus" };

/** Builds a page result from a builder's answer, so every page carries the same name, file and title. */
export function pageResult(key: PageKey, answer: { spec: Record<string, unknown> } | { reason: string }): PageResult {
  const entry = PAGES.find((item) => item.key === key);
  if (!entry) throw new Error(`unknown page ${key}`);
  return "spec" in answer
    ? { ...entry, status: "built", spec: answer.spec }
    : { ...entry, status: "skipped", reason: answer.reason };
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
  const components: Record<string, unknown>[] = [{ id: "p0", type: "backend", label: projectLabel || "Project", sublabel: "state report" }];
  const connections: Record<string, unknown>[] = [];
  results.forEach((result, index) => {
    const id = `p${index + 1}`;
    const built = result.status === "built";
    components.push({
      id,
      type: built ? TYPES[result.key as PageKey] ?? "backend" : SKIPPED_TYPE,
      label: result.title,
      sublabel: built ? result.question : (result.reason ?? "not built"),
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
