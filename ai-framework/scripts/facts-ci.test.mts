import assert from "node:assert/strict";
import { test } from "node:test";
import { createTestDeps, spawnSync, tempFixture } from "./runtime/test-helpers.mts";
import { createFactsGather } from "./facts-gather.mts";
import { CI_LIMITS, deliveryPage, deliveryWorkflow, jobDepths, parseWorkflow } from "./facts-ci.mts";

const deps = createTestDeps();
const { existsSync, rmSync } = deps.fs;
const { join } = deps.path;
const api = createFactsGather(deps);
const secretName = ["ghp", "_abcdefghijklmnopqrstuvwxyz0123456789"].join("");

const PIPELINE = `name: CI and deploy
on:
  push:
    branches: [main]
  pull_request:
  workflow_dispatch:
env:
  TOKEN: \${{ secrets.DEPLOY_TOKEN }}
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - run: echo very-secret-run-text
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [20, 22]
  build:
    needs: [lint, test]
    runs-on: ubuntu-latest
  deploy-staging:
    name: Deploy staging
    needs: build
    environment: staging
  deploy-prod:
    needs:
      - deploy-staging
    environment:
      name: production
      url: https://example.com
    uses: ./.github/workflows/deploy.yml
    with:
      secret: hunter2
`;

test("parseWorkflow reads triggers, jobs, needs in flow and block form, environments and run-time expansion", () => {
  const workflow = parseWorkflow(".github/workflows/ci.yml", PIPELINE);
  assert.equal(workflow.name, "CI and deploy");
  assert.deepEqual(workflow.triggers, ["push", "pull_request", "workflow_dispatch"]);
  assert.deepEqual(workflow.jobs.map((job) => job.id), ["lint", "test", "build", "deploy-staging", "deploy-prod"]);
  const byId = Object.fromEntries(workflow.jobs.map((job) => [job.id, job]));
  assert.deepEqual(byId.build.needs, ["lint", "test"]);
  assert.deepEqual(byId["deploy-prod"].needs, ["deploy-staging"]);
  assert.equal(byId["deploy-staging"].environment, "staging");
  assert.equal(byId["deploy-prod"].environment, "production");
  assert.equal(byId.test.expands, true, "matrix");
  assert.equal(byId["deploy-prod"].expands, true, "reusable workflow");
  assert.equal(byId.lint.expands, false);
  assert.equal(workflow.notUnderstood, 0);
  assert.deepEqual(Object.fromEntries(jobDepths(workflow)), { lint: 0, test: 0, build: 1, "deploy-staging": 2, "deploy-prod": 3 });
  assert.doesNotMatch(JSON.stringify(workflow), /very-secret-run-text|hunter2|DEPLOY_TOKEN|example\.com/, "values of run, with, env and url are never kept");
});

test("parseWorkflow handles `on` as a list, a single job, and counts anchors, aliases and merge keys as not understood", () => {
  const single = parseWorkflow("a.yml", "on: [push, pull_request]\njobs:\n  only:\n    runs-on: x\n");
  assert.deepEqual(single.triggers, ["push", "pull_request"]);
  assert.deepEqual(single.jobs.map((job) => job.id), ["only"]);
  const anchored = parseWorkflow("b.yml", "on: push\ndefaults: &d\n  x: 1\njobs:\n  a:\n    <<: *d\n    needs: *list\n  b:\n    needs: [a]\n");
  assert.ok(anchored.notUnderstood >= 3, String(anchored.notUnderstood));
  assert.deepEqual(anchored.jobs.find((job) => job.id === "b")?.needs, ["a"]);
});

test("parseWorkflow stops at the job budget and a needs cycle does not hang", () => {
  const many = `on: push\njobs:\n${Array.from({ length: CI_LIMITS.jobs + 5 }, (_, index) => `  j${index}:\n    runs-on: x\n`).join("")}`;
  const parsed = parseWorkflow("many.yml", many);
  assert.equal(parsed.jobs.length, CI_LIMITS.jobs);
  assert.equal(parsed.notUnderstood, 5);
  const cycle = parseWorkflow("c.yml", "on: push\njobs:\n  a:\n    needs: b\n  b:\n    needs: a\n");
  assert.equal(jobDepths(cycle).size, 2);
});

test("deliveryPage prefers a workflow that deploys, stacks parallel jobs in lanes and redacts credential-shaped names", () => {
  const facts = { workflows: [parseWorkflow("lint.yml", "on: push\njobs:\n  a:\n    x: 1\n  b:\n    x: 1\n  c:\n    x: 1\n"), parseWorkflow("ci.yml", PIPELINE.replace("lint:", `${secretName}:`).replace("[lint, test]", `[${secretName}, test]`))], filesSkipped: 0, truncated: false };
  assert.equal(deliveryWorkflow(facts)?.file, "ci.yml");
  const page = deliveryPage(facts, api.clean);
  assert.ok("spec" in page);
  const spec = page.spec as { nodes: Record<string, unknown>[]; edges: Record<string, unknown>[]; lanes: unknown[]; meta: { subtitle: string } };
  assert.equal(spec.nodes[0].sublabel, "push, pull-request, workflow-…", "underscores become inert, then cut to fit");
  assert.deepEqual(spec.lanes, [{ id: "l1", label: "Main path" }, { id: "l2", label: "Parallel 1" }]);
  assert.doesNotMatch(JSON.stringify(spec), new RegExp(secretName));
  assert.ok(spec.nodes.some((node) => node.tag === "production"));
  assert.match(spec.meta.subtitle, /5 jobs\. 1 other workflow file/);
  assert.ok(spec.edges.every((edge) => spec.nodes.some((node) => node.id === edge.from) && spec.nodes.some((node) => node.id === edge.to)));
  assert.deepEqual(deliveryPage({ workflows: [], filesSkipped: 0, truncated: false }, api.clean), { reason: "No CI workflows found" });
});

test("the delivery page is read from .github/workflows, skips links and passes real `archify validate`", () => {
  const archify = join(import.meta.dirname, "../../.project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs");
  const root = tempFixture(deps, { "VERSION": "1\n", ".github/workflows/ci.yml": PIPELINE, "elsewhere.yml": "on: push\njobs:\n  evil:\n    x: 1\n" });
  try {
    deps.fs.symlinkSync(join(root, "elsewhere.yml"), join(root, ".github/workflows/linked.yml"));
    const result = api.buildPages(root, api.gather(root, "simple"), "2026-12-09T00:00:00.000Z").find((item) => item.key === "delivery")!;
    assert.equal(result.status, "built", result.reason);
    assert.doesNotMatch(JSON.stringify(result.spec), /evil/);
    assert.match(String((result.spec as { meta: { subtitle: string } }).meta.subtitle), /1 file\(s\) not read/);
    if (!existsSync(archify)) return;
    api.writeReport(root, result.draft, `${JSON.stringify(result.spec)}\n`);
    const run = spawnSync("node", [archify, "validate", "workflow", join(root, ".project/reports", result.draft), "--json"], { encoding: "utf8", env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: "1" } });
    assert.equal(run.status, 0, String(run.stdout).slice(0, 1500));
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("audit: an inline environment is kept only as a plain name; flow mappings and expressions are counted, never copied", () => {
  const text = "on: push\njobs:\n  a:\n    environment: {name: production, url: https://app.example.com/x}\n  b:\n    environment: ${{ vars.TARGET }}\n  c:\n    environment:\n      name: ${{ inputs.env }}\n  d:\n    environment: staging\n";
  const workflow = parseWorkflow("w.yml", text);
  assert.deepEqual(workflow.jobs.map((job) => job.environment ?? null), [null, null, null, "staging"]);
  assert.equal(workflow.notUnderstood, 3);
  const page = deliveryPage({ workflows: [workflow], filesSkipped: 0, truncated: false }, api.clean);
  assert.doesNotMatch(JSON.stringify(page), /example|url|vars\.|inputs\./);
});

test("audit: needs and on lists at the key's own indent are read; duplicate job ids and a flow `jobs:` are counted", () => {
  const text = "on:\n- push\n- pull_request\njobs:\n  build:\n    x: 1\n  test:\n    needs:\n    - build\n  build:\n    x: 2\n";
  const workflow = parseWorkflow("w.yml", text);
  assert.deepEqual(workflow.triggers, ["push", "pull_request"]);
  assert.deepEqual(workflow.jobs.map((job) => [job.id, job.needs]), [["build", []], ["test", ["build"]]]);
  assert.equal(workflow.notUnderstood, 1, "the duplicate `build` key");
  assert.equal(parseWorkflow("w.yml", "on: push\njobs: {a: {}}\n").notUnderstood, 1);
  const page = deliveryPage({ workflows: [workflow], filesSkipped: 0, truncated: false }, api.clean) as { spec: { nodes: { id: string }[] } };
  const ids = page.spec.nodes.map((node) => node.id);
  assert.equal(new Set(ids).size, ids.length, "node ids are unique");
});
