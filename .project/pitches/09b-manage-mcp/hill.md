# Hill: 09b-manage-mcp — Track A1

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S0 | done | 2026-12-08 | spike/cli-writes.md; real configs unchanged; A2: CLI for Claude and Codex (reread to confirm), own JSON writer for OpenCode and Cursor, no TOML writer |
| S1 | done | 2026-12-08 | owner confirmed; 535/535 tests, doctor exit 0, validator mutant fails 7 |
| S2 | done | 2026-12-08 | owner confirmed; readers on the toon, --vendor merge keeps older checkedAt |
| S3 | done | 2026-12-08 | owner confirmed; migrate + toon block writer |
| S4 | done | 2026-12-08 | ignore rules (managed.json, journal.json); contract and vendors doc; 2.68.0; whole suite 2531/2533 (2 skipped, 0 fail, runtime tests included); validators and doctor exit 0 |

# Hill: 09b-manage-mcp — Track A2a (plan: plan-a2.md)

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S1 | done | 2026-12-08 | readVendorEntries; 297/297 (vendors, mcp, doctor) rerun by coordinator; 17 mutants fail; owner confirmed |
| S2 | done | 2026-12-08 | managed.json + writeMcpDataFile; 314/314 rerun by coordinator; 30 mutants killed; owner confirmed |
| S3 | done | 2026-12-08 | sync preview; 329/329 rerun by coordinator; 29 mutants killed; 617 lines (over 500: S4 moves to A2b per plan); owner confirmed |
| S4 | moved to A2b | 2026-12-08 | S3 passed 500 lines (plan rule) |
| S5 | done | 2026-12-08 | mcp.md sync and ledger contract; 2.69.0; whole suite 2593/2595 (2 skipped, 0 fail); doctor ready (1 pre-existing test-boundary warn in bundle-sync.test), setup-validator, graphify --check, relations, changelog exit 0 |

# Hill: 09b-manage-mcp — Track A2b (plan: plan-a2b.md)

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S1 | done | 2026-12-08 | sync --apply adoption incl. new servers; full suite 2629/2629 after manifest update (coordinator); 38 mutants killed; 590 lines; owner confirmed |
| S2 | done | 2026-12-08 | mcp-remove.mts; 208/208 rerun by coordinator (remove, vendors, sync, mcp, invariants); 43 mutants killed; 639 lines; owner confirmed |
| S3 | done | 2026-12-08 | removal rules, journal, confirmations; full suite 2633 pass 0 fail (coordinator); 15 mutants killed; 388 lines; owner confirmed |
| S4 | done | 2026-12-08 | recover; 296/296 scope tests, 14 mutants killed; 173 lines; audited; owner confirmed |
| S5 | done | 2026-12-08 | mcp.md apply/journal/recover; 2.70.0; full suite 2636 pass 0 fail; validators 0 (doctor: pre-existing warning) |

# Hill: 09b-manage-mcp — Track B1 (plan: plan-b.md)

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S1 | done | 2026-12-08 | net.httpsGet; runtime suite 368/368; 8 mutants killed; 183 lines; gate approved in advance (owner) |
| S2 | done | 2026-12-08 | mcp-registry.mts, find, inspect; 239/239; 50 mutants killed; ~735 lines (watch 650: find kept, see deviations); gate approved in advance |
| S3 | done | 2026-12-08 | mcp-json-entry.mts (remove moved, add-if-absent); 257/257; 13 mutants (1 equivalent); ~405 lines (budget 250, mostly tests); gate approved in advance |
| S4 | done | 2026-12-08 | mcp-install.mts, install preview and apply; 336/336; 26 guard mutants (1 equivalent); ~830 lines; gate approved in advance |
| S5 | done | 2026-12-08 | mcp.md registry and install; 2.71.0; full suite 2695 pass 0 fail; validators 0 (doctor: pre-existing warning) |

# Hill: 09b-manage-mcp — Track B2 (plan: plan-b.md, "Track B2 plan")

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| C1 | done | 2026-12-08 | mcp-connect.mts and tests (6), check --server filter, readVendorConfigTexts; exit tests 138/138; 17 mutants killed |
| C2 | done | 2026-12-08 | manage-mcp skill, .agents and .opencode loaders, .cursor byte copy, relations.toon, what-you-get.md; relations check 0 problems; skill tests 108/108 |
| C3 | done | 2026-12-08 | mcp.md connect section and usage, shipped-files (+6), 2.72.0; full suite 2722 pass 0 fail; graphify, relations, setup-validator, changelog checks pass; audited (audit-b2.md), after fixes 2730 pass 0 fail |
