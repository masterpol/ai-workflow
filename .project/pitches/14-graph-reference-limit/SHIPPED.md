# Shipped: 14-graph-reference-limit

Bet: 2026-12-11  •  Shipped: 2026-12-11 (v2.81.1)  •  Appetite: small-batch (5 files, within the limit)

## Scopes

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| S1 | shipped | 2026-12-11 | as planned |
| S2 | shipped | 2026-12-11 | deviation: only reference and relation errors go to stderr. The audit added control-character filtering |
| S3 | shipped | 2026-12-11 | as planned; a copy of the maintainer's checkout reports 259 of 400 |

## No-gos honored

- ✅ The limits stay 400 in total, 20 per file and 20 sources for boilerplate
- ✅ No docs reworded to lower the count
- ✅ No change to the Graphify package or its scan

## Rabbit holes

- ✅ Stderr under `--check --json`: no reader needed it empty, and it changes only on failure
- ✅ A checkout with `registry.json`: checked on scratch copies, for both the count and the doctor message
- ⚠️ New: file names from the checked project reached the terminal unfiltered. Fixed for the text output and stderr; JSON output is a follow-up

## Verification

- `pre-ship-verify.mts`: tests, setup-validator, knowledge-graph, process-relations, workflow-doctor and diff-sanity passed
- Not applicable: build, type check, lint and i18n. `.project/context/checks.toon` lists every check this bundle has
- Audit: two cycles, 0 must-fix open. See `audit.md`

## Knowledge

- New pattern: `apply-a-limit-after-the-filter-that-discards-what-it-counts`

## Followups generated

Three, in `_followups.md` under "From the 14-graph-reference-limit audit". All are older than this pitch.

## Docs

No doc updates needed: no document states how the limit counts. The changelog describes the new output.
