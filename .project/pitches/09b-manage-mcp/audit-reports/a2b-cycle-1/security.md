# security-reviewer — 09b-manage-mcp track A2b, cycle 1 (2026-12-08)

Model: claude-opus-5-5 (deep). Scratch copy made by `review-bench prepare`; PoCs used injected runners and temp homes only.
Verdict: BLOCK (1 must-fix).

| tier | file:line | issue |
|---|---|---|
| must-fix | ai-framework/scripts/mcp-sync.mts:510 | `--confirm-count` value never compared: POC1 removed 3 of 4 entries with `--confirm-count 0`, exit 0; suite test at mcp-sync.test.mts:973 fails. Fix: `options.confirmCount !== removals.length` |
| should-fix | ai-framework/scripts/mcp-sync.mts:509 (mcp-remove.mts:82-93) | when the project root is the user home, Cursor's project and user configs are the same file: POC2 removed from `~/.cursor/mcp.json` as project scope without `--confirm-user-scope`. Fix: treat a project-scope target whose file is also a user-scope location as user scope (or any removal when project realpath equals home) |
| nit | ai-framework/scripts/mcp-remove.mts:198-200 | `JSON.stringify` can throw `RangeError` on a deeply nested unrelated key (POC3): `sync --apply` exits 2 and later removals are skipped; journal keeps the entry, lock released, `recover` → kept (fails safe) |
| nit | ai-framework/scripts/mcp-sync.mts:210-216 | `writeJournalHeld` does not check `isHeldConfigLock` or validate entries, unlike `writeLedgerHeld` |
| nit | ai-framework/scripts/mcp-sync.mts:510 | the count denominator includes `skipped-other-home` and blocked records (matches `mcp.md`, not the pitch's "managed servers" intent) |

Checked clean: argument injection (id regex, scope allow-list, `shell:false`, timeout, output cap), PATH resolution (absolute,
realpathed, outside the project), wrong-target checks (scope, label, home, project key, fingerprint), JSON remover TOCTOU guards,
journal privacy and schema, crash windows (each settled by `recover` or shown as `own`), lock release on throw, secret leakage
(fixed codes, allow-listed names), digest recomputed under the lock, transport class from structure only.

Unverified: real Claude CLI local-scope project key; grandchild survival after SIGKILL; config.test.mts (read, not run).
