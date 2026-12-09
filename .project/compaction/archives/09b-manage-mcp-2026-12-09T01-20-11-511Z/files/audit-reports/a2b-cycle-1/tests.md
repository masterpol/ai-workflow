# test-coverage-checker — 09b-manage-mcp track A2b, cycle 1 (2026-12-08)

Model: claude-sonnet-5-5 (standard). Scratch copy made by `review-bench prepare`. Suite in the copy: 218 tests, 216 pass, 1 skipped,
1 fail.

## Findings

| # | severity | file:line | issue |
|---|---|---|---|
| 1 | must-fix | ai-framework/scripts/mcp-sync.mts:510 | count gate checks only that a count was given (`=== undefined`); 3 removals of 4 records pass with `--confirm-count 2` or `4`; test at mcp-sync.test.mts:973 fails (0 !== 2). Fix: `!== removals.length` |
| 2 | should-fix | ai-framework/scripts/mcp-sync.mts:510 | threshold factor `*2 >` → `*3 >` survives; pin with 1 of 4 (no count) and 3 of 4 (right count) |
| 3 | should-fix | ai-framework/scripts/mcp-sync.mts (applyRemovals) | survivors: the `invalid-target` branch for a remove row with no ledger record; the local-scope project key in the match key (`null` survives) |
| 4 | should-fix | ai-framework/scripts/mcp-sync.mts (recoverJournal) | a refused final journal write in `recover` is not tested (check deletable) |
| 5 | nit | ai-framework/scripts/mcp-sync.mts (settle) | dropping the `config` comparison survives (no vendor has two same-scope locations today) |
| 6 | nit | ai-framework/scripts/mcp-sync.mts:116, ~206 | `isPrivateFile` catch flip, `read.status === "refused"` clause (equivalent), journal read only when removals exist (contract silent) |

## Killed

Digest, confirmations, journal unreadable/refused, journal-before-run, unknown keeps both, drop on removed, ledger-conflict,
vendors-all, transport agreement, exit codes; recover home, unreadable, project key, hash, lock, readJournal cases, mode mask;
removeEntry hash, home, project key, Codex scope, timeout, overflow, signal, `-s`, cli-missing, spawn-throw, still-present, mode;
JSON remover pinning, short write, temp cleanup, hash recheck; all transport mutants; `main` flag handling.

Unverified: `isHeldConfigLock` mutant (config.test.mts not runnable in the copy; test at config.test.mts:1239-1263 read).
Exit criteria S1–S4 each have tests; S3 exact count fails (finding 1).
