Code review, 09b A1 (whole-file, scratch copy only). Verdict: BLOCK, 2 must-fix.
Scratch tests: tests 75, pass 74, fail 1 (mcp.test.mts:1397 "migrate refuses an invalid registry, an invalid toon and a non-canonical MCP block").

1. must-fix / ai-framework/scripts/runtime/config.mts:921 / edits only the mcp block; fail-closed. Guard reads `current === undefined && ...`; inverted. Hand comment silently deleted; current undefined with header throws TypeError -> CONFIG-MCP-WRITE-IO.
2. must-fix / ai-framework/scripts/runtime/config.mts:1012 / never leaves a temp file. Cleanup only when written !== null; writeFileSync ENOSPC leaves .ai-workflow.toon.<uuid>.tmp behind (proved with a stub).
3. should-fix / ai-framework/scripts/runtime/config.mts:859 / one canonical rendering. mcpBlockLines renders unvalidated input; vendors ["a","a"] rendered as vendors[2]: a,a, then the next write refuses as noncanonical.
4. should-fix / ai-framework/scripts/mcp.mts:667 / dead branch write.status === "missing".
5. nit / ai-framework/scripts/mcp.mts:642 / `let current = {}` initial value always overwritten.
6. nit / ai-framework/scripts/runtime/config.mts:962 / bare block, always-true sourceModel check; writeMcpSection ~70 lines.

Checked, no defect: validateMcp, readRegistry, mergedAccessData, buildMigration, config-migrate.mts:318, workflow-doctor MCP check, writer lock/rechecks.
Checklist: small functions partial; no dead code fail; fail-closed fail; no leaked messages pass; naming pass; imports pass.
cross-file interactions: reviewed (config.mts writer -> mcp.mts migrate -> config-migrate mcpBlockLines -> doctor readRegistry)
