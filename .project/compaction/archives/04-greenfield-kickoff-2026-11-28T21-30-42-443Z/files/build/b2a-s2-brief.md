# Brief: B2a-S2, setup routes into `project-kickoff`

Read, in this order:
1. `plan-b2a.md` (one folder up): "What S2 must change", the S2 exit criteria, "Size", and the deviations log at the end.
2. `pitch.md`, section "Re-shape 2026-11-28".
3. `.claude/skills/project-kickoff/SKILL.md` (built in S1).
4. `.claude/skills/setup/SKILL.md`, `SETUP.md`, `ai-framework/docs/setup.md`, the setup and new-project text in `README.md`.
5. `.project/evals/datasets/greenfield-kickoff.json`: cases `rerun-after-partial-publication`, `copy-to-root-choice`,
   `setup-refresh-keeps-definition`, `definition-to-first-version`, `not-actually-empty`.
6. `ai-framework/rules/coding-standards.md`, `security.md`, `testing.md`.

## Completion rule (owner approved 2026-11-28; replaces "incomplete or unclear" everywhere)
- When `.project/context/definition.md` exists, setup **offers recovery only when all of these hold**: an expected output file is missing;
  there is no application code; and `/shape` has not started work on the `first-version` draft.
- An open technology choice means no `first-version` draft is expected.
- A file that exists but differs is not missing. This covers a change the owner declined.
- The offer has three choices: **Recover / Continue with ordinary setup / Cancel**. It comes before the first-run question and the re-run menu.
- Otherwise ordinary setup applies. Ordinary refresh never rewrites or deletes the definition.
- `/project-kickoff` run directly still compares files and shows conflicts.
State precisely which files are "expected" (derive the list from the skill's destinations and what the definition calls for), how setup tells
there is no application code (the detector alone cannot: after publication it reports `unclear`), and how it tells `/shape` has started work.
If any of these cannot be stated reliably from files, say so in the report instead of inventing. A path that cannot be safely inspected is a
conflict, never "missing".

## Files you may change
`.claude/skills/setup/SKILL.md`, `.cursor/skills/setup/SKILL.md` (byte-identical), `.claude/skills/project-kickoff/SKILL.md`,
`.cursor/skills/project-kickoff/SKILL.md` (byte-identical; only what the completion rule and routing need), `SETUP.md`,
`ai-framework/docs/setup.md`, `README.md`, `ai-framework/scripts/workflow-contracts.test.mts`,
`ai-framework/templates/shipped-files.txt` (only through the test, and only if the file set changes).

## Limits
At most 80 added lines in the setup skill. `SETUP.md`, the setup guide and `README.md` together at most 90 changed lines. The kickoff skill
stays at most 300 lines. If required rules do not fit, **stop and report**; never drop or weaken one. No script and no new file.
Keep the `SETUP.md` title and every existing contract assertion.

## Order
1. Add tests named `kickoff: setup ...` first; run and keep the failing output.
2. Change the instructions. Remove every "kickoff is not available" statement in the four places.
3. Run: the contract test with
   `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workflow-contracts.test.mts` and with
   `bun test` on it; `project-state.test.mts` with the same Node command; `graphify-relations.mts --check`; `workflow-doctor.mts`;
   `setup-validator.mts`; `git diff --check`. In zsh a command stored in a variable is not split into words: type it out or use a function,
   and check each exit code and test count.
4. Plant at least one deleted or reordered rule in a temporary copy or in memory, show the test fails, and restore.

The route replay and validator check in the plan are the coordinator's. Do not do them.

## Never
Run `opencode`; install anything; run `git checkout`, `restore`, `reset`, `stash`, `clean`, `commit`, `switch` or `push`; edit anything under
`.project/` or `graphify-out/`, `VERSION` or `CHANGELOG.md`; read `.env*`, `credentials.json` or `settings.local.json`.
The checkout holds uncommitted work, S1's included, that you must keep.

## Report
Files changed with added and deleted line counts, the red run, each exit command with exit code and last lines, the planted mutant, gaps or
ambiguities in the contract, and anything unverified. List no `.project/` path as modified.
