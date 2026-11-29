# Brief: stop `workflow-doctor --fix` copying through linked templates

Read `log.md` (one folder up): it is the contract (expected, boundaries, exit criteria). Then read `ai-framework/scripts/workflow-doctor.mts`
(`checkProjectScaffold`, `copyMissing`, `templatePaths`, `isSafeProjectPath`), `readProjectBytes` and `projectNames` in
`ai-framework/scripts/consolidation-migrate.mts`, `ai-framework/rules/security.md` section 9 and `testing.md`, and the knowledge card
`.project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md`.

## Required behavior
- `--fix` copies only a regular file that really lives under the checked project's `ai-framework/templates/project`, reached without any
  symbolic link in any part of the path, within a size cap, and writes it only where nothing exists (never replacing, including a file created
  just before the write).
- The template tree is not listed through a link either: a linked `ai-framework`, `templates`, `project` or inner folder is not entered, so no
  outside name is read or printed. This also holds without `--fix`.
- A refused template or folder is a **failed** check with a fixed message naming the project-relative path, never the link target and never
  file contents. Refused is never treated as absent or as success. Other, safe templates are still repaired.
- A trusted doctor run with `--root <other project>` has the same protection.
- Normal repair output and results do not change.
- Change `bundle-sync`'s scaffold next-step message so it says to run `--fix` after applying the sync, with the updated doctor. Keep it short.
  Update a test only where the wording is asserted.
- Do not change `readProjectBytes` behavior for its other callers. Do not touch other doctor checks.

## Files you may change
`ai-framework/scripts/workflow-doctor.mts`, `ai-framework/scripts/workflow-doctor.test.mts`, `ai-framework/scripts/bundle-sync.mts`,
`ai-framework/scripts/bundle-sync.test.mts`.

## Order and limits
1. Write the tests first and keep the failing run; read each failure message so it fails on the leak itself. Cover: a linked template file; the
   template folder itself a link; a linked folder above it (`ai-framework/templates`); a linked inner folder; a link that points *inside* the
   project; a non-regular or oversize template; `--root` on another project; and a normal repair that still works. Assert on the absence of a
   distinctive marker in `.project/` and in all output.
2. Implement. **Production code over 50 changed lines, or any wider redesign: stop and report.**
3. Remove the new guard once, show the leak tests fail, restore.
4. Run: both changed test files with
   `node --experimental-strip-types --disable-warning=ExperimentalWarning --test <file>` and with `bun test <file>`; then
   `workflow-doctor.mts`, `setup-validator.mts`, `git diff --check`. In zsh, a command in a variable is not split into words; use a function and
   check every exit code and test count.

## Never
Run `opencode` or `workflow-doctor --live-opencode`; run `--fix` against this checkout; install anything; run `git checkout`, `restore`,
`reset`, `stash`, `clean`, `commit`, `switch` or `push`; edit anything under `.project/` or `graphify-out/`, `VERSION` or `CHANGELOG.md`;
read `.env*`, `credentials.json` or `settings.local.json`. Probes use temporary folders and harmless markers only. The checkout has
uncommitted `.project/` and `graphify-out/` changes that you must leave alone.

## Report
Files changed with production and test line counts separately, the red run, each command with exit code and last lines, the guard removal,
any changed existing assertion, any other route you noticed that follows a link, and anything unverified. List no `.project/` path as modified.
