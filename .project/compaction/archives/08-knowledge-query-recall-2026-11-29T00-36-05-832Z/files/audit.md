# Audit: knowledge-query-recall (study records)

2026-11-28. Cycle 1. One Codex worker, run `run_0aa9b78acd2f`, released. No product diff, so no security or test-coverage role applies.

## Records check

model: gpt-6.2-sol (medium), Codex
independent: no (the planted error was set by hand, not by the review bench; the reviewer caught it)
read-only: verified by a scratch copy and repository guard (clean)
prompt-sha256: aa69c97bc4afe5ab3bf2372eee55815cebf31b9448b4ab64a1ccb70947a85e79
cross-file interactions: reviewed pitch, plan, inputs, labels, script, report, notes and graph together

It recomputed every count with its own code. All published cells match except the planted T6 row; both judge scenarios give the same six misses.
It wrote no question in this study's judged set that it was asked to grade, but it is the same vendor as the question writers.
[Report](audit-reports/check.md)

| ID | Finding | Verified | Disposition |
|----|---------|----------|-------------|
| P | The planted wrong T6 row | yes: planted | present only in the review copy |
| M1 | A stricter reading of the quote rule changes the decision row | yes: reproduced (53 of 215 pass, 2 misses) | closed: disclosed with all four readings; the owner confirmed the planned reading (2026-11-28) |
| S1 | Agreement measure and cause of the T4 difference | yes (recomputed 13/23, 17/28) | fixed in the result |
| S2 | Missing second-judge T4 row and two rejected names | yes | fixed |
| S3 | "Deep under both" overstated beyond the top 8 | read; counts from the reviewer | wording fixed |
| S4 | Script does not enforce the whole freeze or keep raw output | read | stated as a limit; script not changed after results |
| S5 | Script would pass with a missing second file | read | stated as a limit |
| S6 | A paraphrase shown in quotation marks | yes | fixed |
| A1, A2 | The accepted unmet exit; rule and limits consistent | yes | acknowledged |

**Reviewer could not verify:** selection from the original backlog, question-save timing, raw search outputs, worker receipts and isolation.
