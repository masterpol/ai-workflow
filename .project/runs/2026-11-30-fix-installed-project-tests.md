# Run: fix-installed-project-tests (2026-11-30, 2.65.1)

Snapshot at ship time. Records: `pitches/fix-installed-project-tests/`. Not committed at this point.

# Bug-fix log: tests that fail in installed projects, and the Orca report format

Found on 2026-11-30 by testing a temporary copy of one installed project's committed files (2.64.1 upgrade branch, then 2.65.0).
Full run: 2,643 tests, 2,619 passed, 3 failed, 21 skipped. Three more fail when the project's local test edits are replaced by the
2.65.0 files, one file at a time. Base: `3742d4d` (2.65.0).

## Triage

| # | Test | Cause (from output and code) | Planned fix |
|---|------|------------------------------|-------------|
| 1 | `installed-upgrade`, two-pass upgrade | needs bundle commit `b26b45b` | skip with a reason when the commit is not available |
| 2 | `installed-upgrade`, fresh setup | requires the bundle's own identity sentence in the entry files | run only in the source repository |
| 3 | `toon-convert`, real datasets | reads the bundle's `.project/evals/datasets/` files | run only in the source repository |
| 4 | `skill-vendors`, real bundle copy | seeds the example model routing over a project that keeps its own | fixture keeps the host's routing choice |
| 5 | `skill-defaults`, real bundle copy | same as 4 | same as 4 |
| 6 | `orca-preflight`, doctor policy | fixture omits the project's relations and rules; knowledge check fails | fixture copies them when present |

For 4 to 6, the project's one local edit per test is the only difference between failing and passing; 4 and 5 were seen as routing
mismatches (confirmed in 4's output, inferred for 5), and 6 as invalid knowledge entries.

In the source repository, none of these tests may start skipping.

## Orca report format

The installed project records that Orca 1.4.253 delivered `payload` as an object; `collectReport` accepts only a JSON string
(`ai-framework/scripts/orca-dispatch.mts:474`). On Orca 1.4.283 here: `check --full` (saved from the last audit) and `inbox --full` give a
string; the concise `inbox` gives an object that its help says keeps only ids. 1.4.253 is not available here, so the report is not
reproduced. Planned fix: accept an object through the same size limit and field checks; a payload without the needed fields stays refused.

Its two other recorded differences (guide phrase, concise worker list) are already handled: preflight reads `worker-start` and
`worker_done`, and startup is `ready` here on 1.4.283.

## Build (2026-11-30, Orca run `run_d52f9c2f1886`, one codex worker, released)

Approved at the triage gate: 2.65.1, the payload change and the six tests, plus a check on a temporary copy of the installed project.
Expected behavior and boundaries: `build/brief.md`; seven files. The first dispatch was refused (`invalid-timeoutMs`, a coordinator input
error); the owner approved relaunching with 30 minutes.

Coordinator evidence:
- Full verifier, nothing excluded: exit 0; 2,645 tests, 2,643 pass, 2 skipped, 0 fail. All six triaged tests, and the dataset companion test,
  ran and passed here. No application build, type check or lint command exists.
- Old `orca-dispatch.mts` with the new tests, filtered to "object": 3 run, 1 pass, 2 fail.
- Temporary copy of the installed project (committed files, secret-named files and `.npmrc` left out; fresh Git history): fixed release
  synced (3 files applied), then the ten affected script files taken from the fixed version in place of local edits, after which no `.mts` file
  in `ai-framework/scripts` that the release ships differed. 2,644 tests, 2,619 pass, 25 skipped, 0 fail. There, three of the six pass and the
  other three skip with a reason (the dataset companion test skips too). The original folders were unchanged and the copy was deleted.
- Worker reports, not rerun here: a disposable installed-style fixture reproduced six old failures; `bun test --timeout 60000` on the changed
  files passed 222 with no skips.
- The source-only skips use the bundle's `SETUP.md` title, so they would also skip if that file were lost; `setup-validator` and the doctor
  fail in that case.

## Audit (details: `audit-cycle-1.md` to `audit-cycle-3.md`)

- Cycle 1: two must-fix (local routing could hide a bundle route fault; the preflight fixture omitted relation targets). Fixed with a copier.
- Cycle 2, the bug-fix limit: two must-fix in the copier (old policy file collision; SSH host key names). The owner chose one more fix and
  review as an exception.
- Cycle 2 fix (`build/fix2-brief.md`): copier removed. Inside the copied folders the preflight fixture copies only files in
  `ai-framework/templates/shipped-files.txt`. It no longer tests a project's own skills, rules or relations.
- Coordinator evidence: full verifier exit 0, 2,646 tests, 2,644 pass, 2 skipped, 0 fail. Temporary copy of the installed project, which has a
  project relations file, with the ten affected files replaced as before: 2,645 tests, 2,620 pass, 25 skipped, 0 fail. Originals unchanged;
  copy deleted. Worker report, not rerun: the released preflight test fails and the new one passes on a disposable install.
- Cycle 3: no reviewer found a must-fix in the shipped code other than the security finding rated should-fix here (S6 in `audit-cycle-3.md`).
