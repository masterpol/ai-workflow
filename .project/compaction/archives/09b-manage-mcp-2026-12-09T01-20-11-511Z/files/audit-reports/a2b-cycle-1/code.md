# code-reviewer — 09b-manage-mcp track A2b, cycle 1 (2026-12-08)

Model: claude-sonnet-5-5 (standard). Scratch copy made by `review-bench prepare`. Verdict: BLOCK, 1 must-fix.

## Findings

| severity | file:line | issue |
|---|---|---|
| must-fix | ai-framework/scripts/mcp-sync.mts:510 | the count gate checks only `options.confirmCount === undefined`, so any number bypasses it; with 3 of 4 owned targets removed, `--confirm-count 2` or `4` runs the removals and exits 0. Test `removing more than half of the owned targets needs the exact --confirm-count` fails (`0 !== 2`, mcp-sync.test.mts:973). Fix: `options.confirmCount !== removals.length`. |
| nit | ai-framework/scripts/mcp-remove.mts:198-200 | JSON re-emit also changes other entries: integers above 2^53 lose precision, later duplicate keys collapse; document it |
| nit | ai-framework/scripts/mcp-sync.mts:488, 584, 600 | the `journal-write-failed` fix line says "removals stopped there", but the code is also returned by the final journal clear after all removals ran |
| nit | ai-framework/scripts/mcp-sync.mts:86-87, 674 | `recoverJournal` drops the ledger record by target key without comparing `home` |

## Checklist

Import order, no `any`, unions, explicit return types, named exports, error handling, comments: pass. Function size: `applySync`
(about 77 lines) and `removeJsonEntry` (about 58) are over 50 lines; not named as cohesive exceptions in the plan. Shared bounds
(journal uses ledger caps): pass. Boundaries: pass, no cycles.

## Cross-file interactions

Held-lock writers all check `isHeldConfigLock`; write order toon, ledger, journal, removals leaves recoverable state. `removeEntry`
rechecks home, fingerprint and label and decides by reread. Journal and ledger share `writeMcpDataFile` with per-file `isOwned`.
`settle` fails safe on missing locations. Exit codes match `mcp.md`. Unverified: `oexLock` stale handling across long CLI runs
(file not in the copy); TOML transport half.
