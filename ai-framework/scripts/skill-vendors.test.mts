import { NODE_FLAGS } from "./runtime/entry.mts";
const RUNTIME_FLAGS = process.versions.bun ? [] : NODE_FLAGS;
import assert from "node:assert/strict";
import { createTestDeps, urlPath, copyTree, execFileSync, spawnSync, moduleRequire } from "./runtime/test-helpers.mts";
const testDeps = createTestDeps();
const fs = testDeps.fs;
const os = testDeps.os;
const path = testDeps.path;
import test from "node:test";
import type { TestContext } from "node:test";

import type { RuntimeDeps } from "./runtime/types.mts";
import { createNodeDeps } from "./runtime/node.mts";
import { loadConfig } from "./runtime/config.mts";
import { isBundleSetup } from "./entry-import.mts";
import { main, discoverVendors as discoverWithDeps, missingSkillIgnoreRules, skillIgnoreRules, vendorsFromConfig } from "./skill-vendors.mts";

// The old CommonJS call forms are kept on purpose: these suites go through the direct TypeScript commands, as every unmigrated caller does.
const require = moduleRequire(import.meta.url);
const __dirname = path.dirname(urlPath(import.meta.url));
interface Vendor { id: string; project: string }
interface Report { managed: Set<string>; results: { status: string; name: string; detail: string }[] }
interface MirrorReport { created: string[]; differs: string[]; current: number; applied: boolean }
interface RegistryEntry { adapters: Record<string, string>; packagePath: string }
interface RunOptions { root: string; repo: string; skill: string; scope: string; phases: string | undefined; apply: boolean; action?: string }
const { run } = require("./add-skill.mts") as { run(options: RunOptions): { vendors: string[] } };
const { discoverVendors, externalSkillReport, cursorMirrors } = require("./skill-vendors.mts") as {
  discoverVendors(root: string): Vendor[];
  externalSkillReport(root: string): Report;
  cursorMirrors(root: string, options?: { apply?: boolean }): MirrorReport;
};
const { context, readRegistry } = require("./skill-registry.mts") as {
  context(root: string, scope: string): unknown;
  readRegistry(ctx: unknown): { registry: { skills: Record<string, RegistryEntry> } };
};

const ID = "example/repository/sample";
const BUNDLE = path.resolve(__dirname, "../..");

function write(root: string, name: string, value: string): void {
  const file = path.join(root, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, value);
}
function read(root: string, name: string): string { return fs.readFileSync(path.join(root, name), "utf8"); }
function git(root: string, ...args: string[]): string {
  return execFileSync("git", ["-c", "core.hooksPath=/dev/null", "-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, GIT_AUTHOR_NAME: "Fixture", GIT_AUTHOR_EMAIL: "fixture@example.test", GIT_COMMITTER_NAME: "Fixture", GIT_COMMITTER_EMAIL: "fixture@example.test" } }).trim();
}
function sourceRepo(directory: string): string {
  const repo = path.join(directory, "repo");
  fs.mkdirSync(repo);
  git(repo, "init", "-b", "main");
  // Upstream authors do not declare this workflow's capability profile; the doctor must not require one.
  write(repo, "skills/sample/SKILL.md", "---\nname: sample\ndescription: Sample useful skill\n---\nRead [guide](references/guide.md).\n");
  write(repo, "skills/sample/references/guide.md", "Never drop units.\n");
  git(repo, "add", ".");
  git(repo, "commit", "-m", "Fixture");
  return repo;
}
function fixture(t: TestContext, vendors: string[] = [".claude", ".opencode", ".codex", ".cursor"]) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "skill-vendors-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const root = path.join(directory, "project");
  fs.mkdirSync(root);
  for (const item of vendors) fs.mkdirSync(path.join(root, item));
  const repo = sourceRepo(directory);
  return { directory, root, repo, options: { root, repo, skill: ID, scope: "project", phases: "build,audit", apply: true } };
}
const statusOf = (report: Report, name: string): string[] => report.results.filter((result) => result.name === name).map((result) => result.status).sort();

test("skill ignore rules deduplicate and sort recorded project wrapper directories", () => {
  const entries: { scope: string; adapters: Record<string, string>; enabled: boolean }[] = [
    { scope: "global", adapters: { codex: ".codex/skills/global/SKILL.md" }, enabled: true },
    { scope: "project", adapters: { cursor: ".cursor/skills/sample/SKILL.md", claude: ".claude/skills/sample/SKILL.md" }, enabled: false },
    { scope: "project", adapters: { mirror: ".claude/skills/sample/SKILL.md", codex: ".agents/skills/sample/SKILL.md" }, enabled: true },
  ];
  const expected = [".project/skills/packages/", ".agents/skills/sample/", ".claude/skills/sample/", ".cursor/skills/sample/"];
  assert.deepEqual(skillIgnoreRules(entries), expected);
  assert.deepEqual(skillIgnoreRules([...entries].reverse()), expected);
  assert.deepEqual(skillIgnoreRules(entries.slice(0, 1)), [".project/skills/packages/"]);
});

test("skill ignore coverage accepts normalized literal paths and their parents", () => {
  const required = [".project/skills/packages/", ".agents/skills/sample/", ".claude/skills/sample/", ".cursor/skills/sample/"];
  // CR and unescaped trailing spaces are stripped, as Git does; a leading slash anchors the same path.
  const ignore = " \r\n# .cursor/skills/sample/\r\n/.project/skills/  \r\n.agents/skills/sample  \r\n/.claude/skills/sample/\r\n.cursor/skills/samples/\n";
  assert.deepEqual(missingSkillIgnoreRules(ignore, required), [".cursor/skills/sample/"]);
  // Leading whitespace, a trailing tab and an escaped trailing space are part of Git's pattern: no coverage.
  assert.deepEqual(missingSkillIgnoreRules(" .project/skills/packages/\n.agents/skills/sample/\t\n.claude/skills/sample/\\ \n", required), required);
  assert.deepEqual(missingSkillIgnoreRules(".project/skills\n", required), required.slice(1));
});

test("skill ignore coverage skips globs and negations", () => {
  const required = [".project/skills/packages/", ".agents/skills/sample/", ".claude/skills/sample/"];
  const ignore = "**/packages/\n.agents/skills/sampl?/\n.claude/skills/[s]ample/\n!.claude/skills/sample/\n";
  assert.deepEqual(missingSkillIgnoreRules(ignore, required), required);
  assert.deepEqual(missingSkillIgnoreRules(`${ignore}.claude/skills/\n`, required), required.slice(0, 2));
});

test("every bundled vendor entry point exposes add-skill from one canonical playbook", () => {
  const canonical = read(BUNDLE, ".claude/skills/add-skill/SKILL.md");
  const description = canonical.match(/^description: (.+)$/m)![1];
  assert.match(canonical, /Recommended capability profile:\*\* `standard`/);
  for (const mirror of [".agents/skills/add-skill/SKILL.md", ".opencode/commands/add-skill.md"]) {
    const text = read(BUNDLE, mirror);
    assert.equal(text.match(/^description: (.+)$/m)![1], description, mirror);
    assert.match(text, /Load `\.claude\/skills\/add-skill\/SKILL\.md` and follow it exactly/);
  }
  // This project's OpenCode route is configured separately from Claude/Codex.
  // Keep the adapter aligned with its documented standard profile, never an upstream account's model.
  const standard = read(BUNDLE, "ai-framework/integrations/harnesses.md").split("\n")
    .find((line) => line.startsWith("| `standard`"));
  assert.ok(standard, "the project documents its standard capability route");
  const documented = standard.split("|")[4]?.match(/`([^`]+)`/)?.[1];
  assert.ok(documented, "the OpenCode column names the configured standard model");
  const configured = read(BUNDLE, ".opencode/commands/add-skill.md").match(/^model: (.+)$/m)?.[1];
  assert.equal(configured, documented, "add-skill follows the project's documented OpenCode standard route");
  assert.match(read(BUNDLE, ".agents/skills/add-skill/SKILL.md"), /^name: add-skill$/m);
  for (const command of canonical.match(/node ai-framework\/scripts\/[a-z-]+\.mts/g)!) assert.ok(fs.existsSync(path.join(BUNDLE, command.split(" ")[1])), command);
});

test("an installed skill resolves to the same content and resources for every project vendor", (t: TestContext) => {
  const { root, options } = fixture(t);
  write(root, ".project/skills/vendors.json", JSON.stringify({ schemaVersion: 1, vendors: [{ id: "extra", detect: [".extra"], project: ".extra/skills", global: null }] }));
  const result = run(options);
  const vendors = discoverVendors(root);
  assert.deepEqual(result.vendors.sort(), vendors.map((vendor) => vendor.id).sort());
  const entry = readRegistry(context(root, "project")).registry.skills[ID];
  for (const vendor of vendors) {
    const target = entry.adapters[vendor.id];
    assert.equal(target, `${vendor.project}/sample/SKILL.md`);
    const wrapper = read(root, target);
    assert.match(wrapper, /^---\nname: sample\ndescription: "Sample useful skill"\n---/);
    assert.match(wrapper, /Use only in these workflow phases: build, audit\./);
    const link = wrapper.match(/\[the installed skill\]\(([^)]+)\)/)![1];
    const source = path.resolve(root, path.dirname(target), link);
    assert.equal(fs.realpathSync(source), fs.realpathSync(path.join(root, entry.packagePath, "SKILL.md")));
    const resource = fs.readFileSync(source, "utf8").match(/\]\(([^)]+)\)/)![1];
    assert.match(fs.readFileSync(path.join(path.dirname(source), resource), "utf8"), /Never drop units/);
  }
  const report = externalSkillReport(root);
  assert.ok(report.managed.has("sample"));
  assert.deepEqual(statusOf(report, `Skill ${ID}`), ["pass"]);
});

test("declared vendor overrides stay traceable and drift from them fails coverage", (t: TestContext) => {
  const { root, options } = fixture(t);
  const config = ".project/skills/vendors.json";
  write(root, config, JSON.stringify({ schemaVersion: 1, vendors: [{ id: "cursor", detect: [".cursor"], project: ".cursor/team-skills", global: ".cursor/skills" }] }));
  run(options);
  const entry = readRegistry(context(root, "project")).registry.skills[ID];
  assert.equal(entry.adapters.cursor, ".cursor/team-skills/sample/SKILL.md");
  assert.deepEqual(statusOf(externalSkillReport(root), `Skill ${ID}`), ["pass"]);
  fs.unlinkSync(path.join(root, config));
  const drift = externalSkillReport(root).results.find((item) => item.name === `Skill ${ID}`)!;
  assert.equal(drift.status, "fail");
  assert.match(drift.detail, /cursor adapter \.cursor\/team-skills\/sample\/SKILL\.md differs from descriptor path \.cursor\/skills\/sample\/SKILL\.md/);
});

test("inconsistent phases, disabled state and local edits are reported per wrapper", (t: TestContext) => {
  const { root, options } = fixture(t);
  run(options);
  const wrapper = path.join(root, ".agents/skills/sample/SKILL.md");
  fs.writeFileSync(wrapper, fs.readFileSync(wrapper, "utf8").replace("build, audit", "shape"));
  let report = externalSkillReport(root);
  assert.deepEqual(statusOf(report, `Skill ${ID}`), ["fail", "warn"]);
  assert.match(report.results.find((item) => item.status === "fail")!.detail, /\.agents\/skills\/sample\/SKILL\.md phases differ from registry/);
  assert.match(report.results.find((item) => item.status === "warn")!.detail, /locally modified owned file\(s\): \.agents\/skills\/sample\/SKILL\.md/);
  fs.writeFileSync(wrapper, fs.readFileSync(wrapper, "utf8").replace("shape", "build, audit"));
  run({ ...options, action: "disable" });
  report = externalSkillReport(root);
  assert.deepEqual(statusOf(report, `Skill ${ID}`), ["pass"]);
  assert.match(report.results[0].detail, /^disabled for/);
  fs.rmSync(path.join(root, ".claude/skills/sample/SKILL.md"));
  assert.match(externalSkillReport(root).results[0].detail, /missing owned file \.claude\/skills\/sample\/SKILL\.md/);
});

test("new or unknown vendors after installation are explicit coverage failures until updated", (t: TestContext) => {
  const { root, options } = fixture(t, [".claude", ".codex"]);
  run(options);
  assert.deepEqual(statusOf(externalSkillReport(root), `Skill ${ID}`), ["pass"]);
  fs.mkdirSync(path.join(root, ".cursor"));
  assert.match(externalSkillReport(root).results.find((item) => item.name === `Skill ${ID}`)!.detail, /not activated for cursor; run add-skill update/);
  run({ ...options, action: "update", phases: undefined });
  assert.deepEqual(statusOf(externalSkillReport(root), `Skill ${ID}`), ["pass"]);
  assert.ok(fs.existsSync(path.join(root, ".cursor/skills/sample/SKILL.md")));
  fs.mkdirSync(path.join(root, ".newtool/skills"), { recursive: true });
  const unknown = externalSkillReport(root).results.find((item) => item.name === "Skill vendors")!;
  assert.equal(unknown.status, "fail");
  assert.match(unknown.detail, /Unregistered project vendor: \.newtool/);
});

test("reports invalid registries and pending transactions without throwing", (t: TestContext) => {
  const { root, options } = fixture(t);
  assert.deepEqual(externalSkillReport(root), { managed: new Set(), results: [] });
  run(options);
  write(root, ".project/skills/transaction.json", "{}");
  assert.equal(statusOf(externalSkillReport(root), ".project/skills")[0], "fail");
  fs.rmSync(path.join(root, ".project/skills/transaction.json"));
  write(root, ".project/skills/registry.json", JSON.stringify({ schemaVersion: 9, skills: {} }));
  const report = externalSkillReport(root);
  assert.deepEqual(statusOf(report, ".project/skills/registry.json"), ["fail"]);
  assert.throws(() => cursorMirrors(root), /Resolve \.project\/skills\/registry\.json before mirroring/);
});

test("Cursor mirrors are rerunnable, skip managed skills and preserve customized files", (t: TestContext) => {
  const { root, options } = fixture(t);
  write(root, ".claude/skills/demo/SKILL.md", "---\nname: demo\ndescription: Demo\n---\nSee [notes](references/notes.md).\n");
  write(root, ".claude/skills/demo/references/notes.md", "notes\n");
  write(root, ".claude/agents/reviewer.md", "---\nname: reviewer\n---\nReview.\n");
  write(root, ".claude/agents/README.txt", "not an agent\n");
  write(root, ".cursor/skills/shape/SKILL.md", "custom\n");
  write(root, ".claude/skills/shape/SKILL.md", "canonical\n");
  run(options);
  const cursorWrapper = read(root, ".cursor/skills/sample/SKILL.md");
  const preview = cursorMirrors(root);
  assert.deepEqual(preview.created, [".cursor/agents/reviewer.md", ".cursor/skills/demo/SKILL.md", ".cursor/skills/demo/references/notes.md"]);
  assert.deepEqual(preview.differs, [".cursor/skills/shape/SKILL.md"]);
  assert.equal(fs.existsSync(path.join(root, ".cursor/skills/demo")), false);
  const applied = cursorMirrors(root, { apply: true });
  assert.deepEqual(applied.created, preview.created);
  assert.equal(read(root, ".cursor/skills/demo/references/notes.md"), "notes\n");
  assert.equal(read(root, ".cursor/skills/shape/SKILL.md"), "custom\n");
  assert.equal(read(root, ".cursor/skills/sample/SKILL.md"), cursorWrapper);
  const again = cursorMirrors(root, { apply: true });
  assert.deepEqual([again.created, again.differs, again.current], [[], [".cursor/skills/shape/SKILL.md"], 3]);
  assert.deepEqual(statusOf(externalSkillReport(root), `Skill ${ID}`), ["pass"]);
  write(root, ".claude/skills/linked/SKILL.md", "x\n");
  fs.symlinkSync(path.join(root, ".claude/agents/reviewer.md"), path.join(root, ".claude/skills/linked/extra.md"));
  assert.throws(() => cursorMirrors(root), /Symlink in canonical source/);
});

test("cursor-mirrors CLI previews, applies and rejects unknown options", (t: TestContext) => {
  const { root } = fixture(t);
  write(root, ".claude/skills/demo/SKILL.md", "demo\n");
  const script = path.join(__dirname, "skill-vendors.mts");
  const preview = JSON.parse(execFileSync(process.execPath, [...RUNTIME_FLAGS, script, "cursor-mirrors", "--root", root], { encoding: "utf8" })) as MirrorReport;
  assert.deepEqual([preview.created, preview.applied], [[".cursor/skills/demo/SKILL.md"], false]);
  execFileSync(process.execPath, [...RUNTIME_FLAGS, script, "cursor-mirrors", "--root", root, "--apply"]);
  assert.equal(read(root, ".cursor/skills/demo/SKILL.md"), "demo\n");
  const bad = spawnSync(process.execPath, [...RUNTIME_FLAGS, script, "cursor-mirrors", "--force"], { encoding: "utf8" });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /Unknown option: --force/);
});

test("workflow doctor and setup validator accept a registry-managed skill in a real bundle copy", (t: TestContext) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "skill-bundle-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const root = path.join(directory, "project");
  const skip = new Set([".git", "node_modules", "metrics", ".DS_Store", "credentials.json", "settings.local.json", "ai-workflow.toon"]);
  copyTree(testDeps, BUNDLE, root, (source) => !skip.has(path.basename(source)) && !path.basename(source).startsWith(".env"));
  // Keep the shipped routes in the source bundle and honor valid routing overrides in installed projects.
  const example = fs.readFileSync(path.join(root, "ai-framework/templates/ai-workflow.example.toon"));
  const setupFile = path.join(BUNDLE, "SETUP.md");
  const sourceBundle = fs.existsSync(setupFile) && isBundleSetup(fs.readFileSync(setupFile));
  const config = sourceBundle ? undefined : loadConfig(BUNDLE, testDeps);
  const projectRouting = config && !("status" in config) && config.problems.length === 0 && config.model.doctor.modelRouting === "project";
  fs.writeFileSync(path.join(root, "ai-workflow.toon"), projectRouting ? example.replace("modelRouting: bundle", "modelRouting: project") : example);
  // Keep .project/skills (registry + packages) together with the wrapper files it owns: excluding
  // it would leave an installed skill's wrappers orphaned, which the doctor rightly rejects — a
  // failure that only appears once a skill is actually installed in the repo running this test.
  run({ root, repo: sourceRepo(directory), skill: ID, scope: "project", phases: "manual", apply: true });
  // Pin this fixture to its actual host; the restricted PATH contains only that executable.
  const env = { ...process.env, PATH: path.dirname(process.execPath), NO_COLOR: "1", AI_WORKFLOW_RUNNER: process.versions.bun ? "bun" : "node" };
  const doctor = spawnSync(process.execPath, [...RUNTIME_FLAGS, "ai-framework/scripts/workflow-doctor.mts", "--json"], { cwd: root, encoding: "utf8", env });
  const report = JSON.parse(doctor.stdout) as Report;
  assert.deepEqual(report.results.filter((item) => item.status === "fail"), []);
  assert.equal(doctor.status, 0);
  assert.equal(report.results.find((item) => item.name === `Skill ${ID}`)!.status, "pass");
  assert.equal(report.results.some((item) => item.name.startsWith(".agents/skills/sample") || item.name.startsWith(".opencode/commands/sample")), false);
  const validator = spawnSync(process.execPath, [...RUNTIME_FLAGS, "ai-framework/scripts/setup-validator.mts", "--json"], { cwd: root, encoding: "utf8", env });
  const setup = JSON.parse(validator.stdout) as Report;
  assert.deepEqual(setup.results.filter((item) => item.status === "fail"), []);
  assert.equal(setup.results.some((item) => item.name === ".cursor/skills/sample/SKILL.md"), false);
});

// main() through injected deps: the CLI contract (stdout JSON, `skill-vendors:` stderr prefix, exit codes).
function captureDeps(cwd: string): { deps: RuntimeDeps; out: string[]; err: string[] } {
  const base = createNodeDeps();
  const out: string[] = [];
  const err: string[] = [];
  const deps: RuntimeDeps = {
    ...base,
    io: { ...base.io, stdout: { write: (text) => { out.push(text); }, isTTY: false }, stderr: { write: (text) => { err.push(text); }, isTTY: false } },
    proc: { ...base.proc, cwd: () => cwd },
  };
  return { deps, out, err };
}

test("main() prints the preview as JSON with exit 0 and defaults --root to proc.cwd()", (t: TestContext) => {
  const { root } = fixture(t);
  write(root, ".claude/skills/demo/SKILL.md", "demo\n");
  const { deps, out, err } = captureDeps(fs.realpathSync(root));
  assert.equal(main(["cursor-mirrors"], deps), 0);
  assert.deepEqual(err, []);
  assert.equal(out.length, 1);
  assert.equal(out[0].endsWith("\n"), true);
  assert.deepEqual(JSON.parse(out[0]), { created: [".cursor/skills/demo/SKILL.md"], differs: [], current: 0, applied: false });
  assert.equal(fs.existsSync(path.join(root, ".cursor/skills/demo")), false);
});

test("main() --apply writes the mirror and reports applied", (t: TestContext) => {
  const { root } = fixture(t);
  write(root, ".claude/skills/demo/SKILL.md", "demo\n");
  const { deps, out } = captureDeps("/unused");
  assert.equal(main(["cursor-mirrors", "--root", root, "--apply"], deps), 0);
  assert.equal((JSON.parse(out[0]) as MirrorReport).applied, true);
  assert.equal(read(root, ".cursor/skills/demo/SKILL.md"), "demo\n");
});

test("main() fails with exit 1 and a prefixed stderr line for unknown options, a missing action and a missing root", (t: TestContext) => {
  const { root } = fixture(t);
  for (const [argv, pattern] of [
    [["cursor-mirrors", "--force"], /^skill-vendors: Unknown option: --force\n$/],
    [[], /^skill-vendors: Usage: node ai-framework\/scripts\/skill-vendors\.mts cursor-mirrors/],
    [["other"], /^skill-vendors: Usage: /],
    [["cursor-mirrors", "--root", path.join(root, "nope")], /^skill-vendors: ENOENT/],
  ] as [string[], RegExp][]) {
    const { deps, out, err } = captureDeps(root);
    assert.equal(main(argv, deps), 1, argv.join(" "));
    assert.deepEqual(out, []);
    assert.match(err.join(""), pattern);
  }
});

test("a descriptor that is a symlink is rejected before it is read", (t: TestContext) => {
  const { root, directory } = fixture(t);
  fs.mkdirSync(path.join(root, ".project/skills"), { recursive: true });
  fs.writeFileSync(path.join(directory, "outside.json"), JSON.stringify({ schemaVersion: 1, vendors: [] }));
  fs.symlinkSync(path.join(directory, "outside.json"), path.join(root, ".project/skills/vendors.json"));
  assert.throws(() => discoverVendors(root), /Symlink destination forbidden/);
});

test("discoverVendors works on in-memory deps with no real file system", () => {
  const entries = new Map<string, { name: string; isDirectory(): boolean; isFile(): boolean; isSymbolicLink(): boolean }[]>([
    ["/p", [{ name: ".claude", isDirectory: () => true, isFile: () => false, isSymbolicLink: () => false }]],
  ]);
  const real = createNodeDeps();
  const deps: RuntimeDeps = {
    ...real,
    fs: {
      ...real.fs,
      lstatSync: () => { throw Object.assign(new Error("missing"), { code: "ENOENT" }); },
      existsSync: (file: string) => file === "/p/.claude",
      readdirEntriesSync: (dir: string) => entries.get(dir) ?? [],
    },
  };
  assert.deepEqual(discoverWithDeps("/p", deps).map((vendor) => vendor.id), ["claude-code"]);
});

test("vendorsFromConfig uses the text it is given and never rereads the override", (t: TestContext) => {
  const { root } = fixture(t);
  fs.mkdirSync(path.join(root, ".claude"), { recursive: true });
  fs.mkdirSync(path.join(root, ".project/skills"), { recursive: true });
  fs.writeFileSync(path.join(root, ".project/skills/vendors.json"), "{ not the text that was vetted");
  const real = createNodeDeps();
  const deps: RuntimeDeps = { ...real, fs: { ...real.fs, readFileSync: () => { throw new Error("must not read"); } } };
  const text = JSON.stringify({ schemaVersion: 1, vendors: [{ id: "extra", detect: [".extra"], project: ".extra/skills", global: null }] });
  assert.ok(vendorsFromConfig(root, text, deps).some((vendor) => vendor.id === "extra"));
  const defaults = vendorsFromConfig(root, null, deps).map((vendor) => vendor.id);
  assert.ok(defaults.includes("claude-code") && !defaults.includes("extra"));
});

test("a vendor id that is not a string is refused, not coerced", (t: TestContext) => {
  const { root } = fixture(t);
  for (const id of [["codex"], 7, null]) {
    const text = JSON.stringify({ schemaVersion: 1, vendors: [{ id, detect: [".x"], project: ".x/skills", global: null }] });
    assert.throws(() => vendorsFromConfig(root, text), /Invalid or duplicate vendor id/, JSON.stringify(id));
  }
});

test("skill ignore rules refuse wrapper directories with Git pattern characters", () => {
  for (const directory of ["!dev", "#dev", "[dev]", "de*v", "de v", "de?v"]) {
    const entries = [{ scope: "project", adapters: { custom: `${directory}/skills/sample/SKILL.md` }, enabled: true }];
    assert.throws(() => skillIgnoreRules(entries), /cannot be written as a literal \.gitignore rule/, directory);
  }
});
