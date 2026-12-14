# Log: 15-prompt-audit-decisions, Track A

## S1: contract tests (2026-12-12)

- Added tests Q1 to Q5 to `ai-framework/scripts/workflow-contracts.test.mts`, and `skills/fix/SKILL.md` to the mirror test.
- On `d601901` (2.81.2): 34 tests, 30 pass, 4 fail, each on text not yet written: "ui-ux-review.md states that H8 passes at 2", "the bug-fix variant saves the reproduction as a golden case", "4-ship.md trigger", and Q5's `/sandbox blocks/i`. Q4 passes, because 2.81.2 already changed it.
- On `63f5465` (2.81.1), the same tests fail 5 of 34, one per question. The old-rule patterns find exactly the files that held the old text there: `ui-ux-review.md` (Q1); `eval-runner.md` and its Cursor copy (Q2); `3-audit.md` (Q3); `.agents/skills/build/SKILL.md`, `harnesses.md`, `overview.md`, `2-build.md` (Q4).

## S2 and S3: rule text (2026-12-12)

- S2: Q1 and Q2 tests pass (32 of 34). Files: `ui-ux-review.md`, `eval-harness.md`, `2-build.md`, `fix` skill and its Cursor copy.
- S3: the Q3 ship-trigger tests first failed only because they required the plural "required reviews", while the text says "every required review". The pattern now accepts both; the old trigger text ("with zero must-fixes") still fails it. All 34 pass. Files: `4-ship.md`, `3-audit.md`, `ship-pitch` skill and its Cursor copy.
- `git diff --exit-code d601901 -- .codex` exit 0 after each scope; `graphify.mts --check` CLEAN.
