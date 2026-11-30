# Run: fix-sync-worktree-and-installed-tests (2026-11-30, 2.65.0)

Snapshot at ship time. Records: `pitches/fix-sync-worktree-and-installed-tests/`. Not committed at this point.

# Bug-fix log: sync in a worktree, and tests outside the source repository

Reported by the owner on 2026-11-30 from three project upgrades. Base: `1df4ce6` (2.64.1). Release asked for: a minor release.

## Triage

1. **Sync crashes in a Git worktree.** Symptom: `ENOTDIR ... .git/hooks/post-commit`. Root cause: `bundle-sync.mts` reads that fixed path to
   print an advisory next step; in a worktree `.git` is a file, and the reader only accepts `ENOENT` as absent. Planned fix: treat `ENOTDIR`
   from this one lookup as "no old hook". Reproduced; a one-line prototype in a disposable copy let preview and apply finish.
2. **Setup contract tests need a root `SETUP.md`.** Root cause: three kickoff tests in `workflow-contracts.test.mts` read it without the guard
   test N uses. Planned fix: check its contents only when the root file carries the bundle's own title; keep every other assertion running.
   Reproduced: 3 failures in an installed-style copy.
3. **Two tests fail as root.** Root cause (from the code, not yet run as root): the two "unreadable regular file" tests in
   `project-state.test.mts` rely on `chmod 000`; the scanner asks `access(R_OK)`, which root passes. The directory test is unaffected because
   the scanner also checks directory mode bits. Planned fix: skip those two for uid 0; the injected access-refusal test still covers the path.

## Seen during triage, not reported

Six more tests failed in the installed-style copy, still failing after the project scaffold and `.gitignore` were added: `pre-ship-verify`
(repository manifest), `installed-upgrade` (two), `orca-eval-grader` (one), `skill-vendors` (one), `toon-convert` (one). The copy only
approximates a real install, so they are unconfirmed there.

## Build (2026-11-30, Orca run `run_4a2a36bc5503`, one codex worker, released)

Approved at the triage gate: version 2.65.0, the three reported bugs only, and a Docker check as root. Expected behavior: sync completes in a
Git worktree; `workflow-contracts.test.mts` has no failure without the bundle's `SETUP.md`; the two unreadable-file tests skip as root.
Boundaries: four files (`bundle-sync.mts` and three test files). Each fix is the one planned above.

Coordinator evidence:
- Root cause 3 confirmed on `1df4ce6` as root (Docker `node:24`, no network): `project-state.test.mts` 63 tests, 61 pass, 2 fail, the two
  unreadable-file tests. With the fix, the three affected files as root: 181 tests, 179 pass, 2 skipped, 0 fail.
- The new worktree test fails against the old `bundle-sync.mts` with `ENOTDIR` and passes with the fix.
- Installed-style copy without `SETUP.md`, and with a project's own `SETUP.md`: `workflow-contracts.test.mts` 29/29 in both.
- Full verifier, nothing excluded: exit 0; 2,643 tests, 2,641 pass, 2 skipped, 0 fail. No application build, type check or lint command exists.
- The worker's own verifier run excluded the two `--live-opencode` cases and was not counted. It also saw one Bun timeout that passed on an isolated retry.
- A missing bundle `SETUP.md` now skips those content checks; the worker reports `setup-validator` rejects a missing or retitled guide.

Followup: the six other installed-copy failures (see "Seen during triage").
