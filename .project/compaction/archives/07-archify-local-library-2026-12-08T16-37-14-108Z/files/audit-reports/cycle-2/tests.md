# Pitch 07, audit cycle 2: test coverage of the skill transaction fix

Role: test-coverage-checker. Scope: `writeAtomic`, `notWritten`, `transact` and `recoverJournal` in
`ai-framework/scripts/skill-registry.mts`, reviewed whole-file in the scratch copy `rev07-tests2`.
Paths below are relative to the copy root. Node v24.21.0, macOS.

**Verdict: fail.** The suite is red (16 of 17) and the contract is broken at line 312.

Reviewed file SHA-256 `fdc5fe66e3bd29f5cab8fd5a50d4b39f0609ee6d8ca754852789b59cc64af66b`, the same at the
start and end of the review. I did not read the main repository's copy of this file. Compare the hash
before patching, in case the scratch copy differs from it.

## Findings

| # | severity | file:line | issue | suggested fix |
|---|----------|-----------|-------|---------------|
| F1 | must-fix | `ai-framework/scripts/skill-registry.mts:312` | The trimmed journal keeps the refused operation. Rollback is refused, and the guard test fails. | `prepared.slice(0, inFlight)` |
| F2 | should-fix | `ai-framework/scripts/skill-registry.mts:311-314` | A failed or never-reached journal rewrite leaves earlier writes in place and `recover` stuck. | Make recovery able to skip the refused operation, and do not let line 313 bypass the rollback or hide the first error. |
| F3 | should-fix | `ai-framework/scripts/skill-registry.mts:193-196` | An error thrown in `finally` replaces the `notWritten` error and loses its marker. | Keep the original error when cleanup also fails. |
| F4 | should-fix | `ai-framework/scripts/skill-registry.mts:259` | Rollback and recovery writes pass no `expected`, so an edit landing during a restore is overwritten. | Pass the state just observed as `expected`; add a test. |
| F5 | should-fix | `ai-framework/scripts/skill-registry.mts:185-191` | Exclusive creation has no test: the `EEXIST` refusal, the hard link and the fallback can all be removed. | Add tests that create the file at `linkSync` time, and that make `linkSync` fail with another code. |
| F6 | should-fix | `ai-framework/scripts/skill-registry.mts:311` | The `untouched &&` condition has no test. | Add a test that throws after publication and asserts that destination is restored. |
| F7 | should-fix | `ai-framework/scripts/skill-registry.mts:178` | The recheck on the delete path has no test. | Add a test that edits the file between line 297 and the removal. |
| F8 | nit | `ai-framework/scripts/skill-registry.mts:196` | A temporary file can outlive the transaction after publication, and recovery never removes it. | Record temporary names in the journal, or document the leftover. |
| F9 | nit | `ai-framework/scripts/skill-registry.mts:187-190` | The rename fallback overwrites a file created after the recheck, for any `linkSync` error except `EEXIST`. | Limit the fallback to known "unsupported" codes, recheck again before the rename, and document the remaining window. |

## Evidence

### Commands

All commands ran from the copy root. Test runs and mutants used this form; `MUT` is a list of
`[find, replace]` pairs applied to the module source as it loads, so no file in the copy changed.
The hook throws `NOMATCH` unless each `find` occurs exactly once.

```sh
HOOK='data:text/javascript,import{registerHooks}from"node:module";registerHooks({load(u,c,n){const r=n(u,c);if(!u.endsWith("/skill-registry.mts"))return r;let s=String(r.source);for(const[a,b]of JSON.parse(process.env.MUT)){if(s.split(a).length!==2)throw new Error("NOMATCH "+a);s=s.replace(a,()=>b)}return{...r,source:s}}})'
MUT='[...]' node --import "$HOOK" --disable-warning=ExperimentalWarning --test --test-timeout=15000 --test-reporter=tap ai-framework/scripts/skill-registry.test.mts
```

(The calls passed the `HOOK` text inline.) The probes below ran as
`node --input-type=module -e '<script>'`, with the hook where "line 312 corrected" is stated. Each made
its own temporary project with `mkdtempSync` and removed it afterwards.

### F1: the refused destination stays in the journal

Unmodified code:

```
not ok 8 - an edit landing while the temporary file syncs is refused and kept, and only earlier writes roll back
  error: 'Concurrent edit: ignore.txt; rollback refused: Recovery conflict: ignore.txt'
# tests 17  # pass 16  # fail 1
```

With `MUT='[["prepared.slice(0, inFlight + 1)","prepared.slice(0, inFlight)"]]'`: `# pass 17  # fail 0`.

`slice(0, inFlight + 1)` includes operation `inFlight`. Its destination holds the other writer's bytes,
which match neither `before` nor `after`, so `recoverJournal` throws before restoring anything. Earlier
writes stay and the journal stays.

The same line can also destroy the other writer's file. Probe on unmodified code: the destination is
absent at planning, and at the temporary file's `fsyncSync` another writer creates it with the same
bytes the transaction intended to write.

```
error: Concurrent edit: f.txt
other writer file still exists: false
```

The transaction reports a refusal and then deletes the file it said it had not touched.

### F2: the journal is trimmed only in memory until line 313 succeeds

Probe, line 312 corrected: two creations; another writer edits the second during `fsyncSync`; the next
`openSync` of a journal temporary file throws.

```
error: ENOSPC injected
earlier still written: true journal left: true
recover: Recovery conflict: f.txt
```

The throw at line 313 leaves the `catch` block before `recoverJournal`, and the "Concurrent edit" error
is lost. A process killed between the refusal and line 313 would leave the same disk state (inferred
from this probe; I did not kill a process at that point). `recover` then refuses until the user removes
or reverts the other writer's edit by hand. Nothing is overwritten, but the contract's rollback and
consistent-recovery clauses are not met.

### F3: a cleanup error hides the refusal marker

Probe, line 312 corrected: the same refusal, and `rmSync` of the temporary file throws.

```
error: EPERM injected; rollback refused: Recovery conflict: f.txt
earlier still written: true journal left: true
```

The `check()` call at line 195 can replace the error the same way. A real trigger would be a scanner or
indexer holding the temporary file on Windows (not tested on Windows).

### F4: a restore overwrites an edit made while it runs

Probe, unmodified code: `a.txt` is updated, `afterWrite` throws, and during the restore's `fsyncSync`
another writer writes `user` to `a.txt`.

```
error: boom
a.txt: "before\n"
```

The `user` bytes are gone and no conflict is reported. `recoverJournal` checks every file first
(lines 251-257) and then writes without rechecking. It also rewrites destinations that already equal
`before`, which widens the exposure to operations never written. This is separate from the deferred
inode-awareness item: it is a content edit that is not rechecked.

### F5, F6, F7: guards that survive mutation

Each mutant ran on top of the line 312 correction, so the baseline is green.

| id | mutation | result |
|----|----------|--------|
| M1 | remove `unchanged()` after the sync (line 184) | killed, test 8 |
| M2 | disable the `EEXIST` refusal (line 188) | **survived** 17/17 (F5) |
| M3 | `linkSync` replaced by `renameSync` (line 186) | **survived** 17/17 (F5) |
| M4 | rename fallback replaced by `throw error` (line 190) | **survived** 17/17 (F5) |
| M5 | never trim the journal (line 311 `false`) | killed, test 8 |
| M6 | remove the per-operation check (line 297) | survived: redundant layer, `writeAtomic` repeats it |
| M7 | remove `inFlight = -1` (line 299) | survived: redundant, since no marked error can arise before the next assignment unless `afterWrite` throws one |
| M8 | remove `unchanged()` on delete (line 178) | **survived** 17/17 (F7) |
| M9 | remove `untouched &&` (line 311) | **survived** 17/17 (F6) |
| M10 | trim in memory, skip the journal rewrite (line 313) | killed, test 8 |
| M11 | caller omits `operation.before` (line 298) | killed, test 8 |
| M12 | remove the ancestor `check()` before publication (line 183) | survived: missing test for an ancestor swapped during the sync |

Test 8 cannot reach the `EEXIST` branch: its edit lands during `fsyncSync`, so `unchanged()` refuses
before `linkSync` runs. F6 matters once F1 is fixed: without `untouched &&`, an error thrown after
publication would drop the written destination from the journal and leave it in place (reasoned from
the code, not probed).

### F8: temporary file left after publication

Probe, unmodified code: one creation; the hard link succeeds, then `rmSync` of the temporary file throws.

```
error: EPERM injected
entries: [ 'f.txt.skill-<uuid>' ]
```

The destination is correctly rolled back, but the temporary file remains. A crash between `linkSync`
and `rmSync` should leave the same file (not tested with a real crash). A crash before publication
also leaves a temporary file, which predates the hard link.

### F9: filesystems without hard links

Probe, unmodified code: `linkSync` is replaced by a function that optionally creates the destination
and then throws.

```
ENOTSUP edit-after-recheck=false error=none f.txt="new\n" entries=1
ENOTSUP edit-after-recheck=true error=none f.txt="new\n" entries=1
EPERM edit-after-recheck=false error=none f.txt="new\n" entries=1
EPERM edit-after-recheck=true error=none f.txt="new\n" entries=1
```

The fallback works, but yes, it reopens the window: `user` content created after the recheck is
replaced with no error. The window is only between line 184 and line 190, and the code comment
acknowledges the ordering. Existing destinations have the same short window between line 184 and the
rename at line 192 (from reading the code), so "never overwritten" is not absolute on any filesystem.

## Question from the brief: can a throw after publication be read as untouched?

No. After `linkSync` or `renameSync` succeeds, only `check()` and `rmSync` run, and neither raises a
marked error. Journal rewrites pass no `expected`, so they raise no marked error either. The F8 probe
shows a post-link throw being rolled back as a touched destination. The reverse mistake does happen:
an untouched destination can be read as touched (F3).

## Caller tests

`add-skill.test.mts`, filtered with
`--test-name-pattern="fault|crash|interrupt|recover|concurrent|transaction|rollback|rolls"`:
8 tests, 8 pass. None of the matched names covers a refusal during publication.

## Checklist (`ai-framework/rules/testing.md`)

| item | result |
|------|--------|
| Each guard or bound has a test that fails when it is removed | **Fail.** M2, M3, M4, M8, M9 and M12 survive without a redundant layer to explain them. |
| Fixes to shared helpers were traced through all callers | **Partial.** `transact` is also called by `skill-sync`, `pitch-archive`, `pitch-compress` and `legacy-upgrade`; all inherit F1. Their tests were not run (unverified). |
| Unit tests for utility functions | Partial. `writeAtomic` is exercised only through `transact` and `recover`; see F4 to F7. |
| Validation schema tests | Not applicable to this change. The existing journal and registry validation tests pass. |
| Component render tests | Not applicable: no UI. |
| User interaction tests | Not applicable: no UI. |
| Authorization paths (happy path and rejection) | Not applicable to this change. The existing lock tests pass. |
| Edge cases (empty, error, loading) | **Fail.** No test covers a failure during the trim, a cleanup failure, a concurrent edit during rollback, or a missing hard link. |
| Accessibility | Not applicable: no UI. |

## What did not work or was not verified

- The copy has no `.project/`, so there was no `stack.md` test command. I ran the two test files directly
  with Node.
- Not run: Bun, Windows, a real filesystem without hard links, real process kills at the new throw
  points, the full `add-skill.test.mts`, and the other callers' tests.
- Probes that inject a failure use replaced `fs` functions, so they show how the code reacts, not how
  often the failure occurs.
- Test fixtures and probes used temporary directories under the system temporary folder, outside the copy.
- The deferred items from the earlier cycle and the two known defects are not reported.
