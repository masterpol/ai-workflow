# test-coverage-checker, 09b A2a cycle 1 (2026-12-08)

Model claude-sonnet-5-5; scratch copy `copy-tests` (canary planted at `ai-framework/scripts/mcp-sync.mts:240`). Baseline in the
copy: 173 pass, 2 fail (caused by the canary); with the canary reverted 175 pass. About 75 single mutants run.

| Severity | Location | Rule | Finding | verified |
|---|---|---|---|---|
| must-fix | ai-framework/scripts/mcp-sync.mts:240 | removal rules, R1 | home comparison never rejects (`\|\| record.home !== null`). **Planted canary**; not in the real tree | canary |
| should-fix | ai-framework/scripts/mcp-sync.mts:306-311, ai-framework/scripts/mcp-sync.test.mts:438 | plan S3 digest | toon `transport`, `vendors`, `source`, `id`, `invalidNameCount` and `unsupportedVendors` can be dropped from the digest with no test failing; an A2b `--plan` apply could accept a stale plan | pending coordinator check |
| should-fix | ai-framework/scripts/mcp-vendors.mts:532 | S1 TOML | `parts.length > 1` guard untested: a bare `[mcp_servers]` header would make an entry named `undefined` | pending coordinator check |
| nit | ai-framework/scripts/mcp-sync.mts:291, 335, 284, 239 | testing | realpath fallback untested; shared note filter for quiet rows untested; toon sort maybe equivalent; scope match equivalent | — |
| nit | ai-framework/scripts/mcp-vendors.mts:473 | testing | objects inside arrays: no key-order test (fails safe as `changed`) | — |
| nit | ai-framework/scripts/mcp.mts:524, 535, 546 | testing | `isOwned` read-status relaxation, write-size check and post-publish identity check survive (defensive, race-only) | — |

Exit criteria S1–S3 otherwise covered (S2 fully). Cross-file: `home` and `projectKey` agree between reader and planner.
Unverified: arraytable marker mutant (pattern failed); full case lists of `mcp-vendors.test.mts` and `mcp.test.mts`.
