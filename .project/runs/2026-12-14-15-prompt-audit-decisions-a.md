# Run: 15-prompt-audit-decisions, Track A (2026-12-14)

Branch `feat/prompt-audit-decisions-build`, from `main` at `d601901` (2.81.2). Shipped as v2.82.0. Tracks B to E are not shaped; this is the
first track to ship, so the full log is kept here once.

Reconciliation: `.project/pitches/15-prompt-audit-decisions/SHIPPED.md`. Audit: `audit.md`. Evals: `evals.md` and `eval-runs/` in the same
folder. Hill chart: `2026-12-14-15-prompt-audit-decisions-a-hill.md`.

## Full log


## S1: contract tests (2026-12-12)

- Added tests Q1 to Q5 to `ai-framework/scripts/workflow-contracts.test.mts`, and `skills/fix/SKILL.md` to the mirror test.
- On `d601901` (2.81.2): 34 tests, 30 pass, 4 fail, each on text not yet written: "ui-ux-review.md states that H8 passes at 2", "the bug-fix variant saves the reproduction as a golden case", "4-ship.md trigger", and Q5's `/sandbox blocks/i`. Q4 passes, because 2.81.2 already changed it.
- On `63f5465` (2.81.1), the same tests fail 5 of 34, one per question. The old-rule patterns find exactly the files that held the old text there: `ui-ux-review.md` (Q1); `eval-runner.md` and its Cursor copy (Q2); `3-audit.md` (Q3); `.agents/skills/build/SKILL.md`, `harnesses.md`, `overview.md`, `2-build.md` (Q4).

## S2 and S3: rule text (2026-12-12)

- S2: Q1 and Q2 tests pass (32 of 34). Files: `ui-ux-review.md`, `eval-harness.md`, `2-build.md`, `fix` skill and its Cursor copy.
- S3: the Q3 ship-trigger tests first failed only because they required the plural "required reviews", while the text says "every required review". The pattern now accepts both; the old trigger text ("with zero must-fixes") still fails it. All 34 pass. Files: `4-ship.md`, `3-audit.md`, `ship-pitch` skill and its Cursor copy.
- `git diff --exit-code d601901 -- .codex` exit 0 after each scope; `graphify.mts --check` CLEAN.

## S4 to S6 and the audit (2026-12-12 to 2026-12-14)

- S4: Q4 had shipped in 2.81.2 (D1); its test passes.
- S5: baseline 9 of 12 on Claude (2.81.1 text). Final 12 of 12 on Claude and on OpenCode after two fixture rounds (D5).
- S6: v2.82.0; pre-ship-verify passed (3,115 tests, 0 failed, 17 skipped).
- Audit cycle 1: each of the three planted defects was caught. The H8 = 1 case had passed only on the first fixture; rounds 3 and 4 gave it its
  own cluttered screen and both vendors pass (D6). The "Triage tiers" list gained the below-minimum must-fix; tests now reject old wording.
- Audit cycle 2: no must-fix; the adaptive gate test now checks each row. Two should-fix deferred (D7).
- Ship: pre-ship-verify passed again with the same counts.
