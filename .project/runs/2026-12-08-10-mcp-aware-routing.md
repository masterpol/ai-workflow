# Run: 10-mcp-aware-routing (2026-12-08)

Shipped 2.73.0. Reconciliation: `pitches/10-mcp-aware-routing/SHIPPED.md`. The pitch has no `log.md`; this is the full snapshot.

## Hill: 10-mcp-aware-routing (plan: plan.md)

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S0 | blocked | 2026-12-08 | owner approved; cannot run outside an Orca terminal (deviations.md); proof table ships empty |
| S1 | done | 2026-12-08 | readMcpAccess, pool filter incl. buildAdmit, evidence; dispatch+assign+ledger 201/201 rerun by coordinator; 8 mutants killed; readers frozen (git diff --quiet 5ccd4a1 exit 0); +353/-8; proof table empty (S0); gate approved in advance |
| S2 | done | 2026-12-08 | runner, mcpUnavailable, ownsTask/isLiveAttempt/countsTowardCapacity; ledger tests 45/45 rerun by coordinator; 4 of 4 mutants killed; +119/-9; gate approved in advance |
| S3 | done | 2026-12-08 | exact report shape, per-server exclusion, coordinator fallback (no worker slot), needs never ends normal, brief line; 4 orca test files 249/249 rerun by coordinator; 9 mutants killed, S1 mutants still killed; S1+S3 +596/-22; gate approved in advance |
| S4 | done | 2026-12-08 | needs input (usage error before side effects), coordinator-done (exit 0/3), route coordinator exit 0; orca-run+dispatch 187/187; 4 mutants killed; +76/-11; usage line in the header comment (no --help path exists) |
| S5 | done | 2026-12-08 | orca-vendors.md MCP routing, mcp.md readers, 1-plan.md, 2-build.md, plan template; names rechecked against S1/S3/S4 (mcp-needs-invalid, never normal, fixes); exit greps pass |
| S6 | done | 2026-12-08 | audited (audit.md, fixes: 3078 pass 0 fail); 2.73.0; whole suite (scripts, runtime, hooks) 3050 pass 0 fail 2 skipped; validators 0; doctor pre-existing warning only; 13 files outside .project and graphify-out (15 with them, cap 15); +863/-43 |

Audit: 1 cycle (`audit.md`), native subagents, code and security canaries caught (tests' not confirmed by the tool); 1 real
must-fix, 6 should-fixes and the test gaps fixed. Owner approved the plan gate with every recommendation and the build gates in
advance ("continue until all is done"). Orca was not used: this session is not an Orca terminal.
