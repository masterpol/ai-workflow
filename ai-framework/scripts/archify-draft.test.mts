import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createTestDeps } from "./runtime/test-helpers.mts";
import type { FsDeps, RuntimeDeps } from "./runtime/types.mts";
import {
  ARCHIFY_BIN, ArchifyDraftError, REPORT_DIRECTORY, WRITTEN_SUFFIX, archifyCommands, archifyInstalled, count, countBy, emptyCallout,
  formatTokens, inert, readPinned, recheckDirectory, reportDirectory, usd, writeOwned,
} from "./archify-draft.mts";

const real = createTestDeps();
const sha = (text: string): string => real.crypto.sha256Hex(text);

function project(): { root: string; deps: RuntimeDeps; done: () => void } {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "archify-draft-")));
  return { root, deps: real, done: () => fs.rmSync(root, { recursive: true, force: true }) };
}
/** Deps whose mutating fs calls run `before(name, args)` first; the hook may change the world or throw. */
function hooked(before: (name: string, args: unknown[]) => void, base: RuntimeDeps = real): RuntimeDeps {
  const wrapped = { ...base.fs } as Record<string, unknown>;
  for (const name of ["renameSync", "linkSync", "writeSync", "rmSync", "unlinkSync"]) {
    const original = (base.fs as unknown as Record<string, (...a: unknown[]) => unknown>)[name]!;
    wrapped[name] = (...args: unknown[]) => { before(name, args); return original.apply(base.fs, args); };
  }
  return { ...base, fs: wrapped as unknown as FsDeps };
}
const reportsIn = (root: string): string => path.join(root, ".project", "reports");
const isMarker = (target: unknown): boolean => String(target).endsWith(WRITTEN_SUFFIX);
const RECEIPT = "page.delivery.json";
const markerOf = (dir: { path: string }, name: string): string => fs.readFileSync(path.join(dir.path, `${name}${WRITTEN_SUFFIX}`), "utf8");

test("new file is written with a marker holding its hash", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    writeOwned(dir, "a.json", "one\n", deps);
    assert.equal(fs.readFileSync(path.join(dir.path, "a.json"), "utf8"), "one\n");
    assert.equal(markerOf(dir, "a.json"), `${sha("one\n")}\n`);
    assert.deepEqual(fs.readdirSync(dir.path).sort(), ["a.json", `a.json${WRITTEN_SUFFIX}`]);
  } finally { done(); }
});

test("replace is allowed when the marker matches, and the marker follows", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    writeOwned(dir, "a.json", "one\n", deps);
    writeOwned(dir, "a.json", "two\n", deps);
    assert.equal(fs.readFileSync(path.join(dir.path, "a.json"), "utf8"), "two\n");
    assert.equal(markerOf(dir, "a.json"), `${sha("two\n")}\n`);
  } finally { done(); }
});

test("replace is allowed when the Archify receipt matches", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    fs.writeFileSync(path.join(dir.path, "a.json"), "delivered\n");
    fs.writeFileSync(path.join(dir.path, RECEIPT), JSON.stringify({ specification: { sha256: sha("delivered\n") } }));
    writeOwned(dir, "a.json", "next\n", deps, { receipt: RECEIPT });
    assert.equal(fs.readFileSync(path.join(dir.path, "a.json"), "utf8"), "next\n");
  } finally { done(); }
});

test("a file nothing proves ours is refused with the default message and left alone", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    fs.writeFileSync(path.join(dir.path, "a.json"), "mine\n");
    assert.throws(() => writeOwned(dir, "a.json", "x\n", deps), (e: Error) => e instanceof ArchifyDraftError
      && e.message === "report-not-owned: .project/reports/a.json (no matching Archify receipt or a.json.written-sha256 record proves this tool wrote it; delete it if it is yours to discard, then run the report again)");
    assert.equal(fs.readFileSync(path.join(dir.path, "a.json"), "utf8"), "mine\n");
    assert.ok(!fs.existsSync(path.join(dir.path, `a.json${WRITTEN_SUFFIX}`)), "no marker is left for a refused write");
    // a receipt for other bytes, or a marker that is not a hash, prove nothing
    fs.writeFileSync(path.join(dir.path, RECEIPT), JSON.stringify({ specification: { sha256: sha("other") } }));
    fs.writeFileSync(path.join(dir.path, `a.json${WRITTEN_SUFFIX}`), "not a hash\n");
    assert.throws(() => writeOwned(dir, "a.json", "x\n", deps, { receipt: RECEIPT, notOwned: (n) => `custom ${n}` }), (e: Error) => e instanceof ArchifyDraftError && e.message === "custom a.json");
    assert.equal(fs.readFileSync(path.join(dir.path, "a.json"), "utf8"), "mine\n");
  } finally { done(); }
});

test("a symlink destination is refused and its target untouched", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    const outside = path.join(root, "outside.txt");
    fs.writeFileSync(outside, "keep\n");
    fs.symlinkSync(outside, path.join(dir.path, "a.json"));
    assert.throws(() => writeOwned(dir, "a.json", "x\n", deps), ArchifyDraftError);
    assert.equal(fs.readFileSync(outside, "utf8"), "keep\n");
  } finally { done(); }
});

test("names that are not plain file names are refused", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    for (const bad of ["../x", "a/b", "..", ".hidden", "a..b", "", "a\\b"]) assert.throws(() => writeOwned(dir, bad, "x", deps), ArchifyDraftError, bad);
    assert.deepEqual(fs.readdirSync(dir.path), []);
  } finally { done(); }
});

test("a symlinked .project or reports directory is refused", () => {
  for (const which of [".project", "reports"]) {
    const { root, deps, done } = project();
    try {
      const elsewhere = path.join(root, "elsewhere");
      fs.mkdirSync(elsewhere);
      if (which === ".project") fs.symlinkSync(elsewhere, path.join(root, ".project"));
      else { fs.mkdirSync(path.join(root, ".project")); fs.symlinkSync(elsewhere, path.join(root, ".project", "reports")); }
      assert.throws(() => reportDirectory(root, deps), ArchifyDraftError, which);
      assert.deepEqual(fs.readdirSync(elsewhere), []);
    } finally { done(); }
  }
});

test("reportDirectory pins root, .project and reports", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    assert.equal(dir.path, reportsIn(root));
    assert.deepEqual(dir.chain.map((l) => l.path), [root, path.join(root, ".project"), reportsIn(root)]);
    recheckDirectory(dir, deps);
    assert.equal(archifyInstalled(root, deps), false);
  } finally { done(); }
});

test("a chain swap between reportDirectory and writeOwned is refused", () => {
  for (const level of ["reports", ".project"]) {
    const { root, deps, done } = project();
    try {
      const dir = reportDirectory(root, deps);
      const victim = level === "reports" ? reportsIn(root) : path.join(root, ".project");
      fs.renameSync(victim, `${victim}-moved`);
      fs.mkdirSync(victim, { recursive: true });
      if (level === ".project") fs.mkdirSync(reportsIn(root));
      assert.throws(() => writeOwned(dir, "a.json", "x\n", deps), (e: Error) => e instanceof ArchifyDraftError && /changed/.test(e.message), level);
      assert.deepEqual(fs.readdirSync(reportsIn(root)), [], "nothing is written into the substitute");
    } finally { done(); }
  }
});

test("a chain swap in the middle of a write is refused before the data is published", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    let swapped = false;
    const wrapped = hooked(() => {});
    const originalRename = wrapped.fs.renameSync;
    // swap right after the marker lands: the next re-check must see it
    wrapped.fs.renameSync = (from: string, to: string) => {
      originalRename(from, to);
      if (isMarker(to) && !swapped) {
        swapped = true;
        fs.renameSync(reportsIn(root), `${reportsIn(root)}-moved`);
        fs.mkdirSync(reportsIn(root));
      }
    };
    assert.throws(() => writeOwned(dir, "a.json", "x\n", wrapped), ArchifyDraftError);
    assert.deepEqual(fs.readdirSync(reportsIn(root)), []);
    assert.ok(!fs.existsSync(path.join(`${reportsIn(root)}-moved`, "a.json")));
  } finally { done(); }
});

test("a destination swapped just before a replace is refused, the foreign file kept, the marker restored", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    writeOwned(dir, "a.json", "one\n", deps);
    const destination = path.join(dir.path, "a.json");
    const wrapped = hooked((name, args) => {
      if (name === "renameSync" && isMarker(args[1])) { fs.rmSync(destination); fs.writeFileSync(destination, "foreign\n"); }
    });
    assert.throws(() => writeOwned(dir, "a.json", "two\n", wrapped), ArchifyDraftError);
    assert.equal(fs.readFileSync(destination, "utf8"), "foreign\n");
    assert.deepEqual(fs.readdirSync(dir.path).sort(), ["a.json", `a.json${WRITTEN_SUFFIX}`]);
    assert.equal(markerOf(dir, "a.json"), `${sha("one\n")}\n`, "the previous marker is restored");
  } finally { done(); }
});

test("a file that appears at a new destination before the link is refused and kept", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    const destination = path.join(dir.path, "a.json");
    const wrapped = hooked((name) => { if (name === "linkSync") fs.writeFileSync(destination, "foreign\n"); });
    assert.throws(() => writeOwned(dir, "a.json", "x\n", wrapped), /report-not-owned/);
    assert.equal(fs.readFileSync(destination, "utf8"), "foreign\n");
    assert.deepEqual(fs.readdirSync(dir.path), ["a.json"], "no marker and no temp file are left");
  } finally { done(); }
});

test("a temp file swapped before publish is refused and the foreign file is not deleted", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    let foreign = "";
    const wrapped = hooked((name, args) => {
      if (name === "renameSync" && isMarker(args[1]) && !foreign) {
        const entries = fs.readdirSync(dir.path).filter((n) => n.startsWith("a.json.tmp-"));
        assert.equal(entries.length, 1);
        foreign = path.join(dir.path, entries[0]!);
        fs.rmSync(foreign);
        fs.writeFileSync(foreign, "foreign temp\n");
      }
    });
    assert.throws(() => writeOwned(dir, "a.json", "x\n", wrapped), /report-not-owned/);
    assert.equal(fs.readFileSync(foreign, "utf8"), "foreign temp\n", "cleanup removes only the inode it created");
    assert.ok(!fs.existsSync(path.join(dir.path, "a.json")));
  } finally { done(); }
});

test("the marker is written before the data; a failed data publish restores the previous marker", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    writeOwned(dir, "a.json", "one\n", deps);
    const destination = path.join(dir.path, "a.json");
    let markerAtPublish = "";
    const failing = hooked((name, args) => {
      if (name === "renameSync" && args[1] === destination) {
        markerAtPublish = markerOf(dir, "a.json");
        throw Object.assign(new Error("disk full"), { code: "ENOSPC" });
      }
    });
    assert.throws(() => writeOwned(dir, "a.json", "two\n", failing), /disk full/);
    assert.equal(markerAtPublish, `${sha("two\n")}\n${sha("one\n")}\n`, "the new hash was recorded before the data moved");
    assert.equal(fs.readFileSync(destination, "utf8"), "one\n");
    assert.equal(markerOf(dir, "a.json"), `${sha("one\n")}\n`, "restored byte for byte");
    assert.deepEqual(fs.readdirSync(dir.path).sort(), ["a.json", `a.json${WRITTEN_SUFFIX}`]);
    writeOwned(dir, "a.json", "two\n", deps);
    assert.equal(fs.readFileSync(destination, "utf8"), "two\n");
  } finally { done(); }
});

test("a failed first publish removes the marker it wrote", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    let markerSeen = false;
    // no hard links here (EIO from link), and the fallback rename fails too
    const failing = hooked((name, args) => {
      if (name === "linkSync") { markerSeen = fs.existsSync(path.join(dir.path, `a.json${WRITTEN_SUFFIX}`)); throw Object.assign(new Error("io"), { code: "EIO" }); }
      if (name === "renameSync" && !isMarker(args[1])) throw new Error("disk gone");
    });
    assert.throws(() => writeOwned(dir, "a.json", "one\n", failing), /disk gone/);
    assert.ok(markerSeen, "the marker existed before the data publish");
    assert.deepEqual(fs.readdirSync(dir.path), []);
  } finally { done(); }
});

test("a crash between marker and data leaves a file the next run still owns", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    writeOwned(dir, "a.json", "one\n", deps);
    const destination = path.join(dir.path, "a.json");
    // the process "dies" at the data rename: nothing after it can run, so neither the restore nor the cleanup happens
    let dead = false;
    const dying = hooked((name, args) => {
      if (dead) throw new Error("process is gone");
      if (name === "renameSync" && args[1] === destination) { dead = true; throw new Error("killed"); }
    });
    assert.throws(() => writeOwned(dir, "a.json", "two\n", dying), /killed|gone/);
    assert.equal(fs.readFileSync(destination, "utf8"), "one\n", "the destination is untouched");
    fs.writeFileSync(path.join(dir.path, `a.json${WRITTEN_SUFFIX}`), `${sha("two\n")}\n${sha("one\n")}\n`);
    writeOwned(dir, "a.json", "three\n", real);
    assert.equal(fs.readFileSync(destination, "utf8"), "three\n");
    assert.equal(markerOf(dir, "a.json"), `${sha("three\n")}\n`);
    // the other side of the window: data published, marker never collapsed (new hash first, old second)
    fs.writeFileSync(path.join(dir.path, `a.json${WRITTEN_SUFFIX}`), `${sha("three\n")}\n${sha("older\n")}\n`);
    writeOwned(dir, "a.json", "four\n", real);
    assert.equal(fs.readFileSync(destination, "utf8"), "four\n");
  } finally { done(); }
});

test("a crash with the marker already written (no restore possible) is still owned next run", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    writeOwned(dir, "a.json", "one\n", deps);
    const destination = path.join(dir.path, "a.json");
    let dead = false;
    let markerAtCrash = "";
    const dying = hooked((name, args) => {
      if (dead) throw new Error("process is gone");
      if (name === "renameSync" && args[1] === destination) { dead = true; markerAtCrash = markerOf(dir, "a.json"); throw new Error("killed"); }
    });
    assert.throws(() => writeOwned(dir, "a.json", "two\n", dying), /killed|gone/);
    // The restore is blocked ("dead"), so the marker the crash left is the two-hash one.
    assert.equal(markerAtCrash, `${sha("two\n")}\n${sha("one\n")}\n`);
    assert.equal(markerOf(dir, "a.json"), `${sha("two\n")}\n${sha("one\n")}\n`);
    writeOwned(dir, "a.json", "three\n", real);
    assert.equal(fs.readFileSync(destination, "utf8"), "three\n");
  } finally { done(); }
});

test("a foreign marker (symlink or oversized) is left alone; without a receipt the write is refused naming the marker", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    const outside = path.join(root, "outside.txt");
    fs.writeFileSync(outside, "keep\n");
    fs.symlinkSync(outside, path.join(dir.path, `a.json${WRITTEN_SUFFIX}`));
    assert.throws(() => writeOwned(dir, "a.json", "one\n", deps), /a\.json\.written-sha256 is not a hash record this tool wrote/);
    assert.equal(fs.readFileSync(outside, "utf8"), "keep\n");
    assert.equal(fs.existsSync(path.join(dir.path, "a.json")), false, "nothing is published that the next run could not prove");
    assert.ok(fs.lstatSync(path.join(dir.path, `a.json${WRITTEN_SUFFIX}`)).isSymbolicLink());
    // With a receipt the delivery can still prove the file: the data publishes and the foreign marker is kept.
    fs.rmSync(path.join(dir.path, `a.json${WRITTEN_SUFFIX}`));
    fs.writeFileSync(path.join(dir.path, `a.json${WRITTEN_SUFFIX}`), "x".repeat(200));
    writeOwned(dir, "a.json", "one\n", deps, { receipt: "a.delivery.json" });
    assert.equal(fs.readFileSync(path.join(dir.path, "a.json"), "utf8"), "one\n");
    assert.equal(markerOf(dir, "a.json"), "x".repeat(200));
  } finally { done(); }
});

test("a concurrent run that changed the marker makes this run fail without overwriting that run's record", () => {
  const { root, deps, done } = project();
  try {
    const dir = reportDirectory(root, deps);
    writeOwned(dir, "a.json", "old\n", deps);
    let raced = false;
    const racing = { ...deps, fs: { ...deps.fs, openSync: (file: string, flags: string, mode?: number) => {
      // Run A completes in full while run B (this call) is between reading the marker and publishing its own.
      if (!raced && flags === "wx" && String(file).includes(`${WRITTEN_SUFFIX}.tmp-`)) { raced = true; writeOwned(dir, "a.json", "A\n", deps); }
      return deps.fs.openSync(file, flags, mode);
    } } } as typeof deps;
    assert.throws(() => writeOwned(dir, "a.json", "B\n", racing), /changed while it was written/);
    assert.ok(raced);
    assert.equal(fs.readFileSync(path.join(dir.path, "a.json"), "utf8"), "A\n");
    assert.equal(markerOf(dir, "a.json"), `${sha("A\n")}\n`);
    writeOwned(dir, "a.json", "next\n", deps);
    assert.equal(fs.readFileSync(path.join(dir.path, "a.json"), "utf8"), "next\n", "the next run still owns the file");
  } finally { done(); }
});

test("readPinned refuses symlinks, directories and oversized files", () => {
  const { root, deps, done } = project();
  try {
    fs.writeFileSync(path.join(root, "f"), "abc");
    fs.symlinkSync(path.join(root, "f"), path.join(root, "l"));
    assert.equal(new TextDecoder().decode(readPinned(deps, path.join(root, "f"), 10)!.bytes), "abc");
    assert.equal(readPinned(deps, path.join(root, "f"), 2), null);
    assert.equal(readPinned(deps, path.join(root, "l"), 10), null);
    assert.equal(readPinned(deps, root, 10), null);
    assert.equal(readPinned(deps, path.join(root, "missing"), 10), null);
  } finally { done(); }
});

test("labels named like Object internals are counted, not lost", () => {
  const labels = ["__proto__", "constructor", "toString", "hasOwnProperty", "__proto__", "plain"];
  const counted = countBy(labels);
  assert.equal(counted.get("__proto__"), 2);
  assert.equal(counted.get("constructor"), 1);
  assert.equal(counted.get("toString"), 1);
  assert.equal(counted.get("plain"), 1);
  assert.equal(counted.size, 5);
  const counter = count();
  for (const label of labels) counter.add(label);
  assert.equal(counter.map.get("__proto__"), 2);
  assert.equal(counter.map.get("toString"), 1);
});

test("inert and number formats keep their output", () => {
  assert.equal(inert("<b>`x`*[a](b)|{c}\\~_#!"), "‹b›'x'∗(a)(b)¦(c)/--№.");
  assert.equal(inert("a".repeat(300)).length, 200);
  assert.equal(inert("a\nb\r\u202e\u0000c\u2028d"), "a b c d", "line breaks, controls and bidi overrides become one space");
  assert.equal(formatTokens(999), "999");
  assert.equal(formatTokens(1500), "1.5k");
  assert.equal(formatTokens(2_500_000), "2.5M");
  assert.equal(formatTokens(3_210_000_000), "3.21B");
  assert.equal(usd(1234567.891), "$1,234,567.89");
  assert.equal(usd(0), "$0.00");
});

test("archify commands are the fixed validate and deliver lines", () => {
  assert.deepEqual(archifyCommands("t.explainer.json", "t.html"), {
    validate: `ARCHIFY_UPDATE_CHECK_DISABLED=1 node ${ARCHIFY_BIN} validate explainer ${REPORT_DIRECTORY}/t.explainer.json --json`,
    deliver: `ARCHIFY_UPDATE_CHECK_DISABLED=1 node ${ARCHIFY_BIN} deliver explainer ${REPORT_DIRECTORY}/t.explainer.json ${REPORT_DIRECTORY}/t.html --json`,
  });
});

const here = path.dirname(new URL(import.meta.url).pathname);
const repoRoot = path.join(here, "../..");
// ARCHIFY_TEST_ROOT lets a checkout without the (Git-ignored) skill package point at one that has it.
const archifyRoot = [repoRoot, process.env.ARCHIFY_TEST_ROOT ?? ""].find((r) => r && fs.existsSync(path.join(r, ARCHIFY_BIN)));

test("emptyCallout names the window and unit and validates in Archify", (t) => {
  const callout = emptyCallout("Workflow runs", "the last 30 days", "workflow runs");
  assert.equal(callout.type, "callout");
  assert.match(callout.id, /^[a-zA-Z][a-zA-Z0-9_-]*$/);
  assert.equal(callout.text, "No workflow runs were recorded in the last 30 days.");
  assert.equal(emptyCallout("<x>", "w", "u").title, "‹x›");
  if (!archifyRoot) { t.skip("Archify is not installed here"); return; }
  const { root, done } = project();
  try {
    const draft = {
      schema_version: 1, diagram_type: "explainer",
      meta: { id: "empty", title: "Empty", locale: "en", feedback_links: false },
      answer: { summary: "Nothing recorded.", reasons: ["A fixture."], scope: "Test." },
      panels: [{ id: "p", title: "Panel", blocks: [callout] }],
      sources: [{ id: "src", title: "Fixture", path: "ai-framework/scripts/archify-draft.mts" }],
    };
    const file = path.join(root, "draft.explainer.json");
    fs.writeFileSync(file, JSON.stringify(draft));
    const run = spawnSync(process.execPath, [path.join(archifyRoot, ARCHIFY_BIN), "validate", "explainer", file, "--json"], {
      cwd: repoRoot, env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: "1" }, encoding: "utf8",
    });
    assert.equal(run.status, 0, `${run.stdout}${run.stderr}`);
  } finally { done(); }
});
