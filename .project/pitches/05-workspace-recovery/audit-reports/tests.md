# Test-coverage review — `--local` view for `workspace-report.mts`

**Role:** test-coverage-checker (`ai-framework/rules/testing.md`)
**Scope:** the `--local` view added to `ai-framework/scripts/workspace-report.mts`, its `.test.mts`, `ai-framework/docs/what-you-get.md`, `README.md`
**Contract:** `contract/expected.md` §Behavior (S1 contract) and §Exit criteria (S1)
**Work folder:** `.../scratchpad/ws05-audit/tests/work` (read-only review; all probes under `work/probe/`)
**Date:** 2026-11-28

---

## Verdict

**The exit criterion "Then `T ai-framework/scripts/workspace-report.test.mts` and `bun test` on it exit 0" is not met.** The suite is red on the branch under review: **28 tests, 27 pass, 1 fail** (Node and Bun agree).

The failing test is the one that encodes the contract's *exact-path* rule. It fails because the **implementation** is wrong, not because the test is wrong: `localNote` matches the rebuild note with `name.startsWith("ast")` instead of an exact name, so a look-alike folder `graphify-out/cache/ast-old` is told it "can be made again". The contract says the note applies to `graphify-out/cache/ast` and `graphify-out/cache/stat-index.json` only.

A one-character-class change to the implementation (`startsWith("ast")` → `=== "ast"`) takes the suite to **28/28 pass**. That mutant is the proof: the test is a correct guard, and the code it guards is broken.

Because that test fails on the branch, it currently supplies **no signal** for the rules it also asserts. Removing it from the file leaves 5 contract rules with **no guarding test at all**, confirmed by mutation testing (details below).

---

## Findings

### must-fix

---

#### 1. `ai-framework/scripts/workspace-report.mts:176` — rebuild note matches by prefix, not by exact path

**Rule violated** — contract §Behavior, note table row 1:

> `graphify-out/cache/ast` (folder), `graphify-out/cache/stat-index.json` (file) | can be made again by `node ai-framework/scripts/graphify.mts` …

and §Behavior: "**Notes** are fixed text, chosen by the **exact path** and entry type", plus §Exit criteria: "a look-alike name (`cache/ast-old`, …) gets `unknown`".

The implementation uses a prefix match:

```ts
const rebuild = (name.startsWith("ast") && kind === "folder") || (name === "stat-index.json" && kind === "file");
```

`ast-old` therefore receives "can be made again by node ai-framework/scripts/graphify.mts …" — a note that promises the folder is disposable/rebuildable when it is not a known cache entry. This is exactly the failure mode the risk table names: *"A note read as permission to delete"*.

**Concrete failure scenario.** A project has `graphify-out/cache/ast-old/` (a stale folder from an older tool version, or user data). The report tells the user it "can be made again" by re-running `graphify.mts`, which the contract only promises for the exact `ast` folder. `graphify.mts` does not rebuild `ast-old`, so following the note loses the folder's contents.

**Command and output** (run in the work folder):

```
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workspace-report.test.mts
✖ uses exact names and types for every local note (48.242167ms)
ℹ tests 28
ℹ pass 27
ℹ fail 1

✖ failing tests:
✖ uses exact names and types for every local note (48.242167ms)
  AssertionError [ERR_ASSERTION]: graphify-out/cache/ast-old
  + actual - expected
  [
    'folder',
  +   'can be made again by node ai-framework/scripts/graphify.mts (needs uv, and the network if uv has not stored the tool; also rewrites the tracked graph files)'
  -   'unknown: ask before touching'
  ]
```

Bun agrees:

```
$ bun test ai-framework/scripts/workspace-report.test.mts
(fail) uses exact names and types for every local note [45.13ms]
 27 pass
 1 fail
Ran 28 tests across 1 file. [2.13s]
```

**Mutant proof that the test is a correct guard** (`probe/mutants/m-note-exact-rebuild.mts`, the one-token fix):

```
$ cp probe/mutants/m-note-exact-rebuild.mts probe/mutants/workspace-report.mts
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test workspace-report.test.mts
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

**Fix:** change `name.startsWith("ast")` to `name === "ast"` at `workspace-report.mts:176`, and keep the existing assertion at `workspace-report.test.mts:513`.

**Note on the sibling look-alike:** `stat-index.json` is matched exactly and is already correct (`stat-index.json.bak` → `unknown`, verified by probe `probe/mutants/r2.mts`).

---

#### 2. `ai-framework/scripts/workspace-report.test.mts:505` — the only test covering five contract rules is red, so five rules have no guard

**Rule violated** — `ai-framework/rules/testing.md` §Guards and Fixes:

> ✅ For every security guard or bound, remove or loosen it once and confirm a test fails. Record survivors: a survivor is either a missing test or a redundant layer.

**Concrete failure scenario.** The test at `workspace-report.test.mts:505` ("uses exact names and types for every local note") is the sole assertion source for the `semantic*` glob note, the `graphify-out/YYYY-MM-DD` dated-copy note, the date-named-**file** → `unknown` rule, the `.project/skills/packages` note, and the `.project/evals/runs` / `.project/metrics` note. Because it aborts at the first failing assertion (`ast-old`, the first entry that mismatches), the five later assertions in the same loop are never reached. A future edit that breaks any one of them — for example changing `RESULTS.includes(folder)` to `folder === ".project/metrics"` — would leave the suite green in every run where `ast-old` is already failing, and the breakage would ship.

**Command and output.** I removed the one red test from a copy of the test file and ran 25 mutants against it. Each mutant was first proven to change the report (otherwise it is a no-op and proves nothing); the ones below are **effective** (the report changes) and **survive** (0 tests fail):

```
$ ./probe/survivors.sh base.mts m-note-exact-rebuild.mts m-note-semantic-glob.mts \
    m-note-date-folder-only.mts m-packages-note.mts m-results-note.mts m-missing-folder-left-out.mts

== base.mts                                ℹ pass 27 ℹ fail 0
== m-note-exact-rebuild.mts                ℹ pass 27 ℹ fail 0     <-- effective, no guard
== m-note-semantic-glob.mts                ℹ pass 27 ℹ fail 0     <-- effective, no guard
== m-note-date-folder-only.mts             ℹ pass 27 ℹ fail 0     <-- effective, no guard
== m-packages-note.mts                     ℹ pass 27 ℹ fail 0     <-- effective, no guard
== m-results-note.mts                      ℹ pass 27 ℹ fail 0     <-- effective, no guard
== m-missing-folder-left-out.mts           ℹ pass 27 ℹ fail 0     <-- effective, no guard
```

Each mutant's effect was confirmed against the base report (`probe/mutants/compare.mts`), which prints `DIFFERS (mutant is effective)` for all six.

**The six rules with no guard, and what the base implementation actually does** (probes `probe/mutants/r2.mts`, `r7.mts`, `r8.mts`, `r9.mts`):

| # | Contract rule | Source | Base behaviour | Guarded? |
|---|---|---|---|---|
| a | `graphify-out/cache/semantic*` → "may hold results that cost model calls" | `workspace-report.mts:180` | **correct** — `semantic`, `semantic-local`, `semanticX` all match; `Semantic-other` → `unknown` | **no** |
| b | `graphify-out/YYYY-MM-DD` **file** → `unknown` (the note is for folders, whole name) | `workspace-report.mts:182-185` | **correct** — `2026-11-28` (file) → `unknown`, `2026-11-27` (folder) → dated-copy note | **no** |
| c | children of `.project/skills/packages` → "managed by /add-skill" | `workspace-report.mts:187` | **correct** | **no** |
| d | children of `.project/evals/runs`, `.project/metrics` → "may hold results that exist nowhere else" | `workspace-report.mts:186` | **correct** | **no** |
| e | a **missing folder is left out** of the `local` array | `workspace-report.mts:239-243` | **correct** | **no** |
| f | exact-name rebuild note (`ast`) | `workspace-report.mts:176` | **wrong** (`ast-old` matches) | yes, but the guard is red (finding 1) |

Note the difference in character: (a)–(e) are **test gaps only** — the code is right today, but nothing holds it in place. (f) is a **code defect** — see finding 1.

**Fix.** After fixing the implementation, split `workspace-report.test.mts:505` so each rule has its own green test, and add one for the missing-folder rule. A test that loops over many cases and aborts at the first mismatch is a single point of failure for all of them; assert per case (or collect all mismatches and compare once) so one broken rule cannot hide five others.

---

#### 3. `ai-framework/scripts/workspace-report.mts:241` — an empty `.opencode` group would be listed; no test covers it

**Rule violated** — contract §Behavior: "**Listed folders**, one level each: … `.opencode/node_modules` is one entry." and "**A missing folder is left out.**"

The special case at `workspace-report.mts:241`:

```ts
if (!group || (folder === OPENCODE && group.entries.size === 0)) return [];
```

suppresses `.opencode` when it exists but holds no `node_modules`. Removing that clause makes the report list a `.opencode` group with zero entries — a folder the contract does not list as a listed folder.

**Command and output** (probe `probe/mutants/r9.mts`, base vs mutant, `.opencode/` present with only `config`):

```
=== base.mts ===
A (.opencode without node_modules) folders: (none)
=== m-missing-folder-left-out.mts ===
A (.opencode without node_modules) folders: .opencode
```

The mutant survives the whole suite (see the table in finding 2). The existing test `the local text heading for .opencode says it covers only its dependencies` (`:640`) only covers the case where `node_modules` **is** present.

**Fix.** Add a case asserting that a workspace with `.opencode/` but no `.opencode/node_modules` produces **no** `.opencode` group in `local`.

---

### should-fix

---

#### 4. `ai-framework/scripts/workspace-report.test.mts:544` — the "unknown Git tracking" test cannot fail for the reason it names

**Rule violated** — contract §Behavior: "**Two overrides, checked first:** … When tracked files are unknown, the `can be made again` note becomes `unknown`." and §Exit criteria: "For each override and the link rule: remove it once, show a test fails, restore."

The test at `:544` builds a workspace **outside any Git repository** and calls `localReport(root, createTestDeps({ PATH: "" }))`. With an empty PATH the report finds no Git executable, so `trackedPaths` returns `undefined` and every tracked-ness is unknown — including for `graphify-out/cache/ast`, whose note therefore becomes `unknown`. The assertion at `:550` is `assert.equal(entry.note, UNKNOWN_NOTE)` for every entry of `graphify-out/cache`.

But the contract's rule is narrower: only the **`can be made again`** note is suppressed when tracking is unknown. The other notes must survive — "leaves the other notes" is in the test's own name. The test cannot express that, because in a workspace with no Git at all **every** entry is `unknown`, so the `semantic*`, `dated copy`, `mixed` and `results` notes are all absent too. The single exception is `graphify-out/cache`, whose `cache` child is matched by the `folder === GRAPH` branch before the `tracked === false` check — and that is what the assertion at `:549` actually pins.

**Command and output.** The mutant that removes the `tracked === false` guard is caught — but by the wrong assertion:

```
== m-override-untracked-suppresses-rebuild.mts
   titles: unknown Git tracking suppresses rebuild notes and leaves the other notes
```

The mutant makes the rebuild note appear; the test fails on `entry.note === UNKNOWN_NOTE` for `ast`. It never exercises "leaves the other notes", so the half of the rule the test name claims is unverified.

**Fix.** Use a real repository with **one** tracked file and one untracked cache entry, so `tracked` is *known* but false for that entry — that is the state the contract's "checked first" override is about. Then assert the rebuild note is `unknown` **and** that the `semantic*` / dated-copy / results notes are still present on siblings.

---

#### 5. `ai-framework/scripts/workspace-report.test.mts:570` — the "sanitises names" case does not exercise the local sanitizer

**Rule violated** — `ai-framework/rules/testing.md` §Guards and Fixes ("Prove a guard test with an in-memory mutant"), and contract §Exit criteria: "hostile names cannot imitate a row".

The test at `:570` creates a hostile directory name and asserts `assert.match(first.name, /^Warning\?[A-Za-z?]+…$/)`. This passes — but only because the name happens to contain no character that survives the sanitizer's character class beyond `?`. The hostile name is `Warning: fake\n\u202e` plus 100 `x`s, and the assertion permits any run of `[A-Za-z?]+`, so a sanitizer that emitted the raw name with only `:` and `\n` stripped would also pass. The `…` (clip marker) is the only part with teeth, and it is not what the regex's `^Warning\?` pins.

There is a second problem: the same test's own `assert.doesNotMatch(printed.stdout, /^Warning: fake|\u202e/m)` at `:594` is the only assertion that a hostile name cannot imitate a **row**. It passes today because `printableName` strips the characters; a mutation that only stripped `\n` (leaving `:` and the RLO) would produce a line beginning `Warning: fake` — which the `doesNotMatch` would catch. That part is sound.

**Command and output.** The sanitizer mutant is caught, but by three tests at once, none of which is the local-view name test:

```
== m-sanitise-name.mts
   titles: a folder name cannot imitate a row or a warning, and a differently cased packages folder still warns
           bounds local rows, sanitises names, and measures files and newest modification dates
           labels unknown directories safely and never emits filenames or contents
```

The guard that fires for the **local** view is `bounds local rows, sanitises names…` at `:570`, which is also where the byte/count assertions live. Tying the name-sanitiser assertion to a permissive regex means a change to `printableName` that keeps `?` and `…` but alters the character class passes unnoticed.

**Fix.** Assert the exact sanitised string, not a permissive pattern — e.g. that the printed name equals `Warning?fake` + the RLO and the rest replaced by `?` + `…`, or at minimum that the raw newline, the RLO (U+202E) and the colon are absent from the printed name and that the leading `Warning:` cannot start a line.

---

### acknowledged

---

#### 6. `ai-framework/docs/what-you-get.md:28` — the doc lists five folders, the report lists six

The doc says:

> Add `--local` to see the largest entries in `graphify-out`, `graphify-out/cache`, `.project/evals/runs`, `.project/metrics` and `.project/skills/packages`, plus a single entry for `.opencode/node_modules`.

That matches the contract's list of six entries (`.opencode/node_modules` as the sixth). The implementation's `LOCAL_FOLDERS` at `workspace-report.mts:18` is `[GRAPH, CACHE, ...RESULTS, PACKAGES, OPENCODE]` — the same six, with `OPENCODE` contributing the `node_modules` entry. **No defect found**; recorded because the wording "plus a single entry" describes the `.opencode` group's shape, while the code emits a `.opencode` **group** whose single entry is `node_modules`. The text output makes this explicit with `, node_modules only` (`workspace-report.mts:393`), which the test at `:640` pins. Acceptable as written.

#### 7. `ai-framework/docs/what-you-get.md:32` — "Notes come from folder names and metadata, not file contents"

The contract says: "**The view says once** that notes come from folder names, not contents." The code's `LOCAL_NOTE` is `"Notes come from folder names, not contents."` (`workspace-report.mts:19`) and it is emitted exactly once (`workspace-report.mts:392`), pinned by `assert.equal(printed.stdout.match(/Notes come from folder names, not contents\./g)?.length, 1)` at `:593`. The **doc** uses the longer "and metadata" phrasing — that is a documentation nuance, not a contract violation, and the user-visible string the contract governs is the one in the report output. No change required.

---

## Coverage table — every contract rule and its guard

| Contract rule (Behavior §) | Source | Guarding test | Status |
|---|---|---|---|
| Listed folders, one level each | `workspace-report.mts:18` | `uses exact names…` (`:505`), `the local text heading…` (`:640`) | partial — see finding 2 |
| `.opencode/node_modules` is one entry | `workspace-report.mts:232` | `the local text heading…` (`:640`) | **covered** |
| A missing folder is left out | `workspace-report.mts:239-243` | — | **no guard** (finding 3) |
| Each entry: folder, name, type, files, bytes, status, newest, note | `workspace-report.mts:192-196` | `bounds local rows…` (`:570`) | **covered** |
| `complete`/`incomplete` per entry | `workspace-report.mts:203` | `marks unreadable and depth-cut…` (`:598`) | **covered** |
| newest date, `unknown` if not measured | `workspace-report.mts:194` | `marks unreadable and depth-cut…` (`:598`) | **covered** |
| Largest first, then by name | `workspace-report.mts:197` | `bounds local rows…` (`:570`) | **covered** |
| At most 20 per folder | `workspace-report.mts:198,206` | `bounds local rows…` (`:570`) | **covered** |
| One line counting the rest and their bytes | `workspace-report.mts:207` | `bounds local rows…` (`:570`) | **covered** |
| `--json` adds a `local` array | `workspace-report.mts:382` | `adds local output only when requested…` (`:625`) | **covered** |
| Text output adds a section after the current rows | `workspace-report.mts:419` | `the local text heading…` (`:640`) | **covered** |
| Note: `ast` / `stat-index.json` → "can be made again" | `workspace-report.mts:176` | `uses exact names…` (`:505`) | **guard exists, code wrong** (finding 1) |
| Note: `semantic*` → "may hold results that cost model calls" | `workspace-report.mts:180` | `uses exact names…` (`:505`) | **no effective guard** (finding 2a) |
| Note: `cache` under `graphify-out` → "mixed" | `workspace-report.mts:183` | `unknown Git tracking…` (`:544`) | **covered** |
| Note: `graphify-out/YYYY-MM-DD` folder → "dated copy" | `workspace-report.mts:184` | `uses exact names…` (`:505`) | **no effective guard** (finding 2b) |
| Note: results folders → "may hold results that exist nowhere else" | `workspace-report.mts:186` | `uses exact names…` (`:505`) | **no effective guard** (finding 2d) |
| Note: packages → "managed by /add-skill" | `workspace-report.mts:187` | `uses exact names…` (`:505`) | **no effective guard** (finding 2c) |
| Note: everything else → "unknown: ask before touching" | `workspace-report.mts:188` | `uses exact names…` (`:505`), `does not follow a linked…` (`:553`) | **covered** |
| Override: Git-tracked → "holds files tracked by Git" | `workspace-report.mts:174` | `tracked descendants override…` (`:534`) | **covered** |
| Override: tracked unknown → rebuild note becomes `unknown` | `workspace-report.mts:177` | `unknown Git tracking…` (`:544`) | partial (finding 4) |
| The view says once that notes come from folder names | `workspace-report.mts:19,392` | `bounds local rows…` (`:570`) | **covered** |
| Nothing opened, written, moved or run | `workspace-report.mts:318-357` | `read-only scan preserves files…` (`:389`), `labels unknown directories safely…` (`:106`) | **covered** |
| Links never followed | `workspace-report.mts:327` | `does not follow a linked local child or list a linked local folder` (`:553`) | **covered** |
| A linked listed folder is not listed | `workspace-report.mts:232` | `does not follow a linked local child…` (`:553`) | **covered** |
| No second walk; today's entry and depth limits kept | `workspace-report.mts:310,360` | `caps metadata visits at 200,000…` (`:181`), `stops at the depth bound…` (`:172`) | **covered** |
| A cut or unreadable entry is `incomplete`, never zero | `workspace-report.mts:290,356` | `marks unreadable and depth-cut local entries incomplete` (`:598`) | **covered** |
| Without `--local`, only the `node_modules` row moves | `workspace-report.mts:276,48` | `adds local output only when requested and preserves the other rows` (`:625`), `every vendor folder is scanned…` (`:471`) | **covered** |
| No "safe to delete"/"disposable", no delete command | `workspace-report.mts:19,188` | `adds local output only when requested…` (`:625`), `labels unknown directories safely…` (`:106`), `areas that nothing can act on yet…` (`:421`) | **covered** |
| Read-only: no file opened, contents never read | `workspace-report.mts:320,331` | `labels unknown directories safely…` (`:106`) | **covered** |
| Look-alike names get `unknown` | `workspace-report.mts:176` | `uses exact names…` (`:505`) | **guard exists, code wrong** (finding 1) |
| Hostile names cannot imitate a row | `workspace-report.mts:157-161` | `bounds local rows…` (`:570`) | covered, permissive (finding 5) |
| Sizes equal an independent count on a fixture | `workspace-report.mts:200-204` | `bounds local rows…` (`:570`) | **covered** |
| The existing read-only test also runs with `--local` | `workspace-report.test.mts:411` | `read-only scan preserves files…` (`:389`) | **covered** |

**Summary:** 22 of 28 contract rules have an effective guard. Six do not: five notes/listing rules whose only assertion lives inside the red test, plus the empty-`.opencode` case.

---

## Exit criteria from the contract — status

| Criterion | Status | Evidence |
|---|---|---|
| New tests fail before the change | **unverified** | The change's diff was not in scope; no pre-change tree was provided. |
| `T ai-framework/scripts/workspace-report.test.mts` exits 0 | **FAIL** | 27 pass / 1 fail (Node and Bun) |
| `bun test` on it exits 0 | **FAIL** | 27 pass / 1 fail |
| Every note row and both overrides covered | **partial** | finding 2 — six rules unguarded |
| Look-alike name gets `unknown` | **FAIL in code** | finding 1 — `ast-old` gets the rebuild note |
| Linked child and linked listed folder not followed | **covered** | mutant `m-link-child-follow` / `m-link-listed-folder` both killed |
| Hostile names cannot imitate a row | **covered** | mutant `m-sanitise-name` killed |
| The 20-entry bound | **covered** | mutant `m-limit-20` killed by `:570` |
| A cut or unreadable entry is `incomplete` | **covered** | mutant `m-incomplete-never-zero` killed by `:598` |
| Sizes equal an independent count on a fixture | **covered** | mutant `m-group-total` killed by `:570` |
| The existing read-only test also runs with `--local` | **covered** | `:411`; mutant `m-read-only-no-write` killed by `:389` |
| The default output differs from before only in the new row | **covered** | mutant `m-opencode-split-row` killed by `:625` and `:471` |
| Remove each override and the link rule once, show a test fails | **partial** | overrides are covered; the link rule's *child* half is caught only by the pre-existing area test at `:161`, not by a local-view test (see finding 2 note below) |
| `grep -n -i 'safe to delete\|disposable\|rm -'` finds nothing | **PASS** | exit 1, no matches in `workspace-report.mts` or `what-you-get.md` |
| Real run on the checkout | **not applicable** | coordinator's exit criterion; the checkout is out of this reviewer's read scope |
| `pre-ship-verify.mts` / `opencode-service.mts free` | **not applicable** | coordinator's exit criterion |

**A note on the link rule's guard.** The contract requires "For each override and the link rule: remove it once, show a test fails, restore." The link rule has two halves. The "linked child is not followed" half is caught only by `refuses a directory whose resolved location changed between metadata and listing` (`:161`) — a pre-existing **area** test, not a local-view test. The local-view test `does not follow a linked local child or list a linked local folder` (`:553`) does cover both halves, but the child half is masked there by the `ast` entry being a symlink whose `lstat` size it compares. Removing the `realpathSync` guard is caught by `:161`, so the rule is guarded, but by a test whose name gives no hint that it covers the local view. Worth an explicit local-view assertion.

---

## Method

1. Read the contract, the implementation, the test file and `ai-framework/rules/testing.md`.
2. Ran the suite as delivered: **28 tests, 27 pass, 1 fail** (Node and Bun). The failure is `uses exact names and types for every local note`.
3. Built a mutant harness under `probe/` (never in the repository checkout):
   - `probe/make-mutant.mjs` — 25 targeted mutants, one per contract rule.
   - `probe/mutants/compare.mts` — proves each mutant **changes the report** (guards against no-op mutants).
   - `probe/mutants/trimmed.test.mts` — the test file minus the one red test, so survivors are visible.
   - `probe/survivors.sh`, `probe/final-battery.sh` — run each mutant and report the failing test titles.
   - `probe/mutants/r1.mts` … `r10.mts` — direct behavioural probes of the base implementation for the note rules, the missing-folder rule and the read-only property.
4. Every "no guard" claim is backed by a mutant that is **proven effective** (the report changes) and **proven to survive** (0 tests fail).

### What I tried that did not work

- **`--test-name-pattern '^(?!...)'` to skip the red test.** Node's `--test-name-pattern` does not exclude on a negative lookahead — the red test still ran and still failed, so every mutant looked "killed". Fixed by physically removing the test from a copy of the file (`probe/mutants/trimmed.test.mts`).
- **A first mutant pass whose `cp` used a relative path from inside `probe/mutants/`.** The copy silently failed, so all 23 mutants ran against the same stale file and all appeared killed. Fixed by resolving absolute paths in `probe/names.sh`; the "KILLED" result in that run was an artifact and was discarded.
- **Two mutants that were byte-identical to the base** (`m-newest-unknown`, `m-note-date-folder-only` in the first set) — a no-op mutant proves nothing. The generator now refuses to write a mutant identical to the base, and `compare.mts` independently confirms each mutant changes the report.
- **A "read-only" mutant that never wrote.** It called `path.join(...)` inside `main()`, where `path` is not in scope (it is destructured inside `workspaceReport`), so the write threw a `ReferenceError` swallowed by the mutant's own `catch {}`. The mutant appeared to survive, which would have been a false "no guard" finding. Fixed by using `deps.path.join`; the corrected mutant is caught by the read-only test, so that rule **is** guarded.
- **`bun test` on the probe copy.** Bun runs the `.test.mts` file in one process with shared in-memory deps; the base failure reproduces identically under Bun, so no separate analysis was needed there.

---

## Recommended order

1. Fix `workspace-report.mts:176` (`startsWith("ast")` → `=== "ast"`) — this turns the suite green and restores the signal of the five rules that depend on it.
2. Split `workspace-report.test.mts:505` so each rule has its own green test, and add the missing-folder / empty-`.opencode` case (finding 3).
3. Narrow the "unknown Git tracking" test to a known-but-untracked entry so it exercises "leaves the other notes" (finding 4).
4. Tighten the sanitizer assertion in `:570` (finding 5).

**Files examined:** `ai-framework/scripts/workspace-report.mts`, `ai-framework/scripts/workspace-report.test.mts`, `ai-framework/docs/what-you-get.md`, `README.md`, `ai-framework/rules/testing.md`, `contract/expected.md`, `.claude/agents/test-coverage-checker.md`.
**Probes written:** `work/probe/` only (mutants, harness scripts, behavioural probes). No file in the repository checkout was created or modified.
