# Shipped: sync in a Git worktree, and tests outside the source repository (2.65.0)

## Summary
Three reported bugs are fixed: sync stopped in a Git worktree; three kickoff contract tests needed the bundle's `SETUP.md`; two
`project-state` tests failed as root. Minor version by the owner's choice, although the changes are fixes only.

## Reconciliation
| Planned (triage) | Shipped |
|---|---|
| `ENOTDIR` from the old-hook lookup means no old hook | As planned; no Git call, no pointer following |
| Check `SETUP.md` only when it is the bundle's own | As planned; other assertions still run |
| Skip the two unreadable-file tests for uid 0 | As planned; the injected refusal test still runs |

One build scope, four files. No plan or hill chart (bug-fix variant).

## Evidence
See `log.md` (build checks, real root run on Linux) and `audit.md`.

## Limits
- The installed-project checks used an approximate copy, not one of the reporting projects.
- A worktree gets no reminder about the old post-commit hook.
- The two audit should-fix findings are deferred. Windows is untested.

## Followups
`_followups.md`, "From the 2.65.0 worktree and test fix".
