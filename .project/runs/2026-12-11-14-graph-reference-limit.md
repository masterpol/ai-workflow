# Run: 14-graph-reference-limit (2026-12-11)

Branch `feat/graph-reference-limit`, stacked on `shape/prompt-audit-followups` and `feat/prompt-audit-2.81.0`. Commits: 7634076 (fix), c876f9c (audit fixes), d106677 (audit record) and the ship commit.

Reconciliation: `.project/pitches/14-graph-reference-limit/SHIPPED.md`. Audit: `audit.md` in the same folder. Hill chart: `2026-12-11-14-graph-reference-limit-hill.md`.

## Full log

### 2026-12-11

- **S1, tests first**: before the fix, the 400-kept case failed with "total: 440 distinct references exceed total budget 400".
- **S1, revert proof**: with the old count restored, the 400/401 case and the `--check` report case both fail. The fix was then put back.
- **S2, first attempt**: writing every error to stderr broke two doctor tests. They pin the generic text for an invalid knowledge entry. See `deviations.md`.
- **S2, doctor**: on a scratch copy with `registry.json` and 487 kept references, the doctor prints "references: total: 487 distinct references exceed total budget 400 (boilerplate not counted)".
- **S3, maintainer checkout**: a scratch copy reports 259 of 400. It counted 397 before.
- **S3, full suite**: 3,107 tests, 3,090 passed, 0 failed, 17 skipped.
- **Audit**: two cycles, 0 must-fix, three findings fixed, three older issues moved to `_followups.md`. See `audit.md`.
- **Full suite after the audit fixes**: 3,109 tests, 3,092 passed, 0 failed, 17 skipped.
