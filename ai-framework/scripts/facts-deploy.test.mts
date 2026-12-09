import assert from "node:assert/strict";
import { test } from "node:test";
import { createTestDeps, spawnSync, tempFixture } from "./runtime/test-helpers.mts";
import { createFactsGather } from "./facts-gather.mts";
import { deployPage, imageName, parseCompose, parseManifests, renderServices } from "./facts-deploy.mts";

const deps = createTestDeps();
const { existsSync, rmSync } = deps.fs;
const { join } = deps.path;
const api = createFactsGather(deps);
const archify = join(import.meta.dirname, "../../.project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs");
const secretName = ["ghp", "_abcdefghijklmnopqrstuvwxyz0123456789"].join("");

const COMPOSE = `services:
  web:
    build: .
    environment:
      DATABASE_URL: postgres://user:hunter2@db/app
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
  worker:
    image: ghcr.io/acme/worker:1.2@sha256:abc
    depends_on: [db, missing]
  db:
    image: postgres:16-alpine
  cache:
    image: "redis:7"
volumes:
  data: {}
`;
const page = (root: string) => api.buildPages(root, api.gather(root, "simple"), "2026-12-09T00:00:00.000Z").find((item) => item.key === "deploy")!;
type Spec = { components: Record<string, unknown>[]; connections: Record<string, unknown>[]; boundaries: { label: string; wraps: string[] }[]; meta: { subtitle: string } };

test("imageName keeps the last path segment and drops the registry, tag and digest", () => {
  assert.equal(imageName("ghcr.io/acme/worker:1.2@sha256:abc"), "worker");
  assert.equal(imageName("postgres:16"), "postgres");
  assert.equal(imageName("${IMAGE}"), "");
});

test("parseCompose reads services, images and depends_on in mapping and list form, never values", () => {
  const parsed = parseCompose(COMPOSE);
  assert.deepEqual(parsed.services.map((service) => [service.name, service.kind, service.dependsOn, service.stateful]), [
    ["web", "built here", ["db", "cache"], false],
    ["worker", "image worker", ["db"], false],
    ["db", "image postgres", [], true],
    ["cache", "image redis", [], true],
  ]);
  assert.doesNotMatch(JSON.stringify(parsed), /hunter2|DATABASE_URL|ghcr|condition|service_healthy/);
  const anchored = parseCompose("x-base: &base\n  image: a\nservices:\n  a:\n    <<: *base\n");
  assert.ok(anchored.notUnderstood >= 2);
});

test("parseManifests reads kind and metadata.name per document and counts templated documents", () => {
  const parsed = parseManifests("apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: api\n  labels:\n    name: wrong\n---\nkind: Service\nmetadata:\n  name: '{{ .Values.name }}'\n---\nkind: StatefulSet\nmetadata:\n  name: pg\n");
  assert.deepEqual(parsed.objects, [{ kind: "Deployment", name: "api" }, { kind: "StatefulSet", name: "pg" }]);
  assert.equal(parsed.notUnderstood, 1);
});

test("no deploy evidence gives no page and the reason the map shows", () => {
  const root = tempFixture(deps, { "VERSION": "1\n", "README.md": "x" });
  try {
    const result = page(root);
    assert.equal(result.status, "skipped");
    assert.equal(result.reason, "No deployments found");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("compose, Fly.io and Vercel together, plus CI environments, group by platform with owners never guessed", () => {
  const root = tempFixture(deps, {
    "VERSION": "1\n", "compose.yaml": COMPOSE, "fly.toml": `app = "acme-api"\nprimary_region = "iad"\n[env]\nSECRET = "${secretName}"\n`, "vercel.json": "{}",
    ".github/workflows/deploy.yml": "on: push\njobs:\n  ship:\n    environment: production\n",
    "k8s/app.yaml": "kind: Deployment\nmetadata:\n  name: api\n", "outside/k8s.yaml": "kind: Deployment\nmetadata:\n  name: evil\n",
  });
  try {
    deps.fs.symlinkSync(join(root, "outside"), join(root, "deploy"));
    const result = page(root);
    assert.equal(result.status, "built", result.reason);
    const spec = result.spec as unknown as Spec;
    assert.deepEqual(spec.boundaries.map((boundary) => boundary.label), [
      "Docker Compose (compose.yaml), owner not recorded", "Fly.io iad, owner not recorded", "Vercel, owner not recorded",
      "Kubernetes, owner not recorded", "CI deploy environments, owner not recorded",
    ]);
    assert.equal(spec.connections.length, 3, "web→db, web→cache, worker→db; the missing service is dropped");
    assert.ok(spec.components.some((component) => component.label === "acme-api"));
    assert.ok(spec.components.some((component) => component.label === "production"));
    assert.ok(spec.components.filter((component) => component.type === "database").length === 2);
    assert.doesNotMatch(JSON.stringify(spec), new RegExp(`${secretName}|hunter2|evil`));
    if (!existsSync(archify)) return;
    api.writeReport(root, result.draft, `${JSON.stringify(spec)}\n`);
    const run = spawnSync("node", [archify, "validate", "architecture", join(root, ".project/reports", result.draft), "--json"], { encoding: "utf8", env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: "1" } });
    assert.equal(run.status, 0, String(run.stdout).slice(0, 2000));
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("templated Helm values and a draw budget make the page say at least", () => {
  const many = `services:\n${Array.from({ length: 30 }, (_, index) => `  s${index}:\n    image: app\n`).join("")}`;
  const root = tempFixture(deps, { "VERSION": "1\n", "docker-compose.yml": many, "k8s/t.yaml": "kind: Deployment\nmetadata:\n  name: {{ .Values.x }}\n", "charts/api/Chart.yaml": "name: api\n" });
  try {
    const spec = page(root).spec as unknown as Spec;
    assert.match(spec.meta.subtitle, /at least: 1 item\(s\) not understood, 7 not drawn/);
    assert.ok(spec.components.length <= 24);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("deployPage keeps labels inside Archify's limits for a hostile service name", () => {
  const facts = { platforms: [{ label: "<b>x</b>", evidence: "compose.yaml", services: [{ name: "a".repeat(60), kind: "[k](javascript:x)", dependsOn: [], stateful: false }] }], notUnderstood: 0, filesSkipped: 0, truncated: false };
  const result = deployPage(facts, api.clean);
  assert.ok("spec" in result);
  const spec = result.spec as unknown as Spec;
  assert.ok(String(spec.components[0].label).length <= 22);
  assert.doesNotMatch(JSON.stringify(spec), /<b>|\]\(javascript/);
});

test("audit: render.yaml names come only from services items, line by line, in bounded time", () => {
  const blueprint = "services:\n  - type: web\n    name: web\n    envVars:\n      - key: X\n        name: not-a-service\n  - name: worker\n    type: worker\ndatabases:\n  - name: prod-db\n";
  assert.deepEqual(renderServices(blueprint), { names: ["web", "worker"], notUnderstood: 0 });
  assert.equal(renderServices("services: {web: {}}\n").notUnderstood, 1);
  const started = Date.now();
  renderServices(`services:\n${"\n".repeat(200000)}  - name: late\n`);
  assert.ok(Date.now() - started < 2000, "a long blank run stays linear");
});

test("audit: repeated names keep unique node ids; flow compose and duplicate depends_on are bounded; a linked Dockerfile is not a platform", () => {
  assert.deepEqual(parseCompose("services: {web: {image: nginx}}\n"), { services: [], notUnderstood: 1 });
  const compose = parseCompose("services:\n  web:\n    depends_on: [db, db, db]\n  db:\n    image: postgres\n");
  assert.deepEqual(compose.services[0].dependsOn, ["db"]);
  const facts = { platforms: [{ label: "Kubernetes", evidence: "k8s/", services: [
    { name: "web", kind: "Deployment", dependsOn: [], stateful: false }, { name: "web", kind: "Service", dependsOn: [], stateful: false }, { name: "api", kind: "Deployment", dependsOn: [], stateful: false },
  ] }], notUnderstood: 0, filesSkipped: 0, truncated: false };
  const result = deployPage(facts as Parameters<typeof deployPage>[0], api.clean) as { spec: { components: { id: string }[] } };
  const ids = result.spec.components.map((component) => component.id);
  assert.equal(new Set(ids).size, 3);
  const root = tempFixture(deps, { "VERSION": "1\n", "elsewhere": "FROM x\n" });
  try {
    deps.fs.symlinkSync(join(root, "elsewhere"), join(root, "Dockerfile"));
    assert.equal(page(root).status, "skipped");
  } finally { rmSync(root, { recursive: true, force: true }); }
});
