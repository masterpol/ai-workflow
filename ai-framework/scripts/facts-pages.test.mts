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
    assert.equal(PAGE_DRAFTS[entry.draft], entry.page, entry.draft);
    assert.match(entry.page, SAME_FOLDER_HTML);
  }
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
    assert.ok(lines.every((line) => /^(wrote|skipped) /.test(line)));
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
    const results = PAGES.map((entry, index) => index % 2 ? pageResult(entry.key, { reason: api.clean("<b>no</b> [x](javascript:y)") }) : pageResult(entry.key, { spec: {} }));
    api.writeReport(root, MAP_DRAFT, `${JSON.stringify(buildMap(results, api.clean("<script>x</script> `p`"), "2026-12-09T00:00:00.000Z"))}\n`);
    const result = spawnSync("node", [archify, "validate", "architecture", join(root, ".project/reports", MAP_DRAFT), "--json"], { encoding: "utf8", env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: "1" } });
    assert.equal(result.status, 0, String(result.stdout).slice(0, 1500));
    assert.equal(JSON.parse(String(result.stdout)).ok, true);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
