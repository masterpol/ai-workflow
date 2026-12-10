import assert from "node:assert/strict";
import { test } from "node:test";
import { createTestDeps, spawnSync, tempFixture } from "./runtime/test-helpers.mts";
import { createFactsGather, main, PAGE_DRAFTS } from "./facts-gather.mts";
import { MAP_DRAFT, PAGES, buildMap, pageResult } from "./facts-pages.mts";
import type { PageResult } from "./facts-pages.mts";

const deps = createTestDeps();
const { existsSync, readFileSync, rmSync, readdirSync } = deps.fs;
const { join } = deps.path;
const api = createFactsGather(deps);

const STATUS_MD = ["# Status", "", "## Active pitches", "| Pitch | Hill | Phase | Appetite | Last touched |", "|---|---|---|---|---|", "| alpha | uphill | build | small-batch | 2026-12-09 |", ""].join("\n");
const project = (): string => tempFixture(deps, { "VERSION": "9.9.9\n", ".project/status.md": STATUS_MD });
const capture = () => {
  const out: string[] = [], err: string[] = [];
  const captured = { ...deps, io: { ...deps.io, stdout: { ...deps.io.stdout, write: (text: string) => { out.push(text); } }, stderr: { ...deps.io.stderr, write: (text: string) => { err.push(text); } } } };
  return { out, err, captured };
};
// Archify's relativeHtmlHref: same-folder HTML only.
const SAME_FOLDER_HTML = /^[A-Za-z0-9][A-Za-z0-9._-]*\.html(?:\?[A-Za-z0-9._~/=&%+!?$-]*)?(?:#[A-Za-z0-9._~/=&%+!?$-]*)?$/;

test("every page draft is on the writer's allow-list and every page is a same-folder HTML", () => {
  for (const entry of PAGES) {
    assert.match(entry.page, SAME_FOLDER_HTML);
    // A linked page (rendered by another tool) has no draft: /state's writer must never be allowed to write it.
    if (entry.draft === entry.page) assert.equal(PAGE_DRAFTS[entry.draft], undefined, entry.draft);
    else assert.equal(PAGE_DRAFTS[entry.draft], entry.page, entry.draft);
  }
  assert.deepEqual(PAGES.filter((entry) => entry.draft === entry.page).map((entry) => entry.key), ["starmap"]);
  assert.equal(PAGE_DRAFTS[MAP_DRAFT], "state.html");
  assert.throws(() => pageResult("nope" as never, { reason: "x" }), /unknown page/);
});

test("the map drills down to built pages only and names why a page was skipped", () => {
  const results: PageResult[] = [
    pageResult("overview", { spec: {} }),
    pageResult("deploy", { reason: "No deployments found" }),
    pageResult("agents", { spec: {} }),
  ];
  const map = buildMap(results, "demo", "2026-12-09T00:00:00.000Z") as { components: Record<string, unknown>[]; connections: unknown[]; meta: Record<string, unknown>; layout: unknown };
  assert.deepEqual(map.components.map((item) => item.id), ["p0", "p1", "p2", "p3"], "IDs are generated, never names");
  assert.deepEqual(map.components[1].drilldowns, [{ href: "state-overview.html", label: "Open Overview" }], "an explainer drilldown carries no diagram_type");
  assert.equal(map.components[2].drilldowns, undefined);
  assert.equal(map.components[2].sublabel, "No deployments found");
  assert.deepEqual(map.components[3].drilldowns, [{ href: "state-agents.html", label: "Open Agent tool-call loop", diagram_type: "workflow" }]);
  assert.equal(map.connections.length, 3);
  assert.deepEqual(map.layout, { mode: "auto" });
  assert.match(String(map.meta.subtitle), /2 of 3 pages built/);
});

test("--pages writes the Overview and the map, and the Overview equals the single-page draft for the same facts", () => {
  const one = project(), two = project();
  try {
    const first = capture();
    assert.equal(main(["--root", one, "--pages", "--now", "2026-12-09T00:00:00.000Z"], first.captured), 0, first.err.join(""));
    const lines = first.out.join("").trim().split("\n");
    assert.equal(lines[0], "wrote .project/reports/state-overview.explainer.json");
    assert.equal(lines.at(-1), "wrote .project/reports/state.architecture.json", "the map is written last");
    assert.ok(lines.every((line) => /^(wrote|skipped|linked) /.test(line)));
    const second = capture();
    assert.equal(main(["--root", two, "--explainer", "state-overview.explainer.json", "--now", "2026-12-09T00:00:00.000Z"], second.captured), 0);
    // Fixture folders differ only by name, which is the project label; compare with the label normalised.
    const overview = (root: string) => String(readFileSync(join(root, ".project/reports/state-overview.explainer.json"))).split(api.clean(deps.path.basename(root))).join("P");
    assert.equal(overview(one), overview(two));
    // Running again replaces only its own drafts.
    const again = capture();
    assert.equal(main(["--root", one, "--pages", "--now", "2026-12-10T00:00:00.000Z"], again.captured), 0, again.err.join(""));
    assert.deepEqual(readdirSync(join(one, ".project/reports")).filter((name) => !name.endsWith(".written-sha256")).sort(), ["state-overview.explainer.json", MAP_DRAFT]);
  } finally { rmSync(one, { recursive: true, force: true }); rmSync(two, { recursive: true, force: true }); }
});

test("--pages refuses to combine with --explainer", () => {
  const root = project();
  try {
    const run = capture();
    assert.equal(main(["--root", root, "--pages", "--explainer", "state.explainer.json"], run.captured), 1);
    assert.match(run.err.join(""), /--pages and --explainer are separate/);
    assert.equal(existsSync(join(root, ".project/reports")), false, "nothing written");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

const archify = join(import.meta.dirname, "../../.project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs");
test("the map, with a hostile project label, passes real `archify validate` (skipped when Archify is not installed)", { skip: !existsSync(archify) }, () => {
  const root = project();
  try {
    const results = PAGES.map((entry, index) => entry.key === "starmap" ? pageResult(entry.key, { linked: true }) : index % 2 ? pageResult(entry.key, { reason: api.clean("<b>no</b> [x](javascript:y)") }) : pageResult(entry.key, { spec: {} }));
    api.writeReport(root, MAP_DRAFT, `${JSON.stringify(buildMap(results, api.clean("<script>x</script> `p`"), "2026-12-09T00:00:00.000Z"))}\n`);
    const result = spawnSync("node", [archify, "validate", "architecture", join(root, ".project/reports", MAP_DRAFT), "--json"], { encoding: "utf8", env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: "1" } });
    assert.equal(result.status, 0, String(result.stdout).slice(0, 1500));
    assert.equal(JSON.parse(String(result.stdout)).ok, true);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

// --- Track B: the dependency star map is linked, never drafted -----------------------------------------------------------------
const starMap = (root: string) => api.buildPages(root, api.gather(root, "simple"), "2026-12-09T00:00:00.000Z").find((item) => item.key === "starmap")!;
const OK_RECORD = JSON.stringify({ schemaVersion: 1, status: "ok", generatedAt: "2026-12-10T00:00:00.000Z", language: "ts", filesAnalyzed: 3, findings: 1 });

test("star map: linked only when its run is recorded ok and its page is a regular file; otherwise the reason is named", () => {
  const cases: Array<[Record<string, string>, string | null]> = [
    [{}, "Not prepared: run state-star-map.mts"],
    [{ ".project/reports/state-star-map.json": OK_RECORD }, "Star map page missing"],
    [{ ".project/reports/state-star-map.json": JSON.stringify({ status: "failed", reason: "extract/source-changed" }), ".project/reports/state-star-map.html": "<html></html>" }, "Not built: extract/source-changed"],
    [{ ".project/reports/state-star-map.json": JSON.stringify({ status: "failed", reason: "<b>x</b> ghp_abcdefghijklmnopqrstuv" }) }, "Not built: failed"],
    [{ ".project/reports/state-star-map.json": "not json" }, "Star map record unreadable"],
    [{ ".project/reports/state-star-map.json": "null" }, "Star map record unreadable"],
    [{ ".project/reports/state-star-map.json": "[1]" }, "Star map record unreadable"],
    [{ ".project/reports/state-star-map.json": OK_RECORD, ".project/reports/state-star-map.html": "<html></html>" }, null],
  ];
  for (const [files, reason] of cases) {
    const root = tempFixture(deps, { "VERSION": "9.9.9\n", ".project/status.md": STATUS_MD, ...files });
    try {
      const result = starMap(root);
      if (reason === null) assert.deepEqual([result.status, result.spec, result.reason], ["built", undefined, undefined]);
      else assert.deepEqual([result.status, result.reason], ["skipped", reason]);
    } finally { rmSync(root, { recursive: true, force: true }); }
  }
  // A page that is a link is not linked from the map.
  const root = tempFixture(deps, { "VERSION": "9.9.9\n", ".project/status.md": STATUS_MD, ".project/reports/state-star-map.json": OK_RECORD, "outside.html": "<html></html>" });
  try {
    deps.fs.symlinkSync(join(root, "outside.html"), join(root, ".project/reports/state-star-map.html"));
    assert.deepEqual([starMap(root).status, starMap(root).reason], ["skipped", "Star map page missing"]);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("--pages links a prepared star map from the map, writes no draft for it, and leaves its page untouched", () => {
  const root = tempFixture(deps, { "VERSION": "9.9.9\n", ".project/status.md": STATUS_MD, ".project/reports/state-star-map.json": OK_RECORD, ".project/reports/state-star-map.html": "<html>STAR</html>" });
  try {
    const run = capture();
    assert.equal(main(["--root", root, "--pages", "--now", "2026-12-10T00:00:00.000Z"], run.captured), 0, run.err.join(""));
    const lines = run.out.join("").trim().split("\n");
    assert.ok(lines.includes("linked .project/reports/state-star-map.html"), lines.join("\n"));
    const map = JSON.parse(String(readFileSync(join(root, ".project/reports", MAP_DRAFT)))) as { components: { label: string; drilldowns?: { href: string; diagram_type?: string }[] }[] };
    const node = map.components.find((component) => component.label === "Dependency star map")!;
    assert.deepEqual(node.drilldowns, [{ href: "state-star-map.html", label: "Open Dependency star map" }]);
    assert.equal(String(readFileSync(join(root, ".project/reports/state-star-map.html"))), "<html>STAR</html>");
    assert.equal(existsSync(join(root, ".project/reports/state-star-map.html.written-sha256")), false, "/state never claims the star map page");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

// --- S5: agent tool-call loop and incident runbook --------------------------------------------------------------------------
const REAL_RELATIONS = String(readFileSync(join(import.meta.dirname, "../workflow/relations.toon")));
const REAL_OVERVIEW = String(readFileSync(join(import.meta.dirname, "../workflow/overview.md")));
const SETTINGS = JSON.stringify({ permissions: { allow: ["Bash(ls)", "Read"], deny: ["Read(.env)"] }, hooks: { PreToolUse: [], Stop: [], "<bad name>": [] } });
const workflowProject = (extra: Record<string, string> = {}) => tempFixture(deps, {
  "VERSION": "9.9.9\n", ".project/status.md": STATUS_MD, "ai-framework/workflow/relations.toon": REAL_RELATIONS,
  "ai-framework/workflow/overview.md": REAL_OVERVIEW, ".claude/settings.json": SETTINGS, ...extra,
});
const built = (root: string, key: "agents" | "incident") => {
  const result = api.buildPages(root, api.gather(root, "simple"), "2026-12-09T00:00:00.000Z").find((item) => item.key === key)!;
  return result;
};
type Spec = { nodes: Record<string, unknown>[]; edges: Record<string, unknown>[]; lanes: { id: string }[]; mainPath?: string[] };

test("agent loop: phases in order, dispatched subagents per phase, permission counts and hook names only", () => {
  const root = workflowProject({ ".claude/settings.local.json": JSON.stringify({ permissions: { allow: ["SECRET-LOCAL"] } }) });
  const touched: string[] = [];
  const spy = { ...deps, fs: { ...deps.fs, readFileSync: (file: string, ...rest: unknown[]) => { touched.push(String(file)); return (deps.fs.readFileSync as (...args: unknown[]) => unknown)(file, ...rest); } } };
  try {
    const result = createFactsGather(spy as typeof deps).buildPages(root, api.gather(root, "simple"), "2026-12-09T00:00:00.000Z").find((item) => item.key === "agents")!;
    assert.equal(result.status, "built", result.reason);
    const spec = result.spec as unknown as Spec;
    const labels = spec.nodes.filter((node) => node.lane === "phases").map((node) => node.label);
    assert.deepEqual(labels, ["Shape", "Plan", "Build", "Audit", "Ship", "Cooldown"]);
    assert.deepEqual(spec.mainPath, ["ph1", "ph2", "ph3", "ph4", "ph5", "ph6"]);
    const audit = spec.nodes.find((node) => node.id === "ag4")!;
    assert.match(String(audit.label), /^7 subagents$/);
    assert.match(String(spec.nodes.find((node) => node.id === "ag1")!.label), /subagents$/, "critique's fan-out counts toward shape");
    assert.equal(spec.nodes.find((node) => node.id === "perm")!.sublabel, "2 allow, 0 ask, 1 deny");
    assert.equal(spec.nodes.find((node) => node.id === "hooks")!.label, "2 hook events", "a hook key that is not a plain event name is dropped");
    assert.doesNotMatch(JSON.stringify(spec), /Bash\(ls\)|Read\(\.env\)|SECRET-LOCAL/, "no permission strings");
    assert.equal(touched.some((file) => file.endsWith("settings.local.json")), false, "settings.local.json is never read");
    for (const node of spec.nodes) { assert.ok(String(node.label).length <= 22, String(node.label)); assert.ok(String(node.sublabel ?? "").length <= 30, String(node.sublabel)); }
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("agent loop is skipped with a reason when the workflow relations are missing, and settings faults are named", () => {
  const none = project();
  const broken = workflowProject({ ".claude/settings.json": "{ not json" });
  try {
    const skipped = built(none, "agents");
    assert.equal(skipped.status, "skipped");
    assert.equal(skipped.reason, "Workflow relations not readable");
    const spec = built(broken, "agents").spec as unknown as Spec;
    assert.equal(spec.nodes.find((node) => node.id === "perm")!.sublabel, "settings not valid JSON");
  } finally { rmSync(none, { recursive: true, force: true }); rmSync(broken, { recursive: true, force: true }); }
});

test("incident runbook: hotfix and bug-fix gates from the matrix, runbook docs by path, symlinked docs refused", () => {
  const root = workflowProject({ "RUNBOOK.md": "# secret steps\n", "docs/runbooks/incident-db.md": "x", "docs/notes.md": "x" });
  try {
    deps.fs.symlinkSync(join(root, "RUNBOOK.md"), join(root, "docs/oncall-link.md"));
    const result = built(root, "incident");
    assert.equal(result.status, "built", result.reason);
    const spec = result.spec as unknown as Spec;
    const hot = spec.nodes.filter((node) => node.lane === "hotfix").map((node) => `${node.label}: ${node.sublabel}`);
    assert.deepEqual(hot, ["/build start: gated + rollback", "/build end: gated", "/audit end: gated (residual risk)", "/ship-pitch: gated"]);
    assert.ok(spec.nodes.some((node) => node.lane === "bugfix"));
    const docs = spec.nodes.find((node) => node.id === "docs")!;
    assert.equal(docs.label, "2 runbook docs");
    assert.doesNotMatch(JSON.stringify(spec), /secret steps|oncall-link|notes\.md/, "docs are listed by path, never read; links and other files are not listed");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("incident runbook is skipped with a reason when the gate matrix is missing", () => {
  const root = workflowProject({ "ai-framework/workflow/overview.md": "# no matrix here\n" });
  try {
    const result = built(root, "incident");
    assert.equal(result.status, "skipped");
    assert.equal(result.reason, "Workflow gate matrix not found");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("agent loop and incident runbook pass real `archify validate` (skipped when Archify is not installed)", { skip: !existsSync(archify) }, () => {
  const root = workflowProject({ "RUNBOOK.md": "x" });
  try {
    for (const key of ["agents", "incident"] as const) {
      const result = built(root, key);
      api.writeReport(root, result.draft, `${JSON.stringify(result.spec)}\n`);
      const run = spawnSync("node", [archify, "validate", "workflow", join(root, ".project/reports", result.draft), "--json"], { encoding: "utf8", env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: "1" } });
      assert.equal(run.status, 0, String(run.stdout).slice(0, 1500));
    }
  } finally { rmSync(root, { recursive: true, force: true }); }
});
