# code-reviewer — 09b track B2 (2.72.0), cycle 1

Verdict: BLOCK, one must-fix (the planted canary). 181 tests, 179 pass, 1 fails (`mcp-connect.test.mts:120`).
Checklist (coding-standards, boundaries) used as context, not walked item by item: unverified.

## must-fix
1. `ai-framework/scripts/mcp-connect.mts:116` — filter `deps.proc.env[name] === undefined` treats an empty variable as set;
   contract says "unset or empty". `EMPTY_ONE=""` omitted from `unsetVariables`. Fix: `.filter((name) => !deps.proc.env[name])`.

## should-fix
2. `.claude/skills/manage-mcp/SKILL.md` Guardrails: "Every write previews first" contradicts `check` and `connect` writing
   `access.json` with no preview. State the derived-snapshot exemption; say `connect` exit 1 is the normal "act, then rerun" outcome.
3. `ai-framework/scripts/mcp-connect.mts:120-131` — `mergeConnectAccess` duplicates `mergedAccessData` (`mcp.mts:592-612`);
   only the keep predicate differs. Export one helper taking a predicate.

## nit
4. Import cycle `mcp.mts` <-> `mcp-connect.mts`; safe today (no top-level use). Move shared constants to a leaf module.
5. `${DEFAULTED:-fallback}` reported as unset although it carries a default. Decide and document.
6. Lowercase reference names dropped by `VARIABLE_NAME` silently. Note it.
7. No direct `buildCheck({ server })` test in `mcp.test.mts`; filter exercised only through connect tests.

## Checked, no finding
jsonEntry matches scanJsonEntries; readVendorConfigTexts uses guarded loaders; merge keeps other servers' rows and the same
server's other vendors with `--vendor`; no write when no rows; exit codes match usage; names-only output through grammar gates;
Codex TOML scan (comments, multi-line arrays, 64-line bound, header sub-table); id interpolated into RegExp only after
`SERVER_NAME`; skill commands all exist; `.cursor` copy byte-identical.

## Not verified
Reverse module load order of the cycle; Codex TOML edge cases such as `]` inside a quoted `env_vars` string.
