---
id: join-metrics-by-exact-identity-and-disclose-evidence-windows
type: pattern
created: 2026-10-21
updated: 2026-12-09
tags: [metrics, reporting, attribution, timing, availability]
related: [ccusage-is-the-only-token-source-and-reports-by-pitch-and-vendor, token-metrics-dimensions-design, collector-metrics-lease-design, allow-list-untrusted-labels-at-ingest-and-at-render, a-new-doctor-ignore-check-breaks-every-fixture-that-writes-its-own-gitignore]
source: token-time-report, 12-ccusage-token-tracking (2.75.0)
confidence: medium
---

# Pattern: join exact metric identities while preserving each evidence window

Join token and timing rows only when pitch, phase and scope components are individually canonical and equal. Keep lossy overflow/unknown/legacy labels source-specific, use prototype-free maps and retain one-sided rows. A displayable row is not proof that its capture windows or reporting units are comparable.

Show source windows, freshness, vendor completion units and reported-usage coverage beside the joined data. Unreported tokens stay null; unavailable history stays unavailable. Copy stored interval-union rollups instead of summing overlapping children or vendor rows. Preserve full versus displayed totals and disclose omitted rows. Do not manufacture efficiency, cost, effort or shipped-pitch ratios from missing fields or unequal windows.

Applied in flow-join.mts with bounded fixtures and all three report formats. This pattern does not authorize schema expansion, backfill or transcript reads; the report consumes guarded snapshots under the existing metrics lease.

Applied again in pitch 12 (`token-usage-report.mts`): ccusage sessions join to pitches only on the exact (vendor, raw session id)
pair from an append-only session ledger, never by time window. Two lessons from its audit: a total derived from parts is a
measurement only when every part was reported (Claude's per-model rows carry four parts and no total; a missing part keeps the
total `Unreported`), and a join that can fail silently must say how it failed. The page tells "no ledger entry yet" apart from
"the ledger names N sessions but none matched", and counts rows dropped as unreadable and sessions from other folders.

Track B kept the rule when flow-report switched to `tokens.toon`: joined and `(unattributed)` rows stay whole, phase and scope cells say "not split by phase" ([[ccusage-is-the-only-token-source-and-reports-by-pitch-and-vendor]]).
