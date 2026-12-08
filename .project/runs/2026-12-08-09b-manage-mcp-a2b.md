# Run: 09b-manage-mcp track A2b (2026-12-08)

Shipped 2.70.0. Reconciliation: `pitches/09b-manage-mcp/SHIPPED-A2b.md`. The full log snapshot is written once, at the umbrella's
final ship (see `2026-12-08-09b-manage-mcp-a1.md`).

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S1 | done | 2026-12-08 | adoption apply incl. new servers |
| S2 | done | 2026-12-08 | removal writers (`mcp-remove.mts`) |
| S3 | done | 2026-12-08 | removal rules, journal, confirmations |
| S4 | done | 2026-12-08 | `recover` |
| S5 | done | 2026-12-08 | contract, 2.70.0 |

Audit: 1 cycle (`audit-a2b.md`), native subagents (orca=normal), every canary caught; 1 security should-fix and 3 test gaps fixed,
must-fix queue empty. Owner approved S1–S4 and the audit together.
