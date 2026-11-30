# Brief: sync in a worktree, and tests outside the source repository

You are the only writer. Read `../log.md` for the triage. Base: `1df4ce6` (release 2.64.1). Make the smallest change that does the following.

1. **Sync in a Git worktree.** `ai-framework/scripts/bundle-sync.mts` reads `<root>/.git/hooks/post-commit` for an advisory next step. In a
   worktree `.git` is a file, so the read fails with `ENOTDIR` and stops the sync. Treat `ENOTDIR` as "no old hook" **for this lookup only**.
   Do not change what `readIfExists` does for other callers, do not run Git for this, and do not follow the `gitdir:` pointer.
   Add a regression test in `bundle-sync.test.mts` that makes a real `git worktree` in a temporary fixture with a `.project/` folder, then
   runs preview and apply with at least one file that really changes. It must fail without the fix and pass with it.
2. **Tests that need a root `SETUP.md`.** Three kickoff tests in `workflow-contracts.test.mts` read it unconditionally, so they fail in an
   installed project. Check its contents only when the root `SETUP.md` exists and is the bundle's own (`isBundleSetup` in
   `entry-import.mts`; a project may have its own `SETUP.md`). Every assertion about other files must still run everywhere; do not skip a
   whole test. Look at every other root `SETUP.md` read in that file too. In the source repository these checks must not be able to turn off
   silently: if no existing test would fail when the bundle's `SETUP.md` loses its title or disappears there, say so in your report.
3. **Two tests fail as root.** The two "unreadable regular file" tests in `project-state.test.mts` use `chmod 000`; root can still read.
   Skip exactly those two when `process.getuid` exists and returns 0, with a reason (use the runtime deps style this file already uses if
   it offers the user id; production scripts and tests here follow `ai-framework/scripts/runtime/README.md`). Do not change the scanner.
   Say whether the injected access-refusal test in the same file still covers the unreadable path for root.

## Exits (report each command and its result)

- The new worktree test fails against the old `bundle-sync.mts` and passes with the fix.
- `node --test ai-framework/scripts/bundle-sync.test.mts ai-framework/scripts/workflow-contracts.test.mts ai-framework/scripts/project-state.test.mts`
- The same three files with `bun test`, if bun is installed.
- In a temporary copy without `SETUP.md`, and one with a project's own `SETUP.md`, `workflow-contracts.test.mts` has no failure.
- `node ai-framework/hooks/scripts/pre-ship-verify.mts`

## Rules

Use only disposable fixtures with harmless markers for sync. Never run `bundle-sync --apply` or `workflow-doctor --fix` on this checkout.
Never run a real `opencode` command or `--live-opencode`. Never read secret files. Do not edit `.project`, `graphify-out`, `VERSION` or
`CHANGELOG.md`; the checkout already holds uncommitted changes there that you must keep. Never run git checkout, restore, reset, stash,
clean, switch, commit or push on this checkout. Do not start phases or spawn workers.
