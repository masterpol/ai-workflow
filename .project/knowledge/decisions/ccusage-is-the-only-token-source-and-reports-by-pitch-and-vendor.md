---
id: ccusage-is-the-only-token-source-and-reports-by-pitch-and-vendor
type: decision
created: 2026-12-10
updated: 2026-12-10
tags: [token-metrics, ccusage, telemetry, offline, collector-retirement, workflow-tooling]
related: [token-metrics-dimensions-design, join-metrics-by-exact-identity-and-disclose-evidence-windows, a-pinned-package-is-only-pinned-if-its-environment-cannot-redirect-it, a-migration-removes-only-a-command-it-can-prove-is-entirely-its-own, collector-metrics-lease-design]
source: 12-ccusage-token-tracking (2.75.0, 2.77.0)
---

# Decision: the pinned ccusage report is the only token source

## Summary

Pitch 12 replaced the home-grown token collector. The old one missed most usage (on 2026-12-09, 855 of 1,572 Claude completions had no
usage, Codex reported 0 in 49 of 49, 4,462 of 4,892 completions had no pitch). Track A (2.75.0) added ccusage; Track B (2.77.0)
deleted the collector, its transcript reader and report (4,152 lines). This supersedes the collector side of
[[token-metrics-dimensions-design]]; its rule that unreported or unpriced values never read as 0 still holds.

## Decision

- **One source.** `.project/metrics/tokens.toon` comes only from the pinned ccusage binary (exact version, sha512-verified tarballs
  under git-ignored `.project/tools/`, no `npx`/`latest`, no lifecycle scripts). The owner allowed it to read local agent logs for
  usage numbers only; no prompt or response text is stored.
- **Offline and telemetry off.** `--offline` on every subcommand, `DO_NOT_TRACK` and `CCUSAGE_TELEMETRY_DISABLED` set, a pinned `{}`
  `--config`, an allow-listed environment, cwd outside the project, `--jq` and `--no-offline` refused. A sandboxed no-network run gave
  identical output. No pricing fetch, update check, credential or session-token read.
- **By pitch and vendor only.** Rows join on exact session ids from the append-only session ledger; unmatched rows stay
  `(unattributed)` with their window. A joined session is never divided across phases or scopes: flow-report shows "not split by phase".
  Claude is scoped per project; Codex and OpenCode say "all projects on this machine". Cursor is "not tracked" (no local logs).
- **No migration of old totals.** `token-consumption.json` was not read or converted; files were moved aside, not deleted.
- **Retired only after proof.** The collector was removed after the report had run on real logs; `metrics-lock` stays (workflow-usage
  and flow-report use it). Sync prunes old hook lines per [[a-migration-removes-only-a-command-it-can-prove-is-entirely-its-own]].
- Attribution starts at Track A's ship; past usage cannot be tied to pitches after the fact.

## Consequences

- **Pros**: complete numbers for Claude, Codex and OpenCode; no home-grown transcript code; local-only by construction.
- **Cons**: no per-phase tokens; Cursor is a disclosed gap; the report depends on a third-party binary and its pin.
- **Lesson**: deleting a legacy-lock check also deleted the ancestor recheck after the lease it triggered; keep such rechecks explicit
  and contract-tested (three tests guard it).
