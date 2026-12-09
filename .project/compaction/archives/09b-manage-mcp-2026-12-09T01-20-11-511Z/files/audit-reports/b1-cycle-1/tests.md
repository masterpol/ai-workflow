# test-coverage-checker — 09b-manage-mcp track B1, cycle 1 (2026-12-08)

Model: claude-sonnet-5-5 (standard). Scratch copy made by `review-bench prepare`. Suite: 217 tests, 215 pass, 1 fail.

| # | severity | file:line | issue |
|---|---|---|---|
| 1 | must-fix | ai-framework/scripts/mcp-install.mts:203 | `entries.has(id.toUpperCase())` never matches; test at mcp-install.test.mts:194 fails (`codex:exists` expected, null actual). Fix `has(id)` |
| 2 | should-fix | ai-framework/scripts/mcp-install.mts:164-168, 301-313 | untested: toon-write-failed, ledger-write-failed, write-threw, reread-unreadable, run-output-overflow, run-signal |
| 3 | should-fix | ai-framework/scripts/mcp-install.mts:168, 171, 188 | untested: server-cap, id-invalid (derived id empty), no-vendors, toon-invalid; invalid-request sub-checks partly equivalent |
| 4 | should-fix | ai-framework/scripts/mcp-install.mts:177-178 | `required` filter and `!need.secret` on literal defaults both survive (the second is guarded upstream by the projection) |
| 5 | should-fix | ai-framework/scripts/mcp-install.mts:224-233 | digest `homes` and `form` terms, digest length, `shell: false` survive |
| 6 | should-fix | ai-framework/scripts/mcp-json-entry.mts:119-125 | publish size, temp version and mode rechecks survive (the absent recheck is equivalent) |
| 7 | should-fix | ai-framework/scripts/mcp-json-entry.mts:52, 74 | `isDirectory` pin check, `recursive: false`, new directory mode survive |
| 8 | nit | ai-framework/scripts/mcp-json-entry.mts:200, 150 | `hasOwn` vs truthy container; `removeOwnTemp` same-file check |
| 9 | nit | ai-framework/scripts/mcp-registry.mts:210, 236 | version not encoded (`+build`), plus defensive bounds survive |
| 10 | nit | ai-framework/scripts/runtime/node.mts:316, 343, 349 | truncated-body `close`, `destroy` in settle, `agent: false` survive |

Exit criteria S1–S4 each have tests; S4 existing-id refusal broken by finding 1. Tally: json-entry 7/29 survived, install 23/47
(about 5 equivalent), registry 8/56, makeHttpsGet 3/14. Unverified: config.test R7 (files missing in copy), Codex bearer flag mutant.
