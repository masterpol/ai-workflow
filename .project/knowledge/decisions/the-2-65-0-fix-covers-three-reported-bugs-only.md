---
id: the-2-65-0-fix-covers-three-reported-bugs-only
type: decision
status: accepted
created: 2026-12-08
updated: 2026-12-08
tags: [bug-fix, bundle-sync, worktree, testing, installed-project, root]
related: [dot-git-is-a-file-in-a-linked-worktree, a-stopped-orca-worker-stays-launched-in-the-local-ledger, an-install-fixture-copies-the-shipped-list-not-the-host-tree, the-2-65-1-fix-tests-installed-projects-by-the-shipped-list]
alternatives: [fix-the-six-other-installed-copy-failures-in-the-same-release]
source: fix-sync-worktree-and-installed-tests
---

# Decision: 2.65.0 fixes only the three reported bugs

## Summary
2.65.0 (2026-11-30) fixed three bugs reported from project upgrades. It was released as a minor version by the owner's choice, though the
changes are fixes only. One build scope, four files (`bundle-sync.mts` and three test files); bug-fix variant, so no plan or hill chart.

## Decision
- **Sync in a Git worktree:** the advisory old-hook lookup treats `ENOTDIR` as "no old hook". No Git call, no pointer following.
  See [[dot-git-is-a-file-in-a-linked-worktree]].
- **Kickoff contract tests without the bundle's `SETUP.md`:** its content is checked only when the root file carries the bundle's own title;
  every other assertion still runs.
- **Two `project-state` tests as root:** the two "unreadable regular file" tests rely on `chmod 000`, which root passes (`access(R_OK)`
  succeeds), so they skip for uid 0. The injected access-refusal test still covers the path. The directory test is unaffected because the
  scanner also checks directory mode bits. Confirmed in Docker `node:24` as root: 2 fail before, 0 fail after.
- Six more tests failed in an approximate installed copy (`pre-ship-verify`, `installed-upgrade` x2, `orca-eval-grader`, `skill-vendors`,
  `toon-convert`). They were not reported, so they were left for a later fix; 2.65.1 took them up
  ([[the-2-65-1-fix-tests-installed-projects-by-the-shipped-list]]).

## Lesson
- A test that makes a file unreadable with `chmod` proves nothing when run as root; inject the refusal instead, or skip for uid 0.

## Limits and open items
- The installed-project check used an approximate copy, not a reporting project. Windows untested.
- A worktree gets no reminder about the old post-commit hook. The hook read is otherwise unguarded and its other errors print a full path;
  a plain file at `.git/hooks` also silently drops the advice.
- Deferred audit should-fix: with the bundle's `SETUP.md` gone no test fails (only `setup-validator` and the doctor do); the guide read in
  the contract tests runs at load, so a `SETUP.md` folder fails the whole file, and it is not a bounded, link-refusing read.
- Audit (one cycle, three reviewers, all caught the planted canary): 0 must-fix in shipped code. A reviewer requested on an OpenCode Kimi
  model showed another model and was replaced by Codex; see [[a-stopped-orca-worker-stays-launched-in-the-local-ledger]].
- Open items live in the pitches followups file, section "From the 2.65.0 worktree and test fix".

## References
- Ship-time log: `.project/runs/2026-11-30-fix-sync-worktree-and-installed-tests.md`
