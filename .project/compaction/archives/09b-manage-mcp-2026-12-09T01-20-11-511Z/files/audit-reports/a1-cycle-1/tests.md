Test coverage review, 09b A1 (test-coverage-checker, scratch copy).
Suite: mcp.test 74/75 (fail mcp.test.mts:1397); config/doctor 3 env failures (missing template in scratch copy).

1. must-fix / ai-framework/scripts/runtime/config.mts:921 / inverted noncanonical guard (`current === undefined &&`); hand comment dropped; TypeError when current undefined. Fix `!==` -> 75/75.
2. should-fix / ai-framework/scripts/runtime/config.mts:891 / mixed line endings guard untested (mutant survived).
3. should-fix / ai-framework/scripts/runtime/config.mts:944 / oversize refusal untested.
4. should-fix / ai-framework/scripts/runtime/config.mts:947 / candidate-validation guards (withoutMcp, wanted compare, unchanged short-circuit) untested.
5. should-fix / ai-framework/scripts/runtime/config.mts:965 / root ino comparison mutant survived.
6. should-fix / ai-framework/scripts/runtime/config.mts:991 / temp cleanup ownership check untested for the toon writer.
7. should-fix / ai-framework/scripts/runtime/config.mts:911 / trailing-blank trimming loops untested.
8. should-fix / ai-framework/scripts/runtime/config.mts:849 / mcpBlockLines throw and sort untested; no config-migrate/writer byte-parity test.
9. should-fix / ai-framework/scripts/mcp.mts:571 / parseLegacyRegistry guards untested (256 cap, top-level keys, duplicate ids, vendor bounds, dedup).
10. should-fix / ai-framework/scripts/mcp.mts:610 / buildMigration guards untested (hasOwn, merge cap, problems branch, unchanged/empty, sameVendors order, legacy refused).
11. should-fix / ai-framework/scripts/mcp.mts:716 / `list --apply` accepted? untested.
12. should-fix / ai-framework/scripts/mcp.mts:545 / mergedAccessData home filter and previous-status early return untested.
13. nit / patchMcpBlock edge cases lack direct byte tests.
14. nit / doctor MCP check not mutated (unverified).
cross-file interactions: reviewed (mcpBlockLines shared by config-migrate and patchMcpBlock; buildMigration -> writeMcpSection -> patchMcpBlock; mergedAccessData; doctor read only)
