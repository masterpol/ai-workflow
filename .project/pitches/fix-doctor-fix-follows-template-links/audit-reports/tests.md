# Test-coverage review — `fix-doctor-fix-follows-template-links`

Scope reviewed: `ai-framework/scripts/workflow-doctor.mts` (`templatePaths`, `copyMissing`,
`checkProjectScaffold`), `ai-framework/scripts/workflow-doctor.test.mts`,
`ai-framework/scripts/bundle-sync.mts` (one next-step message) and its test.
Contract: `contract/expected.md`. Rule set: `ai-framework/rules/testing.md`.

**Headline: the change ships with a red suite.** 5 of the 101 doctor tests fail on the code as it
stands. The cause is a single production line — the refusal severity is `info` where the contract
and the tests both require `fail`. The one-line fix takes the suite to 169/169 (doctor + sync).

---

## Finding 1 — must-fix — scaffold refusals are reported as `info`, not a failed check

**File:line:** `ai-framework/scripts/workflow-doctor.mts:524`

```ts
record("info", source, "refused unsafe scaffold template");
```

**Rule violated:** contract `contract/expected.md:10` — "refuse a linked or non-regular template
**or folder** with a **failed check**"; and `contract/expected.md:25` — "a refused template or
folder is a failed check". Also `ai-framework/rules/testing.md` → "Guards and Fixes: Prove the Test
Can Fail" — the suite is red, so the guard is not proven.

**Introduced by this change:** yes. Before the change there was no refusal path at all
(`copyMissing` listed the template folder and used `copyFile`, per the contract's root-cause
paragraph), so no refusal status existed to be wrong. The change introduced the refusal row and
introduced the wrong severity with it.

**Why it matters (not cosmetic):** the doctor's exit code is derived only from `fail` rows —
`ai-framework/scripts/workflow-doctor.mts:1169` (`results.filter((r) => r.status === "fail")`)
and `:1194` (`return failures.length > 0 ? 1 : 0`). An `info` refusal is invisible to it. A project
whose scaffold template is a symlink therefore gets **exit code 0** and, in the plain-text output,
`Workflow status: READY` — the one condition the pitch exists to report is silently swallowed.

**Concrete failure scenario.** Command I ran:

```
node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  ai-framework/scripts/workflow-doctor.test.mts
```

Output (tail):

```
ℹ tests 101
ℹ pass 96
ℹ fail 5
✖ doctor refuses to list or repair through linked ai-framework/templates/project/inner
✖ fix refuses an unsafe template (outside link) and repairs a safe sibling
✖ fix refuses an unsafe template (inside link) and repairs a safe sibling
✖ fix refuses an unsafe template (oversized file) and repairs a safe sibling
✖ a trusted doctor run from another project's folder fixes only its safe templates
```

Representative assertion output:

```
AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  [
    {
      detail: 'refused unsafe scaffold template',
      name: 'ai-framework/templates/project/unsafe.md',
+     status: 'info'
-     status: 'fail'
    }
  ]
  at ai-framework/scripts/workflow-doctor.test.mts:551:12
```

And the exit-code consequence, from a probe that symlinks a file outside the project into the
template folder (`probe/exitproof.mjs`):

```
scaffold rows: [{"status":"info","name":"ai-framework/templates/project/unsafe.md",
                  "detail":"refused unsafe scaffold template"}]
Refusal counted as a failure? false
```

**Fix (one line, verified):** change `record("info", source, ...)` to `record("fail", source, ...)`
at `workflow-doctor.mts:524`. I applied it to a full-fidelity copy of the bundle under
`probe/bundle/` and ran both suites:

```
cd probe/bundle && node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  ai-framework/scripts/workflow-doctor.test.mts ai-framework/scripts/bundle-sync.test.mts
→ ℹ tests 169   ℹ pass 169   ℹ fail 0
```

Reverting only that line on the same copy reproduces the baseline exactly:

```
→ ℹ tests 169   ℹ pass 164   ℹ fail 5
```

So the finding is isolated to one line and the fix causes no regression.

**Note on why this was not caught.** `isSafeProjectPath` (`workflow-doctor.mts:484-503`) records
`fail`, which is why the *linked-ancestor* cases (`ai-framework`, `ai-framework/templates`,
`ai-framework/templates/project`) produce `fail` rows and their tests pass. But `readdirSync(dir,
{withFileTypes: true})` reports a symlinked **folder** as `isDirectory() === false`, so a linked
subfolder falls into the *file* branch at `workflow-doctor.mts:519-525` and takes the `info` path.
The two refusal routes therefore disagree on severity.

---

## Finding 2 — should-fix — every entry-level refusal shares one defect; the tests only sample three

**File:line:** `ai-framework/scripts/workflow-doctor.mts:519-525`

**Rule violated:** `ai-framework/rules/testing.md` → "Guards and Fixes" (prove each guard/bound) and
the contract rule that a refused **folder** is a failed check.

**Introduced by this change:** yes (same route as Finding 1).

The three refusal kinds the tests exercise — a linked template file, an oversized template file, and
a linked template *folder* — all collapse onto the single `info` row at line 524. Three further
refusal kinds exist in the code but have **no test at all**. I probed each; all behave the same
way (correctly refused, wrongly reported as `info`):

| Refusal kind | Trigger | Copied? | Row status | Test? |
|---|---|---|---|---|
| Symlinked template file | `readProjectBytes` → `inspect()` sees a symlink | no | `info` | yes (`outside link`, `inside link`) |
| Oversized template file | `size > MAX_TEMPLATE_BYTES` (64 KiB) | no | `info` | yes (`oversized file`) |
| Linked template folder | `readdir` reports it as a non-directory | no | `info` | yes (`inner`) |
| **Non-regular file (FIFO)** | `before.isFile()` false on the lstat | no | `info` | **no** |
| **Hard link to an outside file** | `nlink !== 1` | no | `info` | **no** |
| **Non-UTF8 / binary file** | `readProjectBytes` returns raw bytes | yes (binary copied verbatim) | `pass` | **no** |

Commands I ran (all under `probe/`, disposable fixtures, no writes outside the work folder):

```
node --experimental-strip-types --disable-warning=ExperimentalWarning probe/nonregular.mjs
→ exit status: 1
  pipe rows: [{"status":"info","name":"ai-framework/templates/project/pipe.md",
               "detail":"refused unsafe scaffold template"}]
  safe copied? true

node --experimental-strip-types --disable-warning=ExperimentalWarning probe/hardlink.mjs
→ exit status: 1
  hard rows: [{"status":"info","name":"ai-framework/templates/project/hard.md",
               "detail":"refused unsafe scaffold template"}]
  copied? false
  leaked secret content? false
```

The FIFO and hard-link cases are the security-relevant ones with no coverage: both are refused
only by `readProjectBytes`'s internal `isFile()` / `nlink !== 1` checks, which are *not* part of
this change's diff and could be altered by an unrelated edit without any test in this file failing.

**Suggested additions** (one case each, following the shape of the existing `kind` loop at
`workflow-doctor.test.mts:536`): a FIFO template and a hard-linked template, each asserting both
"not copied" and "reported as `fail`".

---

## Finding 3 — should-fix — the symlink guards are not individually proven by any test

**File:line:** `ai-framework/scripts/consolidation-migrate.mts:43` (the `inspect()` symlink refusal)
and `:59` (`O_NOFOLLOW` in `readProjectBytes`)

**Rule violated:** `ai-framework/rules/testing.md` → "Guards and Fixes: Prove the Test Can Fail" —
"for every security guard or bound, remove or loosen it once and confirm a test fails. Record
survivors: a survivor is either a missing test or a redundant layer, and the record says which."

**Introduced by this change:** the change *added a dependency* on these two guards (the template
read now goes through `readProjectBytes`), so the untested status of those guards is newly load
bearing for this pitch. The guards themselves predate the change.

I mutated each in turn on a copy under `probe/ai-framework-mutant/` and ran the relevant tests.

*Mutant B* — removed the symlink refusal in `inspect()` (`consolidation-migrate.mts:43`):

```
ℹ tests 12   ℹ pass 12   ℹ fail 0
```

*Mutant C* — additionally removed `O_NOFOLLOW` from the open flags (`consolidation-migrate.mts:59`),
i.e. the symlink would now genuinely be followed:

```
ℹ tests 12   ℹ pass 12   ℹ fail 0
```

**Both mutants survive.** The leak is still prevented, but by a *third* layer nobody wrote a test
for: `inspect()` returns the **lstat** of the leaf, so `before.isFile()` is `false` for a symlink
and `readProjectBytes` throws "Not a plain bounded file" before any content is read. Confirmed:

```
node probe/lstatfile.mjs
→ lstat isFile: false  isSymlink: true   nlink: 1
  stat (follow) isFile: true             nlink: 1
```

So the defence-in-depth layers are: (1) `inspect()` symlink refusal, (2) `O_NOFOLLOW`, (3) lstat
`isFile()`/`nlink` check. Layers 1 and 2 are **redundant for this path and unproven**; layer 3 is
the one actually doing the work and is also unproven.

*Mutant A* — the guard this change actually added (a refused template dropped from the list
instead of being reported as an empty entry) **is** caught:

```
ℹ tests 12   ℹ pass 8   ℹ fail 4
✖ fix refuses an unsafe template (outside link) and repairs a safe sibling
✖ fix refuses an unsafe template (inside link) and repairs a safe sibling
✖ fix refuses an unsafe template (oversized file) and repairs a safe sibling
✖ a trusted doctor run from another project's folder fixes only its safe templates
```

That is the guard the pitch added, and it is well covered. The survivors are the shared
`readProjectBytes` layers it now leans on.

**Suggested action:** either add a test in `workflow-doctor.test.mts` that a *hard-linked* template
outside the project is refused (this exercises layer 3 directly), or record the two redundant
layers as acknowledged survivors in the pitch, as the testing rule requires.

---

## Contract rules without a test

| Contract rule | Test? | Note |
|---|---|---|
| `--fix` copies only regular files under the project's own template folder | **yes** | `linked …` loop (`workflow-doctor.test.mts:515-534`) and `fix refuses an unsafe template (…)` (`:536-556`); all 5 currently fail — see Finding 1 |
| Anything else is reported and skipped | **partly** | "skipped" is covered; "**reported**" is covered for the three sampled kinds but the report severity is wrong (`info`, Finding 1). FIFO / hard-link / non-regular kinds have no test (Finding 2) |
| Normal repair is unchanged | **yes** | `fix restores missing scaffold files while retaining existing instance data` (`:500-510`) passes; the safe-sibling assertions in the refusal tests also pass |
| A trusted release doctor gives the same protection against another project | **yes** (failing) | `a trusted doctor run from another project's folder fixes only its safe templates` (`:558-572`) — fails on the `fail` assertion at `:570` |
| bundle-sync next-step names the updated doctor after applying the sync | **yes** | `bundle-sync.test.mts:481` asserts `/done-work\.md.*after applying sync.*updated doctor.*workflow-doctor\.mts --fix/`; bundle-sync suite is 68/68 green |
| Write must not replace an existing file | **yes** | `fix preserves a file created after the destination was checked` (`:574-590`) passes |

## Tests that would still pass if the guard were removed or weakened

Only one guard-removal mutant is caught (Mutant A, above). The following weakenings are **not**
caught by any test in `workflow-doctor.test.mts`:

| Weakening | Caught? | How I checked |
|---|---|---|
| Refusal severity `fail` → `info` (the shipped state) | n/a — this *is* the shipped defect | 5 tests fail |
| `inspect()` symlink refusal removed | **no** | Mutant B: 12/12 pass |
| `O_NOFOLLOW` removed | **no** | Mutant C: 12/12 pass |
| lstat `isFile()` check relaxed in `readProjectBytes` | not checked | unverified — budget |
| `nlink !== 1` check relaxed | not checked | unverified — budget |

## What I tried that did not work

- **`npm view ai-workflow-portable versions`** to fetch the released 2.64.0 doctor for a
  before/after diff: `npm error 404 … GET https://registry.npmjs.org/ai-workflow-portable`. The
  package is not published under that name, so I could not diff against the released file. The
  "before" determination for Finding 1 therefore rests on the contract's own root-cause
  paragraph (`contract/expected.md:9-11`), which states the old code listed the template folder
  and copied with `copyFile` — i.e. no refusal path and no refusal status existed.
- **No git history in the work folder** (`fatal: not a git repository`), so `git diff` /
  `git log` could not be used to separate "introduced by this change" from "present before".
  I used the contract's root-cause description plus the shape of the code instead.
- **`fs.readdirEntriesSync` in a bare `node -e` probe**: `TypeError: fs.readdirEntriesSync is not a
  function` — that helper only exists on the injected `RuntimeDeps.fs`; I read
  `ai-framework/scripts/runtime/node.mts:322` to see it is `fs.readdirSync(dir,
  {withFileTypes:true})` and used that directly.
- **A full-suite run of the patched probe copy at a shallow depth** (`probe/fixed/`): the capture
  tests failed with `ENOENT … /probe/.claude/settings.json`, because
  `captureSettings()` reads `../../.claude/settings.json` relative to the test file
  (`workflow-doctor.test.mts:1226`). I rebuilt the probe as `probe/bundle/` with the same relative
  layout (`.claude`, `.codex`, `.opencode`, `.cursor`, `.agents`, entry files) and the full 169-test
  run then worked.

## Verification commands and their results

```
# baseline, as shipped
node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  ai-framework/scripts/workflow-doctor.test.mts
→ ℹ tests 101   ℹ pass 96   ℹ fail 5

node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  ai-framework/scripts/bundle-sync.test.mts
→ ℹ tests 68    ℹ pass 68   ℹ fail 0

# the command named in the brief
node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  --test-name-pattern='template|fix refuses|fix preserves|linked|fix restores|trusted doctor' \
  ai-framework/scripts/workflow-doctor.test.mts
→ ℹ tests 12    ℹ pass 7    ℹ fail 5

# with the one-line fix applied to probe/bundle/
→ ℹ tests 169   ℹ pass 169   ℹ fail 0
```

## Unverified

- The "before" state of `workflow-doctor.mts` was not diffed against the released 2.64.0 file (no
  npm package, no git history). The before/after attribution rests on the contract text.
- Windows behaviour (`process.platform === "win32"` uses `"junction"` for the symlink fixtures) was
  not exercised; all runs are on macOS.
- The two non-test mutations in Finding 3 (`isFile()` relaxation, `nlink` relaxation) were not run
  — tool-call budget.
- The full 2,597-test verifier was not run; I ran the two suites that cover the changed files.
- The behaviour of a scaffold template folder replaced by a symlink *during* a run (TOCTOU) was
  not tested; the pitch's own notes list it as unverified.
