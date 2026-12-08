Cycle 2 test-coverage review (scratch copy). Scratch tests 88/87 (fail "the toon writer leaves a file swapped in under its temp name").

must-fix / ai-framework/scripts/runtime/config.mts:1024 / cleanup ignores `ours`; unlinks any file under the temp name. Fix `&& ours` -> 88/88.
Killed mutants: fchmod, raw servers, root identity, temp version, early fstat, FORBIDDEN_IDS, vendor dedupe, row hasOnlyKeys, home filter, older checkedAt.
should-fix / ai-framework/scripts/mcp.test.mts:1456 / ownership test too weak: identity half and version half of `ours` each survive alone (need same-size different-inode swap; in-place edit; swap before write completes).
should-fix / ai-framework/scripts/mcp.test.mts:1637 / nested declared/probe extra-key checks and unknown fix untested.
should-fix / ai-framework/scripts/mcp.mts:690 / OEX-LOCK-BUSY hint in renderMigration untested.
should-fix / ai-framework/scripts/mcp.test.mts:1637 / merged.checkedAt older-instant not asserted in new test (unverified mutant).
nit: oversize and mixed-EOL tests do not check leftovers; mixed-EOL test accepts two codes; root-replaced test leaves <project>-old (cleanup unverified).
cross-file interactions: reviewed (buildMigration/renderMigration -> writeMcpSection; mcpBlockLines parity; mergedAccessData -> isMcpAccessData)
