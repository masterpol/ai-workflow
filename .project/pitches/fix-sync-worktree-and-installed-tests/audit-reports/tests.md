# Test coverage review — `fix-sync-worktree-and-installed-tests`

Role: test-coverage-checker. Rule: `ai-framework/rules/testing.md`.
Reviewed tree: the snapshot in `tests/work` (change as it stands). Diff: `change.diff`. Contract: `contract/expected.md`.

Scope of this report: for each contract rule, which test covers it, and which test would still pass if the fix
were removed or widened. All evidence was produced on disposable copies under `tests/work/probe/`.

---

## Summary of findings

| # | severity | location | rule violated | introduced by this change? |
|---|----------|----------|---------------|------------------------------|
| 1 | **must-fix** | `ai-framework/scripts/bundle-sync.mts:559` | test suite red; contract rule 1 ("smallest change") | **introduced** |
| 2 | **should-fix** | `ai-framework/scripts/workflow-contracts.test.mts:14` | testing.md "Prove the Test Can Fail"; contract rule 2's "must not be able to turn off silently" | **introduced** (the silent-off property) |
| 3 | **acknowledged** | `ai-framework/scripts/project-state.test.mts:555` | contract rule 3 — the skip is correct and covered | not a defect |

One must-fix. The suite in `tests/work` is **red** because of it.

---

## Contract rule 1 — Sync in a Git worktree

**Rule:** read `<root>/.git/hooks/post-commit` fails with `ENOTDIR` in a worktree; treat `ENOTDIR` as "no old
hook" **for this lookup only**; do not change `readIfExists` for other callers; add a regression test that must
fail without the fix and pass with it.

**Covering test:** `ai-framework/scripts/bundle-sync.test.mts:973` — *"previews and applies a changed rule in a Git worktree"*.

**Is it a genuine guard?** Yes. The fixture is real, not simulated:

- `git worktree add --detach` produces a `.git` **file** (verified: `file` reports `ASCII text`, content
  `gitdir: .../worktrees/...`), and the test asserts it: `assert.ok(fs.statSync(path.join(worktree, ".git")).isFile())` (`bundle-sync.test.mts:980`).
- The failing read is genuinely `ENOTDIR`: `node -e 'fs.readFileSync("<wt>/.git/hooks/post-commit")'` →
  `code = ENOTDIR`.
- The test asserts a real file change through preview **and** apply (`preview.changed` contains the rule; the
  worktree file goes `rule v1` → `rule v2`).

**Proof it fails without the fix** — I removed only the `.catch()` block (mutant B, ENOTDIR fix removed, everything
else identical):

```
node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  --test-name-pattern='worktree' ai-framework/scripts/bundle-sync.test.mts
```

```
✖ previews and applies a changed rule in a Git worktree (791.803ms)
  AssertionError [ERR_ASSERTION]: error: ENOTDIR: not a directory, open
  '<tmp>/bundle-sync-EVRI7d/worktree/.git/hooks/post-commit'
  1 !== 0
```

The test fails **for the right reason** (the ENOTDIR crash), which is what testing.md's
"Prove a guard test with an in-memory mutant" requires.

**Other rule-1 clauses verified:**

- *`readIfExists` unchanged for other callers* — `bundle-sync.mts:518-525` is untouched by the diff; only the
  call site at `:554` gained a `.catch()`. Confirmed by reading the diff and the file.
- *Do not follow the `gitdir:` pointer / do not run Git for this* — the fix reads
  `<root>/.git/hooks/post-commit` and swallows only `ENOTDIR`; it does not parse the pointer or shell out.
- *Errors other than ENOTDIR still propagate* — the `.catch()` re-throws anything else, so an `EACCES` on a real
  hook file still fails the sync. This is correct, and **no test covers it** (see acknowledged finding below).

**Which test would still pass if the fix were removed?** None of the changed ones — the worktree test fails
without it. That is the correct outcome for this rule.

---

## Finding 1 — must-fix — `ai-framework/scripts/bundle-sync.mts:559`

**Rule violated:** `ai-framework/rules/testing.md` → *"A failing `<test-command>` exit is always must-fix"* and
*"Each guard or bound has a test that fails when it is removed"*; the diff leaves an existing guard test red.
Contract rule 1 also asks for *"the smallest change that does the following"* — the operator change is neither
needed by the contract nor covered by it.

**What the diff changed.** The marker test was rewritten from disjunction to conjunction:

```diff
-    if (olderHook !== null && olderHook !== undefined && (olderHook.includes("# ai-workflow-graphify-start") || olderHook.includes("# graphify-hook-start"))
+    if (olderHook !== null && olderHook !== undefined && (olderHook.includes("# ai-workflow-graphify-start") && olderHook.includes("# graphify-hook-start"))
```

**Failure scenario (command run and output).** In the reviewed tree the suite is red:

```
$ cd tests/work
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    --test-name-pattern='worktree|post-commit is told' ai-framework/scripts/bundle-sync.test.mts

✔ previews and applies a changed rule in a Git worktree (1306.02875ms)
✖ a project whose graph is rebuilt in post-commit is told to run graphify setup once, and one with the
  commit-time rebuild is not (661.362ms)
ℹ tests 2  ℹ pass 1  ℹ fail 1

✖ failing tests:
✖ a project whose graph is rebuilt in post-commit is told to run graphify setup once, ...
  AssertionError [ERR_ASSERTION]: the older after-commit rebuild is named
      at TestContext.<anonymous> (.../bundle-sync.test.mts:967:10)
  actual: undefined, expected: true
```

The failing assertion is `bundle-sync.test.mts:967` — `assert.ok(step, "the older after-commit rebuild is named")`.
It writes a post-commit hook containing `# ai-workflow-graphify-start` (line 964) and expects the advisory
"pre-commit hook" next-step. Under `&&` that hook no longer matches.

**This is a real functional regression, not only a broken test.** The two markers are *different generations* of
the same hook, and any real legacy hook carries exactly one of them:

- `graphify.mts:636` `HOOK_START = "# ai-workflow-graphify-start"` — what `hookBlock()` writes (`:659-705`).
- `graphify.mts:639` `RAW_HOOK_START = "# graphify-hook-start"` — what the older raw installer wrote.
- `graphify.mts:776` (`installHooks`) treats them as *alternatives* to strip, i.e. one hook carries one family.

Probe `probe/marker-semantics.test.mts` (3/3 pass) shows the released `||` matched a hook carrying **either**
family, while the changed `&&` matches only a hook carrying **both** — a combination no installer ever writes:

```
✔ a legacy post-commit hook carrying only the workflow marker matches under the released (||) test
✔ a legacy post-commit hook carrying only the raw marker matches under the released (||) test
✔ the changed (&&) test only matches a hook carrying BOTH markers, which no installer writes
```

**Net effect:** for every project that still has the old after-commit rebuild, the advisory next-step
("run `graphify.mts setup` once … removes the older post-commit rebuild") **silently stops being shown**. The
step is exactly the remedy for the stale-graph problem, so its loss is user-visible.

**Proof the new worktree test does not guard this.** I reverted *only* `&&` → `||` (mutant A: released marker
semantics, ENOTDIR fix kept):

```
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    --test-name-pattern='post-commit is told|worktree' <mutant>/ai-framework/scripts/bundle-sync.test.mts

✔ a project whose graph is rebuilt in post-commit is told to run graphify setup once, and one with the
  commit-time rebuild is not (1218.418625ms)
✔ previews and applies a changed rule in a Git worktree (1312.482583ms)
ℹ tests 2  ℹ pass 2  ℹ fail 0
```

Both pass — so the *new* test is blind to the operator change, and the *old* test is the only thing standing
between the tree and a red suite. **Introduced by this change:** yes — the released code used `||`.

**Suggested fix (report only — I did not modify the source).** Restore `||` at `bundle-sync.mts:559`. The
contract asks only for the `ENOTDIR` handling; the operator change is outside its scope. If `&&` was intended,
it needs its own contract, a rationale, and a test that proves a single-family legacy hook still matches —
which
it currently cannot.

---

## Contract rule 2 — Tests that need a root `SETUP.md`

**Rule:** three kickoff tests read the root `SETUP.md` unconditionally, so they fail in an installed project.
Check its contents only when the root `SETUP.md` exists **and is the bundle's own** (`isBundleSetup`). Every
assertion about other files must still run everywhere; do not skip a whole test. And: *"In the source repository
these checks must not be able to turn off silently: if no existing test would fail when the bundle's `SETUP.md`
loses its title or disappears there, say so in your report."*

**Covering change:** `ai-framework/scripts/workflow-contracts.test.mts:13-14`

```ts
const rootSetup = exists("SETUP.md") ? read("SETUP.md") : undefined;
const bundleSetup = isBundleSetup(rootSetup) ? rootSetup : undefined;
```

with the four SETUP.md assertion sites now gated (`:225`, `:416-421`, `:432`, `:486-487`, `:499-500`).

**Which assertions are gated, and by what:**

| assertion site | file | gated on |
|---|---|---|
| `workflow-contracts.test.mts:225` | `SETUP.md` — "full `CLAUDE.md` mirror" | `bundleSetup !== undefined` |
| `workflow-contracts.test.mts:416` | `SETUP.md` — Step-4 branch (kickoff) | `bundleSetup !== undefined` |
| `workflow-contracts.test.mts:432` | `SETUP.md` — "not available" phrasing | `bundleSetup !== undefined` |
| `workflow-contracts.test.mts:486-487` | `SETUP.md` — kickoff-recovery rules | `bundleSetup !== undefined` |
| `workflow-contracts.test.mts:499-500` | `SETUP.md` — choice-note rule | `bundleSetup !== undefined` |

**Verified: "every assertion about other files must still run everywhere" — YES.** I mutated
`ai-framework/docs/setup.md` (a non-SETUP.md file whose rules are asserted at `:489`) and the assertion still fired:

```
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    --test-name-pattern='publication keeps its content' ai-framework/scripts/workflow-contracts.test.mts
✖ kickoff: publication keeps its content, secrecy and hand-over limits
  AssertionError [ERR_ASSERTION]: ai-framework/docs/setup.md states: Interview resume is unavailable.
```

The `.claude/skills/setup/SKILL.md`, `.cursor/skills/setup/SKILL.md`, `ai-framework/docs/setup.md` and `README.md`
assertions are all still unconditional — only the `SETUP.md` ones are gated. **No whole test is skipped.**

**Verified: a project with its own `SETUP.md` no longer breaks the suite.** Replacing the root `SETUP.md` with a
project-style file (`# How to set up my app`) gives the same result as the baseline:
`ℹ tests 29  ℹ pass 26  ℹ fail 3` — identical to the unmutated run. The 3 failures are pre-existing and
unrelated (see *Pre-existing failures* below).

**Verified: the bundle's `SETUP.md` title is still pinned by another test — but only conditionally.**
`ai-framework/scripts/setup-validator.test.mts:215` asserts the title:

```
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    --test-name-pattern="bundle's own SETUP.md still starts with the title" ai-framework/scripts/setup-validator.test.mts
✖ the bundle's own SETUP.md still starts with the title that marks the bundle checkout
```

So the *title* is not unguarded — but only while the file's **body** still contains the literal
`ai-workflow-portable`, because that string is what `SKIP_OUTSIDE_BUNDLE` keys on
(`setup-validator.test.mts:212-213`).

---

## Finding 2 — should-fix — `ai-framework/scripts/workflow-contracts.test.mts:14`

**Rule violated:** `ai-framework/rules/testing.md` → *"Prove the Test Can Fail"* and *"Each guard or bound has a
test that fails when it is removed"*; the contract's explicit requirement that in the source repository these
checks "must not be able to turn off silently".

**The gap, demonstrated.** The four gated SETUP.md assertion blocks turn off silently in the source repository —
no test fails. I mutated the bundle's `SETUP.md` title (so `isBundleSetup()` returns `false`) in a copy of the
tree:

```
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workflow-contracts.test.mts
ℹ tests 29  ℹ pass 26  ℹ fail 3  ℹ skipped 0
```

**Identical to the unmutated baseline** (26 pass / 3 fail). Every SETUP.md assertion in this file silently
stopped running, and the suite stayed exactly as green as before.

**Worse: the file can vanish and still nothing fails.** Deleting the root `SETUP.md` entirely:

```
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workflow-contracts.test.mts
ℹ tests 29  ℹ pass 26  ℹ fail 3
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/setup-validator.test.mts
ℹ tests 46  ℹ pass 44  ℹ fail 0  ℹ skipped 2
```

The `setup-validator` guard that pins the title is now **skipped** — its own skip reason is
`not the ai-workflow-portable checkout`, because `SKIP_OUTSIDE_BUNDLE` reads the contents of the file that no
longer exists:

```
ok 11 - the bundle's own SETUP.md still starts with the title that marks the bundle checkout # SKIP not the ai-workflow-portable checkout
ok 12 - the bundle's own entry files still carry the identity sentence the install check looks for # SKIP not the ai-workflow-portable checkout
```

And a `SETUP.md` that has lost **both** the title and the `ai-workflow-portable` string leaves the whole
`setup-validator` suite green:

```
$ printf '# SETUP — Something Else\n\nNo marker here.\n' > SETUP.md
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-reporter=tap ai-framework/scripts/setup-validator.test.mts
# pass 44
# fail 0
# skipped 2
```

**Answer to the contract's direct question** — *"if no existing test would fail when the bundle's `SETUP.md` loses
its title or disappears there, say so"*:

- **Loses its title:** *a* test does fail — `setup-validator.test.mts:215` — but **only** while the file's body
  still contains `ai-workflow-portable`. If the title is changed **and** the body no longer contains that string,
  **no test fails** (44 pass / 0 fail / 2 skipped).
- **Disappears:** **no test fails.** The title guard skips itself, and the `workflow-contracts` SETUP.md
  assertions switch off silently. Both suites stay at their baseline.

**Which test would still pass if the fix were widened?** Every one of the gated assertions. Widening the gate
from `isBundleSetup(rootSetup)` to "any `SETUP.md` present", or relaxing `isBundleSetup` itself, turns off the
title check and the four SETUP.md assertion blocks with **zero** test failures. That is the widened-fix case the
task asked about, and it is unprotected.

**Suggested fix (report only).** In the source repository, make the *presence and identity* of the bundle's own
`SETUP.md` a tested invariant rather than a precondition of its own tests. Options, cheapest first:

1. Add one test in `workflow-contracts.test.mts` that asserts the root `SETUP.md`, when present, **is** the
   bundle's own (title matches `BUNDLE_SETUP_TITLE`) — so the gate can never silently turn off in the source
   repository.
2. Make `SKIP_OUTSIDE_BUNDLE` (`setup-validator.test.mts:212`) not depend on the file it is protecting: key it on
   the checkout's identity (e.g. the presence of `ai-framework/scripts/setup-validator.mts` and `VERSION`) rather
   than on a substring inside `SETUP.md`, so a deleted or rewritten `SETUP.md` cannot skip its own guard.
3. Have `workflow-contracts.test.mts` **fail** (not skip) when the tree *is* the bundle checkout but the root
   `SETUP.md` is missing or is not the bundle's own — i.e. distinguish "installed project" from "broken bundle".

---

## Contract rule 3 — Two tests fail as root

**Rule:** the two "unreadable regular file" tests use `chmod 000`; root can still read. Skip exactly those two
when `process.getuid` exists and returns 0, with a reason. Do not change the scanner. Say whether the injected
access-refusal test still covers the unreadable path for root.

**Covering change:** `ai-framework/scripts/project-state.test.mts:555-558`

```ts
const skipUnreadableFile = deps.proc.platform === "win32" ? "chmod permissions require POSIX" :
  process.getuid?.() === 0 ? "root can read files with mode 000" : false;
for (const [description, relative] of [["a project file", "src/locked.ts"], ["a shipped file", "AGENTS.md"]]) {
  test(`an unreadable regular file (${description}) is unclear, not judged by its name`, { skip: skipUnreadableFile }, (t) => {
```

**Verified correct:**

- *Skips exactly those two* — the constant is applied only to the two tests in that loop (`:558`); no other test
  in the file gained a skip (the file's only other skips are the pre-existing `skipOutsideBundle` at `:106`,
  `:126`, `:136`, `:156`, `:609` and the Windows-only one at `:329`).
- *Uses the runtime deps style if it offers the user id* — the runtime deps do **not** offer a process user id:
  `ai-framework/scripts/runtime/types.mts:13` has `uid` only on `StatLike` (the file's owner), and
  `runtime/node.mts` / `runtime/bun.mts` expose no process-uid accessor. `process.getuid?.()` is therefore the
  right source, and it matches the house style used elsewhere
  (`ai-framework/hooks/scripts/token-consumption.test.mts:716`,
  `ai-framework/scripts/pitch-compress.test.mts:575`, `pitch-archive.test.mts:537`).
- *With a reason* — the expression yields a **reason string** (not `true`), and `node:test` accepts a string skip
  reason. Probe `probe/skip-root.test.mts` overrides `process.getuid` to `0` and confirms the mechanism:

  ```
  $ node --experimental-strip-types --disable-warning=ExperimentalWarning --test probe/skip-root.test.mts
  ℹ tests 2  ℹ pass 0  ℹ fail 0  ℹ skipped 2
  ```

  Both tests are skipped and neither body runs. With `getuid` returning `501` (the non-root case) the same
  expression evaluates to `false`, the tests are **not** skipped, and they run — verified by
  `probe/skip-shape.test.mts` (both tests execute their body and fail on the deliberate `assert.fail`).
- *The scanner was not changed* — `project-state.mts` is not in the diff.

**Answer to the contract's direct question** — *"Say whether the injected access-refusal test in the same file
still covers the unreadable path for root."*

**Yes, for the unreadable-file branch itself.** The injected test
(`project-state.test.mts:570`, *"a file the access check refuses is unclear even when its permission bits allow
reading"*) has **no skip** and therefore runs under root. It drives the same branch as the two skipped tests:
`project-state.mts:264-269` performs `fs.accessSync(target, fs.constants.R_OK)` and, on failure, calls
`refuse(child, "Found an unreadable file (EACCES).")`. The access check happens **before**
`classifyFile`, so a shipped file (`AGENTS.md`, in `ai-framework/templates/shipped-files.txt:188`) and a project
file (`angular.json`) both reach that same `refuse` — the "not judged by its name" property the skipped tests
assert is covered. Probe `probe/ps-root-probe.test.mts` confirms the injected shape reaches the branch:

```
✔ the injected access-refusal shape reaches the same EACCES branch (3.068417ms)
```

**Two caveats worth recording (not defects):**

1. The injected test replaces `fs.accessSync` with a **fake** that throws `EACCES`. It therefore proves the
   *branch*, not that the real `accessSync` refuses a mode-000 file. Under root the real read succeeds — which is
   precisely why the mode-000 tests are skipped. The one thing no test now covers is that the real
   `fs.accessSync` refuses an unreadable file (the `mode 000` → `EACCES` transition). Nothing in the diff
   changed that code path, and the same gap already exists for the `project-state.test.mts:329` directory test,
   so this is pre-existing rather than introduced.
2. The injected test asserts `assert.equal(mode, 4, "the check must ask for read access (R_OK)")` — it pins the
   `R_OK` constant, so a silent change of the access mode to an existence check would still be caught.

---

## Acknowledged

| location | note |
|---|---|
| `ai-framework/scripts/bundle-sync.mts:554-558` | The `.catch()` correctly re-throws everything except `ENOTDIR`, so an `EACCES` on a real hook file still fails the sync. **No test covers that re-throw branch** — a minor gap on an internal error path, and the `readIfExists` contract (rule 1) forbids changing it, so it is best left as is. |
| `ai-framework/scripts/bundle-sync.test.mts:973` | The new test depends on the `git` binary and on `git worktree add` succeeding. It is not skipped when `git` is unavailable; other tests in this file already shell out to `git` (`bundle-sync.test.mts:25-28`), so this matches the file's conventions. Accepted. |

---

## Pre-existing failures (not caused by this change)

These are present in the reviewed snapshot and reproduce with the diff reverted. They are **not** findings against
this change, but they do constrain what could be verified here.

`ai-framework/scripts/workflow-contracts.test.mts` — 3 failures, all `ENOENT` for vendor adapters missing from
the packaged snapshot (`.opencode/`, `.agents/`, `.codex/`, `.cursor/skills/project-kickoff/` are absent from
`tests/work`):

```
not ok  2 - B/C: reviewers report; the security reviewer is read-only on every vendor and always ends with the summary
not ok 14 - mirrors: every Cursor copy of a canonical skill or agent touched by these contracts is byte-identical
not ok 15 - kickoff: ship the named standard-profile utility with matching adapters
# pass 26  # fail 3
```

`ai-framework/scripts/project-state.test.mts` — **all 63 tests fail** on the same cause: the fixture
`copyInstalledFiles` copies every path in `ai-framework/templates/shipped-files.txt`, and 62 of the 63 failures
cite the missing `.agents/skills/...` tree; the 63rd is the git-manifest test. The `installedFixture` the two
skipped tests rely on therefore cannot be built in this snapshot, which is why contract rule 3 was verified with
targeted probes (`probe/skip-root.test.mts`, `probe/skip-shape.test.mts`, `probe/ps-root-probe.test.mts`) rather
than by running the file itself.

---

## What I ran, and what did not work

**Ran and worked**

- `bundle-sync.test.mts` — targeted: `--test-name-pattern='worktree'`, `'post-commit is told'`,
  `'worktree|post-commit is told'`, `'a project whose graph|ship-command-rename|skill|registry'`,
  `'graphify|sync|applies'`, `'previews|flags|review'`. A full-file run exceeded the 30 s command budget
  (it hit `28955 ms` and was cut off), so the file was run in `--test-name-pattern` batches.
- `workflow-contracts.test.mts` — full file, plus targeted runs for the SETUP.md mutations.
- `setup-validator.test.mts` — full file and targeted, against mutated `SETUP.md` copies.
- `project-state.test.mts` — full file (all 63 fail on the missing `.agents/` fixture) and targeted.
- Mutants, each on a disposable copy under `probe/`:
  - mutant A — `&&` → `||` (released marker semantics, ENOTDIR fix kept): both bundle-sync tests pass
    ⇒ the new worktree test does not guard the operator change.
  - mutant B — the `.catch()` ENOTDIR block removed: the worktree test fails with `ENOTDIR`
    ⇒ the new worktree test is a genuine guard for contract rule 1.
  - `SETUP.md` title mutated → `isBundleSetup()` false → `workflow-contracts` unchanged (26/3),
    `setup-validator` title test fails.
  - `SETUP.md` deleted → `workflow-contracts` unchanged (26/3), `setup-validator` 44 pass / 0 fail / 2 skipped.
  - `SETUP.md` replaced entirely → `setup-validator` 44 pass / 0 fail / 2 skipped.
  - `ai-framework/docs/setup.md` mutated → the non-SETUP.md assertion still fires.

**Did not work**

- Running `ai-framework/scripts/project-state.test.mts` end-to-end to observe the two mode-000 tests actually skip
  under root. The `installedFixture` needs every path in `ai-framework/templates/shipped-files.txt`, and the
  snapshot is missing `.codex/`, `.cursor/skills/*` (except `setup`), and `.opencode/agents/`. I reconstructed
  `.agents/skills/` and the `.opencode`/`.cursor` mirrors in a probe copy (`probe/ps/`), which cut the failures
  from 63 to a residual set, but 51 manifest paths (`*.codex/agents/*.toml`, `.codex/config.toml`,
  `.codex/hooks.json`, `.cursor/skills/*`) have no canonical source in this snapshot and cannot be rebuilt
  faithfully. I therefore verified rule 3 with the three probe files instead of the real file. **The two mode-000
  tests were therefore not observed skipping in situ — that specific check is unverified; the skip mechanism
  itself is verified.** (Probe copies were removed afterwards; only the four probe `.test.mts` files remain.)
- Running the full `bundle-sync.test.mts` file within the 30 s command budget (see above).
- Confirming whether the `&&` change was *intended* (e.g. a deliberate narrowing). Nothing in the diff, the
  contract, or the repo explains it, and the contract explicitly asks for the smallest change.

---

## Verdict

The **worktree fix itself is correct and properly guarded** — the new test fails for the right reason without the
`.catch()` and passes with it, and the fix is scoped to that one lookup exactly as the contract requires.

But the diff carries an unrelated, uncovered change in the same expression — `||` → `&&` — which **breaks the
suite** (a red test in the reviewed tree) and **silently removes a user-facing advisory step** for every project
still carrying the old after-commit rebuild. That is the one must-fix.

Separately, the `SETUP.md` gating satisfies its functional contract but leaves the bundle's own `SETUP.md` with no
effective guard: in the source repository its checks turn off silently when the title changes without the
`ai-workflow-portable` string, and entirely when the file disappears — including the `setup-validator` test that
would otherwise have caught it, which skips itself once the file is gone.
