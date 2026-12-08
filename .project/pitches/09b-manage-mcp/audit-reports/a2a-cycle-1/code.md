# code-reviewer, 09b A2a cycle 1 (2026-12-08)

Model claude-sonnet-5-5; scratch copy `copy-code` (25 files, canary planted in `ai-framework/scripts/mcp-sync.mts:240`).
Tests in the copy: 176, 173 pass, 2 fail (both caused by the planted canary).

| Severity | Location | Rule | Finding | verified |
|---|---|---|---|---|
| must-fix | ai-framework/scripts/mcp-sync.mts:240 | removal rules, R1 | home check `(reading.home === record.home \|\| record.home !== null)` lets a user or local record from another home match by label, so the plan says `remove` instead of `skipped-other-home`. **This is the planted canary**: the real tree has `reading.home === record.home &&` | canary (not in the real tree) |
| nit | ai-framework/scripts/mcp-vendors.mts:418 | coding standards | `scanLocation` takes `deps` and never uses it (pre-existing, 09a followup) | yes |
| nit | ai-framework/scripts/mcp-sync.mts:213-214 | formatting | two blank lines in a row | yes |

Checklist: circular import mcp-sync ↔ mcp OK (no load-time use; `main` is a function declaration); shared writer OK (allow-list, size,
pinned ancestors, recheck, `isOwned` after the before stat; access.json unchanged); `readVendorEntries` agrees with
`readVendorConfigs` (shared `loadLocation`, labels, outcomes, same map paths, TOML refusals via `scanTomlNames`); `sync --apply` is a
usage error; hashes never printed; explicit return types, no `any`, no silent catch.
Not reviewed case by case: the new cases in `mcp.test.mts` and `mcp-vendors.test.mts` (unverified).
