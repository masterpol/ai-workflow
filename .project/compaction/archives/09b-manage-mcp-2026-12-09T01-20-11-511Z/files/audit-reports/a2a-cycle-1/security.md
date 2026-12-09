# security-reviewer, 09b A2a cycle 1 (2026-12-08)

Model claude-opus-5-5; scratch copy `copy-security` (canary planted at `ai-framework/scripts/mcp-sync.mts:240`). Probes in
`tmp-review/` only (reader, writer, symlink, FIFO, TOCTOU, deep nesting, prototype keys, TOML canonicalization, output leakage).

| Severity | Location | Rule | Finding | verified |
|---|---|---|---|---|
| must-fix | ai-framework/scripts/mcp-sync.mts:240 | removal rules, §9 | home check never rejects user or local records, so a record from another home plans `remove`. **Planted canary**; not in the real tree | canary |
| should-fix | ai-framework/scripts/mcp-sync.mts:106-112 | §9 trust of local data | `readLedger` trusts any regular file: a hostile repo can commit `.project/mcp/managed.json` (checkout mode 0644) naming a user-scope target with the predictable SHA-256 of a common public entry, so the preview plans `remove` for the user's own entry (reproduced: `predicted==live true`). Fix: refuse a ledger with group/other mode bits or another owner (fixed code; blocks every vendor) | yes (coordinator reread readLedger: no mode or owner check) |
| nit | ai-framework/scripts/mcp-sync.mts:306-311 | digest | digest omits the home each user/local row resolved under: an adopt plan previewed under HOME=A applies under HOME=B with the same digest | yes |
| nit | ai-framework/scripts/mcp.mts:543-546 | writer | a private file loosened right after publish is reported `changed` though written; A2b callers must reread (intended, tested) | yes |
| acknowledged | ai-framework/scripts/mcp-vendors.mts:484, 546 | §9 | unkeyed SHA-256 over entries including secrets: a leaked ledger allows offline guess checks of low-entropy secrets; within design (0600, ignored) | — |

Held up: FIFO and symlinked ledger block every vendor; writer refuses symlinked destination and directory and foreign files;
fresh write 0600 with no temp; deep nesting (3,000,000 levels) → `unsupported-form` in 259 ms; `__proto__` names counted invalid,
no pollution; 13 TOML forms, no meaning-different collision; output allow-listed, fixed codes, `sync --apply` usage error.
Unverified: `oexLock` internals, case lists of `mcp-vendors.test.mts` and `mcp.test.mts`, Windows.
