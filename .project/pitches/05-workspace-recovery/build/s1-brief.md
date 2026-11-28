# Brief: S1, the `--local` view in `workspace-report`

Read, in this order:
1. `plan.md` (one folder up): "Spike results", "Behavior (S1 contract)" and "Exit criteria (S1)". The behavior section is the contract.
2. `pitch.md`: no-gos and rabbit holes. Ignore "Earlier draft (not pursued)".
3. `ai-framework/scripts/workspace-report.mts` and its test; `ai-framework/scripts/runtime/README.md`.
4. `.project/knowledge/decisions/workspace-report-reads-and-never-acts.md`.
5. `ai-framework/rules/security.md` section 9, `testing.md`, `coding-standards.md`.

## Files you may change
`ai-framework/scripts/workspace-report.mts`, `ai-framework/scripts/workspace-report.test.mts`, `ai-framework/docs/what-you-get.md`,
`README.md`.

## Order
1. Write the new tests first. Run them and keep the failing output; each must fail on the behavior it names, so read the failure messages.
2. Implement. Use the existing walk: no second traversal, no new file read, no new subprocess.
3. Update the two documents: what `--local` shows, that notes come from folder names and not contents, that a note is not a recommendation to
   delete, and that it deletes nothing. `README.md` needs only a short mention and a link.
4. Run the S1 exit commands other than the coordinator's real run. In zsh, a command held in a variable is not split into words: type it out
   or use a function, and check every exit code and test count.
5. For each Git override and for the link rule, remove it once, show a test fails, and restore.

## Limits
180 to 300 changed lines are expected. **Over 350, a fifth source file, or a rule you cannot meet: stop and report.** Never weaken a rule to
fit. Keep existing assertions; change only what the new `OpenCode dependencies` row requires, and say which.

## Never
Run `opencode`; install anything; run `git checkout`, `restore`, `reset`, `stash`, `clean`, `commit`, `switch` or `push`; edit anything under
`.project/` or `graphify-out/`, `VERSION` or `CHANGELOG.md`; read `.env*`, `credentials.json` or `settings.local.json`.
The checkout holds uncommitted `.project/` work that you must keep.

## Report
Files changed with added and deleted line counts, the red run, each exit command with exit code and last lines, the three removals, any
changed existing assertion, gaps in the contract, and anything unverified. List no `.project/` path as modified.
