# Shipped: 12-ccusage-token-tracking, Track A

Bet: 2026-12-09  •  Shipped: 2026-12-09  •  Appetite: epic (Track A; Track B1–B4 follow)  •  Version: 2.75.0

The pitch stays open: Track B retires the old token collector (after pitch 11 S1–S2 and one pitch 06 rollout).

## Scopes

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| S1 | shipped | 2026-12-09 | +1 deviation: pin in `ai-framework/integrations/` (synced dir), not `ai-framework/tools/`; no `node:zlib`/`node:crypto` |
| S2 | shipped | 2026-12-09 | Claude ids match the hook's sessions; Codex ids are rollout paths; OpenCode equality format-only; network-deny sandbox proof |
| S3 | shipped | 2026-12-09 | Claude folder encoding maps every non-alphanumeric character to `-`; bad numbers dropped and counted |
| S4 | shipped | 2026-12-09 | touch rows folded into spans; check-to-open window closed at audit (fstat) |
| S5 | shipped | 2026-12-09 | `tokens.toon` (not json); report in its own module; owned-write copied from facts-gather; bar chart via Archify `chart` |
| S6 | shipped | 2026-12-09 | docs, SETUP note, README row |

## No-gos honored

- ✅ No network, telemetry, update check or pricing fetch: `--offline` on every call, telemetry env off, pinned `{}` config,
  sandboxed no-network run identical.
- ✅ No vendor credential or session token read or stored; Cursor shown as "not tracked".
- ✅ No `npx`/`latest`; binary and every report Git-ignored (`git check-ignore` on each output).
- ✅ No migration of old `token-consumption.json` totals.
- ✅ Old collector untouched (Track B).
- ✅ bundle-sync does not ship or reset `.project/tools/` or `.project/metrics/`.

## Rabbit holes

- ✅ Telemetry and network, install shape, Cursor, lease: resolved as planned.
- ✅ Spike, project scoping (Claude per project; Codex and OpenCode "all projects on this machine"), explainer shape: resolved in S2/S5.
- ✅ Overlap with pitch 11: pin moved out of bundle-sync's reach; doctor edits are insertions; 11 lands first.
- ⚠️ Surfaced: Claude per-model breakdowns carry no total (fixed at audit); worktree sessions count as other folders (disclosed, followup).
- ⚠️ macOS quarantine: not needed (the binary ran unpacked from our own tar reader); Linux CI uses recorded fixtures.

## Audit

1 cycle (`audit.md`): 0 must-fix after verification, 3 canaries caught, 6 should-fix fixed with red-then-green tests, 5 deferred.

## Verification

`pre-ship-verify` exit 0: tests 3179 pass, 0 fail (3181, 2 skipped), diff-sanity, knowledge graph, process relations,
setup-validator and workflow-doctor passed. An earlier full run failed once on the `orca-dispatch` concurrency test, which also
fails on `main` under load (followup). The run also found the `orca-preflight` fixture missing `.project/tools/` (fixed; issue card).

## Followups generated

- Share the owned-write with facts-gather; write the marker first (audit S9).
- Ledger rotation race (S7); doctor check for `.project/reports/` (S8); worktree sessions as this project (S3); two token-tool nits.
- Shared fixture helper for the doctor's ignore lines; the pre-existing `orca-dispatch` load flake.

## Doc updates

`ai-framework/docs/token-consumption.md` (new ccusage section), `SETUP.md`, `README.md` (S6). No ADR: the decision is recorded in
the pitch's bet and the updated pattern `join-metrics-by-exact-identity-and-disclose-evidence-windows`.
