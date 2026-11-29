# Audit: workspace-local-data

2026-11-28. Small-batch, cycle 1 of 2. Orca run `run_2d3df860fe4f`, four workers, released. Codex wrote the build, so no reviewer is Codex.
**State: no must-fix open. The cycle cap was reached; the R1 fix after it has no independent review.** A planted defect also broke a test in each copy, so catching it is a weak signal.

## Code reviewer

model: opencode-go/kimi-k2.7-code, OpenCode
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: 14533071a845502e95d10d65eca64c81ac5c6376e47ad15159ec0f8e10139fb9
cross-file interactions: reviewed the script, tests and documents
canary: caught

Its only finding was the planted defect: a thin result. [Report](audit-reports/code.md)

## Security reviewer

model: claude-sonnet-5-5 (medium), Claude
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: 25f6be83b468672a5d28bceea2acca796f3862d0587d4707d4a6d96f9f1a2d5d
cross-file interactions: reviewed the Git listing, the walk and the note choice together
canary: caught

Its first must-fix was the planted defect. Two others and two should-fix items are real. [Report](audit-reports/security.md)

## Test coverage checker

model: opencode-go/minimax-m3, OpenCode
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: 5b03d9821052a154ced2e5b620a4445bbf14e10f918389bec0f035816a77f21e
cross-file interactions: reviewed the tests against the script
canary: caught

Its first two items follow from the planted defect. Remaining items are weak or missing tests. [Report](audit-reports/tests.md)

## Cross-pitch conflict checker

model: claude-sonnet-5-5 (medium), Claude
independent: no (no planted defect)
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: 0cff1d22c645197941ebaf30928bf2fc389c0b315ccc0294d572575f87a0fb60
cross-file interactions: reviewed the diff against pitch records 03, 06, 07 and the graph-query fix


No file overlap. [Report](audit-reports/cross.md)

## Security re-check (cycle 2, the cap)

model: claude-sonnet-5-5 (medium), Claude
independent: yes
read-only: verified by a new scratch copy and repository guard (clean)
prompt-sha256: d05a92b9e3ecc23d5f3f33cd68018d31785eedaa84bc7efb0583797b204c1cd5
cross-file interactions: reviewed the walk, the cut tracking and the note choice
canary: caught

Found no route to a "can be made again" note and no wording that permits deletion. Its first finding was the planted defect (the real script
shows a linked folder as incomplete: coordinator probe). Its second is real. It rated both must-fix. [Report](audit-reports/security-recheck.md)

| ID | Finding | Verified | Disposition |
|----|---------|----------|-------------|
| R1 | An unreadable or cut `.opencode` drops its group, so installed dependencies vanish from the local view | yes: reproduced on the real script | **Owner tiered it should-fix (2026-11-28); fixed in this pass, not independently re-reviewed.** The reviewer had said must-fix; the same rule was should-fix in cycle 1 (S1) |

## Findings

| ID | Source | Finding | Verified | Disposition |
|----|--------|---------|----------|-------------|
| M1 | security | A tracked entry gets `can be made again` when the Git index spells the folder in another letter case | yes: reproduced on the real script | fixed by removing the label; re-check found no route to it |
| M2 | security | The same label when `cache/ast` is its own repository, or `graphify-out` is a gitlink | yes: both reproduced | fixed by removing the label; re-check found no route to it |
| M3 | security | The same label through Unicode case folding on APFS (`ſ`, `ﬆ`) | not rerun by the coordinator | fixed by removing the label; re-check found no route to it |
| S1 | security | An unreadable parent makes a listed folder vanish instead of showing `incomplete` | yes: reproduced | fixed; the `.opencode` case was fixed after the re-check (R1) |
| S2 | security | An entry that could not be read still gets `can be made again` | yes: reproduced | fixed by removing the label; re-check found no route to it |
| A1 | security | Links and pipes are shown as `file` | not rerun | open, acknowledged |
| T1 | tests | The unknown-tracking and local name-sanitiser tests cannot fail for the reason they name; the empty `.opencode` case is untested | not rerun | partly fixed: empty `.opencode` case added, unknown-tracking test removed with its rule; the sanitiser test is unchanged |
| X1 | cross-pitch | Shared subjects with 06, 07 and the graph-query fix | records only | acknowledged |

## Constraint

Fixes applied after the owner's choice. The change is now 382 lines, over the 350 stop limit; the owner raised the limit to 400, and cycle 2 ran.

## Final evidence

The R1 test (unreadable folder, and the entry limit before the dependencies) failed on the old code; report tests 31/31 on Node and Bun after it.
Removing the new condition fails a test. Real run: totals match a separate count and no file under the listed folders changed. Full verifier exit
0: 2,588 tests, 2,586 pass, 2 skipped, 0 fail. Size 398 changed lines (limit 400).

