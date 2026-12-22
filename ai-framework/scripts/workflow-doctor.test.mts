import assert from "node:assert/strict";
import test from "node:test";

import { createNodeDeps } from "./runtime/node.mts";
import { createTestDeps, spawnSync, urlPath } from "./runtime/test-helpers.mts";
import { runWorkflow } from "./runtime/entry.mts";
import { batchParsed, main, missingFileIgnoreRules } from "./workflow-doctor.mts";
import { MAX_ACCESS_BYTES } from "./mcp.mts";
import { hookBlock } from "./graphify.mts";
import { toonFixtureText } from "./runtime/test-helpers.mts";

import type { RunResult, RuntimeDeps } from "./runtime/types.mts";
import type { TestContext } from "node:test";
const testDeps = createTestDeps();
const fs = testDeps.fs;
const os = testDeps.os;
const path = testDeps.path;

interface Check { status: string; name: string; detail: string }

test("doctor reports legacy consolidation records as information without migrating them", async (t) => {
  const root = fixture(t);
  const entry = "# Local\n\n## alpha — shipped 2026-10-01\n\nLegacy.\n";
  const ledger = JSON.stringify({ schemaVersion: 1, slug: "alpha", sections: [{ source: "log.md#one", status: "extracted", destination: ".project/knowledge/a.md" }] });
  write(root, ".project/done-work.md", entry);
  write(root, ".project/compaction/ledgers/alpha.json", ledger);
  write(root, ".project/knowledge/decisions/a.md", "---\nid: a\ntype: decision\n---\n# A\n");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const report = checks(capture.output).filter(item => item.name === "Consolidation legacy records");
  assert.equal(report.length, 1);
  assert.equal(report[0].status, "info");
  assert.match(report[0].detail, /1 legacy compacted pitch\(es\): 1 v1 ledgers, 1 legacy entries, 1 status-less decisions/);
  assert.match(report[0].detail, /node ai-framework\/scripts\/consolidation-migrate\.mts/);
  assert.equal(fs.readFileSync(path.join(root, ".project/done-work.md")), entry);
  assert.equal(fs.readFileSync(path.join(root, ".project/compaction/ledgers/alpha.json")), ledger);
  assert.equal(fs.existsSync(path.join(root, ".project/records")), false);
  assert.ok(!capture.calls.some(call => call.some(arg => arg.includes("consolidation-migrate.mts"))), "doctor never executes a target migration script");
});

test("doctor warns when legacy inventory is refused without claiming an empty count", async (t) => {
  const root = fixture(t);
  write(root, ".project/compaction/ledgers/future.json", '{"schemaVersion":99}');
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const report = checks(capture.output).find(item => item.name === "Consolidation legacy records");
  assert.equal(report?.status, "warn");
  assert.match(report?.detail ?? "", /inventory refused; no legacy count claimed/);
  assert.doesNotMatch(report?.detail ?? "", /0 legacy compacted/);
});
function fixture(t: TestContext): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "workflow-doctor-injection-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "ai-framework/templates/project"), { recursive: true });
  write(root, ".gitignore", ".project/metrics/\n.project/evals/runs/\n.project/evals/.cache/\n.project/mcp/access.json\n.project/mcp/managed.json\n.project/mcp/journal.json\n.project/tools/\n");
  return root;
}
function write(root: string, name: string, content: string): void {
  const file = path.join(root, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}
function injected(root: string): { deps: RuntimeDeps; output: string[]; errors: string[]; calls: string[][] } {
  const base = createNodeDeps();
  const output: string[] = [], errors: string[] = [], calls: string[][] = [];
  const deps: RuntimeDeps = {
    ...base,
    proc: { ...base.proc, cwd: () => root, env: {}, versions: { node: "24.21.0" } },
    io: { ...base.io, stdout: { write: (s) => { output.push(s); }, isTTY: false }, stderr: { write: (s) => { errors.push(s); }, isTTY: false } },
    child: { ...base.child, run: async (command, args) => {
      calls.push([command, ...args]);
      if (command === "opencode") throw Object.assign(new Error("missing"), { code: "ENOENT" });
      return { status: 0, signal: null, stdout: "", stderr: "" };
    } },
  };
  return { deps, output, errors, calls };
}
/** Supply names NTFS cannot create while exercising the real scanner, descriptor reader, and sanitizer. */
function injectBoundaryFile(deps: RuntimeDeps, root: string, name: string, content: string, symbolicLink = false): { reads: () => number } {
  const directory = path.join(root, "ai-framework"), file = path.join(directory, name);
  const backing = path.join(root, "outside", "virtual-source.mts");
  write(root, "outside/virtual-source.mts", content);
  const readdir = deps.fs.readdirEntriesSync, lstat = deps.fs.lstatSync;
  const open = deps.fs.openSync, read = deps.fs.readSync, close = deps.fs.closeSync, exists = deps.fs.existsSync;
  const base = lstat(backing), descriptors = new Set<number>();
  let reads = 0;
  const flags = { isDirectory: () => false, isFile: () => !symbolicLink, isSymbolicLink: () => symbolicLink };
  deps.fs.readdirEntriesSync = dir => dir === directory
    ? [...readdir(dir), { name, ...flags }] : readdir(dir);
  deps.fs.lstatSync = candidate => candidate === file ? { ...base, ...flags } : lstat(candidate);
  deps.fs.existsSync = candidate => candidate === file || exists(candidate);
  deps.fs.openSync = (candidate, openFlags, mode) => {
    const fd = open(candidate === file ? backing : candidate, openFlags, mode);
    if (candidate === file) descriptors.add(fd);
    return fd;
  };
  deps.fs.readSync = (fd, buffer, offset, length, position) => {
    if (descriptors.has(fd)) reads++;
    return read(fd, buffer, offset, length, position);
  };
  deps.fs.closeSync = fd => { descriptors.delete(fd); close(fd); };
  return { reads: () => reads };
}

function checks(output: string[]): Check[] { return JSON.parse(output.join("")).results as Check[]; }

const jsonMarker = "MarkerS2";
test("doctor keeps JSON parser excerpts out of both reports", async (t) => {
  const root = fixture(t);
  const files = [
    [".opencode/opencode.json", "{}", [".opencode/opencode.json"]],
    ["ai-framework/hooks/hooks.json", "{}", ["ai-framework/hooks/hooks.json"]],
    [".claude/settings.json", JSON.stringify(captureSettings()), [".claude/settings.json", "Claude startup wiring", "Claude capture wiring"]],
    [".codex/hooks.json", fs.readFileSync(urlPath(new URL("../../.codex/hooks.json", import.meta.url))), [".codex/hooks.json", "Codex startup wiring"]],
    ["ai-framework/integrations/skill-defaults.json", JSON.stringify({ schemaVersion: 1, defaults: [{ id: "a/b/c", path: "SKILL.md", purpose: "test" }] }), ["ai-framework/integrations/skill-defaults.json"]],
    [".project/workflow-doctor.json", '{"schemaVersion":1,"modelRouting":"bundle"}', ["Model routing"]],
    [".project/skills/modes.json", '{"schemaVersion":1}', [".project/skills/modes.json"]],
    [".project/skills/registry.json", '{"schemaVersion":1,"skills":{}}', [".project/skills/registry.json", "Caveman mode"]],
    [".project/skills/vendors.json", '{"schemaVersion":1,"vendors":[]}', ["Skill vendors"]],
    [".project/skills/global.json", '{"locations":[]}', [".project/skills/global.json"]],
    [".project/orchestration.json", '{"schemaVersion":1,"maxConcurrentWorkers":1,"maxRetriesPerTask":0,"coordinators":{}}', ["Orca policy"]],
    ["ai_workflow_env.json", "{}", ["Workflow settings"]],
    ["graphify-out/graph.json", '{"graph":{"workflow":{"stats":{"total":0}}}}', ["Knowledge graph"]],
    [".project/compaction/ledgers/alpha.json", '{"schemaVersion":1,"slug":"alpha","sections":[{"source":"log.md#one","status":"extracted","destination":".project/knowledge/a.md"}]}', ["Consolidation legacy records"]],
    ["ai-framework/scripts/orca-contract.snapshot.json", snapshotText, ["Orca contract"]],
    ["opencode.json", "{}", []],
    [".project/knowledge/graph.json", "{}", []],
    ["ai-framework/integrations/skill-vendors.json", "{}", []],
  ] as const;
  const expected = new Map(files.map(([file, valid, names]) => [file as string, { valid, names }]));
  for (const [file, valid] of files) write(root, file, valid);
  write(root, "SETUP.md", "# SETUP — Portable AI Development Workflow\n");
  write(root, "ai-framework/hooks/scripts/orca-start-codex-hook.mts", "");
  write(root, ".project/knowledge/index.md", "# Knowledge Index\n");
  const run = async (flag: string) => {
    const capture = injected(root);
    const base = capture.deps.child.run;
    capture.deps.child.run = async (command, args, options) => args.includes("--check") && args.includes("--json")
      ? { status: 0, signal: null, stdout: '{"problems":[],"stats":{"total":0}}', stderr: "" }
      : base(command, args, options);
    await main([flag], capture.deps);
    return capture;
  };
  const blocking = (items: Check[]) => items.filter(({ status }) => status === "fail" || status === "warn");
  const walkJson = (directory: string): string[] => fs.readdirEntriesSync(path.join(root, directory)).flatMap(entry => {
    const relative = directory ? `${directory}/${entry.name}` : entry.name;
    return entry.isDirectory() ? walkJson(relative) : entry.isFile() && relative.endsWith(".json") ? [relative] : [];
  });
  for (const file of walkJson("")) {
    await t.test(file, async () => {
      const fixtureFile = expected.get(file);
      assert.ok(fixtureFile, `classify fixture JSON file ${file}`);
      const { valid, names } = fixtureFile;
      const baselineChecks = blocking(checks((await run("--json")).output));
      try {
        write(root, file, jsonMarker);
        const jsonReport = await run("--json");
        for (const report of [jsonReport, await run("--no-color")])
          assert.doesNotMatch([...report.output, ...report.errors].join(""), new RegExp(jsonMarker), file);
        const changed = blocking(checks(jsonReport.output)).filter(item =>
          !baselineChecks.some(before => before.name === item.name && before.detail === item.detail && before.status === item.status));
        for (const name of names)
          assert.ok(changed.some(item => item.name === name && (item.detail.includes(file) || item.name === file ||
            ["Orca policy", "Consolidation legacy records"].includes(item.name))), JSON.stringify({ file, name, changed }));
        if (!names.length) assert.deepEqual(changed, []);
      } finally {
        write(root, file, valid);
      }
    });
  }
});

test("doctor omits outside JSON text when Claude settings is a link", async (t) => {
  const root = fixture(t), outside = fixture(t);
  write(root, ".claude/settings.json", JSON.stringify(captureSettings()));
  const baseline = injected(root);
  await main(["--json"], baseline.deps);
  assert.ok(checks(baseline.output).some(item => item.name === "Claude startup wiring" && item.status === "pass"));
  write(outside, "settings.json", jsonMarker);
  fs.rmSync(path.join(root, ".claude/settings.json"));
  fs.symlinkSync(path.join(outside, "settings.json"), path.join(root, ".claude/settings.json"));
  for (const flag of ["--json", "--no-color"]) {
    const capture = injected(root);
    await main([flag], capture.deps);
    assert.doesNotMatch([...capture.output, ...capture.errors].join(""), new RegExp(jsonMarker));
  }
});

test("runtime boundary rejects production imports with file, line and dependency guidance", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/scripts/planted.mts", '// production fixture\nimport fs from "node:fs";\n');
  const capture = injected(root);
  assert.equal(await main(["--json"], capture.deps), 1);
  const boundary = checks(capture.output).filter((item) => item.name === "Runtime boundary");
  assert.ok(boundary.some((item) => item.status === "fail" && item.detail.includes("ai-framework/scripts/planted.mts:2 imports node:fs; use deps.fs")));
});

test("runtime boundary summarizes test imports without failing or printing individual lines", async (t) => {
  const root = fixture(t);
  for (let i = 0; i < 7; i++) write(root, `ai-framework/scripts/planted-${i}.test.mts`, 'import fs from "node:fs";\nimport path from "node:path";\n');
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const boundary = checks(capture.output).filter((item) => item.name === "Runtime boundary");
  assert.equal(boundary.some((item) => item.status === "fail"), false);
  const warnings = boundary.filter((item) => item.status === "warn");
  assert.equal(warnings.length, 1);
  assert.match(warnings[0].detail, /tests: 7 files, 14 violations; top modules: node:fs \(7\), node:path \(7\)/);
  assert.match(warnings[0].detail, /planted-4\.test\.mts/);
  assert.doesNotMatch(warnings[0].detail, /planted-[56]|\.mts:\d|\n/);
});

test("runtime boundary passes clean sources and skips adapters and excluded directories", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/scripts/clean.mts", "export const value = 1;\n");
  write(root, "ai-framework/scripts/runtime/node.mts", 'import "node:fs";\n');
  for (const dir of ["node_modules", ".git", "scratchpad"]) write(root, `ai-framework/${dir}/ignored.ts`, 'import "node:fs";\n');
  write(root, "outside/unsafe.ts", 'import "node:fs";\n');
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const boundary = checks(capture.output).filter((item) => item.name === "Runtime boundary");
  assert.ok(boundary.some((item) => item.status === "pass" && item.detail === "production: 0 violations, 0 unparsed"));
  assert.equal(boundary.some((item) => item.status === "fail" || item.detail.startsWith("tests:")), false);
});

for (const [label, before, after, guard] of [
  ["bidi sanitizer", String.raw`\u200e\u200f\u202a-\u202e\u2066-\u2069`, '', "S5 strips bidi and controls"],
  ["planted-unparsed invariant", 'item.kind !== "global" && item.kind !== "dynamic-computed"', 'item.kind !== "global" && item.kind !== "dynamic-computed" && item.kind !== "unparsed"', "S6 invariant retains planted unparsed production"],
  ["depth cap", 'if (depth > 64)', 'if (false)', "runtime boundary enforces depth cap"],
  ["visited cap", '10000', '100000', "runtime boundary enforces visited cap"],
  ["directory symlink", 'if (stat.isSymbolicLink())', 'if (false)', "runtime boundary refuses directory symlinks"],
  ["child symlink", 'if (child.isSymbolicLink())', 'if (false)', "runtime boundary refuses child symlinks"],
  ["extension filter", String.raw`child.isFile() && /\.(ts|mts)$/.test(file)`, 'child.isFile()', "runtime boundary filters source extensions"],

  ["production failure", 'record(production.length || unparsedProduction.length ? "fail" : "pass", "Runtime boundary"', 'record("pass", "Runtime boundary"', "runtime boundary rejects production imports"],
  ["test warning", 'record("warn", "Runtime boundary", `tests:', 'record("fail", "Runtime boundary", `tests:', "runtime boundary summarizes test imports"],
  ["production invariant", "", "", "uses injected dependencies outside runtime adapters"],
]) {
  test(`scratch mutant proves ${label} guard`, () => {
    const deps = createTestDeps();
    const project = urlPath(new URL("../..", import.meta.url));
    const scratch = deps.fs.realpathSync(deps.fs.mkdtempSync(deps.path.join(deps.os.tmpdir(), "runtime-boundary-mutant-")));
    try {
      const copied = new Set<string>();
      const copy = (source: string): void => {
        if (copied.has(source)) return;
        copied.add(source);
        const text = deps.fs.readFileSync(source);
        const destination = deps.path.join(scratch, deps.path.relative(project, source));
        assert.ok(!deps.path.relative(scratch, destination).startsWith(".."));
        deps.fs.mkdirSync(deps.path.dirname(destination), { recursive: true });
        deps.fs.writeFileSync(destination, text);
        if (source.endsWith(".json")) return;
        for (const match of text.matchAll(/(?:^import[^\n]*?from\s*|import\(\s*|new URL\(\s*)["'](\.\.?\/[^"']+\.(?:mts|json))["']/gm)) copy(deps.path.resolve(deps.path.dirname(source), match[1]));
      };
      const testFile = ["production invariant", "planted-unparsed invariant"].includes(label) ? "ai-framework/scripts/runtime/invariants.test.mts" : "ai-framework/scripts/workflow-doctor.test.mts";
      copy(deps.path.join(project, testFile));
      if (before) {
        const target = deps.path.join(scratch, label === "planted-unparsed invariant" ? testFile : "ai-framework/scripts/workflow-doctor.mts");
        const source = deps.fs.readFileSync(target);
        assert.equal(source.split(before).length - 1, label === "visited cap" ? 2 : 1);
        deps.fs.writeFileSync(target, label === "visited cap" ? source.split(before).join(after) : source.replace(before, after));
      } else {
        // The mutant exists only in memory until written into this scratch copy.
        const mutant = 'export { readFile } from "node:fs";\n';
        deps.fs.writeFileSync(deps.path.join(scratch, "ai-framework/scripts/planted.mts"), mutant);
      }
      const env = { ...deps.proc.env }; delete env.NODE_TEST_CONTEXT;
      const result = deps.child.runSync("node", ["--experimental-strip-types", "--disable-warning=ExperimentalWarning", "--test", "--test-name-pattern", `^${guard}`, deps.path.join(scratch, testFile)], { cwd: scratch, env, timeoutMs: 20000 });
      assert.equal(result.status, 1, `${label}: ${result.stdout}\n${result.stderr}`);
      assert.match(result.stdout, /AssertionError|ERR_ASSERTION/);
      if (label === "production invariant") assert.match(result.stdout, /production sources import node:\* outside runtime adapters or remain unparsed/);
      assert.ok(result.stdout.includes(guard));
    } finally { deps.fs.rmSync(scratch, { recursive: true, force: true }); }
  });
}

test("main keeps invocation results isolated and sends failures to the injected output", async (t) => {
  const root = fixture(t), capture = injected(root);
  assert.equal(await main(["--json"], capture.deps), 1);
  const first = checks(capture.output);
  assert.ok(first.some((item) => item.name === "AGENTS.md" && item.status === "fail"));
  assert.deepEqual(capture.errors, []);
  capture.output.length = 0;
  assert.equal(await main(["--json"], capture.deps), 1);
  assert.deepEqual(checks(capture.output).sort((a,b) => JSON.stringify(a).localeCompare(JSON.stringify(b))), first.sort((a,b) => JSON.stringify(a).localeCompare(JSON.stringify(b))));
});

test("doctor rejects a missing direct source and checks a present typed source with the parser flag", async (t) => {
  const root = fixture(t);
  let capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some((item) => item.name === "ai-framework/scripts/bundle-sync.mts" && item.status === "fail"));
  assert.equal(capture.calls.some((call) => call.at(-1)?.endsWith("bundle-sync.mts")), false);
  write(root, "ai-framework/scripts/bundle-sync.mts", 'export const value: number = 1;\n');
  capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(capture.calls.some((call) => call.includes("--experimental-strip-types") && call.at(-1)?.endsWith("bundle-sync.mts")));
  assert.ok(checks(capture.output).some((item) => item.name === "ai-framework/scripts/bundle-sync.mts" && item.status === "pass" && item.detail.includes("syntax")));
});

test("doctor reports invalid TypeScript without copying parser stderr", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/scripts/bundle-sync.mts", "export const invalid: number = ;\n");
  const capture = injected(root);
  const base = createNodeDeps();
  capture.deps.proc.env = { PATH: process.env.PATH, AI_WORKFLOW_RUNNER: "node" };
  let parserResult: RunResult | undefined;
  capture.deps.child.run = async (command, args, options) => {
    if (args.at(-1)?.endsWith("bundle-sync.mts")) {
      parserResult = await base.child.run(process.versions.bun ? "node" : command, args, options);
      return { ...parserResult, stderr: parserResult.stderr + "parser-stderr-marker" };
    }
    return { status: 0, signal: null, stdout: "", stderr: "" };
  };
  await main(["--json"], capture.deps);
  assert.ok(parserResult);
  assert.equal(parserResult.status, 1);
  assert.match(parserResult.stderr, /SyntaxError/);
  assert.ok(checks(capture.output).some((item) => item.name === "ai-framework/scripts/bundle-sync.mts" && item.status === "fail" && item.detail === "invalid Node.js syntax (exit 1)"));
  assert.doesNotMatch(capture.output.join("") + capture.errors.join(""), /parser-stderr-marker|SyntaxError/);
});

test("doctor never sends a project file to a Bun child", async (t) => {
  const root = fixture(t);
  const source = "ai-framework/scripts/bundle-sync.mts";
  // A macro call stays unchecked whether or not this test process has a Bun parser.
  write(root, source, 'import { m } from "./absent.ts" with { type: "macro" };\nconsole.log(m());\n');
  for (const runner of ["node", "bun"]) {
    const capture = injected(root);
    capture.deps.runtime = "node";
    capture.deps.proc.versions = { bun: "test" };
    capture.deps.proc.env = { AI_WORKFLOW_RUNNER: runner };
    await main(["--json"], capture.deps);
    assert.ok(!capture.calls.some((call) => call.some((arg) => arg.endsWith("bundle-sync.mts"))));
    const rows = checks(capture.output);
    assert.deepEqual(rows.filter((item) => item.name === "Syntax check"), [
      { status: "warn", name: "Syntax check", detail: "1 file(s) not parse-checked under Bun. Run with AI_WORKFLOW_RUNNER=node to check syntax." },
    ]);
    assert.ok(!rows.some((item) => item.name === source && item.status === "pass"));
    assert.ok(rows.some((item) => item.name === "ai-framework/scripts/config-migrate.mts" && item.status === "fail"));
    capture.output.length = 0;
    await main(["--no-color"], capture.deps);
    assert.match(capture.output.join(""), /Workflow status: NEEDS ATTENTION[^\n]*\n(?:[^\n]*\n)?[^\n]*not parse-checked/);
  }
});

test("doctor reports each identical result once, and colours only a terminal", async (t) => {
  const root = fixture(t);
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const keys = checks(capture.output).map((item) => `${item.status}|${item.name}|${item.detail}`);
  assert.equal(new Set(keys).size, keys.length);
  const piped = injected(root);
  await main([], piped.deps);
  assert.ok(!piped.output.join("").includes("\u001b["));
  const terminal = injected(root);
  (terminal.deps.io.stdout as { isTTY: boolean }).isTTY = true;
  await main([], terminal.deps);
  assert.ok(terminal.output.join("").includes("\u001b["));
});

test("doctor hides passing lines from a pipe, shows them on a terminal and with --verbose, and always states the total", async (t) => {
  const root = fixture(t);
  const run = async (argv: string[], tty: boolean): Promise<string> => {
    const capture = injected(root);
    (capture.deps.io.stdout as { isTTY: boolean }).isTTY = tty;
    await main(argv, capture.deps);
    return capture.output.join("");
  };
  const piped = await run([], false);
  assert.doesNotMatch(piped, /^PASS /m);
  assert.match(piped, /^(\d+) passing checks hidden; --verbose shows them\.\nValidated \1 checks\./m);
  assert.match(piped, /Workflow status: /);
  const verbose = await run(["--verbose"], false);
  assert.match(verbose, /^PASS /m);
  assert.doesNotMatch(verbose, /passing checks hidden/);
  const terminal = await run(["--no-color"], true);
  assert.match(terminal, /^PASS /m);
  assert.doesNotMatch(terminal, /passing checks hidden/);
  const hiddenOnly = (text: string): string[] => text.split("\n").filter((line) => !line.startsWith("PASS ") && !line.includes("passing checks hidden")).sort(); // checks finish in any order
  assert.deepEqual(hiddenOnly(piped), hiddenOnly(verbose));
});

test("doctor parses every TypeScript file in one process and re-checks alone only a file that run did not clear", async (t) => {
  const root = fixture(t);
  const files = ["ai-framework/scripts/bundle-sync.mts", "ai-framework/scripts/skill-sync.mts"];
  for (const file of files) write(root, file, "export {};");
  const capture = injected(root);
  const parses: string[][] = [];
  capture.deps.child.run = async (_command, args) => {
    const named = args.filter((arg) => arg.endsWith(".mts"));
    parses.push(named.map((arg) => arg.slice(root.length + 1)));
    return { status: 0, signal: null, stdout: named.length > 1 ? JSON.stringify({ parsed: [named.findIndex((arg) => arg.endsWith("skill-sync.mts"))] }) : "", stderr: "" };
  };
  await main(["--json"], capture.deps);
  assert.equal(parses.length, 2, "one batch, then one process for the file it did not clear");
  assert.deepEqual([...parses[0]].sort(), files);
  assert.deepEqual(parses[1], [files[0]]);
  const rows = checks(capture.output);
  for (const file of files) assert.equal(rows.filter((item) => item.name === file && item.detail === "valid Node.js syntax").length, 1, file);
  assert.deepEqual(batchParsed(0, '{"parsed":[0,2]}', 2), [], "an index out of range voids the batch");
  assert.deepEqual(batchParsed(1, '{"parsed":[0]}', 2), []);
  assert.deepEqual(batchParsed(0, "not json", 2), []);
  assert.deepEqual(batchParsed(0, '{"parsed":[1,1,0]}', 2), [1, 0]);
});

test("doctor pins project parsing to its own Node executable and warns when stripping is unavailable", async (t) => {
  const root = fixture(t);
  const source = "ai-framework/scripts/bundle-sync.mts";
  const other = "ai-framework/scripts/skill-sync.mts";
  for (const file of [source, other]) write(root, file, "export {};");
  const capture = injected(root);
  capture.deps.runtime = "bun";
  capture.deps.proc.env = { AI_WORKFLOW_RUNNER: "bun", KEEP: "value" };
  const run = capture.deps.child.run;
  const parses: { command: string; env: unknown }[] = [];
  capture.deps.child.run = async (command, args, options) => {
    if (!args.some((arg) => arg.endsWith("bundle-sync.mts") || arg.endsWith("skill-sync.mts"))) return run(command, args, options);
    parses.push({ command, env: options?.env });
    // The batch names both files and clears neither here, so each gets its own process.
    if (args.filter((arg) => arg.endsWith(".mts")).length > 1) return { status: 0, signal: null, stdout: "", stderr: "" };
    return { status: args.at(-1)?.endsWith("bundle-sync.mts") ? 3 : 0, signal: null, stdout: "", stderr: "" };
  };
  await main(["--json"], capture.deps);
  assert.deepEqual(parses, Array.from({ length: 3 }, () => ({
    command: capture.deps.proc.execPath, env: { AI_WORKFLOW_RUNNER: "node", KEEP: "value" },
  })));
  const rows = checks(capture.output);
  assert.deepEqual(rows.filter((item) => item.name === "Syntax check"), [
    { status: "warn", name: "Syntax check", detail: "1 file(s) not parse-checked: this Node has no module.stripTypeScriptTypes" },
  ]);
  assert.ok(rows.some((item) => item.name === other && item.detail === "valid Node.js syntax"));
  assert.ok(!rows.some((item) => item.name === source && item.status === "pass"));
});

const bunProbe = spawnSync("bun", ["-p", "process.execPath"], { timeout: 5000 });
const bunExecutable = process.versions.bun ? process.execPath : bunProbe.stdout.trim();
const skipBun = !process.versions.bun && bunProbe.error?.code === "ENOENT";

const doctorScript = urlPath(new URL("./workflow-doctor.mts", import.meta.url));

function runDoctor(root: string, executable: string, runner: "node" | "bun", ...args: string[]): Check[] {
  const result = spawnSync(executable, [doctorScript, "--json", ...args], {
    cwd: root, env: { ...process.env, PATH: root, AI_WORKFLOW_RUNNER: runner }, timeout: 15000,
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 1, result.stderr); // The scratch scaffold is intentionally incomplete.
  return checks([result.stdout]);
}

function doctorNodeExecutable(): string {
  const result = spawnSync(process.versions.bun ? "node" : process.execPath, ["-p", "process.execPath"], {
    env: { ...process.env, AI_WORKFLOW_RUNNER: "node" }, timeout: 5000,
  });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
}

for (const runner of ["node", "bun"] as const) {
  test(`real ${runner} doctor checks project knowledge without running the project's Graphify script`, { skip: runner === "bun" && skipBun }, (t) => {
    const root = fixture(t), marker = path.join(root, "graphify-ran");
    const projectHelper = "ai-framework/scripts/graphify.mts";
    write(root, projectHelper, 'import { writeFileSync } from "node:fs";\n' +
      `writeFileSync(${JSON.stringify(marker)}, "ran"); console.log('{"stats":{"total":0}}');\n`);
    write(root, ".project/knowledge/decisions/broken.md", "---\nid: broken\nstatus: invalid-status\n---\n# Broken\n");
    const rows = runDoctor(root, runner === "bun" ? bunExecutable : doctorNodeExecutable(), runner);
    assert.equal(fs.existsSync(marker), false, "the project's Graphify script ran");
    assert.ok(rows.some((item) => item.name === "Knowledge graph" && item.status === "fail" &&
      item.detail === "graphify reported invalid knowledge entries"));
    if (runner === "node") assert.ok(rows.some((item) => item.name === projectHelper && item.detail === "valid Node.js syntax"));
  });
}

test("doctor launches its own Graphify helper from the checked project", async (t) => {
  const root = fixture(t), capture = injected(root);
  fs.mkdirSync(path.join(root, ".project/knowledge"), { recursive: true });
  const calls: Array<{ args: string[]; cwd: string | undefined }> = [];
  const run = capture.deps.child.run;
  capture.deps.child.run = (command, args, options) => {
    if (args.at(-2) === "--check" && args.at(-1) === "--json") calls.push({ args: args.slice(-3), cwd: options?.cwd });
    return run(command, args, options);
  };
  await main(["--json"], capture.deps);
  assert.deepEqual(calls, [{ args: [urlPath(new URL("./graphify.mts", import.meta.url)), "--check", "--json"], cwd: root }]);
});

test("doctor skips the OpenCode process by default", async (t) => {
  const capture = injected(fixture(t));
  await main(["--json"], capture.deps);
  assert.deepEqual(capture.calls.filter(([command]) => command === "opencode"), []);
  const rows = checks(capture.output).filter((item) => item.name === "OpenCode");
  assert.deepEqual(rows.map((item) => item.status), ["info"]);
  assert.match(rows[0].detail, /static adapter checks.*live configuration was not checked.*project plugins.*--live-opencode.*trusted project/);
});

test("real doctor runs a fake OpenCode only with --live-opencode", { skip: process.platform === "win32" && "shell fixture needs POSIX" }, (t) => {
  const root = fixture(t);
  write(root, "opencode", '#!/bin/sh\nprintf "%s\\n" "$@" > opencode-ran\nprintf "{}\\n"\n');
  fs.chmodSync(path.join(root, "opencode"), 0o755);
  const executable = doctorNodeExecutable(), marker = path.join(root, "opencode-ran");
  runDoctor(root, executable, "node");
  assert.equal(fs.existsSync(marker), false, "OpenCode started without opt-in");
  const rows = runDoctor(root, executable, "node", "--live-opencode");
  assert.equal(fs.readFileSync(marker), "debug\nconfig\n");
  assert.ok(rows.some((item) => item.name === "OpenCode" && item.status === "pass"));
});

test("doctor keeps the live OpenCode outcomes", async (t) => {
  const root = fixture(t);
  const cases = [
    { status: "info", detail: "not installed; static adapter checks completed" },
    { code: 1, stderr: "config failed", status: "warn", detail: "config failed" },
    { code: 0, stdout: "not JSON", status: "fail", detail: "debug config did not return JSON" },
    { code: 0, stdout: "{}", status: "pass", detail: "debug config resolves" },
    { bun: true, status: "info", detail: "static adapter checks completed; run with Node to resolve live OpenCode config" },
  ];
  for (const scenario of cases) {
    const capture = injected(root);
    if (scenario.bun) capture.deps.proc.versions = { bun: "1.4.5" };
    const run = capture.deps.child.run;
    capture.deps.child.run = (command, args, options) => {
      if (command !== "opencode" || scenario.code === undefined) return run(command, args, options);
      capture.calls.push([command, ...args]);
      return Promise.resolve({ status: scenario.code, stdout: scenario.stdout ?? "", stderr: scenario.stderr ?? "", signal: null });
    };
    await main(["--json", "--live-opencode"], capture.deps);
    assert.deepEqual(capture.calls.filter(([command]) => command === "opencode"), scenario.bun ? [] : [["opencode", "debug", "config"]]);
    assert.deepEqual(checks(capture.output).filter((item) => item.name === "OpenCode"),
      [{ name: "OpenCode", status: scenario.status, detail: scenario.detail }]);
  }
});

test("real Bun doctor parses inert TypeScript and fails a syntax error", { skip: skipBun }, (t) => {
  const root = fixture(t);
  const source = "ai-framework/scripts/bundle-sync.mts";
  write(root, source, "export const value: number = 1;\n");
  const result = spawnSync(bunExecutable, [urlPath(new URL("./workflow-doctor.mts", import.meta.url)), "--json"], {
    cwd: root, env: { ...process.env, PATH: root, AI_WORKFLOW_RUNNER: "bun" }, timeout: 15000,
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 1, result.stderr);
  const rows = checks([result.stdout]);
  assert.ok(!rows.some((item) => item.name === "Syntax check"));
  assert.ok(rows.some((item) => item.name === source && item.status === "pass" && item.detail === "valid syntax (Bun parser, macros disabled)"));
  write(root, source, "const secretMarker: number = = 1;\n");
  const bad = spawnSync(bunExecutable, [urlPath(new URL("./workflow-doctor.mts", import.meta.url)), "--json"], {
    cwd: root, env: { ...process.env, PATH: root, AI_WORKFLOW_RUNNER: "bun" }, timeout: 15000,
  });
  assert.ok(checks([bad.stdout]).some((item) => item.name === source && item.status === "fail" && item.detail === "invalid syntax (Bun parser, macros disabled)"));
  assert.doesNotMatch(bad.stdout + bad.stderr, /secretMarker/);
});

test("real Bun doctor runs no project macro: relative, absolute and package imports", { skip: skipBun }, (t) => {
  const root = fixture(t);
  const kinds = ["relative", "absolute", "package"];
  const macro = (kind: string): string => 'import { writeFileSync } from "node:fs";\n' +
    `export function m(): number { writeFileSync(${JSON.stringify(path.join(root, `ran-${kind}`))}, "marker"); return 1; }\n`;
  write(root, "mac-relative.ts", macro("relative"));
  write(root, "mac-absolute.ts", macro("absolute"));
  write(root, "node_modules/mpkg/index.ts", macro("package"));
  write(root, "node_modules/mpkg/package.json", '{"name":"mpkg","version":"1.0.0","module":"index.ts","main":"index.ts"}\n');
  const source = (relative: string): string => `import { m as a } from "${relative}" with { type: "macro" };\n` +
    `import { m as b } from ${JSON.stringify(path.join(root, "mac-absolute.ts"))} with { type: "macro" };\n` +
    'import { m as c } from "mpkg" with { type: "macro" };\nconsole.log(a(), b(), c());\n';
  const ran = (): string[] => kinds.filter((kind) => fs.existsSync(path.join(root, `ran-${kind}`)));
  const options = { cwd: root, env: { ...process.env, PATH: root, AI_WORKFLOW_RUNNER: "bun" }, timeout: 15000 };
  // Control: these macros do run when Bun is given the source.
  write(root, "control/entry.ts", source("../mac-relative.ts"));
  assert.equal(spawnSync(bunExecutable, ["build", "--no-bundle", "control/entry.ts"], options).error, undefined);
  assert.deepEqual(ran(), kinds);
  for (const kind of kinds) fs.rmSync(path.join(root, `ran-${kind}`));
  // The doctor's former parser resolved a relative macro against the working folder.
  write(root, ".claude/hooks/post-edit-check.mts", source("./mac-relative.ts"));
  const result = spawnSync(bunExecutable, [urlPath(new URL("./workflow-doctor.mts", import.meta.url)), "--json"], options);
  assert.equal(result.error, undefined);
  assert.deepEqual(ran(), []);
  assert.equal(checks([result.stdout]).find((item) => item.name === "Syntax check")?.status, "warn");
});

test("Node type stripping and --check leave source code unevaluated", async (t) => {
  const root = fixture(t), marker = path.join(root, "evaluated");
  const body = `require("node:fs").writeFileSync(${JSON.stringify(marker)}, "evaluated");\n`;
  const typed = "ai-framework/scripts/bundle-sync.mts";
  write(root, typed, 'import { writeFileSync } from "node:fs";\n' +
    `const value: string = "evaluated"; writeFileSync(${JSON.stringify(marker)}, value);\n`);
  write(root, "plain.cjs", body);
  const base = createNodeDeps();
  const nodePath = spawnSync(process.versions.bun ? "node" : process.execPath, ["-p", "process.execPath"], {
    env: { ...process.env, AI_WORKFLOW_RUNNER: "node" }, timeout: 5000,
  });
  assert.equal(nodePath.status, 0, nodePath.stderr);
  const capture = injected(root);
  capture.deps.proc.execPath = nodePath.stdout.trim();
  const run = capture.deps.child.run;
  capture.deps.child.run = (command, args, options) => args.at(-1)?.endsWith(typed)
    ? base.child.run(command, args, options)
    : run(command, args, options);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some((item) => item.name === typed && item.detail === "valid Node.js syntax"));
  assert.equal(fs.existsSync(marker), false);
  assert.equal((await runWorkflow({ ...base, proc: capture.deps.proc }, ["--check", path.join(root, "plain.cjs")], {
    cwd: root, env: { AI_WORKFLOW_RUNNER: "node" }, timeoutMs: 5000,
  })).status, 0);
  assert.equal(fs.existsSync(marker), false);
});

test("doctor reports what ai_workflow_env.json would set and flags a file that would be ignored", async (t) => {
  const root = fixture(t);
  const cases: Array<[string | null, string, RegExp]> = [
    [null, "info", /absent; defaults: runner node, Orca off \(copy ai-framework\/templates\/ai-workflow\.example\.toon/],
    [JSON.stringify({ AI_WORKFLOW_RUNNER: "bun", AI_WORKFLOW_ORCA_MULTI_AGENT: true }), "pass", /runner bun; Orca on/],
    [JSON.stringify({ AI_WORKFLOW_RUNNER: "bun", OPENAI_API_KEY: "x" }), "warn", /ignored keys: OPENAI_API_KEY/],
    [JSON.stringify({ AI_WORKFLOW_RUNNER: "deno" }), "fail", /must be "node" or "bun"/],
    [JSON.stringify({ AI_WORKFLOW_ORCA_MULTI_AGENT: 1 }), "fail", /must be a string or boolean/],
    ["not json", "fail", /not valid JSON/],
  ];
  for (const [body, status, detail] of cases) {
    fs.rmSync(path.join(root, "ai_workflow_env.json"), { force: true });
    if (body !== null) write(root, "ai_workflow_env.json", body);
    // A secret-bearing .env must never change the result.
    write(root, ".env", "AI_WORKFLOW_RUNNER=bun\nAI_WORKFLOW_ORCA_MULTI_AGENT=true\n");
    const capture = injected(root);
    await main(["--json"], capture.deps);
    const item = checks(capture.output).find((entry) => entry.name === "Workflow settings");
    assert.ok(item, String(body));
    assert.deepEqual([item.status, detail.test(item.detail)], [status, true], `${body}: ${item.detail}`);
  }
});

test("doctor Workflow settings: a present ai-workflow.toon governs (TOON values, no legacy advice); a refused one fails", async (t) => {
  const root = fixture(t);
  write(root, "ai_workflow_env.json", JSON.stringify({ AI_WORKFLOW_RUNNER: "bun" })); // must not be consulted
  write(root, "ai-workflow.toon", toonFixtureText());
  let capture = injected(root);
  await main(["--json"], capture.deps);
  let item = checks(capture.output).find((entry) => entry.name === "Workflow settings");
  assert.deepEqual([item?.status, /governed by ai-workflow\.toon: runner node; Orca off/.test(item?.detail ?? "")], ["pass", true], item?.detail);
  write(root, "ai-workflow.toon", toonFixtureText().replace("runner: node", "runner: bun"));
  capture = injected(root);
  await main(["--json"], capture.deps);
  item = checks(capture.output).find((entry) => entry.name === "Workflow settings");
  assert.match(item?.detail ?? "", /runner bun/);
  fs.rmSync(path.join(root, "ai-workflow.toon"));
  fs.symlinkSync(path.join(root, "nowhere"), path.join(root, "ai-workflow.toon"));
  capture = injected(root);
  await main(["--json"], capture.deps);
  item = checks(capture.output).find((entry) => entry.name === "Workflow settings");
  assert.equal(item?.status, "fail");
  assert.doesNotMatch(item?.detail ?? "", /ai_workflow_env\.example\.json/);
});

test("fix restores missing scaffold files while retaining existing instance data", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/templates/project/context/product.md", "template\n");
  write(root, "ai-framework/templates/project/rules/README.md", "new rules\n");
  write(root, ".project/context/product.md", "instance owned\n");
  const capture = injected(root);
  await main(["--json", "--fix"], capture.deps);
  assert.equal(fs.readFileSync(path.join(root,".project/context/product.md"),"utf8"), "instance owned\n");
  assert.equal(fs.readFileSync(path.join(root,".project/rules/README.md"),"utf8"), "new rules\n");
  assert.ok(checks(capture.output).some((item) => item.status === "fixed"));
});

const templateRoot = "ai-framework/templates/project";
const templateMarker = "private-template-marker-7831";

for (const linked of ["ai-framework", "ai-framework/templates", templateRoot, `${templateRoot}/inner`]) {
  test(`doctor refuses to list or repair through linked ${linked}`, async (t) => {
    const root = fixture(t), outside = fixture(t);
    fs.rmSync(path.join(root, linked), { recursive: true, force: true });
    const suffix = path.relative(linked, templateRoot);
    const subfolder = suffix.startsWith("..") ? "" : suffix;
    write(outside, path.join(subfolder, `${templateMarker}.md`), templateMarker);
    fs.symlinkSync(outside, path.join(root, linked), process.platform === "win32" ? "junction" : "dir");
    fs.mkdirSync(path.join(root, ".project"));
    for (const flags of [["--fix"], []]) {
      const capture = injected(root);
      const status = await main(["--json", ...flags], capture.deps);
      const destination = linked.endsWith("/inner") ? "inner" : "";
      assert.equal(fs.existsSync(path.join(root, ".project", destination, `${templateMarker}.md`)), false, "copied marker from linked directory");
      assert.ok(![...capture.output, ...capture.errors].join("").includes(templateMarker), "listed marker from linked directory");
      assert.equal(status, 1, "linked directory must produce a failed check report");
      assert.ok(checks(capture.output).some((row) => row.status === "fail" && row.name === linked), "missing refusal for linked directory");
    }
  });
}

for (const kind of ["outside link", "inside link", "oversized file"]) {
  test(`fix refuses an unsafe template (${kind}) and repairs a safe sibling`, async (t) => {
    const root = fixture(t), target = kind === "inside link" ? root : fixture(t);
    const template = `${templateRoot}/unsafe.md`;
    if (kind === "oversized file") write(root, template, templateMarker.repeat(5000));
    else {
      write(target, `${templateMarker}.md`, templateMarker);
      fs.symlinkSync(path.join(target, `${templateMarker}.md`), path.join(root, template));
    }
    write(root, `${templateRoot}/safe.md`, "safe sibling\n");
    fs.mkdirSync(path.join(root, ".project"));
    const capture = injected(root);
    await main(["--json", "--fix"], capture.deps);
    assert.equal(fs.existsSync(path.join(root, ".project/unsafe.md")), false, "copied marker from refused template");
    assert.ok(![...capture.output, ...capture.errors].join("").includes(templateMarker), "printed refused template marker");
    assert.deepEqual(checks(capture.output).filter((row) => row.name === template), [
      { status: "fail", name: template, detail: "refused unsafe scaffold template: it must be a plain file with no other hard link, at most 64 KiB" },
    ]);
    assert.equal(fs.readFileSync(path.join(root, ".project/safe.md")), "safe sibling\n");
  });
}

test("a trusted doctor run from another project's folder fixes only its safe templates", (t) => {
  const outside = fixture(t), root = fixture(t);
  write(outside, `${templateMarker}.md`, templateMarker);
  fs.symlinkSync(path.join(outside, `${templateMarker}.md`), path.join(root, templateRoot, "unsafe.md"));
  write(root, `${templateRoot}/safe.md`, "safe sibling\n");
  fs.mkdirSync(path.join(root, ".project"));
  const result = spawnSync(doctorNodeExecutable(), [doctorScript, "--json", "--fix"], {
    cwd: root, env: { ...process.env, PATH: outside, AI_WORKFLOW_RUNNER: "node" }, timeout: 15000,
  });
  assert.equal(result.status, 1, result.stderr);
  assert.equal(fs.existsSync(path.join(root, ".project/unsafe.md")), false, "copied marker from linked template");
  assert.ok(!(result.stdout + result.stderr).includes(templateMarker), "printed linked template marker");
  assert.ok(checks([result.stdout]).some((row) => row.status === "fail" && row.name === `${templateRoot}/unsafe.md`), "missing refusal in the other project");
  assert.equal(fs.readFileSync(path.join(root, ".project/safe.md")), "safe sibling\n");
});

test("fix preserves a file created after the destination was checked", async (t) => {
  const root = fixture(t), destination = path.join(root, ".project/racing.md");
  write(root, `${templateRoot}/racing.md`, templateMarker);
  fs.mkdirSync(path.join(root, ".project"));
  const capture = injected(root), access = capture.deps.fs.access;
  capture.deps.fs.access = async (file, mode) => {
    try { await access(file, mode); }
    catch (error) {
      if (file === destination) fs.writeFileSync(destination, "concurrent edit\n");
      throw error;
    }
  };
  await main(["--json", "--fix"], capture.deps);
  assert.equal(fs.readFileSync(destination), "concurrent edit\n", "overwrote a concurrent edit with the template marker");
  assert.ok(![...capture.output, ...capture.errors].join("").includes(templateMarker));
  assert.ok(!checks(capture.output).some((row) => row.name === ".project/racing.md" && row.status === "fixed"));
});

test("fix refuses a scaffold repair through a symbolic-link ancestor", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/templates/project/rules/README.md", "new rules\n");
  fs.mkdirSync(path.join(root,".project"));
  fs.mkdirSync(path.join(root,"outside"));
  fs.symlinkSync(path.join(root,"outside"),path.join(root,".project/rules"), process.platform === "win32" ? "junction" : "dir");
  const capture = injected(root);
  await main(["--json", "--fix"], capture.deps);
  assert.equal(fs.existsSync(path.join(root,"outside/README.md")),false);
  assert.ok(checks(capture.output).some((item) => item.status === "fail" && /symbolic links/.test(item.detail)));
});

test("doctor flags a .gitignore that misses eval runs or cache", async (t) => {
  const root = fixture(t);
  write(root, ".gitignore", ".project/metrics/\n");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const item = checks(capture.output).find((entry) => entry.name === ".gitignore (eval data)");
  assert.equal(item?.status, "fail");
  assert.match(item?.detail ?? "", /\.project\/evals\/runs\//);
  assert.match(item?.detail ?? "", /\.project\/evals\/\.cache\//);
});

const mcpIgnoreRules = [".project/mcp/access.json", ".project/mcp/managed.json", ".project/mcp/journal.json"];

async function mcpIgnoreCheck(root: string, ignoreText: string): Promise<Check | undefined> {
  write(root, ".gitignore", ignoreText);
  const capture = injected(root);
  await main(["--json"], capture.deps);
  return checks(capture.output).find((entry) => entry.name === ".gitignore (MCP data)");
}

test("doctor fails a .gitignore that misses the MCP local data files, with the lines to add", async (t) => {
  const root = fixture(t);
  const item = await mcpIgnoreCheck(root, ".project/metrics/\n.project/evals/runs/\n.project/evals/.cache/\n.project/mcp/access.json\n");
  assert.equal(item?.status, "fail");
  assert.doesNotMatch(item?.detail ?? "", /access\.json/);
  assert.match(item?.detail ?? "", /\.project\/mcp\/managed\.json, \.project\/mcp\/journal\.json/);
  assert.match(item?.detail ?? "", /git rm --cached/);
});

test("doctor MCP data ignore check follows Git line rules", async (t) => {
  const root = fixture(t);
  for (const [label, text, status] of [
    ["each file listed", mcpIgnoreRules.join("\n"), "pass"],
    ["folder rule", ".project/mcp/\n", "pass"],
    ["rooted folder rule with CRLF", "/.project/mcp/\r\n", "pass"],
    ["leading space is part of the pattern", mcpIgnoreRules.map((rule) => ` ${rule}`).join("\n"), "fail"],
    ["comment", mcpIgnoreRules.map((rule) => `# ${rule}`).join("\n"), "fail"],
    ["negation", mcpIgnoreRules.map((rule) => `!${rule}`).join("\n"), "fail"],
    ["parent folder without a slash", ".project\n", "pass"],
    ["trailing slash on a file name matches only a folder", mcpIgnoreRules.map((rule) => `${rule}/`).join("\n"), "fail"],
    ["escaped trailing space is part of the pattern", mcpIgnoreRules.map((rule) => `${rule}\\ `).join("\n"), "fail"],
    ["glob is not a literal rule", ".project/mcp/*.json\n", "fail"],
    ["unescaped trailing spaces are stripped", ".project/mcp/   \n", "pass"],
    ["sibling folder prefix", ".project/m/\n", "fail"],
    ["short folder prefix", ".proj/\n", "fail"],
    ["file name used as a folder prefix", ".project/mcp/access/\n.project/mcp/managed/\n.project/mcp/journal/\n", "fail"],
    ["dot and double slash", "./\n//\n", "fail"],
    ["a later negation re-includes a file", `${mcpIgnoreRules.join("\n")}\n!.project/mcp/access.json\n`, "fail"],
    ["a negation before the covering rule", "!other\n.project/mcp/\n", "pass"],
    ["an unrelated negation after the rule", `${mcpIgnoreRules.join("\n")}\n!.env.example\n!graphify-out/graph.json\n`, "pass"],
    ["a later negation of the parent folder", ".project/mcp/\n!.project/\n", "fail"],
    ["a later basename negation", `${mcpIgnoreRules.join("\n")}\n!journal.json\n`, "fail"],
    ["a later glob negation", ".project/mcp/\n!*.json\n", "fail"],
    ["a bare negation names nothing", ".project/mcp/\n!\n!/\n", "pass"],
    ["empty file", "", "fail"],
  ] as const) {
    const item = await mcpIgnoreCheck(root, text);
    assert.equal(item?.status, status, `${label}: ${item?.detail}`);
  }
});

test("doctor refuses a symlinked .gitignore for MCP data without reading its target", { skip: process.platform === "win32" }, async (t) => {
  const root = fixture(t);
  write(root, "real-ignore", ".project/mcp/\n");
  fs.rmSync(path.join(root, ".gitignore"));
  fs.symlinkSync(path.join(root, "real-ignore"), path.join(root, ".gitignore"));
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const item = checks(capture.output).find((entry) => entry.name === ".gitignore (MCP data)");
  assert.equal(item?.status, "fail");
  assert.match(item?.detail ?? "", /symbolic link/);
});

test("doctor MCP data ignore matcher stays linear on a long line of spaces", () => {
  const started = Date.now();
  assert.deepEqual(missingFileIgnoreRules(`${" ".repeat(200_000)}x\n.project/mcp/\n`, mcpIgnoreRules), []);
  assert.ok(Date.now() - started < 1000, "200k spaces must not take a second");
});

test("doctor reports a missing .gitignore for MCP data without failing on the read", async (t) => {
  const root = fixture(t);
  fs.rmSync(path.join(root, ".gitignore"));
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const item = checks(capture.output).find((entry) => entry.name === ".gitignore (MCP data)");
  assert.equal(item?.status, "fail");
  assert.match(item?.detail ?? "", /no \.gitignore/);
});

async function tokenToolIgnoreCheck(root: string, ignoreText: string | null): Promise<{ item: Check | undefined; calls: string[][] }> {
  if (ignoreText === null) fs.rmSync(path.join(root, ".gitignore"));
  else write(root, ".gitignore", ignoreText);
  const capture = injected(root);
  await main(["--json"], capture.deps);
  return { item: checks(capture.output).find((entry) => entry.name === ".gitignore (token tool)"), calls: capture.calls };
}

test("doctor fails a .gitignore that misses .project/tools/, with the line to add", async (t) => {
  const root = fixture(t);
  const { item } = await tokenToolIgnoreCheck(root, ".project/metrics/\n.project/mcp/\n");
  assert.equal(item?.status, "fail");
  assert.match(item?.detail ?? "", /missing ignore rule\(s\): \.project\/tools\//);
  assert.match(item?.detail ?? "", /git rm -r --cached/);
});

test("doctor token tool ignore check follows Git line rules", async (t) => {
  const root = fixture(t);
  for (const [label, text, status] of [
    ["folder rule", ".project/tools/\n", "pass"],
    ["rooted rule with CRLF", "/.project/tools/\r\n", "pass"],
    ["parent folder", ".project\n", "pass"],
    ["comment", "# .project/tools/\n", "fail"],
    ["negation", "!.project/tools/\n", "fail"],
    ["glob is not a literal rule", ".project/tools/*\n", "fail"],
    ["a later negation re-includes it", ".project/tools/\n!.project/tools/\n", "fail"],
    ["sibling prefix", ".project/tool/\n", "fail"],
    ["empty file", "", "fail"],
  ] as const) {
    const { item } = await tokenToolIgnoreCheck(root, text);
    assert.equal(item?.status, status, `${label}: ${item?.detail}`);
  }
});

test("doctor reports a missing .gitignore for the token tool as a failure", async (t) => {
  const root = fixture(t);
  const { item } = await tokenToolIgnoreCheck(root, null);
  assert.equal(item?.status, "fail");
  assert.match(item?.detail ?? "", /no \.gitignore/);
});

test("an installed project whose .gitignore lacks .project/tools/ fails the token tool ignore check until the rule is added", async (t) => {
  const root = fixture(t);
  // The state of a project that installed an older bundle: every earlier local-data rule, no token tool rule.
  const older = ".project/metrics/\n.project/evals/runs/\n.project/evals/.cache/\n.project/mcp/access.json\n.project/mcp/managed.json\n.project/mcp/journal.json\n";
  assert.equal((await tokenToolIgnoreCheck(root, older)).item?.status, "fail");
  assert.equal((await tokenToolIgnoreCheck(root, `${older}\n.project/tools/\n`)).item?.status, "pass");
});

const tokenToolPin = JSON.parse(fs.readFileSync(urlPath(new URL("../integrations/ccusage.pin.json", import.meta.url)), "utf8")) as { version: string };

/** A receipt the way `token-tool install` writes it, for the host platform, with real hashes. */
function installTokenTool(root: string): string {
  const dir = path.join(root, ".project/tools/ccusage", tokenToolPin.version);
  const files = { "main/package.json": "{}", "platform/ccusage": "binary" };
  for (const [rel, text] of Object.entries(files)) write(dir, rel, text);
  const receipt = {
    schema: 1, name: "ccusage", version: tokenToolPin.version, platform: `${process.platform}-${process.arch}`, binary: "platform/ccusage",
    installedAt: "2026-12-09T00:00:00.000Z", integrity: { main: "a", platform: "b" },
    files: Object.entries(files).map(([rel, text]) => ({ path: rel, sha256: testDeps.crypto.sha256Hex(text) })),
  };
  write(dir, "receipt.json", JSON.stringify(receipt));
  return dir;
}

async function tokenToolCheck(root: string): Promise<{ item: Check | undefined; calls: string[][] }> {
  const capture = injected(root);
  await main(["--json"], capture.deps);
  return { item: checks(capture.output).find((entry) => entry.name === "token tool"), calls: capture.calls };
}

test("doctor token tool: not installed is info, never a failure", async (t) => {
  const root = fixture(t);
  const { item, calls } = await tokenToolCheck(root);
  assert.equal(item?.status, "info");
  assert.match(item?.detail ?? "", /not installed/);
  assert.deepEqual(calls, []);
});

test("doctor token tool: a receipt whose hashes match passes, and nothing is executed", async (t) => {
  const root = fixture(t);
  installTokenTool(root);
  const { item, calls } = await tokenToolCheck(root);
  assert.equal(item?.status, "pass", item?.detail);
  assert.match(item?.detail ?? "", new RegExp(`ccusage ${tokenToolPin.version.replace(/\./g, "\\.")} installed; 2 file\\(s\\)`));
  assert.deepEqual(calls, [], "the doctor never runs the binary or any tool");
});

test("doctor token tool: a tampered, added or removed file fails, and a version other than the pin fails", async (t) => {
  const root = fixture(t);
  const dir = installTokenTool(root);
  write(dir, "platform/ccusage", "patched");
  const tampered = await tokenToolCheck(root);
  assert.equal(tampered.item?.status, "fail");
  assert.match(tampered.item?.detail ?? "", /changed since install/);
  assert.deepEqual(tampered.calls, []);
  write(dir, "platform/ccusage", "binary");
  write(dir, "main/extra.js", "added");
  assert.equal((await tokenToolCheck(root)).item?.status, "fail");
  fs.rmSync(path.join(dir, "main/extra.js"));
  fs.rmSync(path.join(dir, "main/package.json"));
  assert.equal((await tokenToolCheck(root)).item?.status, "fail");
  write(dir, "main/package.json", "{}");
  assert.equal((await tokenToolCheck(root)).item?.status, "pass");
  const receipt = JSON.parse(fs.readFileSync(path.join(dir, "receipt.json"), "utf8"));
  write(dir, "receipt.json", JSON.stringify({ ...receipt, version: "0.0.1" }));
  const other = await tokenToolCheck(root);
  assert.equal(other.item?.status, "fail");
  assert.match(other.item?.detail ?? "", /differs from the pin/);
});

const packagesRule = ".project/skills/packages/";
const wrapperRules = [".agents/skills/demo/", ".claude/skills/demo/"];

function installSkill(root: string, adapters: Record<string, string> = { "claude-code": ".claude/skills/demo/SKILL.md", codex: ".agents/skills/demo/SKILL.md" }): void {
  const id = "owner/repo/demo";
  const packagePath = `.project/skills/packages/${id}`;
  const hash = "0".repeat(64);
  const owned = Object.fromEntries([`${packagePath}/SKILL.md`, ...Object.values(adapters)].map((file) => [file, { hash, sourceHash: hash, mode: 0o644 }]));
  const entry = { id, name: "demo", scope: "project", enabled: true, phases: ["manual"], packagePath, adapters, owned, source: {} };
  write(root, ".project/skills/registry.json", JSON.stringify({ schemaVersion: 1, skills: { [id]: entry } }));
}

async function skillIgnoreCheck(root: string): Promise<{ item: Check | undefined; calls: string[][] }> {
  const capture = injected(root);
  await main(["--json"], capture.deps);
  return { item: checks(capture.output).find((entry) => entry.name === ".gitignore (skill packages)"), calls: capture.calls };
}

const mcpRegistryPath = ".project/mcp/registry.json";
const mcpAccessPath = ".project/mcp/access.json";
const mcpNow = "2026-01-10T12:00:00.000Z";
const mcpRefresh = "run node ai-framework/scripts/mcp.mts check";
const mcpMigrate = "legacy .project/mcp/registry.json is no longer read; run node ai-framework/scripts/mcp.mts migrate";

/** Writes `ids` as the toon's `integrations.mcp.servers` (stdio, all vendors), like the old registry helper. */
function registerMcp(root: string, ...ids: string[]): void {
  const lines = ids.flatMap((id) => [`      ${id}:`, "        transport: stdio", "        vendors: all"]);
  write(root, "ai-workflow.toon", toonFixtureText().replace("doctor:", `  mcp:\n    servers:\n${lines.join("\n")}\ndoctor:`));
  discoverMcpVendors(root);
}

/** Makes `claude-code` and `codex` the project's discovered vendors. */
function discoverMcpVendors(root: string): void {
  for (const directory of [".claude", ".codex"]) fs.mkdirSync(path.join(root, directory), { recursive: true });
}

function mcpResult(server: string, state = "connected", vendor = "codex") {
  return { server, vendor, declared: { state: "declared", scope: "project" }, probe: { state, reason: null }, fix: null };
}

function storeMcpAccess(root: string, results: ReturnType<typeof mcpResult>[], checkedAt = mcpNow): void {
  write(root, mcpAccessPath, JSON.stringify({ schemaVersion: 1, checkedAt, homes: { codex: "HOME", "claude-code": null }, results }));
}

async function mcpAccessCheck(root: string, capture = injected(root)): Promise<{ item: Check | undefined; calls: string[][] }> {
  capture.deps.clock.now = () => Date.parse(mcpNow);
  await main(["--json"], capture.deps);
  return { item: checks(capture.output).find((entry) => entry.name === "MCP access"), calls: capture.calls };
}

test("doctor MCP access: absent directory or registry is informational", async (t) => {
  const root = fixture(t);
  const expected = { name: "MCP access", status: "info", detail: "no MCP registry in ai-workflow.toon (integrations.mcp); no servers expected" };
  assert.deepEqual((await mcpAccessCheck(root)).item, expected);
  fs.mkdirSync(path.dirname(path.join(root, mcpRegistryPath)), { recursive: true });
  assert.deepEqual((await mcpAccessCheck(root)).item, expected);
});

test("doctor MCP access: an empty registry passes without access data", async (t) => {
  const root = fixture(t);
  registerMcp(root);
  assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "pass", detail: "0 servers" });
});

test("doctor MCP access: a registry without access results warns", async (t) => {
  const root = fixture(t);
  registerMcp(root, "docs");
  const { item } = await mcpAccessCheck(root);
  assert.equal(item?.status, "warn");
  assert.equal(item?.detail, `no access results; ${mcpRefresh}`);
});

test("doctor MCP access: data older than seven days warns with its age", async (t) => {
  const root = fixture(t);
  registerMcp(root, "docs");
  storeMcpAccess(root, [mcpResult("docs")], "2026-01-02T00:00:00.000Z");
  const { item } = await mcpAccessCheck(root);
  assert.equal(item?.status, "warn");
  assert.equal(item?.detail, `access results are 8 days old; ${mcpRefresh}`);
});

test("doctor MCP access: an unreadable toon reports only its stable code", async (t) => {
  const root = fixture(t);
  registerMcp(root, "docs");
  const capture = injected(root);
  const toon = path.join(fs.realpathSync(root), "ai-workflow.toon");
  const lstat = capture.deps.fs.lstatSync;
  capture.deps.fs = { ...capture.deps.fs, lstatSync: (target) => {
    if (target === toon) throw Object.assign(new Error(`denied: ${target}`), { code: "EACCES" });
    return lstat(target);
  } };
  const { item } = await mcpAccessCheck(root, capture);
  assert.deepEqual(item, { name: "MCP access", status: "warn", detail: "registry-unreadable (CONFIG-LOAD-REFUSED)" });
});

test("doctor MCP access: an invalid toon warns with its config code and never its text", async (t) => {
  const root = fixture(t);
  const withMcp = (serverLines: string): string => toonFixtureText().replace("doctor:", `  mcp:\n    servers:\n${serverLines}doctor:`);
  for (const [content, code] of [
    [`${toonFixtureText()}\nnot toon: vendor text line`, "PARSER-UNRECOGNIZED"],
    [toonFixtureText({ schemaVersion: 2 }), "CONFIG-SCHEMA-VERSION-UNKNOWN"],
    [withMcp("      docs:\n        transport: websocket\n        vendors: all\n"), "CONFIG-MCP-TRANSPORT-INVALID"],
  ] as [string, string][]) {
    write(root, "ai-workflow.toon", content);
    assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "warn", detail: `registry-unreadable (${code})` }, code);
  }
});

test("doctor MCP access: a legacy registry.json with no toon MCP section warns to migrate", async (t) => {
  const legacy = JSON.stringify({ schemaVersion: 1, servers: [{ id: "docs", transport: "stdio", vendors: "all" }] });
  const warn = { name: "MCP access", status: "warn", detail: mcpMigrate };
  // No toon at all.
  const bare = fixture(t);
  write(bare, mcpRegistryPath, legacy);
  assert.deepEqual((await mcpAccessCheck(bare)).item, warn);
  // A toon without integrations.mcp.
  const sectionless = fixture(t);
  write(sectionless, mcpRegistryPath, legacy);
  write(sectionless, "ai-workflow.toon", toonFixtureText());
  assert.deepEqual((await mcpAccessCheck(sectionless)).item, warn);
  // A toon with integrations.mcp is the list; the legacy file stops mattering (it survives migrate by design).
  const migrated = fixture(t);
  registerMcp(migrated, "docs");
  write(migrated, mcpRegistryPath, JSON.stringify({ schemaVersion: 1, servers: [{ id: "old", transport: "stdio", vendors: "all" }] }));
  storeMcpAccess(migrated, [mcpResult("docs"), mcpResult("docs", "connected", "claude-code")]);
  const { item } = await mcpAccessCheck(migrated);
  assert.equal(item?.status, "pass");
  assert.equal(item?.detail, "1 servers (connected=2, needs-auth=0, needs-approval=0, failed=0, unsupported=0, not-declared=0, unknown=0)");
});

test("doctor MCP access: a missing registry server is named", async (t) => {
  const root = fixture(t);
  registerMcp(root, "docs", "search");
  storeMcpAccess(root, [mcpResult("docs")]);
  const { item } = await mcpAccessCheck(root);
  assert.equal(item?.status, "warn");
  assert.equal(item?.detail, `no access results for docs/claude-code, search/claude-code, search/codex; ${mcpRefresh}`);
});

test("doctor MCP access: every expected server and vendor pair needs its own row", async (t) => {
  const root = fixture(t);
  registerMcp(root, "docs");
  // The shape a `check --vendor codex` leaves behind.
  storeMcpAccess(root, [mcpResult("docs")]);
  assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "warn", detail: `no access results for docs/claude-code; ${mcpRefresh}` });
  write(root, "ai-workflow.toon", toonFixtureText().replace("doctor:", "  mcp:\n    servers:\n      docs:\n        transport: stdio\n        vendors[2]: codex,cursor\ndoctor:"));
  assert.equal((await mcpAccessCheck(root)).item?.detail, `no access results for docs/cursor; ${mcpRefresh}`);
});

test("doctor MCP access: counts only the expected pairs, once each", async (t) => {
  const root = fixture(t);
  discoverMcpVendors(root);
  write(root, "ai-workflow.toon", toonFixtureText().replace("doctor:", "  mcp:\n    servers:\n      docs:\n        transport: stdio\n        vendors[1]: codex\ndoctor:"));
  // A cached Claude row from before the registry narrowed docs to Codex, and a repeated Codex row.
  storeMcpAccess(root, [mcpResult("docs", "unknown"), mcpResult("docs", "connected", "claude-code"), mcpResult("docs", "connected")]);
  assert.equal((await mcpAccessCheck(root)).item?.detail,
    "1 servers (connected=0, needs-auth=0, needs-approval=0, failed=0, unsupported=0, not-declared=0, unknown=1)");
});

test("doctor MCP access: unresolved vendors cannot pass a server expecting all", async (t) => {
  const root = fixture(t);
  registerMcp(root, "docs");
  write(root, ".project/skills/vendors.json", "{vendor text");
  storeMcpAccess(root, [mcpResult("docs")]);
  assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "warn", detail: "vendors unresolved; servers expecting all vendors cannot be checked" });
});

test("doctor MCP access: complete results at seven days pass with counts and start no process", async (t) => {
  const root = fixture(t);
  discoverMcpVendors(root);
  const baseline = await mcpAccessCheck(root);
  registerMcp(root, "docs", "search");
  storeMcpAccess(root, [
    mcpResult("docs"), mcpResult("docs", "connected", "claude-code"),
    mcpResult("search", "needs-auth"), mcpResult("search", "connected", "claude-code"),
    mcpResult("removed", "failed"),
  ], "2026-01-03T12:00:00.000Z");
  const { item, calls } = await mcpAccessCheck(root);
  assert.equal(item?.status, "pass");
  assert.equal(item?.detail, "2 servers (connected=3, needs-auth=1, needs-approval=0, failed=0, unsupported=0, not-declared=0, unknown=0)");
  assert.deepEqual(calls, baseline.calls);
  assert.ok(!calls.some((call) => /^(claude|codex|opencode|cursor-agent|git)$/.test(path.basename(call[0]))
    || call.some((arg) => path.basename(arg) === "mcp.mts")));
});

test("doctor MCP access: symlinked access results warn as unreadable", async (t) => {
  const root = fixture(t);
  registerMcp(root, "docs");
  storeMcpAccess(root, [mcpResult("docs")]);
  fs.renameSync(path.join(root, mcpAccessPath), path.join(root, "access-target.json"));
  fs.symlinkSync(path.join(root, "access-target.json"), path.join(root, mcpAccessPath));
  assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "warn", detail: "access-unreadable" });
});

test("doctor MCP access: invalid access data warns with fixed codes", async (t) => {
  const root = fixture(t);
  registerMcp(root, "docs");
  for (const [content, detail] of [
    ["{vendor text", "access-invalid"],
    [JSON.stringify({ schemaVersion: 2 }), "access-schema"],
    [JSON.stringify({ schemaVersion: 1, checkedAt: "2026-02-30T00:00:00Z", homes: {}, results: [] }), "access-invalid"],
    [JSON.stringify({ schemaVersion: 1, checkedAt: mcpNow, homes: {}, results: [mcpResult("docs", "vendor text")] }), "access-invalid"],
  ]) {
    write(root, mcpAccessPath, content);
    assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "warn", detail });
  }
});

/** A snapshot that passes as it stands; each case below breaks exactly one thing in it. */
function validMcpAccess(root: string) {
  registerMcp(root, "docs");
  return {
    schemaVersion: 1, checkedAt: mcpNow, homes: { codex: "HOME" } as Record<string, unknown>,
    results: [mcpResult("docs"), mcpResult("docs", "connected", "claude-code")] as unknown[],
  };
}

test("doctor MCP access: each field of access.json is validated", async (t) => {
  const root = fixture(t);
  const valid = validMcpAccess(root);
  const extraRow = (change: Record<string, unknown>) => ({ ...valid, results: [...valid.results, { ...mcpResult("docs"), ...change }] });
  const cases: [string, unknown][] = [
    ["server name", extraRow({ server: "Vendor Text" })],
    ["vendor name", extraRow({ vendor: "Vendor Text" })],
    ["declared shape", extraRow({ declared: "vendor text" })],
    ["declared state", extraRow({ declared: { state: "vendor text", scope: null } })],
    ["declared scope", extraRow({ declared: { state: "declared", scope: "vendor text" } })],
    ["undeclared scope", extraRow({ declared: { state: "not-declared", scope: "project" } })],
    ["reason", extraRow({ probe: { state: "unknown", reason: "vendor text" } })],
    ["fix", extraRow({ fix: "vendor text" })],
    ["home label", { ...valid, homes: { codex: "/vendor/text" } }],
    ["home vendor", { ...valid, homes: { "Vendor Text": "HOME" } }],
    ["timestamp format", { ...valid, checkedAt: "2026-01-10T12:00:00+00:00" }],
  ];
  write(root, mcpAccessPath, JSON.stringify(valid));
  assert.equal((await mcpAccessCheck(root)).item?.status, "pass");
  for (const [label, data] of cases) {
    write(root, mcpAccessPath, JSON.stringify(data));
    assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "warn", detail: "access-invalid" }, label);
  }
});

test("doctor MCP access: seven days passes and seven days plus one hour warns", async (t) => {
  const root = fixture(t);
  const valid = validMcpAccess(root);
  write(root, mcpAccessPath, JSON.stringify({ ...valid, checkedAt: "2026-01-03T12:00:00.000Z" }));
  assert.equal((await mcpAccessCheck(root)).item?.status, "pass");
  write(root, mcpAccessPath, JSON.stringify({ ...valid, checkedAt: "2026-01-03T11:00:00.000Z" }));
  assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "warn", detail: `access results are 7 days old; ${mcpRefresh}` });
});

test("doctor MCP access: the reader accepts exactly the writer's bound and no more", async (t) => {
  const root = fixture(t);
  const text = JSON.stringify(validMcpAccess(root));
  write(root, mcpAccessPath, text.padEnd(MAX_ACCESS_BYTES, " "));
  assert.equal((await mcpAccessCheck(root)).item?.status, "pass");
  write(root, mcpAccessPath, text.padEnd(MAX_ACCESS_BYTES + 1, " "));
  assert.deepEqual((await mcpAccessCheck(root)).item, { name: "MCP access", status: "warn", detail: "access-unreadable" });
});

test("doctor skill ignore rules: no registry passes", async (t) => {
  const { item } = await skillIgnoreCheck(fixture(t));
  assert.equal(item?.status, "pass");
  assert.equal(item?.detail, "no installed project skills");
});

test("doctor skill ignore rules: global-only skills pass", async (t) => {
  const root = fixture(t);
  write(root, ".project/skills/global.json", JSON.stringify({ locations: ["/elsewhere"] }));
  write(root, ".project/skills/registry.json", '{"schemaVersion":1,"skills":{}}');
  const { item } = await skillIgnoreCheck(root);
  assert.equal(item?.status, "pass");
  assert.equal(item?.detail, "no installed project skills");
});

test("doctor skill ignore rules: every rule present passes without running git or add-skill", async (t) => {
  const root = fixture(t);
  installSkill(root);
  write(root, ".gitignore", [packagesRule, ...wrapperRules, ""].join("\n"));
  const { item, calls } = await skillIgnoreCheck(root);
  assert.equal(item?.status, "pass");
  assert.ok(!calls.some((call) => call[0] === "git" || call.some((arg) => arg.includes("add-skill.mts") && !call.includes("--check"))));
});

test("doctor skill ignore rules: a missing packages rule fails and names it", async (t) => {
  const root = fixture(t);
  installSkill(root);
  write(root, ".gitignore", `${wrapperRules.join("\n")}\n`);
  const { item } = await skillIgnoreCheck(root);
  assert.equal(item?.status, "fail");
  assert.ok(item?.detail.startsWith(`missing ignore rule(s): ${packagesRule};`), item?.detail);
  assert.match(item?.detail ?? "", /add-skill\.mts update <id> --scope project --apply/);
  assert.match(item?.detail ?? "", /git rm -r --cached <path>/);
});

test("doctor skill ignore rules: a missing wrapper rule fails and names only that path", async (t) => {
  const root = fixture(t);
  installSkill(root);
  write(root, ".gitignore", `${packagesRule}\n.claude/skills/demo/\n`);
  const { item } = await skillIgnoreCheck(root);
  assert.equal(item?.status, "fail");
  assert.ok(item?.detail.startsWith("missing ignore rule(s): .agents/skills/demo/;"), item?.detail);
  assert.doesNotMatch(item?.detail ?? "", /\.claude\/skills\/demo|\.project\/skills\/packages/);
});

test("doctor skill ignore rules: installed skills without a .gitignore fail naming every rule", async (t) => {
  const root = fixture(t);
  installSkill(root);
  fs.rmSync(path.join(root, ".gitignore"), { force: true });
  const { item } = await skillIgnoreCheck(root);
  assert.equal(item?.status, "fail");
  for (const rule of [packagesRule, ...wrapperRules]) assert.ok(item?.detail.includes(rule), rule);
});

test("doctor skill ignore rules: a parent directory rule covers the packages rule", async (t) => {
  const root = fixture(t);
  installSkill(root);
  write(root, ".gitignore", [".project/skills/", ...wrapperRules, ""].join("\n"));
  const { item } = await skillIgnoreCheck(root);
  assert.equal(item?.status, "pass");
});

test("doctor skill ignore rules: an unreadable registry is information, not a second failure", async (t) => {
  const root = fixture(t);
  write(root, ".project/skills/registry.json", "not json");
  const { item } = await skillIgnoreCheck(root);
  assert.equal(item?.status, "info");
  assert.match(item?.detail ?? "", /not checked because the registry could not be read/);
});

test("runtime boundary fails unparsed production but warns for unparsed tests", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/scripts/broken.mts", "'unfinished");
  write(root, "ai-framework/scripts/broken.test.mts", "'unfinished");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const boundary = checks(capture.output).filter(item => item.name === "Runtime boundary");
  assert.ok(boundary.some(item => item.status === "fail" && /production: 0 violations, 1 unparsed/.test(item.detail) && /broken.mts:1 Source could not/.test(item.detail)));
  fs.rmSync(path.join(root, "ai-framework/scripts/broken.mts"));
  const tests = injected(root);
  await main(["--json"], tests.deps);
  const testBoundary = checks(tests.output).filter(item => item.name === "Runtime boundary");
  assert.equal(testBoundary.some(item => item.status === "fail"), false);
  assert.ok(testBoundary.some(item => item.status === "warn" && /1 unparsed sources/.test(item.detail)));
});
test("runtime boundary anchors test classification", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/a.test.dir/source.mts", "import 'node:fs';");
  write(root, "ai-framework/a.test.helper.mts", "import 'node:fs';");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(item => item.name === "Runtime boundary" && item.status === "fail" && /production: 2 violations/.test(item.detail)));
});
test("runtime boundary sanitizes printed control characters", async (t) => {
  const root = fixture(t);
  const capture = injected(root);
  const source = injectBoundaryFile(capture.deps, root, "forged\n\x1b[32mPASS.mts", "import 'node:fs';");
  await main(["--json"], capture.deps);
  const detail = checks(capture.output).filter(item => item.name === "Runtime boundary").map(item => item.detail).join("");
  assert.doesNotMatch(detail, /[\x00-\x1f\x7f-\x9f]/);
  assert.match(detail, /forged\[32mPASS/);
  assert.match(detail, /imports node:fs; use deps\.fs/);
  assert.ok(source.reads() > 0, "the scanner must inspect the virtual source");
});
test("runtime boundary enforces depth cap", async (t) => {
  const root = fixture(t);
  const nested = "ai-framework/" + Array(66).fill("d").join("/");
  write(root, nested + "/unsafe.mts", "import 'node:fs';");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const boundary = checks(capture.output).filter(item => item.name === "Runtime boundary");
  assert.ok(boundary.some(item => item.status === "fail" && /1 unparsed/.test(item.detail) && /:1 depth cap exceeded/.test(item.detail)));
  assert.ok(boundary.every(item => !/imports node:fs/.test(item.detail)), "must refuse rather than traverse the capped tree");
});
test("runtime boundary enforces visited cap", async (t) => {
  const root = fixture(t), capture = injected(root);
  const readdir = capture.deps.fs.readdirEntriesSync;
  const stat = capture.deps.fs.lstatSync;
  const dummy = stat(path.join(root, "ai-framework"));
  capture.deps.fs.readdirEntriesSync = file => file === path.join(root, "ai-framework")
    ? Array.from({ length: 10001 }, (_, i) => ({ name: `entry-${i}.txt`, isDirectory: () => false, isFile: () => true, isSymbolicLink: () => false }))
    : readdir(file);
  capture.deps.fs.lstatSync = file => /entry-\d+\.txt$/.test(file)
    ? { ...dummy, isDirectory: () => false, isFile: () => true, isSymbolicLink: () => false } : stat(file);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(item => item.name === "Runtime boundary" && item.status === "fail" && /ai-framework:1 visited entry cap exceeded/.test(item.detail)));
});
test("runtime boundary refuses directory symlinks", async (t) => {
  const root = fixture(t);
  write(root, "outside/hidden.mts", "import 'node:fs';");
  fs.symlinkSync(path.join(root, "outside"), path.join(root, ".opencode"), process.platform === "win32" ? "junction" : "dir");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(item => item.name === "Runtime boundary" && item.status === "fail" && /\.opencode:1 directory symlink refused/.test(item.detail)));
});
test("runtime boundary refuses child symlinks", async (t) => {
  const root = fixture(t);
  write(root, "outside/hidden.mts", "export const ok = 1;");
  const capture = injected(root);
  // File symlinks require elevated privilege or Developer Mode on Windows.
  const source = process.platform === "win32"
    ? injectBoundaryFile(capture.deps, root, "link.mts", "export const ok = 1;", true) : undefined;
  if (!source) fs.symlinkSync(path.join(root, "outside/hidden.mts"), path.join(root, "ai-framework/link.mts"), "file");
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(item => item.name === "Runtime boundary" && item.status === "fail" && /link.mts:1 child symlink refused/.test(item.detail)));
  if (source) assert.equal(source.reads(), 0, "a refused symbolic link must never be read");
});
test("runtime boundary filters source extensions", async (t) => {
  const root = fixture(t);
  for (const name of ["ignored.js", "ignored.txt", "ignored.mts.bak"]) write(root, "ai-framework/" + name, "import 'node:fs';");
  write(root, "ai-framework/clean.ts", "export const ok = 1;");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(item => item.name === "Runtime boundary" && item.status === "pass" && item.detail === "production: 0 violations, 0 unparsed"));
});
test("runtime boundary fails unreadable production paths", async (t) => {
  const root = fixture(t), capture = injected(root);
  const read = capture.deps.fs.readdirEntriesSync;
  capture.deps.fs.readdirEntriesSync = file => { if (file === path.join(root, "ai-framework")) throw new Error("denied"); return read(file); };
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(item => item.name === "Runtime boundary" && item.status === "fail" && /ai-framework:1 unreadable path/.test(item.detail)));
});

test("S5 strips bidi and controls in JSON and plain output", async (t) => {
  const root = fixture(t);
  const controls = "\u0001\u007f\u0085\u200e\u200f\u202a\u202b\u202c\u202d\u202e\u2066\u2067\u2068\u2069";
  for (const args of [["--json"], ["--no-color"]]) {
    const capture = injected(root);
    const source = injectBoundaryFile(capture.deps, root, "forged" + controls + ".mts", "import 'node:fs';");
    await main(args, capture.deps);
    const text = args.includes("--json") ? checks(capture.output).map(c => c.detail).join("") : capture.output.join("");
    assert.doesNotMatch(text, /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/);
    assert.match(text, /forged\.mts/);
    assert.match(text, /imports node:fs; use deps\.fs/);
    assert.ok(source.reads() > 0, "the scanner must inspect the virtual source");
  }
});
test("S7 boundary ignores non-directory scan roots", async (t) => {
  const root = fixture(t);
  write(root, ".opencode", "import 'node:fs';");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(c => c.name === "Runtime boundary" && c.detail === "production: 0 violations, 0 unparsed"));
});
test("S7 exhausted cap refuses later scan roots", async (t) => {
  const root = fixture(t), capture = injected(root);
  write(root, ".opencode/hidden.mts", "import 'node:fs';");
  const readdir = capture.deps.fs.readdirEntriesSync, stat = capture.deps.fs.lstatSync;
  const dummy = stat(path.join(root, "ai-framework"));
  capture.deps.fs.readdirEntriesSync = file => file === path.join(root, "ai-framework")
    ? Array.from({ length: 10000 }, (_, i) => ({ name: "entry-" + i + ".txt", isDirectory: () => false, isFile: () => true, isSymbolicLink: () => false }))
    : readdir(file);
  capture.deps.fs.lstatSync = file => /entry-\d+\.txt$/.test(file) ? { ...dummy, isDirectory: () => false, isFile: () => true, isSymbolicLink: () => false } : stat(file);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(c => c.name === "Runtime boundary" && c.status === "fail" && /\.opencode:1 visited entry cap exceeded/.test(c.detail)));
});

test("runtime boundary counts computed imports as advisories without failure", async (t) => {
  const root = fixture(t);
  write(root, ".claude/hooks/post-edit-check.mts", "import(fileUrl(resolveMain(tsDir, deps))); import(variable); const loader = require; process.env;");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const boundary = checks(capture.output).filter(item => item.name === "Runtime boundary");
  assert.ok(boundary.some(item => item.status === "pass" && item.detail === "production: 0 violations, 0 unparsed"));
  assert.equal(boundary.some(item => item.status === "fail" || item.status === "warn"), false);
  assert.ok(boundary.some(item => item.status === "info" && /3 computed imports/.test(item.detail) && /1 process globals/.test(item.detail)));
});

function codexHooks(userPromptCommand?: string, userTimeout?: number): string {
  const userPrompt = userPromptCommand === undefined
    ? []
    : [
        {
          description: "Gates Codex workflow phase prompts on Orca coordinator readiness.",
          hooks: [
            {
              type: "command",
              command: userPromptCommand,
              timeout: userTimeout ?? 12
            }
          ]
        }
      ];
  return JSON.stringify({
    description: "Gates Codex workflow phases on Orca coordinator readiness.",
    hooks: { UserPromptSubmit: userPrompt }
  }, null, 2);
}

test("doctor passes a valid Codex UserPromptSubmit startup registration", async (t) => {
  const root = fixture(t);
  write(root, ".codex/hooks.json", codexHooks(`AI_WORKFLOW_RUNNER=node node --experimental-strip-types --disable-warning=ExperimentalWarning "$(git rev-parse --show-toplevel)/ai-framework/hooks/scripts/orca-start-codex-hook.mts" --root "$(git rev-parse --show-toplevel)"`));
  write(root, "ai-framework/hooks/scripts/orca-start-codex-hook.mts", "export const value = 1;\n");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const results = checks(capture.output);
  assert.ok(results.some((item) => item.name === "Codex startup wiring" && item.status === "pass" && item.detail.includes("Node runner")));
  assert.ok(results.some((item) => item.name === ".codex/hooks.json" && item.status === "pass" && item.detail.includes("no retired token collector wiring")));
  assert.ok(results.some((item) => item.name === "ai-framework/hooks/scripts/orca-start-codex-hook.mts" && item.status === "pass"));
});

test("doctor fails hook files that still wire the retired token collector, naming the fix", async (t) => {
  const root = fixture(t);
  write(root, ".codex/hooks.json", JSON.stringify({ hooks: { SubagentStop: [{ matcher: "*", hooks: [{ type: "command", command: `node --experimental-strip-types --disable-warning=ExperimentalWarning "$(git rev-parse --show-toplevel)/ai-framework/hooks/scripts/token-consumption.mts" --vendor codex --event subagent-complete --root "$(git rev-parse --show-toplevel)"`, timeout: 5 }] }] } }, null, 2));
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const failed = checks(capture.output).find((item) => item.name === ".codex/hooks.json" && item.status === "fail" && item.detail.includes("retired token collector"));
  assert.ok(failed, "a leftover collector hook fails");
  assert.match(failed!.detail, /bundle-sync --apply/);
});

test("doctor also fails a hook that still runs the retired token-report or transcript-usage script", async (t) => {
  const root = fixture(t);
  write(root, ".claude/settings.json", JSON.stringify({ hooks: { Stop: [{ hooks: [{ type: "command", command: "node ai-framework/hooks/scripts/token-report.mts" }] }] } }));
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some((item) => item.name === ".claude/settings.json" && item.status === "fail" && item.detail.includes("retired token collector")));
});

test("doctor fails a missing Codex startup registration", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/hooks/scripts/orca-start-codex-hook.mts", "export const value = 1;\n");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some((item) => item.name === "Codex startup wiring" && item.status === "fail" && item.detail === ".codex/hooks.json missing"));
});

test("doctor fails a Codex startup hook registered under the wrong event", async (t) => {
  const root = fixture(t);
  const payload = {
    description: "Gates Codex workflow phases on Orca coordinator readiness.",
    hooks: {
      SubagentStop: [
        {
          description: "Gates Codex workflow phase prompts on Orca coordinator readiness.",
          hooks: [
            {
              type: "command",
              command: `AI_WORKFLOW_RUNNER=node node --experimental-strip-types --disable-warning=ExperimentalWarning "$(git rev-parse --show-toplevel)/ai-framework/hooks/scripts/orca-start-codex-hook.mts" --root "$(git rev-parse --show-toplevel)"`,
              timeout: 12
            }
          ]
        }
      ],
      UserPromptSubmit: [
        {
          matcher: "*",
          hooks: [
            {
              type: "command",
              command: `node "$(git rev-parse --show-toplevel)/ai-framework/hooks/scripts/session-ledger.mts"`,
              timeout: 5
            }
          ]
        }
      ]
    }
  };
  write(root, ".codex/hooks.json", JSON.stringify(payload, null, 2));
  write(root, "ai-framework/hooks/scripts/orca-start-codex-hook.mts", "export const value = 1;\n");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some((item) => item.name === "Codex startup wiring" && item.status === "fail" && /does not reference ai-framework\/hooks\/scripts\/orca-start-codex-hook\.mts/.test(item.detail)));
});

test("doctor fails a Codex startup registration missing the Node runner prefix", async (t) => {
  const root = fixture(t);
  write(root, ".codex/hooks.json", codexHooks(`node --experimental-strip-types --disable-warning=ExperimentalWarning "$(git rev-parse --show-toplevel)/ai-framework/hooks/scripts/orca-start-codex-hook.mts" --root "$(git rev-parse --show-toplevel)"`));
  write(root, "ai-framework/hooks/scripts/orca-start-codex-hook.mts", "export const value = 1;\n");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some((item) => item.name === "Codex startup wiring" && item.status === "fail" && /missing AI_WORKFLOW_RUNNER=node prefix/.test(item.detail)));
});


test("doctor rejects malformed Codex startup wiring fields", async (t) => {
  const command = 'workflow_root=$(git rev-parse --show-toplevel 2>/dev/null) || exit 2; AI_WORKFLOW_RUNNER=node node --experimental-strip-types --disable-warning=ExperimentalWarning "$workflow_root/ai-framework/hooks/scripts/orca-start-codex-hook.mts" --root "$workflow_root"';
  const cases = [
    { label: "missing flags", command: command.replace("--experimental-strip-types ", ""), reason: /Node compatibility flags/ },
    { label: "missing root", command: command.replace(' --root "$workflow_root"', ''), reason: /trusted --root/ },
    { label: "conflicting root", command: command.replace(' --root "$workflow_root"', ' --root "/untrusted"'), reason: /trusted --root/ },
    { label: "unbound root", command: command.replace("workflow_root=$(git rev-parse --show-toplevel 2>/dev/null) || exit 2; ", ""), reason: /trusted --root/ },
    { label: "wrong timeout", command, timeout: 5, reason: /timeout is not 12/ },
    { label: "wrong handler type", command, type: "prompt", reason: /not a command hook/ },
  ];
  for (const item of cases) {
    const root = fixture(t);
    const payload = JSON.parse(codexHooks(item.command, item.timeout));
    if (item.type) payload.hooks.UserPromptSubmit[0].hooks[0].type = item.type;
    write(root, ".codex/hooks.json", JSON.stringify(payload));
    const capture = injected(root);
    await main(["--json"], capture.deps);
    assert.ok(checks(capture.output).some(result => result.name === "Codex startup wiring" && result.status === "fail" && item.reason.test(result.detail)), item.label);
  }
});

test("doctor rejects malformed Codex startup JSON and objects", async (t) => {
  for (const content of ["{", "null", "{}", '{"hooks":null}', '{"hooks":{"UserPromptSubmit":[]}}']) {
    const root = fixture(t);
    write(root, ".codex/hooks.json", content);
    const capture = injected(root);
    await main(["--json"], capture.deps);
    assert.ok(checks(capture.output).some(result => result.name === "Codex startup wiring" && result.status === "fail"));
  }
});

test("doctor rejects shell text that mentions the adapter without running it", async (t) => {
  const invocation = 'AI_WORKFLOW_RUNNER=node node --experimental-strip-types --disable-warning=ExperimentalWarning "$(git rev-parse --show-toplevel)/ai-framework/hooks/scripts/orca-start-codex-hook.mts" --root "$(git rev-parse --show-toplevel)"';
  for (const command of [`echo '${invocation}'`, `# ${invocation}`, `${invocation}; echo done`, `true; # ${invocation}`]) {
    const root = fixture(t);
    write(root, ".codex/hooks.json", codexHooks(command));
    const capture = injected(root);
    await main(["--json"], capture.deps);
    assert.ok(checks(capture.output).some(result => result.name === "Codex startup wiring" && result.status === "fail" && /does not execute/.test(result.detail)), command);
  }
});

test("doctor passes the installed guarded Codex registration", async (t) => {
  const root = fixture(t);
  write(root, ".codex/hooks.json", fs.readFileSync(path.resolve(import.meta.dirname, "../../.codex/hooks.json"), "utf8"));
  const capture = injected(root);
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some(result => result.name === "Codex startup wiring" && result.status === "pass"));
});

test("project-owned model routing accepts a project's own routes and bundled routing stays the default", async (t) => {
  const root = fixture(t);
  write(root, ".claude/agents/probe.md", "---\nname: probe\nmodel: claude-sonnet-5-5\nprofile: standard\n---\n**Caveman mode:** x\nSub-agent dispatch: y\n");
  write(root, ".opencode/agents/probe.md", "---\nmodel: openai/gpt-5.6-terra\n---\nLoad .claude/agents/probe.md\n");
  write(root, ".codex/agents/probe.toml", 'name = "probe"\n');
  // The doctor now reads the project-root `ai-workflow.toon` `models` block. Under bundled
  // routing, a mirror whose `model:` does not match `models.opencode.standard.model` fails;
  // under `modelRouting: project` the same mirror passes (a project is allowed to ship its own
  // route) as long as the route is well-formed.
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: bundle\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: claude-haiku-5-5\n    standard:\n      model: claude-sonnet-5-5\n    deep:\n      model: claude-opus-5-5\n  opencode:\n    fast:\n      model: opencode-go/minimax-m3.1-flash-free\n    standard:\n      model: opencode-go/minimax-m3\n    deep:\n      model: opencode-go/kimi-k2.7-code\n  codex:\n    fast:\n      model: gpt-6-luna\n    standard:\n      model: gpt-6.1-sol\n    deep:\n      model: gpt-6-astra\n");
  const run = async (): Promise<Check[]> => {
    const capture = injected(root);
    await main(["--json"], capture.deps);
    return checks(capture.output);
  };
  const route = (items: Check[]): Check | undefined => items.find((item) => item.name === ".opencode/agents/probe.md" && /model/.test(item.detail));
  const codex = (items: Check[]): Check | undefined => items.find((item) => item.name === ".codex/agents/probe.toml" && /Codex model/.test(item.detail));

  const toonText = fs.readFileSync(path.join(root, "ai-workflow.toon"));
  const routingIn = (value: string) => write(root, "ai-workflow.toon", toonText.replace("modelRouting: bundle", `modelRouting: ${value}`));
  const routing = (items: Check[]): Check | undefined => items.find((item) => item.name === "Model routing");

  let items = await run();
  assert.equal(route(items)?.status, "fail", "doctor.modelRouting: bundle enforces the bundled route");
  assert.equal(codex(items)?.status, "fail");
  assert.match(routing(items)!.detail, /bundled routes enforced \(ai-workflow\.toon doctor\.modelRouting\)/);

  // ai-workflow.toon decides: a legacy file saying "project" is ignored (and named) while the toon exists.
  write(root, ".project/workflow-doctor.json", JSON.stringify({ schemaVersion: 1, modelRouting: "project" }));
  items = await run();
  assert.equal(route(items)?.status, "fail", "the toon's bundle routing wins over the legacy file");
  assert.match(routing(items)!.detail, /legacy \.project\/workflow-doctor\.json is ignored while ai-workflow\.toon exists/);
  fs.rmSync(path.join(root, ".project/workflow-doctor.json"));

  routingIn("project");
  items = await run();
  assert.equal(route(items)?.status, "pass", "a well-formed project route is accepted");
  assert.equal(codex(items), undefined, "a missing Codex model inherits the harness configuration");
  assert.equal(routing(items)?.status, "info");
  assert.match(routing(items)!.detail, /project-owned \(ai-workflow\.toon doctor\.modelRouting\)/);

  write(root, ".opencode/agents/probe.md", "---\nmodel: not a route\n---\nLoad .claude/agents/probe.md\n");
  assert.equal(route(await run())?.status, "fail", "a malformed route still fails in project mode");
  write(root, ".opencode/agents/probe.md", "---\nmodel: openai/gpt-5.6-terra\n---\nLoad .claude/agents/probe.md\n");

  // An invalid value is a toon problem, and the bundled routes stay enforced.
  routingIn("other");
  items = await run();
  assert.equal(items.find((item) => item.name === "ai-workflow.toon (mandatory)")?.status, "fail");
  assert.match(routing(items)!.detail, /bundled routes enforced: ai-workflow\.toon has problems/);
  assert.notEqual(route(items)?.status, "pass", "an invalid toon never accepts a project route");

  // Without a toon the legacy file is the fallback, still validated.
  fs.rmSync(path.join(root, "ai-workflow.toon"));
  write(root, ".project/workflow-doctor.json", JSON.stringify({ schemaVersion: 1, modelRouting: "project" }));
  assert.match(routing(await run())!.detail, /project-owned \(legacy \.project\/workflow-doctor\.json\)/);
  for (const body of ["not json", JSON.stringify({ schemaVersion: 2, modelRouting: "project" }), JSON.stringify({ schemaVersion: 1, modelRouting: "other" })]) {
    write(root, ".project/workflow-doctor.json", body);
    assert.equal(routing(await run())?.status, "fail", body);
  }
});

test("doctor Config validators check: absent is info, valid passes, unregistered slot and invalid TOON fail", async (t) => {
  const root = fixture(t);
  const example = fs.readFileSync(urlPath(new URL("../templates/ai-workflow.example.toon", import.meta.url)), "utf8");
  const cases: Array<[string | null, string, RegExp]> = [
    [null, "info", /absent; no validator slots in use/],
    [example, "pass", /integrations\.orca \(engine >=1\.4\.224, off\) and 0 other integration\(s\) in use, all registered/],
    [example.replace("doctor:\n", "  nosuchtool:\n    a: 1\ndoctor:\n"), "fail", /unregistered validator slot\(s\): unknown integration "nosuchtool"/],
    [example.replace("    engine: \">=1.4.224\"\n", ""), "fail", /integrations\.orca\.engine is required/],
    [example.replace(">=1.4.224", ">=1.4.224 <1.6.0 || ^2.0.0"), "pass", /engine >=1\.4\.224 <1\.6\.0 \|\| \^2\.0\.0, off/],
    [example.replace(">=1.4.224", "^^1.4"), "fail", /integrations\.orca\.engine is not a valid version range: .* at position \d+/],
    [example.replace(">=1.4.224", "1.5.0-beta.1"), "fail", /prerelease and build metadata are not supported at position 5/],
    ["schemaVersion: 3\n", "fail", /problem|refused/],
  ];
  for (const [body, status, detail] of cases) {
    fs.rmSync(path.join(root, "ai-workflow.toon"), { force: true });
    if (body !== null) write(root, "ai-workflow.toon", body);
    const capture = injected(root);
    await main(["--json"], capture.deps);
    const item = checks(capture.output).find((entry) => entry.name === "Config validators");
    assert.ok(item, String(body));
    assert.deepEqual([item.status, detail.test(item.detail)], [status, true], `${status}: ${item.detail}`);
  }
});

test("doctor Config validators check mentions leftover legacy files without failing", async (t) => {
  const root = fixture(t);
  write(root, "ai_workflow_env.json", "{}");
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const item = checks(capture.output).find((entry) => entry.name === "Config validators");
  assert.deepEqual([item?.status, /legacy file\(s\) still present: ai_workflow_env\.json/.test(item?.detail ?? "")], ["info", true]);
});

test("doctor syntax-checks runtime/config.mts and always lists config-migrate.mts (b1: unconditional)", async (t) => {
  const root = fixture(t);
  write(root, "ai-framework/scripts/runtime/config.mts", "export const a: number = 1;\n");
  // Run Node parsing under both test runners.
  const real = (capture: ReturnType<typeof injected>) => {
    const host = createTestDeps();
    capture.deps.proc.env = { ...capture.deps.proc.env, AI_WORKFLOW_RUNNER: "node" };
    capture.deps.child.run = async (command, args, options) => args.some((arg) => /\/(config|config-migrate)\.mts$/.test(arg)) ? host.child.run(process.versions.bun ? "node" : command, args, options) : { status: 0, signal: null, stdout: "", stderr: "" };
    return capture;
  };
  let capture = real(injected(root));
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some((item) => item.name === "ai-framework/scripts/runtime/config.mts" && item.status === "pass"));
  assert.ok(checks(capture.output).some((item) => item.name === "ai-framework/scripts/config-migrate.mts" && item.status === "fail"), "listed even when absent, and absence fails");
  write(root, "ai-framework/scripts/config-migrate.mts", "export const a: number = ;\n");
  capture = real(injected(root));
  await main(["--json"], capture.deps);
  assert.ok(checks(capture.output).some((item) => item.name === "ai-framework/scripts/config-migrate.mts" && item.status === "fail"));
});

test("doctor: a project-root ai-workflow.toon is mandatory — fails on absence with a copy-this-file message", async (t) => {
  const root = fixture(t);
  // No toon at the root.
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const mandatory = items.find((item) => item.name === "ai-workflow.toon (mandatory)");
  assert.ok(mandatory, "expected a 'ai-workflow.toon (mandatory)' check to be emitted");
  assert.equal(mandatory!.status, "fail");
  assert.match(mandatory!.detail, /absent and is mandatory/);
  assert.match(mandatory!.detail, /config-migrate\.mts --apply --root \./);
  assert.match(mandatory!.detail, /copy ai-framework\/templates\/ai-workflow\.example\.toon/);
});

test("doctor: mandatory toon check passes when a valid v3 toon with full models block is present", async (t) => {
  const root = fixture(t);
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: project\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  opencode:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  codex:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n");
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const mandatory = items.find((item) => item.name === "ai-workflow.toon (mandatory)");
  assert.equal(mandatory?.status, "pass", `expected pass; got ${mandatory?.status} — ${mandatory?.detail}`);
  assert.match(mandatory!.detail, /models.* block complete for 3 vendor/);
});

test("doctor: mandatory toon check fails when the models block is missing a vendor", async (t) => {
  const root = fixture(t);
  // Missing `opencode:` entirely.
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: project\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  codex:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n");
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const mandatory = items.find((item) => item.name === "ai-workflow.toon (mandatory)");
  assert.equal(mandatory?.status, "fail");
  assert.match(mandatory!.detail, /models\.opencode is missing or not an object/);
});

// --- checkToonMandatory mutant coverage (cycle 1 audit must-fix) ---

test("doctor: mandatory toon check fails when a vendor is missing a required profile", async (t) => {
  const root = fixture(t);
  // codex: only fast/standard, no deep.
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: project\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  opencode:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  codex:\n    fast:\n      model: a\n    standard:\n      model: b\n");
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const mandatory = items.find((item) => item.name === "ai-workflow.toon (mandatory)");
  assert.equal(mandatory?.status, "fail");
  assert.match(mandatory!.detail, /models\.codex\.deep is (required|missing or has no model id)/);
});

test("doctor: mandatory toon check fails when the toon has parse problems (unknown profile)", async (t) => {
  const root = fixture(t);
  // opencode.deep: profile key "turbo" is not in the allowlist → validateModels pushes a problem.
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: project\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  opencode:\n    fast:\n      model: a\n    standard:\n      model: b\n    turbo:\n      model: d\n  codex:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n");
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const mandatory = items.find((item) => item.name === "ai-workflow.toon (mandatory)");
  assert.equal(mandatory?.status, "fail");
  assert.match(mandatory!.detail, /has problems/);
});

test("doctor: mandatory toon check fails loudly when the toon is refused (e.g. symlinked)", async (t) => {
  const root = fixture(t);
  // Make the toon path a symlink to a missing target so `inspectPath` refuses it.
  const real = path.join(root, "outside.json");
  fs.writeFileSync(real, "{}");
  try { fs.unlinkSync(path.join(root, "ai-workflow.toon")); } catch { /* may not exist */ }
  fs.symlinkSync(real, path.join(root, "ai-workflow.toon"));
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const mandatory = items.find((item) => item.name === "ai-workflow.toon (mandatory)");
  assert.equal(mandatory?.status, "fail");
  assert.match(mandatory!.detail, /present but refused/);
});

// --- extractAgentProfile mutant coverage (cycle 1 audit must-fix) ---

test("doctor: extractAgentProfile reads profile: frontmatter; legacy model: prefix is a fallback", async (t) => {
  const root = fixture(t);
  // profile: deep, no model: line → deep.
  write(root, ".claude/agents/probe.md", "---\nname: probe\nprofile: deep\n---\n**Caveman mode:** x\nSub-agent dispatch: y\n");
  // Seed a v3 toon so the mandatory check passes and the agent check runs.
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: project\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  opencode:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  codex:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n");
  // Mirror files matching the toon.
  write(root, ".opencode/agents/probe.md", "---\nmodel: c\n---\nLoad .claude/agents/probe.md\n");
  write(root, ".codex/agents/probe.toml", "name = \"probe\"\nmodel = \"c\"\nmodel_reasoning_effort = \"high\"\n");
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  // No "no declared capability profile" warning for probe.
  assert.equal(items.find((item) => item.name === ".claude/agents/probe.md" && /no declared capability profile/.test(item.detail)), undefined);
});

test("doctor: extractAgentProfile no longer falls back to legacy claude-* model prefix (removed in Bet 2)", async (t) => {
  const root = fixture(t);
  // model: claude-opus-5-5 (legacy) without profile: → warn (the legacy fallback is removed per
  // the pinned decision `profile-detection-lives-in-frontmatter-not-in-the-model-id`).
  write(root, ".claude/agents/probe.md", "---\nname: probe\nmodel: claude-opus-5-5\n---\n**Caveman mode:** x\nSub-agent dispatch: y\n");
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: project\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  opencode:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  codex:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n");
  write(root, ".opencode/agents/probe.md", "---\nmodel: c\n---\nLoad .claude/agents/probe.md\n");
  write(root, ".codex/agents/probe.toml", "name = \"probe\"\nmodel = \"c\"\nmodel_reasoning_effort = \"high\"\n");
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const warn = items.find((item) => item.name === ".claude/agents/probe.md" && item.status === "warn");
  assert.ok(warn, "expected a warn for a canonical agent with no profile: (legacy fallback is removed)");
  assert.match(warn!.detail, /no declared capability profile/);
  // The cycle-1 patch pins the message to name the 2.28.0 fallback removal. A revert to the
  // pre-patch wording (which still includes "no declared capability profile") would keep the
  // assertion above green, so this second assertion pins the new wording.
  assert.match(warn!.detail, /legacy .* fallback was removed in 2\.28\.0/);
});

test("doctor: extractAgentProfile warns when neither profile: nor a legacy model prefix is present", async (t) => {
  const root = fixture(t);
  // No profile, no model with a known prefix → warn.
  write(root, ".claude/agents/probe.md", "---\nname: probe\ntools: [\"Read\"]\n---\n**Caveman mode:** x\nSub-agent dispatch: y\n");
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: project\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  opencode:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  codex:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n");
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const warn = items.find((item) => item.name === ".claude/agents/probe.md" && item.status === "warn");
  assert.ok(warn, "expected a warn for an agent with no profile and no legacy model prefix");
  assert.match(warn!.detail, /no declared capability profile/);
  // Same cycle-1 patch pin: the message must mention the 2.28.0 fallback removal.
  assert.match(warn!.detail, /legacy .* fallback was removed in 2\.28\.0/);
});

test("doctor: a canonical agent whose profile: value is outside {fast,standard,deep} warns and names the allowed set", async (t) => {
  const root = fixture(t);
  // profile: turbo (out of allowlist) → extractAgentProfile returns null → warn.
  write(root, ".claude/agents/probe.md", "---\nname: probe\nprofile: turbo\n---\n**Caveman mode:** x\nSub-agent dispatch: y\n");
  write(root, "ai-workflow.toon", "schemaVersion: 3\nruntime:\n  runner: node\nintegrations:\n  orca:\n    engine: \">=1.4.224\"\n    enabled: false\n    multiAgent: false\n    maxConcurrentWorkers: 3\n    maxRetriesPerTask: 1\ndoctor:\n  modelRouting: project\nskills:\n  modes:\n    caveman: full\nmodels:\n  claude:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  opencode:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n  codex:\n    fast:\n      model: a\n    standard:\n      model: b\n    deep:\n      model: c\n");
  const items = checks((await (async () => { const capture = injected(root); await main(["--json"], capture.deps); return capture.output; })()));
  const warn = items.find((item) => item.name === ".claude/agents/probe.md" && item.status === "warn");
  assert.ok(warn, "expected a warn for a canonical agent with an out-of-allowlist profile");
  assert.match(warn!.detail, /no declared capability profile/);
});

test("doctor: opencode.json top-level model: is set and agent.build.model override is absent (S3 Bet 2 contract)", async (t) => {
  // The doctor does not directly read .opencode/opencode.json (OpenCode does at runtime), but
  // a regression in the toon / opencode.json contract would silently drift the primary-agent
  // route. This test pins the contract: parse both files, assert the cross-reference.
  const { fs, path } = createTestDeps();
  const root = urlPath(new URL("../..", import.meta.url));
  // This pins the bundle repo's own files; an installed project owns its opencode.json (bundle-sync only flags it).
  if (!fs.existsSync(path.join(root, "VERSION"))) { t.skip("bundle-repo contract; opencode.json is project-owned in an install"); return; }
  const opencodePath = path.join(root, ".opencode", "opencode.json");
  const toonPath = path.join(root, "ai-workflow.toon");
  if (!fs.existsSync(toonPath)) return; // gitignored, absent in clean checkout
  const opencodeRaw = fs.readFileSync(opencodePath, "utf8");
  const opencode = JSON.parse(opencodeRaw);
  assert.ok(typeof opencode.model === "string" && opencode.model.length > 0, "opencode.json must have a top-level model: key");
  assert.equal(opencode.agent?.build?.model, undefined, "opencode.json must not have an agent.build.model override (removed in 2.28.0)");
  // The top-level model: must equal models.opencode.deep.model from the toon. Use a direct
  // line-by-line parser: find the `opencode:` line at indent-2 (the models block), then
  // walk forward to find `deep:` at indent-4, then `model:` at indent-6.
  const toonRaw = fs.readFileSync(toonPath, "utf8").split("\n");
  const opencodeLine = toonRaw.findIndex((l) => /^  opencode:\s*$/.test(l));
  assert.ok(opencodeLine > 0, "could not find `  opencode:` in the toon's models: block");
  const deepLine = toonRaw.findIndex((l, i) => i > opencodeLine && /^    deep:\s*$/.test(l));
  assert.ok(deepLine > opencodeLine, "could not find `    deep:` under opencode:");
  const modelLine = toonRaw[deepLine + 1];
  assert.ok(modelLine && /^      model:\s*(\S+)/.test(modelLine), "could not find `      model:` under opencode.deep:");
  const deepModel = modelLine.match(/^      model:\s*(\S+)/)[1];
  assert.equal(opencode.model, deepModel, "opencode.json top-level model: must equal models.opencode.deep.model");
});

test("doctor warns about graphify's raw git hooks and passes the workflow's overlay-aware ones", async (t) => {
  const root = fixture(t);
  write(root, ".project/knowledge/README.md", "# Knowledge\n");
  assert.equal(createTestDeps().child.runSync("git", ["init", "-q"], { cwd: root }).status, 0);
  const hookCheck = async (): Promise<Check | undefined> => {
    const capture = injected(root);
    await main(["--json"], capture.deps);
    return checks(capture.output).find((item) => item.name === "Graphify hooks");
  };
  assert.equal(await hookCheck(), undefined, "no hooks installed: nothing to report");
  write(root, ".git/hooks/post-checkout", "#!/bin/sh\n# graphify-checkout-hook-start\n( raw )\n# graphify-checkout-hook-end\n");
  const raw = await hookCheck();
  assert.equal(raw?.status, "warn");
  assert.match(raw!.detail, /post-checkout hook runs graphify's own rebuild.*graphify\.mts setup/);
  write(root, ".git/hooks/post-checkout", `#!/bin/sh\n${hookBlock("post-checkout")}\n`);
  assert.equal((await hookCheck())?.status, "pass");
  write(root, ".git/hooks/post-commit", `#!/bin/sh\n${hookBlock("pre-commit")}\n`);
  const older = await hookCheck();
  assert.equal(older?.status, "warn", "an after-commit rebuild leaves the graph uncommitted");
  assert.match(older!.detail, /post-commit rebuilds the graph after the commit.*graphify\.mts setup/);
});

test("doctor requires the Claude Orca start hooks with the Node runner; a bun-wired or missing hook fails", async (t) => {
  const root = fixture(t);
  const canonical = JSON.parse(fs.readFileSync(urlPath(new URL("../../.claude/settings.json", import.meta.url))));
  const wiring = async (): Promise<Check | undefined> => {
    const capture = injected(root);
    await main(["--json"], capture.deps);
    return checks(capture.output).find((item) => item.name === "Claude startup wiring");
  };
  write(root, ".claude/settings.json", JSON.stringify(canonical));
  assert.equal((await wiring())?.status, "pass");

  const bun = structuredClone(canonical);
  bun.hooks.PreToolUse[0].hooks[0].command = 'bun "$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/orca-start-hook.mts"';
  write(root, ".claude/settings.json", JSON.stringify(bun));
  const bunCheck = await wiring();
  assert.equal(bunCheck?.status, "fail");
  assert.match(bunCheck!.detail, /PreToolUse \(matcher "Skill"\) must run exactly AI_WORKFLOW_RUNNER=node node/);
  assert.doesNotMatch(bunCheck!.detail, /UserPromptExpansion/, "only the miswired event is named");

  const slow = structuredClone(canonical);
  slow.hooks.UserPromptExpansion[0].hooks[0].timeout = 30;
  write(root, ".claude/settings.json", JSON.stringify(slow));
  assert.match((await wiring())!.detail, /UserPromptExpansion .* with timeout 8/);

  const missing = structuredClone(canonical);
  delete missing.hooks.UserPromptExpansion;
  write(root, ".claude/settings.json", JSON.stringify(missing));
  assert.match((await wiring())!.detail, /UserPromptExpansion does not register orca-start-hook\.mts/);
});

interface CaptureGroup { matcher: string; hooks: { type: string; command: string; timeout?: number }[] }
function captureSettings(): { hooks: Record<string, CaptureGroup[]> } {
  return JSON.parse(fs.readFileSync(urlPath(new URL("../../.claude/settings.json", import.meta.url))));
}
async function captureWiring(root: string): Promise<Check> {
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const result = checks(capture.output).find((item) => item.name === "Claude capture wiring");
  assert.ok(result);
  return result;
}

test("doctor accepts all eight canonical capture registrations", async (t) => {
  const root = fixture(t);
  write(root, ".claude/settings.json", JSON.stringify(captureSettings()));
  assert.equal((await captureWiring(root)).status, "pass");
});

const captureMiswirings: [string, (group: CaptureGroup) => void][] = [
  ["echoed command", (group) => { group.hooks[0].command = "echo " + group.hooks[0].command; }],
  ["Bun command", (group) => { group.hooks[0].command = 'bun "workflow-capture.mts"'; }],
  ["missing timeout", (group) => { delete group.hooks[0].timeout; }],
  ["long timeout", (group) => { group.hooks[0].timeout = 30; }],
  ["shell suffix", (group) => { group.hooks[0].command += "; true"; }],
  ["wrong type", (group) => { group.hooks[0].type = "prompt"; }],
  ["wrong matcher", (group) => { group.matcher = "Skill"; }],
];
for (const [label, mutate] of captureMiswirings) {
  test(`doctor rejects capture ${label} and names only its event`, async (t) => {
    const root = fixture(t);
    const settings = captureSettings();
    const group = settings.hooks.Stop.find((entry) => entry.hooks.some((hook) => hook.command.includes("workflow-capture.mts")))!;
    mutate(group);
    write(root, ".claude/settings.json", JSON.stringify(settings));
    const result = await captureWiring(root);
    assert.equal(result.status, "fail");
    assert.match(result.detail, /^Stop /);
    assert.doesNotMatch(result.detail, /SessionStart|SessionEnd|Subagent|UserPrompt|PostToolUse|echo |; true/);
  });
}

for (const duplicate of [true, false]) {
  test(`doctor rejects ${duplicate ? "duplicate" : "missing"} capture registration`, async (t) => {
    const root = fixture(t);
    const settings = captureSettings();
    const groups = settings.hooks.PostToolUse;
    const index = groups.findIndex((entry) => entry.hooks.some((hook) => hook.command.includes("workflow-capture.mts")));
    if (duplicate) groups.push(structuredClone(groups[index]));
    else groups.splice(index, 1);
    write(root, ".claude/settings.json", JSON.stringify(settings));
    const result = await captureWiring(root);
    assert.equal(result.status, "fail");
    assert.equal(result.detail, "PostToolUse must register workflow-capture.mts exactly once");
  });
}

test("doctor warns for an install with no capture registrations", async (t) => {
  const root = fixture(t);
  const settings = captureSettings();
  for (const groups of Object.values(settings.hooks)) {
    for (const group of groups) group.hooks = group.hooks.filter((hook) => !hook.command.includes("workflow-capture.mts"));
  }
  write(root, ".claude/settings.json", JSON.stringify(settings));
  const result = await captureWiring(root);
  assert.equal(result.status, "warn");
  assert.equal(result.detail, "automatic workflow capture is not wired");
});

test("doctor rejects capture on an unexpected event without reflecting its name", async (t) => {
  const root = fixture(t);
  const settings = captureSettings();
  settings.hooks["PRIVATE-EVENT-MARKER"] = structuredClone(settings.hooks.SessionStart);
  write(root, ".claude/settings.json", JSON.stringify(settings));
  const result = await captureWiring(root);
  assert.equal(result.status, "fail");
  assert.equal(result.detail, "unexpected event registers workflow-capture.mts");
});

/*
 * Orca contract check (offline). The snapshot shape is the generator output from the real `orca agent-context --json` captured on 2026-11-23
 * (schemaVersion 1), trimmed to the five commands our scripts send (see orca-contract.test.mts for the full capture note).
 * The doctor never runs Orca: the sentinel test in orca-preflight.test.mts guards that, and the tests below assert no child process runs.
 */
const snapshotText = JSON.stringify({
  schemaVersion: 1, source: "orca agent-context --json", sourceSchemaVersion: 1,
  commands: {
    "orchestration worker-start": { flags: ["agent", "base-branch", "effort", "full", "json", "model", "name", "repo", "setup", "spec", "timeout-ms", "worktree"], retired: false },
    "orchestration worker-list": { flags: ["cursor", "full", "json", "limit", "terminal-state"], retired: false },
    status: { flags: ["json"], retired: false },
    "skills get": { flags: ["json"], retired: false },
    "agent installed": { flags: ["json"], retired: false },
  },
});

const snapshotWith = (change: (commands: Record<string, { flags: string[]; retired: boolean }>) => void): string => {
  const parsed = JSON.parse(snapshotText);
  change(parsed.commands);
  return JSON.stringify(parsed);
};

async function contractCheck(t: TestContext, options: { snapshot?: string | null; bundle?: boolean }): Promise<{ results: Check[]; calls: string[][] }> {
  const root = fixture(t);
  // bundle: false is a project with its own setup guide, which must not switch the bundle-only checks on.
  write(root, "SETUP.md", options.bundle !== false ? "# SETUP — Portable AI Development Workflow\n" : "# How to set up my app\n");
  if (options.snapshot !== null) write(root, "ai-framework/scripts/orca-contract.snapshot.json", options.snapshot ?? snapshotText);
  const capture = injected(root);
  const base = capture.deps.child.run;
  const contractCalls: string[][] = [];
  capture.deps.child.run = async (command, args, runOptions) => {
    if (command === "orca" || args[0] === "agent-context") { contractCalls.push([command, ...args]); throw new Error("doctor must never execute orca"); }
    return base(command, args, runOptions);
  };
  await main(["--json"], capture.deps);
  return { results: checks(capture.output).filter((item) => item.name === "Orca contract" || item.name.includes("orca-contract")), calls: contractCalls };
}

test("orca contract: a complete snapshot passes offline, never runs orca and never claims the live CLI was checked", async (t) => {
  const { results, calls } = await contractCheck(t, {});
  assert.deepEqual(results.map((item) => item.status), ["pass"]);
  assert.deepEqual(calls, []);
  assert.match(results[0].detail, /offline/);
  assert.match(results[0].detail, /orca-contract\.mts --check/);
  assert.doesNotMatch(results[0].detail, /live CLI (has|matches|contains)|in the live CLI/);
});

test("orca contract mutant: extra flags in the snapshot still pass", async (t) => {
  const { results } = await contractCheck(t, { snapshot: snapshotWith((commands) => { commands.status.flags.push("brand-new"); }) });
  assert.deepEqual(results.map((item) => item.status), ["pass"]);
});

test("orca contract mutant: a used flag missing from the snapshot fails and names the flag", async (t) => {
  const { results } = await contractCheck(t, { snapshot: snapshotWith((commands) => { commands["orchestration worker-start"].flags = commands["orchestration worker-start"].flags.filter((flag) => flag !== "agent"); }) });
  assert.equal(results.length, 1);
  assert.equal(results[0].status, "fail");
  assert.match(results[0].detail, /"orchestration worker-start" lacks flag --agent/);
});

test("orca contract mutant: a used command missing from the snapshot fails and names it", async (t) => {
  const { results } = await contractCheck(t, { snapshot: snapshotWith((commands) => { delete commands["skills get"]; }) });
  assert.equal(results[0].status, "fail");
  assert.match(results[0].detail, /"skills get" is missing/);
});

test("orca contract mutant: a used command marked Retired in the snapshot fails", async (t) => {
  const { results } = await contractCheck(t, { snapshot: snapshotWith((commands) => { commands.status.retired = true; }) });
  assert.equal(results[0].status, "fail");
  assert.match(results[0].detail, /"status" is marked Retired/);
});

test("orca contract mutant: a missing or unreadable snapshot is exactly one failure record naming the generator", async (t) => {
  for (const snapshot of [null, "{ not json"]) {
    const { results, calls } = await contractCheck(t, { snapshot });
    assert.equal(results.length, 1);
    assert.equal(results[0].status, "fail");
    assert.match(results[0].detail, /orca-contract\.snapshot\.json/);
    assert.match(results[0].detail, /bun ai-framework\/scripts\/orca-contract\.mts/);
    assert.deepEqual(calls, []);
  }
});

test("orca contract: the check runs only in the portable bundle repo", async (t) => {
  const { results, calls } = await contractCheck(t, { bundle: false, snapshot: null });
  assert.deepEqual(results, []);
  assert.deepEqual(calls, []);
});

test("the doctor's syntax-check list names every facts-*.mts script and its test", () => {
  const source = fs.readFileSync(urlPath(new URL("./workflow-doctor.mts", import.meta.url)));
  const directory = urlPath(new URL(".", import.meta.url));
  const facts = fs.readdirSync(directory).filter((file: string) => /^facts-[a-z-]+(\.test)?\.mts$/.test(file));
  assert.ok(facts.length >= 6, "the facts scripts were found");
  for (const file of facts) assert.ok(source.includes(`"ai-framework/scripts/${file}"`), `${file} is in the doctor's list`);
});

for (const file of ["skill-defaults.json", "skill-vendors.json"]) {
  for (const linked of [false, true]) {
    test(`doctor prints nothing from a ${linked ? "linked" : "broken"} bundled ${file}`, (t) => {
      const root = fixture(t), outside = fixture(t);
      const bundle = urlPath(new URL("..", import.meta.url));
      for (const folder of ["scripts", "integrations"])
        for (const entry of fs.readdirEntriesSync(path.join(bundle, folder)))
          if (entry.isFile()) write(root, `ai-framework/${folder}/${entry.name}`, fs.readFileSync(path.join(bundle, folder, entry.name)));
      for (const entry of fs.readdirEntriesSync(path.join(bundle, "scripts/runtime")))
        if (entry.isFile()) write(root, `ai-framework/scripts/runtime/${entry.name}`, fs.readFileSync(path.join(bundle, "scripts/runtime", entry.name)));
      const run = () => spawnSync(doctorNodeExecutable(), ["--experimental-strip-types", "--disable-warning=ExperimentalWarning", "ai-framework/scripts/workflow-doctor.mts", "--json"], { cwd: root, encoding: "utf8" });
      assert.doesNotThrow(() => JSON.parse(run().stdout), "clean baseline must produce a report");
      const target = path.join(root, "ai-framework/integrations", file);
      if (linked) {
        write(outside, "x.json", `${jsonMarker}{`);
        fs.rmSync(target);
        fs.symlinkSync(path.join(outside, "x.json"), target);
      } else write(root, `ai-framework/integrations/${file}`, `${jsonMarker}{`);
      const result = run();
      assert.equal((result.stdout + result.stderr).includes(jsonMarker), false, "file text reached the output");
      assert.equal(result.status, 1);
      assert.match(result.stderr, new RegExp(`could not load ai-framework/integrations/${file.replace(".", "\\.")}`));
    });
  }
}

test("doctor keeps the system message and project path out of a read failure", async (t) => {
  const root = fixture(t);
  fs.mkdirSync(path.join(root, ".claude/settings.json"), { recursive: true });
  const capture = injected(root);
  await main(["--json"], capture.deps);
  const found = checks(capture.output).filter((item) => /settings\.json/.test(`${item.name} ${item.detail}`) && item.status === "fail");
  assert.ok(found.some((item) => item.detail === ".claude/settings.json: could not read file"), JSON.stringify(found));
  assert.equal(found.some((item) => item.detail.includes("EISDIR") || item.detail.includes(root)), false, JSON.stringify(found));
});

test("doctor skill ignore rules: a symlinked or non-file .gitignore fails", async (t) => {
  for (const kind of ["symlink", "directory"]) {
    const root = fixture(t);
    installSkill(root);
    fs.rmSync(path.join(root, ".gitignore"), { force: true });
    if (kind === "symlink") {
      write(root, "elsewhere.txt", [packagesRule, ...wrapperRules, ""].join("\n"));
      fs.symlinkSync(path.join(root, "elsewhere.txt"), path.join(root, ".gitignore"));
    } else fs.mkdirSync(path.join(root, ".gitignore"));
    const { item } = await skillIgnoreCheck(root);
    assert.equal(item?.status, "fail", kind);
    assert.match(item?.detail ?? "", /regular file, not a symbolic link/, kind);
  }
});

test("doctor skill ignore rules: a wrapper directory with Git pattern characters fails", async (t) => {
  const root = fixture(t);
  installSkill(root, { custom: "[dev]/skills/demo/SKILL.md" });
  write(root, ".gitignore", `${packagesRule}\n[dev]/skills/demo/\n`);
  const { item } = await skillIgnoreCheck(root);
  assert.equal(item?.status, "fail");
  assert.match(item?.detail ?? "", /Git pattern characters/);
});
