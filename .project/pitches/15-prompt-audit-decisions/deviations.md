# Deviations: 15-prompt-audit-decisions, Track A

## D1: part of S2 to S4 shipped early, in 2.81.2

- **Planned:** S2 to S4 change the rule text inside this pitch, after the S1 baseline.
- **Shipped:** at the owner's request, 2.81.2 (#41) changed part of the text directly, outside the workflow: Q2's minimum (both limits block, 2.0 when no minimum is set), Q3's hotfix exception in `3-audit.md` and `overview.md`, and all of Q4.
- **Still to do:** Q1, Q2's golden case for a direct AI bug fix (`2-build.md`, `fix` skill), Q3's ship trigger (`4-ship.md`, `ship-pitch` skill) and Q5.
- **Why:** the owner asked for the three gaps found at /plan to be fixed at once.

## D2: the baseline runs against the 2.81.1 text

- **Planned:** run the baseline on the unchanged text of the build branch.
- **Shipped:** the build branch starts from `main` at `d601901`, which already has the 2.81.2 text. The baseline runs on an export of `63f5465` (2.81.1), the last commit before any answer landed. The export leaves out this pitch's folder, its eval dataset and the prompt-audit analysis, so the agent cannot read the expected answers.

## D3: how the eval runs are launched

- **Planned:** Claude workers for the baseline; Claude and OpenCode workers through Orca for S5.
- **Shipped:** each case runs in a fresh `claude -p` or `opencode run` session in its own scratch copy, with only Read, Grep and Glob allowed on Claude. These sessions are the subjects under test, not build workers, so they do not go through Orca dispatch. A separate fresh `claude -p` session grades each transcript; the coordinator checks every failure.

## D4: diff base

- **Planned:** `git diff --exit-code feat/graph-reference-limit -- .codex`.
- **Shipped:** that branch is merged, so the check is `git diff --exit-code d601901 -- .codex`.

## D5: the eval reruns fixed fixtures, not rule text

- **Planned:** failed cases may be rerun after a text fix, in at most two rounds.
- **Shipped:** both rounds fixed the fixtures instead. Round 1 made every copy a git repository with pitch records and source files; round 2 replaced a stub screen that returned `null` with a real form. No rule text changed after round 0. Details in `evals.md`.
- **Why:** every round-0 failure came from a missing fixture (no git, no pitch records, no screen), which OpenCode found with its shell. Each transcript applied the new rule where it reached it.

## D6: a third and fourth eval round, at /audit

- **Planned:** at most two rerun rounds (D5).
- **Shipped:** `/audit` found that `h8-score-one-fails` had passed only on the round-0 fixture. Round 3 ran it on the round-2 form and both vendors failed, because the clean form contradicted the supplied H8 = 1. Round 4 gave that case its own cluttered screen; both vendors pass. Fixtures only: no rule text changed.
- **Why:** without these rounds the case had never been run against a real screen. A failing round is kept in `eval-runs/r3/` and `eval-runs/r3-oc/`.

## D7: two should-fix findings deferred at /audit

- **Deferred:** A2, the eval limits written out in three files instead of pointed to from one; A3, the Orca wording in `2-build.md` beside Q4.
- **Why:** neither contradicts an owner answer, and the contract tests pin the current text of all three files. Both changes reword owner
  sections outside this pitch's five answers. Both are in `_followups.md`.
