# Shipped: 13-archify-local-reports, Track A

Bet: 2026-12-09  •  Shipped: 2026-12-10  •  Appetite: epic (Track A; Track B after pitch 12 B3)  •  Version: 2.76.0

The pitch stays open. Track B moves `flow-report.html` onto an Archify page, after pitch 12 B3 rewires flow-report's inputs.

## Scopes

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| S0 | shipped | 2026-12-10 | Spike: the real and empty workflow-usage drafts validate 0/0; wide tables scroll; one panel per section |
| S1 | shipped | 2026-12-10 | `archify-draft.mts`: pinned `.project/reports` chain, owned write (receipt or `.written-sha256`, marker before data), inert text, empty callout, Archify command lines |
| S2 | shipped | 2026-12-10 | `token-usage-report.mts` on the shared module (−104 lines); refusal text unchanged |
| S3 | shipped | 2026-12-10 | `facts-gather.mts` `writeReport` on the shared module; race-test hooks moved from `writeFileSync` to `openSync("wx")`, assertions unchanged |
| S4 | shipped | 2026-12-10 | workflow-usage as an Archify explainer + daily chart; `--format html` replaced by `explainer`; Markdown still written under the lease |
| S5 | shipped | 2026-12-10 | `ai-framework/integrations/workflow-metrics.md`; README, SETUP and token-consumption had no workflow-usage text |

## No-gos honored

- ✅ No Archify CSS or code copied: pages are Archify's own `deliver` output.
- ✅ Counts, stores, metrics lease and JSON outputs unchanged (the JSON and Markdown tests are unchanged apart from the HTML ones they replaced).
- ✅ No network, telemetry or update check: no script runs Archify; the printed commands set `ARCHIFY_UPDATE_CHECK_DISABLED=1`.
- ✅ No draft or page committed: all under Git-ignored `.project/reports/`; `workflow-usage.md` stays in Git-ignored metrics.
- ✅ Archify optional: without it the command says `workflow-usage.md` is the report.

## Rabbit holes

- ✅ Empty data, who runs Archify, the ignore rule, look and feel: resolved as planned (C1, C6–C8).
- ✅ Table shape: S0 kept every column; labels over 100 characters are cut visibly with "…".
- ✅ HTML assertions moved to draft tests plus a hostile-label test (C3).
- ⏭ flow-report markers and CSP, and bundle-sync reset of the new drafts: Track B.
- ⚠️ Surfaced at audit: drafts written after the lease can race; fixed with a compare-and-swap marker publish (issue card).

## Audit

1 cycle (`audit.md`). 0 must-fix after verification: 4 canaries caught, plus a narrow security retry that caught its own
canary. Fixed 5 should-fix (concurrent marker race, draft failure hiding output, foreign marker without a receipt, size bound,
mkdir race) and 2 nits. Deferred 2: draft-builder guard tests and temp-file sweep.

## Verification

`pre-ship-verify` exit 0 in a clean clone of the ship commit db5d5c8: 3209 tests, 3195 pass, 0 fail, 14 skipped. A first
run overlapped another verify and failed two timing tests in files this pitch does not touch (`token-consumption.test.mts`
concurrent writers, `add-skill.test.mts` FIFO lock); the run alone passed. Knowledge graph, process
relations, workflow-doctor and diff-sanity passed. The 14 skipped tests need Archify and ran in this checkout.

## Followups generated

- Guard tests for the draft builder and two archify-draft guards (audit S6); temp-file sweep (N2); the `_`→`-` label mapping (N3).
- Pitch 11 Track B writes through `archify-draft.mts`; pitch 12 B2 keeps `metrics-lock`.

## Doc updates

`ai-framework/integrations/workflow-metrics.md` (S5). No ADR. The decisions are in the pitch's bet. The updated pattern
`a-writer-reinspects-the-target-at-the-publish-step` and the new issue
`an-ownership-marker-restore-overwrote-a-concurrent-runs-record` hold the lessons.
