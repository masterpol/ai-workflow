# Pitch 07, audit cycle 3: test coverage of the transaction rewrite

Role: test-coverage-checker (model: claude). Whole-file review of `ai-framework/scripts/skill-registry.mts` in the scratch copy `/private/tmp/claude-501/s/885353955445/scratchpad/rev07-tests3`. All paths below are relative to that root.

**Verdict: not passing.** One must-fix: a removal has no last-moment recheck, so a concurrent edit is deleted, and the registry test suite is red because of it.

Reviewed source: sha256 `1064c0d13f09b57bdffbd74cd6f8a32abcfe4d0abe414effecbc86e053f720e2`. I did not read the main checkout's source. Compare this hash with the main file before fixing, to rule out a stale or altered copy.

## Findings

| # | severity | file:line | rule violated | issue | suggested fix |
|---|----------|-----------|---------------|-------|---------------|
| 1 | must-fix | `ai-framework/scripts/skill-registry.mts:186` | Contract: an edit made after planning is never deleted. Role rule: a failing test suite is must-fix. | `value === null` runs `rmSync` and returns without calling `unchanged()`. This affects both the forward removal and the rollback or recovery removal of a created file. | `if (value === null) { unchanged(); mutated = true; ... }` |
| 2 | should-fix | `ai-framework/scripts/skill-registry.mts:334` | testing.md: each guard has a test that fails when removed | Removing `inFlight = -1` survives. With it removed, a failed journal write after an operation leaves that write on disk. | Fail the third journal `openSync`; assert `a.txt` is gone. |
| 3 | should-fix | `ai-framework/scripts/skill-registry.mts:348-350` | same | The failed-trim `AggregateError` has no test (uncovered lines 349-350; a mutant that swallows the error survives). | Fail the journal write during the trim; assert `AggregateError` and that the journal remains. |
| 4 | should-fix | `ai-framework/scripts/skill-registry.mts:200` | same | The recheck before the `LINK_UNSUPPORTED` rename fallback can be deleted with no new failure. | Make `linkSync` write the target and then throw `EPERM`; assert refusal and that the other bytes remain. |
| 5 | should-fix | `ai-framework/scripts/skill-registry.mts:213-217` | same | Neither cleanup guard has a test: "cleanup error never replaces the first error" (line 217) and the symlink recheck before removing the temporary file (line 213). Lines 216-218 are uncovered. | Make the temporary `rmSync` throw after a first error, and alone; swap an ancestor for a symlink before cleanup. |
| 6 | should-fix | `ai-framework/scripts/skill-registry.mts:207` | same | Dropping the `!mutated &&` condition (every error marked untouched) survives. By reading, not run: an error after a successful write would then trim that write out of the journal. | Throw after the destination was changed; assert it is rolled back. |
| 7 | should-fix | `ai-framework/scripts/skill-registry.mts:178` and `:340` | same | The ancestor dev/inode check and the pre-commit verification each survive removal. | Replace an ancestor directory during `fsync`; edit an earlier written file before commit. |
| 8 | nit | `ai-framework/scripts/skill-registry.mts:287` and `:332` | testing.md: record survivors | The skip of files already at their before state, and the marked precheck in the loop, both survive. Line 332 looks like a second layer over `writeAtomic`'s recheck once finding 1 is fixed (not run with the fix applied). Line 287 has no test of its own. | Add a test, or record the redundancy. |

## Finding 1 evidence

Suite run:

```
TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  --experimental-test-coverage --test-coverage-include=ai-framework/scripts/skill-registry.mts \
  ai-framework/scripts/skill-registry.test.mts

✖ a removal is refused when the file changed after planning, and the edit is kept
  AssertionError [ERR_ASSERTION]: Missing expected exception.  (skill-registry.test.mts:235)
skill-registry.mts | line 98.60 | branch 91.96 | funcs 96.43 | uncovered 216-218 349-350
```

It fails the same way when run alone with `--test-name-pattern="removal is refused"`.

**Forward removal.** Inline `node --input-type=module -e` probe: `gone.txt` holds `v1`; a wrapped `readBytesSync` writes `user edit` after the loop's check; the transaction removes `gone.txt`.

```
error: none | gone.txt exists: false | left: []
```

The user's edit is deleted and the transaction reports success. The pre-commit check cannot catch it, because the absent file matches the planned `after` state.

**Rollback removal.** Probe: the transaction creates `new.txt`, `afterWrite` throws `boom`, and an edit lands right after the recovery preflight read.

```
error: boom | new.txt exists: false | left: []
```

The edit is deleted and no "rollback refused" message appears. `recover` takes the same path through `writeAtomic` (by reading).

**Fix check.** Adding `unchanged();` before the removal, in memory only, gives `tests 22 / pass 22 / fail 0`. The existing recovery test restores bytes and does not cover a removal during rollback, so add that case too.

## Mutants

Method: `node --import data:...` with `module.registerHooks` rewriting `skill-registry.mts` at load time; no file was changed. A mutant that matched nothing would throw. "Survived" means the only failing test was the one that already fails (finding 1).

| mutant | result |
|--------|--------|
| M1 drop recheck before replace/create (line 192) | killed |
| M2 drop `EEXIST` mapping | killed |
| M3 drop fallback recheck | survived |
| M4 fall back to rename on any link error | killed |
| M5 claim the temporary path before creating it | killed |
| M6 cleanup error replaces first error | survived |
| M7 drop symlink recheck before temporary removal | survived |
| M8 never set the untouched marker | killed |
| M9 mark every error untouched | survived |
| M10 keep `mutated = true` after link failure | killed |
| M11 unmarked loop precheck | survived |
| M12 never trim the journal | killed |
| M13 never reset `inFlight` | survived |
| M14 swallow a failed trim | survived |
| M15 no skip for files at their before state | survived |
| M16 restore without the observed state | killed |
| M17 drop recovery preflight conflict | killed |
| M18 journal every operation up front | killed |
| M19 drop ancestor inode check | survived |
| M20 drop pre-commit verification | survived |

M13 consequence, with the third journal `openSync` failing:

```
M13 mutant left: ["a.txt"]
real code (journal open 1..5 failing, two operations) left: []
```

## Focus areas with no defect found

- **Early return on remove inside try/finally:** `temporary` is null there, so `finally` does nothing. The defect is the missing recheck (finding 1), not the return.
- **`mkdirParents` error after a directory was created:** with `mkdir` of `d2` failing, the earlier write and `d1` were both removed (`left: []`).
- **Create then later fail in one transaction:** the same probe left no file, directory, journal or lock.
- **Journal write failures before and after `inFlight` is set:** failing journal `openSync` 1 to 5, and journal `renameSync` 1 to 5, each left `left: []`.
- **Failed trim:** gives `AggregateError ... run recover` with errors `Concurrent edit: b.txt` and `trim fail`; the journal and `a.txt` remain, which is the accepted residual.
- **Non-`Error` throws:** by reading only, they get no marker, so rollback treats the destination as touched and the preflight still refuses to overwrite a different state. I found no realistic source of such a throw and did not probe it.

## Callers

`transact`/`recover` are used by `add-skill.mts`, `skill-sync.mts`, `pitch-archive.mts`, `pitch-compress.mts` and `legacy-upgrade.mts`. All five share the finding 1 behavior when an operation removes a file. Their five test files printed only passing dots with `--test-reporter=dot` (exit status not captured separately).

## testing.md checklist

| item | result |
|------|--------|
| Each guard or bound has a test that fails when removed | **fail**: findings 2 to 8 |
| Fixes to shared helpers traced through all callers | pass for the trace above; the helper itself has finding 1 |
| Unit tests for utility functions | partial: present, one failing |
| Validation schema tests | pass: `readRegistry`, lock and journal rejection tests pass (not mutated in this cycle) |
| Component render tests | not applicable: no UI |
| User interaction tests | not applicable: no UI |
| Authorization paths (happy and rejection) | not applicable for auth; lock-owner accept and reject tests pass |
| Edge cases (empty, error, loading) | partial: error paths in findings 3 to 5 untested; loading not applicable |
| Accessibility | not applicable: no UI |

## What did not work, and limits

- My first journal-failure probe made `renameSync` throw. That path counts as touched, so it never exercised the marker or the trim, and M13 looked harmless. Failing `openSync` showed the real effect.
- `.project/context/stack.md` is not in the copy, so I ran the test files directly with Node 24.21.0. The whole bundle suite was not run; Bun was not run.
- `TMPDIR` was pointed at the scratch copy so that test fixtures stayed inside it; they were removed afterwards.
- Accepted residuals and deferred items from earlier cycles were not re-reported.
