# Shipped: tests in installed projects, and an object payload in a worker report (2.65.1)

## Summary
Six workflow tests that failed in an installed project (three visible, three behind local edits) are fixed, and `collectReport` accepts a
plain-object payload.

## Reconciliation
| Planned (triage) | Shipped |
|---|---|
| Object payload under the same limit and checks | As planned |
| Upgrade test skips without its baseline commit | As planned |
| Fresh setup and real datasets run only in the source repository | As planned |
| Routing fixtures keep the host's choice | Installed projects only; source copies always use bundled routes (audit) |
| Preflight fixture copies project relations and rules | Replaced: copies only shipped files (after audit cycle 2) |

Seven code and test files. Bug-fix variant: no plan or hill chart.

## Evidence
`log.md`, `audit-cycle-1.md` to `audit-cycle-3.md`, final verifier in the run log.

## Limits
- Orca 1.4.253 was not available.
- The installed-project check used a temporary copy with the affected files replaced; local edits are not replaced by an ordinary sync.
  It did not run the project's application tests or Linux.
- Windows untested. The extra audit round was an approved exception to the two-round bug-fix limit.

## Followups
`_followups.md`, "From the 2.65.1 installed-project test fix".
