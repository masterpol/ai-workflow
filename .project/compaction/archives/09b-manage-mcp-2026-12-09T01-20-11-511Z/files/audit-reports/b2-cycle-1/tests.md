# test-coverage-checker — 09b track B2 (2.72.0), cycle 1

Suite: 109 pass, 1 fail (the canary). Mutations one at a time, restored (first concurrent batch corrupted files; restored from
pre-mutation copies, `cmp` identical; fix for finding 1 applied temporarily, then reverted).

Killed: check `server` filter (`mcp.mts:380`); vendor-not-listed refusal; keep other vendors' rows with `--vendor`; Codex header
switch; exit 0 needs a written access file; `.sort()`.
Survived: `collectStrings` caps (`depth > 8`, `out.length >= 1024`); Codex `pendingLines > 64`; `rows.length === 0 ? null`;
`label(row.vendor)` in `renderConnect`. `VARIABLE_NAME` gate unverified.

## Findings
1. must-fix — `mcp-connect.mts:116`: empty value treated as set (`=== undefined`); test at `mcp-connect.test.mts:132` fails.
2. should-fix — `mcp-connect.mts:152`: no-rows guard untested; assert access.json untouched when no vendor resolves.
3. should-fix — `mcp-connect.mts:31,86`: DoS bounds untested; add deep nesting and unterminated `env_vars = [` cases.
4. should-fix — `mcp-connect.mts:166-167`: `label()` sanitising untested; add a render test with a bad vendor name.
5. nit — `mcp-connect.mts:60`: `uncomment` quoted `#` coverage partial (unverified).

## Exit criteria
C1 covered by six tests (criterion for unset names fails only because of finding 1). C2: `.cursor` copy byte-identical; skill
commands match the code. Validators and C3 checks not run in the copy (unverified). Contract note: `connect` writes access.json
without preview; confirm the exemption is intentional.
