/**
 * Delivery workflow facts (pitch 11-state-multi-page, scope S4): a bounded, line-based reader for GitHub Actions workflow
 * files. It reads names, triggers, job ids, `needs:` edges, `environment:` names and whether a job expands at run time
 * (matrix or reusable workflow). No YAML library, no expression evaluation, never a value of `env:`, `with:` or `run:`.
 * Anything it does not understand (anchors, aliases, merge keys, flow mappings) is counted, so the page says "at least".
 */

export interface CiJob { id: string; name?: string; needs: string[]; environment?: string; expands: boolean; deployish: boolean }
export interface CiWorkflow { file: string; name?: string; triggers: string[]; jobs: CiJob[]; notUnderstood: number }
export interface CiFacts { workflows: CiWorkflow[]; filesSkipped: number; truncated: boolean }

export const CI_DIR = ".github/workflows";
export const CI_LIMITS = Object.freeze({ files: 20, bytes: 256 * 1024, jobs: 100, needs: 24 });
const KEY = /^[A-Za-z_][A-Za-z0-9_-]{0,80}$/;
const DEPLOY = /deploy|release|publish|ship|rollout|promote/i;

const indentOf = (line: string): number => line.length - line.trimStart().length;
/** Strips a trailing comment that is not inside quotes, and surrounding quotes from a scalar. */
function scalar(raw: string): string {
  let text = raw.trim();
  let quote = "";
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if (quote) { if (character === quote) quote = ""; continue; }
    if (character === "'" || character === '"') quote = character;
    else if (character === "#" && (index === 0 || /\s/.test(text[index - 1]))) { text = text.slice(0, index).trim(); break; }
  }
  if (text.length >= 2 && (text[0] === "'" || text[0] === '"') && text.at(-1) === text[0]) text = text.slice(1, -1);
  return text;
}
/** `[a, b]` or `a` into a list of keys; anything else yields null. */
function flowList(value: string): string[] | null {
  const text = scalar(value);
  if (!text) return [];
  if (text.startsWith("[") && text.endsWith("]")) {
    const items = text.slice(1, -1).split(",").map((item) => scalar(item)).filter(Boolean);
    return items.every((item) => KEY.test(item)) ? items : null;
  }
  return KEY.test(text) ? [text] : null;
}

/** Parses one workflow file's text. Pure; bounded by the caller's byte limit and CI_LIMITS.jobs. */
export function parseWorkflow(file: string, text: string): CiWorkflow {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const workflow: CiWorkflow = { file, triggers: [], jobs: [], notUnderstood: 0 };
  const seenTriggers = new Set<string>();
  const addTrigger = (name: string) => { if (KEY.test(name) && !seenTriggers.has(name)) { seenTriggers.add(name); workflow.triggers.push(name); } };
  let section: "none" | "on" | "jobs" = "none";
  let sectionIndent = 0, childIndent = -1;
  let job: CiJob | undefined, jobIndent = -1, jobKeyIndent = -1;
  let listing: { key: "needs"; indent: number } | undefined;
  let environmentBlock = -1;
  for (const raw of lines) {
    if (!raw.trim() || raw.trimStart().startsWith("#")) continue;
    const indent = indentOf(raw), line = raw.trim();
    if (/(^|[\s:[,])[&*][A-Za-z0-9_-]/.test(line) || line.startsWith("<<:")) { workflow.notUnderstood++; continue; }
    if (indent === 0) {
      // `on:` followed by a list at the key's own indent is valid YAML.
      if (section === "on" && line.startsWith("- ")) { addTrigger(scalar(line.slice(2))); continue; }
      section = "none"; job = undefined; listing = undefined; environmentBlock = -1;
      const match = /^("?)(on|true|jobs|name)\1\s*:\s*(.*)$/.exec(line);
      if (!match) continue;
      const [, , key, rest] = match;
      if (key === "name") { const value = scalar(rest); if (value) workflow.name = value; continue; }
      if (key === "jobs" && rest.trim()) { workflow.notUnderstood++; continue; }
      if (key === "jobs") { section = "jobs"; sectionIndent = 0; childIndent = -1; continue; }
      // `on` (YAML 1.1 readers turn a bare `on` into `true`).
      if (rest.trim()) { const list = flowList(rest); if (list) list.forEach(addTrigger); else workflow.notUnderstood++; continue; }
      section = "on"; sectionIndent = 0; childIndent = -1; continue;
    }
    if (section === "on") {
      if (childIndent < 0) childIndent = indent;
      if (indent === childIndent) {
        const match = /^([A-Za-z_][A-Za-z0-9_-]*)\s*:/.exec(line);
        if (match) addTrigger(match[1]);
        else if (line.startsWith("- ")) addTrigger(scalar(line.slice(2)));
        else workflow.notUnderstood++;
      }
      continue;
    }
    if (section !== "jobs") continue;
    if (childIndent < 0) childIndent = indent;
    if (indent === childIndent) {
      listing = undefined; environmentBlock = -1;
      const match = /^("?)([A-Za-z_][A-Za-z0-9_-]{0,80})\1\s*:\s*$/.exec(line);
      if (!match) { workflow.notUnderstood++; job = undefined; continue; }
      if (workflow.jobs.length >= CI_LIMITS.jobs || workflow.jobs.some((item) => item.id === match[2])) { workflow.notUnderstood++; job = undefined; continue; }
      job = { id: match[2], needs: [], expands: false, deployish: DEPLOY.test(match[2]) };
      workflow.jobs.push(job); jobIndent = indent; jobKeyIndent = -1;
      continue;
    }
    if (!job || indent <= jobIndent) continue;
    if (jobKeyIndent < 0) jobKeyIndent = indent;
    if (listing && indent >= listing.indent && line.startsWith("- ")) {
      const item = scalar(line.slice(2));
      if (!KEY.test(item) || job.needs.length >= CI_LIMITS.needs) workflow.notUnderstood++; else if (!job.needs.includes(item)) job.needs.push(item);
      continue;
    }
    if (environmentBlock >= 0 && indent > environmentBlock) {
      const match = /^name\s*:\s*(.+)$/.exec(line);
      if (match && !job.environment) { const value = scalar(match[1]); if (KEY.test(value)) job.environment = value; else workflow.notUnderstood++; }
      continue;
    }
    if (indent !== jobKeyIndent) continue;
    listing = undefined; environmentBlock = -1;
    const match = /^([A-Za-z_-][A-Za-z0-9_-]*)\s*:\s*(.*)$/.exec(line);
    if (!match) continue;
    const [, key, rest] = match;
    if (key === "needs") {
      if (!rest.trim()) { listing = { key: "needs", indent }; continue; }
      const list = flowList(rest);
      if (list) { for (const item of list) if (!job.needs.includes(item) && job.needs.length < CI_LIMITS.needs) job.needs.push(item); } else workflow.notUnderstood++;
    } else if (key === "name") { const value = scalar(rest); if (value) { job.name = value; if (DEPLOY.test(value)) job.deployish = true; } }
    else if (key === "environment") {
      if (!rest.trim()) environmentBlock = indent;
      else {
        // Only a plain name: a flow mapping can carry `url:`, an expression is not a name.
        const value = scalar(rest);
        if (KEY.test(value)) job.environment = value; else workflow.notUnderstood++;
      }
    }
    else if (key === "strategy" || key === "uses") job.expands = true;
  }
  for (const item of workflow.jobs) if (item.environment) item.deployish = true;
  return workflow;
}

interface CiFs { lstatSync(path: string): { isSymbolicLink(): boolean; isDirectory(): boolean; isFile(): boolean; size: number }; readdirSync(path: string): string[] }
type Read = (root: string, rel: string, maxBytes?: number) => { text?: string; missing?: true; error?: string };

/** Lists and reads `.github/workflows/*.y(a)ml`, refusing links at every segment, at most CI_LIMITS.files files. */
export function readCi(root: string, helpers: { read: Read; fs: CiFs; join: (...parts: string[]) => string }): CiFacts {
  const facts: CiFacts = { workflows: [], filesSkipped: 0, truncated: false };
  let current = root;
  for (const part of CI_DIR.split("/")) {
    current = helpers.join(current, part);
    try { const stat = helpers.fs.lstatSync(current); if (stat.isSymbolicLink() || !stat.isDirectory()) return facts; } catch { return facts; }
  }
  let names: string[];
  try { names = helpers.fs.readdirSync(current).filter((name) => /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}\.ya?ml$/.test(name)).sort(); } catch { return facts; }
  if (names.length > CI_LIMITS.files) { facts.truncated = true; names = names.slice(0, CI_LIMITS.files); }
  for (const name of names) {
    const source = helpers.read(root, `${CI_DIR}/${name}`, CI_LIMITS.bytes);
    if (source.text === undefined) { facts.filesSkipped++; continue; }
    facts.workflows.push(parseWorkflow(`${CI_DIR}/${name}`, source.text));
  }
  return facts;
}

/** The workflow a delivery page draws: one with a deploy-like job, else the one with the most jobs. */
export function deliveryWorkflow(facts: CiFacts): CiWorkflow | undefined {
  const withJobs = facts.workflows.filter((workflow) => workflow.jobs.length > 0);
  const score = (workflow: CiWorkflow) => (workflow.jobs.some((job) => job.deployish) ? 1000 : 0) + workflow.jobs.length;
  return [...withJobs].sort((a, b) => score(b) - score(a) || a.file.localeCompare(b.file))[0];
}

/** Depth of each job along `needs:` (0 for a root job); a cycle or unknown need leaves the job at the deepest known level. */
export function jobDepths(workflow: CiWorkflow): Map<string, number> {
  const byId = new Map(workflow.jobs.map((job) => [job.id, job]));
  const depth = new Map<string, number>();
  const visit = (id: string, trail: Set<string>): number => {
    const known = depth.get(id);
    if (known !== undefined) return known;
    if (trail.has(id)) return 0;
    trail.add(id);
    const job = byId.get(id);
    const level = job && job.needs.length ? 1 + Math.max(...job.needs.map((need) => byId.has(need) ? visit(need, trail) : -1)) : 0;
    trail.delete(id);
    depth.set(id, Math.max(0, level));
    return depth.get(id)!;
  };
  for (const job of workflow.jobs) visit(job.id, new Set());
  return depth;
}

const fit = (text: string, max: number): string => (text.length > max ? `${text.slice(0, max - 1)}…` : text);
const LANES = 3, COLS = 6;

/** The delivery workflow page: trigger, then jobs by `needs:` depth; parallel jobs stack in lanes; environments as tags. */
export function deliveryPage(facts: CiFacts, clean: (text: unknown) => string): { spec: Record<string, unknown> } | { reason: string } {
  const workflow = deliveryWorkflow(facts);
  if (!workflow) return { reason: facts.workflows.length ? "CI workflows have no jobs" : "No CI workflows found" };
  const depths = jobDepths(workflow);
  const nodes: Record<string, unknown>[] = [], edges: Record<string, unknown>[] = [];
  const ids = new Map<string, string>();
  const used = new Map<number, number>();
  let hidden = 0;
  const evidence = `Evidence: ${workflow.file}`;
  nodes.push({ id: "t0", lane: "l1", col: 0, type: "external", label: "Trigger", sublabel: fit(clean(workflow.triggers.join(", ") || "not stated"), 30), explanation: clean(evidence) });
  const ordered = [...workflow.jobs].sort((a, b) => (depths.get(a.id)! - depths.get(b.id)!) || a.id.localeCompare(b.id));
  for (const job of ordered) {
    const col = depths.get(job.id)! + 1;
    const lane = used.get(col) ?? 0;
    if (col >= COLS || lane >= LANES) { hidden++; continue; }
    used.set(col, lane + 1);
    const id = `j${nodes.length}`;
    ids.set(job.id, id);
    const notes = [job.environment ? `to ${job.environment}` : "", job.expands ? "expands at run time" : ""].filter(Boolean).join("; ");
    nodes.push({
      id, lane: `l${lane + 1}`, col, type: job.environment || job.deployish ? "cloud" : "backend",
      label: fit(clean(job.name || job.id), 22), ...(notes ? { sublabel: fit(clean(notes), 30) } : {}),
      ...(job.environment ? { tag: fit(clean(job.environment), 16) } : {}), explanation: clean(`${evidence}, job ${job.id}`),
    });
  }
  for (const job of ordered) {
    const to = ids.get(job.id);
    if (!to) continue;
    const from = job.needs.map((need) => ids.get(need)).filter((value): value is string => Boolean(value));
    if (!job.needs.length) edges.push({ from: "t0", to });
    for (const source of from) edges.push({ from: source, to, ...(job.environment ? { variant: "emphasis" } : {}) });
  }
  const lanes = Array.from({ length: Math.max(1, ...used.values()) }, (_, index) => ({ id: `l${index + 1}`, label: index === 0 ? "Main path" : `Parallel ${index}` }));
  const atLeast = workflow.notUnderstood > 0 || facts.truncated || facts.filesSkipped > 0;
  const subtitleParts = [
    `${clean(workflow.name || workflow.file)}: ${workflow.jobs.length} job${workflow.jobs.length === 1 ? "" : "s"}${hidden ? `, ${hidden} not drawn` : ""}`,
    facts.workflows.length > 1 ? `${facts.workflows.length - 1} other workflow file${facts.workflows.length === 2 ? "" : "s"}` : "",
    atLeast ? `at least: ${workflow.notUnderstood} line(s) not understood${facts.filesSkipped ? `, ${facts.filesSkipped} file(s) not read` : ""}${facts.truncated ? ", file list cut" : ""}` : "",
  ].filter(Boolean);
  return { spec: {
    schema_version: 2, diagram_type: "workflow",
    meta: { title: "Delivery workflow", locale: "en", subtitle: fit(subtitleParts.join(". "), 200), output: "state-delivery.html", feedback_links: false },
    lanes, nodes, edges,
  } };
}
