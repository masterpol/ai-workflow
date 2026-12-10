# Shipped: 13-archify-local-reports, Track B

Bet: 2026-12-09  •  Shipped: 2026-12-10  •  Appetite: epic (Track B, after pitch 12 B3)  •  Version: 2.78.0

This is the pitch's last track; the pitch is complete.

## Scopes

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| T1 | shipped | 2026-12-10 | flow-report: `--format explainer` replaces the hand-styled HTML; `--apply` publishes json/md under the old rules, then writes the draft through `writeOwned` after the lease |
| T2 | shipped | 2026-12-10 | Tests moved from HTML to the draft: empty store, hostile labels, label cut, generation fact, apply order, refused draft, real Archify validate |
| T3 | shipped | 2026-12-10 | Live apply, validate and deliver on this checkout; `workflow-metrics.md` flow-report section rewritten (also brought up to date with 12 B3) |

## No-gos honored

- ✅ No Archify CSS or code copied: the page is Archify's own `deliver` output.
- ✅ Counts, stores, the metrics lease and the JSON output unchanged (only the renderer's third format changed).
- ✅ No network, telemetry or update check: no script runs Archify; the printed lines set `ARCHIFY_UPDATE_CHECK_DISABLED=1`.
- ✅ Nothing committed under `.project/reports/` or `.project/metrics/`.
- ✅ Archify optional: without it, `--apply` says `flow-report.md` is the report.

## Rabbit holes

- ✅ Generation marker: the page cannot carry one, so the id is a visible fact in the draft (C2).
- ✅ An old `.project/metrics/flow-report.html` is left as found and named in the doc; the delivered page is never read or deleted.
- ✅ No bundle-sync reset for the flow-report page, matching workflow-usage.
- ⚠️ Surfaced at audit: secret patterns anchored on `\b` missed a key glued to a word character (issue card, fixed).

## Audit

1 cycle (`audit-B.md`). 0 must-fix after verification: 3 canaries caught. Fixed 2 should-fix (receipt option and the bounded
draft-error line now proven by tests) and 2 nits (glued secrets, `short()` trim). Deferred 1: an apply-level test of the
4 MiB refusal. Bare URLs were checked against Archify's inline grammar: only `[label](href)` links, so no autolink risk.

## Verification

`pre-ship-verify` exit 0 in a clean clone of 827cfbe: 3074 tests, 3059 pass, 0 fail, 15 skipped (they need Archify and ran
in this checkout). Setup validator, knowledge graph, process relations, workflow-doctor and diff-sanity passed.

## Followups generated

- An apply-level test of the "report exceeds 4 MiB; nothing published" path (audit T1).

## Doc updates

`ai-framework/integrations/workflow-metrics.md` (T3). No ADR. The new issue `a-word-boundary-secret-pattern-misses-a-glued-key`
holds the lesson.
