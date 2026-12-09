Cycle 2 code review (scratch copy). Scratch tests 88, pass 87, fail 1 ("the toon writer leaves a file swapped in under its temp name").

1. must-fix / ai-framework/scripts/runtime/config.mts:1023 / never delete a temp file it did not create. `ours` computed but unused; line unlinks whenever the temp name exists. Test fails with ENOENT on the swapped file.
2. should-fix / ai-framework/scripts/runtime/config.mts:1005 / fail-closed cleanup. If fstatSync throws after openSync, created stays null and the temp file is left (unverified; not reproduced).

Checklist: mcpBlockLines pass; patchMcpBlock pass; rechecks pass; permission bits pass; temp identity/cleanup FAIL (1, 2); isMcpAccessRow/hasOnlyKeys pass; mergedAccessData pass; parseLegacyRegistry pass; buildMigration pass; lock hint pass; dead code FAIL (1); imports/naming pass; leaks pass.
cross-file interactions: reviewed (migrate -> writeMcpSection dryRun and code mapping; mergedAccessData -> isMcpAccessData; tests -> writer)
