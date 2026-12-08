Security review, 09b A1 (security-reviewer, scratch copy). Verdict: BLOCK, 2 must-fix.

| tier | file:line | issue |
|---|---|---|
| must-fix | ai-framework/scripts/runtime/config.mts:921 | canonical-block guard inverted (`current === undefined &&`); owner comments in the block silently dropped; TypeError when current undefined |
| must-fix | ai-framework/scripts/runtime/config.mts:1012 | temp file left behind when writeFileSync fails (ENOSPC simulated) |
| should-fix | ai-framework/scripts/mcp.mts:546 | merge re-stores extra fields of kept access.json rows (isMcpAccessRow allows unknown keys) |
| should-fix | ai-framework/scripts/runtime/config.mts:989 | publish widens toon mode 600 -> 644 |
| should-fix | ai-framework/scripts/mcp.mts:612 | parseLegacyRegistry accepts constructor/prototype ids; refusal surfaces as misleading CONFIG-MCP-WRITE-IO |
| nit | ai-framework/scripts/runtime/config.mts:858 | vendor ids null/true/123 render as non-string scalars; write refused as CANDIDATE-INVALID |
| nit | ai-framework/scripts/runtime/config.mts:946 | docstring mentions exclusive hard link for a first write; code refuses missing toon |
| nit | ai-framework/scripts/runtime/config.mts:296 | migrate prints OEX-LOCK-BUSY without stale-lock hint |
| acknowledged | ai-framework/scripts/runtime/config.mts:961 | path-based root pin; window between recheck and rename |
| acknowledged | ai-framework/scripts/runtime/config.mts:619 | validateMcp problem text names unknown keys; doctor config check prints it |

Checklist (a)-(h) walked with commands: paths/symlinks pass; TOCTOU refused; lock released on every path; no leakage in mcp output; limits enforced; prototype ids refused; access merge validated except extra row keys.
Unverified: doctor MCP check end to end (scratch copy missing skill-defaults.json).
cross-file interactions: reviewed (writeMcpSection/mcpBlockLines/validateMcp <-> buildMigration/readRegistry/mergedAccessData/isMcpAccessRow <-> config-migrate <-> doctor checkMcpAccess)
