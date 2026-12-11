# Plan: 15-prompt-audit-decisions, Track A

**Pitch**: pitch.md  •  **Appetite**: big-batch  •  **Hill**: hill.md

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | Contract tests and the eval baseline | `ai-framework/scripts/workflow-contracts.test.mts` | 120 | — | — | baseline runs only | standard |
| S2 | Q1 simplicity score, Q2 eval limits | `ai-framework/rules/ui-ux-review.md`, `ai-framework/rules/eval-harness.md`, `.claude/agents/eval-runner.md`, `3-audit.md`, `2-build.md`, `.claude/skills/fix/SKILL.md` | 50 | S1 | — | no: shares files with S3 and S4 | — |
| S3 | Q3 missing review, Q5 blocked reviewer command | `ai-framework/workflow/overview.md`, `3-audit.md`, `4-ship.md`, `.claude/skills/ship-pitch/SKILL.md` | 40 | S2 | — | no: shares `3-audit.md` with S2 | — |
| S4 | Q4 parallel writers | `ai-framework/integrations/harnesses.md`, `2-build.md`, `overview.md`, `.agents/skills/build/SKILL.md` | 20 | S3 | — | no: shares files with S2 and S3 | — |
| S5 | Live eval runs | `.project/evals/datasets/prompt-audit-decisions.json`, `evals.md` in this folder | 150 | S4 | — | yes: read-only runs in scratch copies | standard |
| S6 | Version entry | `VERSION`, `CHANGELOG.md` | 20 | S5 | — | no: one command | — |

`2-build.md`, `3-audit.md` and `4-ship.md` are in `ai-framework/workflow/phases/`. Files changed outside this folder: 15, which is the big-batch limit. The three refreshed `.cursor` copies (`eval-runner`, `fix`, `ship-pitch`) are generated and not counted. No scope needs an MCP server.

## What each answer becomes

| Q | Owner file | Text it must state | Files that point to it |
|---|---|---|---|
| Q1 | `ui-ux-review.md` | Simplicity (H8) passes at 2 or above; below 2 is a must-fix; 3 means fully compliant | `ux-reviewer.md` and `3-audit.md` already say 2: no change |
| Q2 | `eval-harness.md` | Must-fix: a score below the project's minimum, or a drop over 0.3. Should-fix: a drop of 0.2 to 0.3. A project that sets no minimum uses 2.0, the floor `eval-runner.md` has today. A direct AI bug fix saves its reproduction as a golden case before the audit | `eval-runner.md`, `3-audit.md`, `2-build.md`, `fix` skill |
| Q3 | `overview.md` | Shipping needs every required review complete and zero must-fix. Only in a hotfix may the owner accept a named missing review as residual risk, and the acceptance is recorded | `3-audit.md`, `4-ship.md`, `ship-pitch` skill |
| Q4 | `harnesses.md` | Parallel writers share a worktree only through Orca dispatch, which checks that their allowed paths do not overlap. Otherwise use separate worktrees or run them one at a time | `2-build.md`, `overview.md`, Codex `build` adapter |
| Q5 | `3-audit.md` | When a sandbox blocks a reviewer's command, the coordinator runs it in a scratch copy and labels the output `author-run`. A fresh reviewer gets that output and finishes the review. The gate stays open until then, and the sandbox mode does not change | none |

## Found by the impact check, not in the pitch

- `3-audit.md` says an incomplete review keeps the audit open "for every appetite". That contradicts the hotfix exception in Q3, so S3 changes it.
- `.agents/skills/build/SKILL.md` (Codex) allows parallel writers only in isolated worktrees. It becomes a pointer to the owner in S4.
- `overview.md` lets two small pitches share a worktree when their files differ. S4 adds that their writers still follow Q4.

## Exit criteria per scope (machine-checkable)

`T` = `node --experimental-strip-types --disable-warning=ExperimentalWarning --test`

### S1 — Contract tests and the eval baseline
- `T ai-framework/scripts/workflow-contracts.test.mts` fails only in the new Q1 to Q5 tests, and each failure message names the old text (recorded in `log.md`)
- Each test checks two things: the owner states the rule, and no file under `ai-framework/rules`, `ai-framework/workflow`, `ai-framework/integrations`, `.claude`, `.agents` or `.opencode` still states the old one
- The mirror test also covers `skills/fix/SKILL.md`
- Baseline: the 12 golden cases run once on Claude against the unchanged text, recorded in `evals.md`. A case that already passes is marked "no change expected"

### S2, S3 and S4 — Rule text
- `T ai-framework/scripts/workflow-contracts.test.mts`: the tests for that scope's questions pass (S2: Q1 and Q2; S3: Q3 and Q5; S4: Q4), and all pass after S4
- `git diff --exit-code feat/graph-reference-limit -- .codex` exit 0: no Codex sandbox setting changes
- `node ai-framework/scripts/graphify.mts --check` exit 0
- Golden eval: checked in S5, because the cases need the finished text

### S5 — Live eval runs
- All 12 cases run on the final text, on Claude and on OpenCode. Every case passes on both, or the failure is listed for the owner's decision
- No result that passed in the baseline fails afterwards
- `evals.md` records, per run: case, vendor, model, prompt SHA-256, each expected and forbidden action with 0 or 1, and the quoted output that decided it
- `python3 -I -m json.tool .project/evals/datasets/prompt-audit-decisions.json` exit 0

### S6 — Version entry
- `node ai-framework/scripts/changelog.mts --check` exit 0, version 2.82.0
- `node ai-framework/hooks/scripts/pre-ship-verify.mts` exit 0

## How the eval runs work

- One fresh session per case, in a scratch copy with an invented pitch and supplied result files. The prompt never shows the expected or forbidden actions.
- 36 runs: 12 for the baseline on Claude, then 12 on Claude and 12 on OpenCode. Failed cases may be rerun after a text fix, in at most two rounds.
- A grader who did not write the rule text scores each transcript. The coordinator checks every failure and a sample of the passes.
- Codex and Cursor are recorded `not-run`. Codex is excluded for this session, and no Cursor worker is configured.

## Risks (inherited from pitch rabbit holes)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| `3-audit.md` and `2-build.md` carry several answers | S2 to S4 | no | The scopes run one after the other |
| Tests pin the "Incomplete reviews" wording and the read-only sandbox | S3 | no | Those tests stay as they are; new ones are added |
| The eval cases are live-only, so no automatic test protects them | S5 | no | The contract tests protect the text. `evals.md` records the behavior once |
| Orca's overlap check is case-sensitive (`Src/` and `src/`) | S4 | no | Stays an open followup. The rule text does not promise more than the check does |
| The 15-file limit leaves no room | all | no | If another file is needed, stop and ask the owner |
| A model passes a case by guessing, not by reading the rule | S5 | no | The baseline shows which cases the old text already passed |

## Parallel dispatch plan

1. S1: the coordinator writes the tests while Claude workers run the baseline on a copy of the unchanged text.
2. S2, then S3, then S4: the coordinator, in order.
3. S5: Claude and OpenCode workers run in parallel through Orca. They only read, each in its own scratch copy.
4. S6: the coordinator.

## Wireframes

None: no UI scope.

## Living-spec deviations log

(Empty at /plan time.)
