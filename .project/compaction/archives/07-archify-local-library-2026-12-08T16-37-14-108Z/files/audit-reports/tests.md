# Audit of pitch 07-archify-local-library: test coverage

Role: test-coverage-checker (read-only). Paths are relative to the scratch copy
`/private/tmp/claude-501/s/885353955445/scratchpad/rev07-tests`. Runtime: Node v24.21.0.

**Verdict: 1 must-fix, 2 should-fix, 1 nit.** The suite is red on the code as copied.

## Check the must-fix against the main checkout first

`ai-framework/scripts/skill-vendors.mts` in the copy (mtime 2026-12-08 07:56:29, sha256
`3226e76f65df2d9ea4f132529aa97f0bb99e96975d66073e000587443ca0d95b`) contradicts its own tests and
docs. I did not read the main checkout's version, so I cannot say whether the defect is there too or
only in the snapshot (for example a copy taken while a mutant was planted).
`shasum -a 256 ai-framework/scripts/skill-vendors.mts` in the main repository settles it.

## Findings

| # | severity | file:line | rule violated | issue | suggested fix |
|---|----------|-----------|---------------|-------|---------------|
| 1 | must-fix | `ai-framework/scripts/skill-vendors.mts:103` | Failing suite; broken exit criterion (rules must name each skill's wrapper directory) | Rules are cut at the first `/`, so whole vendor directories are ignored | Use `adapter.lastIndexOf("/") + 1` |
| 2 | should-fix | `ai-framework/scripts/add-skill.mts:184` (test: `ai-framework/scripts/add-skill.test.mts:381-382`) | testing.md: each guard has a test that fails when it is removed | No test fails if `remove` starts writing `.gitignore` | Delete or empty `.gitignore` before `remove`, then assert it is still absent or empty |
| 3 | should-fix | `ai-framework/scripts/workflow-doctor.mts:1018-1020` | testing.md: each guard has a test that fails when it is removed; error state | The doctor's refusal of a symlinked or non-file `.gitignore` is untested | Add doctor cases for a symlink and a directory at `.gitignore`, asserting `fail` |
| 4 | nit | `ai-framework/scripts/add-skill.mts:184-186` | testing.md: edge cases | `--expect-gitignore` is silently ignored for `remove` and global scope; no test states this is intended (found by reading, not run) | Add a test pinning the behaviour, or refuse the flag there |

### 1. Wrapper rules ignore entire vendor directories (must-fix)

Scenario: a project installs one skill. `add-skill` appends `.agents/`, `.claude/`, `.cursor/` and
`.opencode/` to `.gitignore` instead of `.<vendor>/skills/<name>/`. New files under those
directories, including the project's own skills and agents, are then silently left out of Git. The
doctor also reports `fail` for a `.gitignore` that holds the correct per-skill rules.

Command:

```
node --test --test-reporter=tap --test-name-pattern="gitignore|installs one verified|previews without|toggles activation|installs global scope|skill ignore" ai-framework/scripts/add-skill.test.mts ai-framework/scripts/skill-vendors.test.mts ai-framework/scripts/workflow-doctor.test.mts
```

Output: `# tests 20`, `# pass 9`, `# fail 11`. Failing: tests 1-4, 6, 9 and 15-19.

Actual against expected, from the "previews without any writes" case:

```
actual:   [ '.project/skills/packages/', '.agents/', '.claude/', '.cursor/', '.opencode/' ]
expected: [ '.project/skills/packages/', '.agents/skills/sample/', '.claude/skills/sample/', '.cursor/skills/sample/', '.opencode/skills/sample/' ]
```

Whole `add-skill.test.mts`, unmodified: `# tests 40`, `# pass 35`, `# fail 5`.

With only line 103 changed in memory to `lastIndexOf`, the same 20 selected tests give
`# pass 20`, `# fail 0`.

By reading only (not run): `ai-framework/scripts/installed-upgrade.test.mts:139` expects per-skill
rules, so it should also fail with this line.

### 2. `remove` leaving `.gitignore` untouched is not proven (should-fix)

Mutant M3 (`action !== "remove" && ctx.scope === "project"` changed to `ctx.scope === "project"`):
`# fail 0`. At the assertion, every rule `remove` could add (only `.project/skills/packages/`,
because the registry is then empty) is already in the file, so the mutant adds nothing. Under the
mutant, a project with no `.gitignore`, or one without that rule, would have it written by `remove`.
The code as written is correct here; only the test is missing.

### 3. Doctor unsafe-`.gitignore` branch is untested (should-fix)

Mutant M8 (the `record("fail", ... could not be read safely ...)` call changed to `record("pass", ...)`):
`# fail 0` across the selected tests, including all `doctor skill ignore rules` cases. A regression
would report a symlinked `.gitignore` as healthy. `add-skill`'s own refusal is tested
(`add-skill.test.mts:242-256`); the doctor's is not.

## Mutation results

Method: a `module.registerHooks` load hook passed as a `data:` URL to `--import` rewrote source at
load time. No file was edited. Every mutant ran on top of the line 103 correction, so that the
baseline was green. M12 ran the whole `add-skill.test.mts`; the others ran the 20 selected tests.

| mutant | change | result |
|--------|--------|--------|
| M1 | no `trim()` (CRLF handling) | caught (test 10) |
| M2 | no newline separator when the file lacks a trailing newline | caught (test 2) |
| M3 | `remove` also appends | **survived** (finding 2) |
| M4 | global scope also appends | caught (test 8) |
| M5 | no `--expect-gitignore` comparison | caught (test 3) |
| M6 | only install and update append (disable, enable do not) | caught (test 7) |
| M7 | file mode reset to 0644 | caught (test 2) |
| M8 | doctor passes on unsafe `.gitignore` | **survived** (finding 3) |
| M9 | doctor check not wired in (`workflow-doctor.mts:1215`) | caught (tests 13-20) |
| M10 | doctor drops its project-scope filter | survived: redundant layer, `readRegistry` rejects another scope and `skillIgnoreRules` filters again |
| M11 | comment and negation lines not skipped | survived: equivalent, a line starting `#` or `!` can never prefix a required rule |
| M12 | `.gitignore` written in a separate transaction | caught (rollback test, 23 of 40) |
| M13 | CLI drops `--expect-gitignore` | caught (test 3) |
| M14 | transaction expects the hash read again, not the planned one | caught (test 4) |
| M15 | leading `/` not stripped | caught (tests 2, 10) |
| M16 | existing lines replaced | caught (tests 2, 3) |
| M17 | no `wrappers.delete(packages)` | survived: redundant layer, no valid adapter path yields the packages directory |
| M18 | parent rules no longer cover | caught (tests 10, 11, 19) |

## Plan exit cases (from the contract summary in the brief)

The pitch and plan were not in the copy, so this follows the brief's summary. "Covered" means the
mutant or test result holds once line 103 is corrected.

| case | status |
|------|--------|
| Appends missing rules for packages and wrappers | covered, currently failing (finding 1) |
| Same transaction as package files | covered (M12) |
| Never removes or reorders lines | covered (M16, byte-exact assertion) |
| `.gitignore` never owned | asserted at `add-skill.test.mts:176`; no mutant run |
| `remove` leaves it untouched | **not proven** (finding 2) |
| Global scope leaves it untouched | covered (M4) |
| Symlinked or non-file refused by add-skill | test passes as copied; no mutant run |
| Preview reports rules and `gitignoreHash` | covered, currently failing (finding 1) |
| `--expect-gitignore` refusal | covered (M5, M13) |
| Doctor passes with no project skills | test passes (13, 14) |
| Doctor fails naming each missing rule | covered, currently failing (finding 1) |
| Doctor is offline | partly: test 15 inspects only calls through the injected `child.run`; no mutant run, so other process paths are unverified |
| Parent rules cover | covered (M18) |
| Globs and negations not interpreted | test 11 passes with the correction; see M11 |

## Requested regressions

| regression | status |
|------------|--------|
| CRLF `.gitignore` | present: parser case (M1) and byte-preserving CRLF prefix in the append test |
| No trailing newline | present (M2) |
| disable and enable | present, `add-skill.test.mts:358-387` (M6) |
| Global-only registry in the doctor | present, `workflow-doctor.test.mts:722-729`; its fixture is an empty project registry plus `global.json` |
| Upgrade path | present, `installed-upgrade.test.mts:135-140`; **unverified**, not run |

## Checklist: `ai-framework/rules/testing.md`

| item | result |
|------|--------|
| Each guard or bound has a test that fails when removed | **fail**: findings 2 and 3 |
| Fixes to shared helpers traced through all callers | pass: grep shows `skillIgnoreRules` and `missingSkillIgnoreRules` are called by `add-skill.mts:119` and `workflow-doctor.mts:1008,1022` only; both suites exercise them |
| Unit tests for utility functions | pass for presence (`skill-vendors.test.mts:71-95`); one currently fails |
| Validation schema tests | not applicable: no new schema |
| Component render tests | not applicable: no UI |
| User interaction tests | CLI flag path covered (M13) |
| Authorization paths (happy path and rejection) | not applicable for auth; file-safety rejections covered in add-skill, not in the doctor (finding 3) |
| Edge cases (empty, error, loading) | partial: findings 2, 3 and 4 |
| Accessibility | not applicable |
| Tests ship with the feature | pass |
| Test naming and co-location | pass: co-located `*.test.mts`, plain-English names |
| Mocking discipline | pass: existing `createNodeDeps` and `injected` helpers reused |
| macOS tmpdir realpath | pass: the concurrent-edit test builds its path from `ctx.roots.target` |
| Event units; schema version bumps | not applicable |
| Prove a guard test with a mutant | done above |

## Not run, and what did not work

- `installed-upgrade.test.mts`: not run. The copy is not a Git repository, so its baseline commit is
  unavailable, and its 180 s timeout exceeds the command limit.
- Whole `skill-vendors.test.mts` and `workflow-doctor.test.mts`: not run, as the brief directed; only
  name-filtered cases.
- The project test command from `.project/context/stack.md`: not available in the copy.
- One batch of six mutants exceeded the 20 s command limit, finished in the background and its
  output was read afterwards.
- Doc text in `ai-framework/integrations/skills.md` and `.claude/skills/add-skill/SKILL.md` steps 5-6
  matches the intended behaviour; the code at line 103 does not match the wrapper-directory sentence.
