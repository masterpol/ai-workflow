# Log: 12-ccusage-token-tracking

## Gates (Track B)

- 2026-12-10 /plan Track B: Approve → /build. Owner pre-approved recommended picks, 2026-12-10 ("Run through, recommended picks"). Pick: go ahead without a pitch-06 rollout; B3 prunes old hook lines on migrate and sync.
- 2026-12-10 /build B1: done, Approve → B2 (owner pre-approved recommended picks, 2026-12-10). Doctor now fails hook files that still name the retired collector by file name; a description that mentions the collector in prose passes.
- 2026-12-10 /build B2: done, Approve → B3 (owner pre-approved recommended picks, 2026-12-10). Dropping the legacy-lock check also dropped the ancestor recheck it triggered after the lease; restored as an explicit recheck before the action.
- 2026-12-10 /build B3: done, Approve → B4 (owner pre-approved recommended picks, 2026-12-10). flow-report JSON lost `sources.history`, `windows.historyGeneratedAt` and per-pitch `history`; no consumer in the bundle reads them. The upgrade test once failed its no-op check while a subagent was editing flow files in the same checkout; rerun alone it passed (3/3).
- 2026-12-10 /build B4: old `.project/metrics/token-consumption.{json,md,html}` moved to `.project/metrics/_retired-2026-12-10/` (Git-ignored; move back to restore).
- Note: in this checkout the doctor's runtime-boundary check and `invariants.test.mts` fail only because another thread's `.claude/worktrees/readme-pro` worktree sits inside it; verification runs in a clean clone.
- 2026-12-10 /build end: B1-B4 done, Approve → /audit (owner pre-approved recommended picks, 2026-12-10).
- 2026-12-10 /audit cycle 1 (record `audit-B.md`; `audit.md` is Track A's): 0 must-fix (three canaries caught), 5 should-fix fixed in 05f76af, nits fixed or acknowledged. Approve → /ship-pitch (owner pre-approved recommended picks, 2026-12-10).
- 2026-12-10: the Track B record was first written over Track A's `audit.md`; restored from 541affa and moved to `audit-B.md`.
- 2026-12-10 /ship-pitch: ship (owner pre-approved recommended picks, 2026-12-10). 2.77.0; SHIPPED.md closes the pitch.
