# Shipped: 12-ccusage-token-tracking (complete)

Bet: 2026-12-09  •  Track A shipped: 2026-12-09 (2.75.0, `SHIPPED-A.md`)  •  Track B shipped: 2026-12-10  •  Appetite: epic  •  Version: 2.77.0

Track B retired the old token collector. Token usage now comes only from the pinned, offline ccusage report
(`.project/metrics/tokens.toon`), by pitch and vendor. This closes the pitch.

## Scopes (Track B)

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| B1 | shipped | 2026-12-10 | Claude, Codex and OpenCode hooks no longer call the collector; `resolvePhaseContext` moved into `workflow-capture.mts`; OpenCode plugin is now `workflow-capture.ts` (capture only); doctor checks the capture plugin and fails leftover collector wiring |
| B2 | shipped | 2026-12-10 | `token-consumption.mts`, `token-report.mts`, `transcript-usage.mts` and tests deleted (4,152 lines); metrics-lock kept; the legacy lock no longer blocks, and the post-lease ancestor recheck is now explicit |
| B3 | shipped | 2026-12-10 | flow-report reads `tokens.toon` (joined and `(unattributed)` rows kept whole; phase and scope cells "not split by phase"); dead `state.json` history read removed; sync prunes old hook lines, repoints `opencode.json`, names a leftover old plugin |
| B4 | shipped | 2026-12-10 | Docs describe the ccusage report as the only token source, with an upgrade note; old local metrics files moved to `.project/metrics/_retired-2026-12-10/` |

Deviation: the pitch-06 rollout precondition was waived as a recommended pick. B3's sync migration covers installed projects
instead (log, 2026-12-10).

## No-gos honored

- ✅ No network, telemetry, update check or pricing fetch. The report path is unchanged from Track A, and flow-report only reads local files.
- ✅ No vendor credential or session token read or stored. The capture plugin forwards only workflow events.
- ✅ No `npx`/`latest`; no binary or report committed.
- ✅ Old `token-consumption.json` totals were not migrated. The files were moved aside, not read.
- ✅ The collector was removed only after Track A's report had run on real logs (2026-12-09).
- ✅ bundle-sync does not ship or reset `.project/tools/` or `.project/metrics/`.

## Rabbit holes

- ✅ Installed projects with old hook lines: sync prunes only provable direct commands and reports the rest (audit S1).
- ✅ flow-report's per-phase tokens: dropped honestly ("not split by phase"); joined sessions never divided.
- ⚠️ Surfaced: removing the legacy-lock check had also removed the implicit ancestor recheck after the lease. Restored
  explicitly and guarded by three contract tests (the security canary).
- ⚠️ Surfaced: a shipped record linked to the deleted plugin and failed the graph's outcome-reference check. The link now
  points at the renamed plugin.

## Audit

1 cycle (`audit-B.md`): 0 must-fix after verification, 3 of 3 canaries caught. 5 should-fix fixed with tests, 1 nit fixed,
3 nits acknowledged.

## Verification

See `runs/2026-12-10-12-ccusage-token-tracking-b.md`.

## Followups generated

None new. The Track A followups (S3, S7, S8, token-tool nits) stay in `_followups.md`.

## Doc updates

SETUP.md, `ai-framework/docs/token-consumption.md` (upgrade note), `harnesses.md`, `skill-defaults.md`, `workflow-metrics.md`,
`versioning-and-sync.md`, runtime README, project context. New pattern
`a-migration-removes-only-a-command-it-can-prove-is-entirely-its-own`. No ADR.
