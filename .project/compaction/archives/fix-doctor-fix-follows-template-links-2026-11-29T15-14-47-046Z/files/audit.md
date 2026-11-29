# Audit: fix-doctor-fix-follows-template-links

2026-11-28. Bug-fix, cycle 1 of 2. Orca run `run_e9836378d103`, four workers, released. Codex wrote the fix, so no reviewer is Codex.
**No must-fix found in this change.** Each reviewer's must-fix was its planted defect (each also broke tests, so catching it is a weak signal).
**Older link problems outside this fix were confirmed; the owner decides their handling.** The test reviewer stopped once without reporting and
finished after one message.

## Code reviewer

model: opencode-go/kimi-k2.7-code, OpenCode
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: 03748ae8d5b358cff4bd982769ff88f4b991161462ae111988c98a9800f35aea
cross-file interactions: reviewed the doctor, the sync message and their tests
canary: caught

Only the planted defect: a thin result. [Report](audit-reports/code.md)

## Security reviewer

model: claude-sonnet-5-5 (medium), Claude
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: f135be250267fa700e3abad764564c5e02a34e83de32a6516765a24aa3f0e949
cross-file interactions: reviewed the template path and, as asked, bundle-sync and other doctor reads
canary: caught

Must-fix = planted. No route found for the real fix to copy, print or write outside through templates. Older findings S1 to S4 and notes A1 to A3. [Report](audit-reports/security.md)

## Test coverage checker

model: opencode-go/minimax-m3, OpenCode
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: bad49cfc2a3090b4d950284de0aac39afe024ed9c1f7d47789a488a4d974b7aa
cross-file interactions: reviewed the tests against the doctor and sync code
canary: caught

Must-fix = planted. Real: no test for a pipe or a hard-linked template (both refused in its probe). [Report](audit-reports/tests.md)

## Cross-pitch conflict checker

model: claude-sonnet-5-5 (medium), Claude
independent: no (no planted defect)
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: 9581e6d471afe34ad68e70a671ce83b7e268dba85a24cc8f9e311dac0affb8fa
cross-file interactions: reviewed the diff against pitch records 03, 06, 07 and the graph-query fix


No must-fix or should-fix; 07 also edits the doctor, so this lands first. [Report](audit-reports/cross.md)

## Findings

| ID | Finding | Verified | Disposition |
|----|---------|----------|-------------|
| S1 | Sync copies files from outside the source bundle into the project when a source parent folder is a link (needs an odd or hostile source) | yes: reproduced on 2.64.0 and the fix | older; **open, owner decision** |
| S2 | `bundle-sync --apply` **overwrites an outside file** through a linked `.project/.bundle-sync.json` in the target project | yes: reproduced on both | older; **open, owner decision** |
| S3 | Sync renames an outside file (letter case) before refusing a linked target folder | yes: reproduced on both | older; **open, owner decision** |
| S4 | The doctor, without `--fix`, prints the first characters of a linked outside file in a JSON parse error | yes: reproduced on both (about 10 characters shown for one file) | older; **open, owner decision** |
| A1 | Other doctor listings print names through linked folders | not rerun | older; deferred |
| A2 | A file where a folder belongs makes `--fix` print a raw error with an absolute path | not rerun; not compared with the release | deferred |
| A3 | `_followups.md` is written without exclusive create; folder swaps during a run are not covered | read only | deferred |
| T1 | No test for a pipe or hard-linked template | reviewer probe: both refused | deferred |
