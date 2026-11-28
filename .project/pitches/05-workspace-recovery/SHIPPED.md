# Shipped: workspace-local-data (folder: workspace-recovery)

Bet: 2026-11-28 • Shipped: 2026-11-28, bundle v2.64.0 • Appetite: small-batch (4 of 5 files)

## Scopes

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| S1 | shipped with limits | 2026-11-28 | `workspace-report.mts --local`. |

**Departs from the pitch and plan** (see [plan.md](plan.md) and [deviations.md](deviations.md)):
- No note says an entry can be made again; the pitch's first table row was removed after the audit.
- `graphify-out/cache` is listed on its own; a Git-tracked override was added.
- A cohesive-unit exception to the file-size rule; the line limit was raised from 350 to 400 by the owner (final 398).
- The default report moves `.opencode/node_modules` into its own row.

**The first goal of this pitch, removing files with Git-backed recovery, was dropped** by the owner before shaping.

## No-gos honored

- No deletion, move or write, and no delete command: honored. A real run left sizes and times under the listed folders unchanged.
- Never "safe to delete" or "disposable": honored.
- No file contents read, no secret file opened, no inspected-project program run: honored by reading and by the reviews.
- Default output unchanged except the OpenCode dependency row: honored; the usage line also names `--local`.

## Rabbit holes

- Resolved: parse cache and model cache are different things; dated folders are the graph tool's backups; names are sanitised and bounded.
- Changed: a "can be made again" claim could not be made safe from a Git listing.
- Open: whether anything here can be cleared safely; no measurement in other projects.

## Audit

Two cycles, the cap; no must-fix open. See [audit.md](audit.md). The last fix (an unreadable `.opencode` vanishing) was tiered should-fix by the
owner although the reviewer said must-fix, and has **no independent review**.

## Open at ship

- Notes come from folder names only. A tracked file the Git listing misses shows another cautious note, not the tracked warning.
- Links and pipes are shown as `file`; the local name-sanitiser test is weak.
- Tested on macOS only; the real run was this checkout.

## Verification

See the [run record](../../runs/2026-11-28-workspace-local-data.md). No build, typecheck, lint or i18n command exists.

## Docs

`ai-framework/docs/what-you-get.md` and one `README.md` row describe the view.

## Knowledge and follow-up

- New: [a Git listing cannot prove a file untracked](../../knowledge/issues/a-git-listing-can-miss-tracked-files-so-it-cannot-prove-a-file-untracked.md).
- Updated: [report decision](../../knowledge/decisions/workspace-report-reads-and-never-acts.md), [refused is not absent](../../knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md).
- Follow-ups: "From workspace-local-data" in [the backlog](../_followups.md).
