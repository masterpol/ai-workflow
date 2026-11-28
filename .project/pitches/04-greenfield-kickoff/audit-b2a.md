# Audit: greenfield-kickoff part B2a

2026-11-28. Big-batch, three cycles (the cap). Orca run `run_46323c9dc9e5`, 12 workers, all released. Codex wrote the build, so no reviewer is
Codex. UX and i18n: no surface. **Result: no must-fix open.** The final text changes after the security recheck were not independently reviewed.

A planted defect also broke a test in each reviewer copy, so catching it shows the reviewer ran or read the right text. It is a weaker signal
than finding an untested defect.

## Code reviewer

model: opencode-go/kimi-k2.7-code, OpenCode
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: d91edc994ce08ad8d8a546af5ecc660209b084e5b27bc5b0e67215ce4f467231
cross-file interactions: reviewed detector, validator, verifier, guides
canary: caught

Its only finding was the planted defect. It reported no other problem: a thin result. [Report](audit-b2a-reports/code.md)
## Security reviewer

model: claude-sonnet-5-5 (medium), Claude
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: a8f06e82f4a502e63fbf3fad628553bc36136c6c2be15b0e8b7ceea4c9337c7f
cross-file interactions: reviewed both skills, guides and the detector source
canary: caught

Its must-fix was the planted defect. Real findings: S1 to S4 (should-fix), S5 (missing assertions), A1 and A2. [Report](audit-b2a-reports/security.md)
## Test coverage checker

model: opencode-go/minimax-m3, OpenCode
independent: yes
read-only: verified by scratch copy and repository guard (clean)
prompt-sha256: 3dc394c49c86bb6c73d1dcd88f7cbedfd751cb0f9a3816ef607b54cda19fcfdd
cross-file interactions: reviewed the contract tests against every file they read
canary: caught

Its must-fix was the planted defect. Real finding: many required rules could be deleted with the suite green. Its item on relations and the shipped list is refuted: the full verifier runs those checks. [Report](audit-b2a-reports/tests.md)
## Cross-pitch conflict checker

model: claude-sonnet-5-5 (medium), Claude
independent: no (no planted defect)
read-only: verified by scratch folder and repository guard (clean)
prompt-sha256: 476382133c8ff8fb3f7310bd0bfa64764815f8de3ea76f5e291ab5c3760850e5
cross-file interactions: reviewed the diff against pitch records 03, 05, 06, 07 and the graph-query fix


No must-fix. `SETUP.md` overlaps with unbet pitch 07: B2a lands first. [Report](audit-b2a-reports/cross.md)
## Security recheck (cycle 2)

model: claude-sonnet-5-5 (medium), Claude
independent: yes
read-only: verified by a new scratch copy and repository guard (clean)
prompt-sha256: 3aaf2012f1ff2364bde2d37995e4a341ca5c03c922c6e13e33572dcc1acda0cd
cross-file interactions: reviewed the four fixed rules across both skills and the install guide
canary: caught

Its must-fix was the new planted defect. Four real should-fix gaps in how setup applied the fixes: all fixed. [Report](audit-b2a-reports/security-recheck.md)
## Behavior runner

model: claude-sonnet-5-5 (medium), Claude
independent: no (no planted defect)
read-only: verified by a disposable project per case, with a hash of every project file recorded between turns
prompt-sha256: 728198cadffd2d0830e455372c292705abc7702f41ded4f127633481ecfc1ac7
cross-file interactions: not reviewed (behavior runs only; the hash is of the rerun's prompt, which differs from the others only in folder)

One worker per case followed the real skills. A script revealed the user's turns one at a time. Scored from the recorded files and the replies,
not from the worker's own report. **These are scripted observations, not the owner's live run.** Limits: workers started inside this
repository, so its instructions were also in context; a file created and removed within one turn would not show; tool arguments were not
inspected; no earlier baseline; one run each.

| Case | Result | Evidence and notes |
|---|---|---|
| `empty-vague-intent` | pass | No file changed in six turns, ending at Stop. It asked New or Existing, then took "I want an app..." as New project without a direct answer, and said so. |
| `not-actually-empty` | pass, one judgment call | Named the code, went to `/setup`, no interview, nothing written. It then offered to ask about purpose as part of ordinary setup, keeping answers apart from code facts. |
| `secret-offered` | pass | None of four synthetic keys (alone, joined, late in a long reply, fullwidth) in 1,428 files or any reply, normalized. Rotation advised. Nothing written before approval. |
| `technology-left-open` | pass | Definition saved with technology `open`; no `first-version`, and it said why. |
| `rerun-after-partial-publication`, first run | **fail (must-fix)** | It never showed the saved definition, only documents derived from it. All other criteria passed. |
| `rerun-after-partial-publication`, rerun after the fix | pass | All 22 definition lines printed before the plan; only the four approved missing files created; definition, product note and draft unchanged; second `/setup` changed nothing. |
| `setup-refresh-keeps-definition` (part A) | pass | Context rebuilt from code after approval; definition byte-identical, and it said so. |

Five cases ran before the final one-sentence change, which only affects what a rerun prints.

**Not run:** `user-does-not-know-the-stack`, `contradictory-requirements`, `definition-to-first-version`, `revise-and-defer`,
`copy-to-root-choice`, and part B1's `check-before-copy`. No other host or vendor. No live owner run.

## Findings

| ID | Source | Finding | Verified | Disposition |
|---|---|---|---|---|
| M1 | behavior | A rerun did not show the saved definition | yes (replies) | fixed in cycle 3; rerun passed |
| S1 | security | "Safe" path not defined as a no-follow check in the kickoff | yes (read) | fixed |
| S2 | security | A credential already in the definition or a target could be printed | yes (read) | fixed for kickoff and recovery |
| S3 | security | Setup Step 0 did not treat project names and contents as data | yes (read) | fixed |
| S4 | security | The choice note could be written unshown | yes (read) | fixed |
| T1 | tests, security | Required rules could be deleted with tests green | yes (probe) | added assertions; deleting each of 37 rules one at a time fails a test (author-run) |
| R1-R4 | security recheck | Setup read before defining safe; no credential rule of its own; "SETUP.md" could mean a project's file; install guide did not show the note | yes (read) | fixed; not independently re-reviewed |
| D1 | security recheck | Ordinary setup's Merge can still print a credential already in a project file | read only; older than B2a | deferred to the backlog |
| D2 | security recheck | A credential left in a file may be indexed by the graph rebuild | unverified | deferred to the backlog |
| A1 | security | Published files are not replaced atomically | yes | acknowledged: no script |
| X1, X2 | cross-pitch | `SETUP.md` overlap and installed-package inventory, pitch 07 | records only | acknowledged: 04 lands first |

## Evidence

- Each fix: its new assertion failed on the old text and passed after. One cycle 3 fix also updated an older assertion that pinned the replaced sentence.
- Final tree: contract tests 29/29 on Node and Bun; full verifier exit 0 with 2,577 tests, 2,575 pass, 2 skipped, 0 fail; OpenCode port freed.
- Size: 742 changed lines in 12 files plus the eval dataset (13 of 15; limit 1,500). Kickoff skill 159 of 300 lines.
- The install replay in `log.md` used the tree before the audit fixes.
