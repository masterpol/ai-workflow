---
id: read-names-from-a-validated-structure-never-from-a-line-scan
type: pattern
created: 2026-12-08
updated: 2026-12-08
tags: [security, secrets, parsing, toml, mcp, workflow-tooling]
related: [a-pinned-package-is-only-pinned-if-its-environment-cannot-redirect-it]
source: 09b-manage-mcp track B2 audit (2026-12-08)
confidence: medium
---

# Pattern: read names from a validated structure, never from a line scan

## Summary

09b's `connect` prints the names of environment variables a vendor entry references. Its first Codex reader scanned TOML line by
line for quoted strings. The security audit showed that a `"""` multi-line string in another server's table, or an unclosed
`env_vars = [` array, made the scan read a config value (`TOKEN = "SECRETINARRAYUPPER"`) and another server's text as variable
names, and print them. An uppercase name grammar did not help: many secrets fit it.

## Do

- Extract printable fields only from a structure a parser (or the shared line-state validator) has accepted, with the quote and
  bracket state that validator keeps.
- Require the exact value shape (array of strings, string, inline table of strings); when any referenced value is malformed,
  multi-line or over a bound, return nothing for the whole file.
- Keep a PoC fixture for each smuggling route as a test.

## Don't

- Don't keep a second, simpler scanner beside the real one "just for names".
- Don't treat a name grammar as a secret filter.
