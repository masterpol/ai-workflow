# Run: 12-ccusage-token-tracking, Track B (2026-12-10)

Branch `claude/pitch-12-track-b-1796913133` (cut from 541affa, on top of the pitch 13 Track A branch). Commits: a9cc05d (plan),
0e49016 (B1), fff5f55 (B2), f6e410c (B3), 1688281 (B4), 05f76af (audit fixes), the audit records, and the ship commit.

All gates were pre-approved as recommended picks by the owner on 2026-12-10 ("Run through, recommended picks").

## Hill

## Track B positions (initialized 2026-12-10)

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| B1 | done | 2026-12-10 | 0e49016; capture, plugin, orca-start, skill-defaults, doctor tests 349/350 (the 1 failure is the readme-pro worktree boundary, see log) |
| B2 | done | 2026-12-10 | fff5f55; 4,152 lines removed; metrics suites 128/128, flow-report 22/22 |
| B3 | done | 2026-12-10 | f6e410c; flow, migrate, bundle-sync, doctor, metrics suites 402/402; live flow-report exit 0 |
| B4 | done | 2026-12-10 | 1688281; docs-links 29 files 0 broken; old metrics files moved to .project/metrics/_retired-2026-12-10/ |

## Hill positions reference

- `uphill 0%` — not started
- `uphill 25%` — exploring code, reading constraints
- `uphill 75%` — approach decided, key unknowns resolved
- `over the hill` — about to execute
- `downhill 25%` — implementing
- `downhill 75%` — implemented, verifying exit criteria
- `done` — all exit criteria evidenced

## Stuck-uphill watch

(Auto-populated if a scope sits at the same uphill position across 3 session updates.)

## Log

The full log is in `pitches/12-ccusage-token-tracking/log.md` (Track B gates, deviations, the audit-record restore).
Track A's run: `runs/2026-12-09-12-ccusage-token-tracking-a.md`.

## Verification

- `pre-ship-verify` in a clean clone of 369337f (with `ai-workflow.toon` copied in): exit 0, 3062 tests, 3048 pass, 0 fail, 14 skipped (Archify-dependent). Setup-validator, knowledge graph, process relations, workflow-doctor and diff-sanity passed.
- First clean-clone run at ba55376: 3062 tests, 3046 pass, 2 fail, 14 skipped. Both failures were the doctor's knowledge-graph
  check: `.project/records/shipped/workflow-usage-capture.md` linked to the deleted OpenCode plugin. The link was repointed
  and `graphify.mts --check` is CLEAN.
- Pitch-compress 2026-12-10: ledger committed (v2, 0 gaps), archive `.project/compaction/archives/12-ccusage-token-tracking-2026-12-10T15-06-25-403Z/` verified, pitch folder removed (Step 5 gate: owner's "pitch compress all that we can" and pre-approved recommended picks, 2026-12-10). Restore: `node ai-framework/scripts/pitch-archive.mts restore 12-ccusage-token-tracking --apply`.
