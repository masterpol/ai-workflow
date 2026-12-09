# Run: 09a-mcp-access-check (2026-12-07 to 2026-12-08, 2.67.0)

Snapshot at ship time. Records: `pitches/09a-mcp-access-check/`. Not committed at this point. Orca run `run_ae3f573e894f`.

## Timeline
- 2026-12-07: S1 spike (temporary homes, then owner-approved real Figma captures); S2 and S3 built and owner-confirmed after a second
  real Figma run (finding 7: Codex `o_auth` means stored credentials). S4 paused for pitch 07 (shared doctor file).
- 2026-12-08: 07 shipped (2.66.0); S4 by an Orca worker, verified and confirmed; S5 by the coordinator (2.67.0).
- Audit cycle 1: canary caught by all three; 3 must-fix plus 5 owner-raised fixed by two parallel workers; owner kept
  `claude mcp list` with a warning.
- Audit cycle 2: canary caught by two (security cited the wrong line); 4 must-fix and 4 should-fix fixed by the coordinator.
- Audit cycle 3: canary caught by all three; 4 must-fix fixed. Loop limit reached.
- Ship: issue `a-vendor-status-command-is-not-a-read-only-probe`; pattern `a-writer-reinspects-the-target-at-the-publish-step`
  updated.

## Hill (final)
| Scope | Position |
|---|---|
| S1 | done |
| S2 | done |
| S3 | done |
| S4 | done |
| S5 | done |

## Incidents
- A fix worker added a `node:util` import the runtime-boundary check refuses; the coordinator replaced it with a local pattern.
- review-bench `canary-check` matches by line, so a correct description at the wrong line counts as a miss; cycle-3 briefs asked for
  exact lines.
