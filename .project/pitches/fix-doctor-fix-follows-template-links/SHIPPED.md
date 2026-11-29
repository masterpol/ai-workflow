# Shipped: five reproduced link problems in sync and doctor (2.64.1)

**Date**: 2026-11-29. **Appetite**: big-batch. Code and records only: not committed, tagged or published when this was written.

## Summary
Six reproduced cases (five problems, plus a linked `VERSION`) happen on release 2.64.0 and not on this version. The audit found one more
route inside the fifth problem (two statically imported JSON files) and it is fixed. `bundle-sync` and `workflow-doctor` are **not** safe on
projects that are not trusted.

## Reconciliation

| Scope | Result |
|---|---|
| S0 doctor templates | shipped; audited on its own (`audit.md`) |
| S1 sync problems 2, 3, 4, trust notice | shipped |
| S2 doctor problem 5, guides | shipped; completed by the audit fix |

3 of 3 scopes, none cut. 640 changed lines in 10 source and doc files (owner-raised limits 700 and 10).

## No-gos
| No-go | Honored |
|---|---|
| No claim beyond the five cases | yes; release entry lists what is not covered |
| No new option, dependency or script | yes; one added JSON field, `trustNotice` |
| No change to which files sync or to conflict handling | yes; new refusals are listed as behavior changes |
| No change to skill or instruction wording | yes; the `/bundle-sync` skill gap is in the backlog |

## Rabbit holes
- Chokepoint and an all-paths link test: not built, as bet.
- Stopping preview from running project code: not built; stated in output, guides and release entry.
- Accepted cases kept working: linked source root, report-reset check, refusal-wording tests (one assertion tightened, one message extended).
- Count of doctor messages that echo parser text: the count by search **missed import-time parsing**.

## Verification
Final verifier 2026-11-29: exit 0; 2,642 tests, 2,640 passed, 2 skipped, 0 failed. No build, typecheck, lint or translation commands exist.
Six cases rerun against 2.64.0. Normal sync gives the same files and status record with either tool. With the doctor run from each project,
2.64.0 prints file text for 9 of 21 JSON paths and this version for 0. Audit: cycle 2, no open must-fix (`audit-cycle-2.md` states its limits:
the code review is thin, and the deeper cross-file pass ran before the last fixes).

Not verified: Windows, Node 22.12 to 22.17, a first sync with `--base-ref`.

## Known limits
Sync, preview included, runs project code. Sync can change an outside file through a hard-linked project file (also in 2.64.0). The
documented upgrade must start from the new release's tool; the `/bundle-sync` skill still calls the project's own.

## Knowledge
New: issues/`a-static-json-import-prints-the-file-before-any-handler-runs`. Extended: issues/`guard-tests-can-fail-for-the-wrong-reason`,
patterns/`sync-tools-refuse-symlinks-in-source-and-destination`. No rule changed; promotion is for `/cooldown`.

## Followups
In `pitches/_followups.md`: the untrusted-project follow-up (review first at `/cooldown`), the items left open by this audit, and one slow test.
