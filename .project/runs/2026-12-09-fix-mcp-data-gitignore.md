# Run: fix-mcp-data-gitignore (2026-12-09)

Shipped 2.73.1 (bug-fix). Reconciliation: `pitches/fix-mcp-data-gitignore/SHIPPED.md`; audit: `pitches/fix-mcp-data-gitignore/audit.md`.

| Step | Date | Evidence |
|------|------|----------|
| triage | 2026-12-08 | root cause approved; missing rule fails in every project (owner) |
| build | 2026-12-08 | 3 regression tests failed first; whole suite 3100/3102, 0 fail |
| audit cycle 1 | 2026-12-09 | code, security, test reviewers (orca=normal); security canary caught; 5 should-fix fixed; whole suite 3102/3104, 0 fail |
| ship | 2026-12-09 | validators 0; git check-ignore comparison 0 false passes |
