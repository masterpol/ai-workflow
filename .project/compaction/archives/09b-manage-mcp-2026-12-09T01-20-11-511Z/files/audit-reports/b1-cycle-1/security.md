# security-reviewer — 09b-manage-mcp track B1, cycle 1 (2026-12-08)

Model: claude-opus-5-5 (deep). Scratch copy made by `review-bench prepare`; PoCs used injected fetch, stub CLIs and temp homes.
Verdict: BLOCK (1 must-fix).

| tier | file:line | issue |
|---|---|---|
| must-fix | ai-framework/scripts/mcp-install.mts:203 | `exists` check uses `id.toUpperCase()` and never matches: PoC replaced the user's Codex `weather` entry and ledgered the user's own Claude entry as added; mcp-install.test.mts fails (`codex:exists` expected) |
| should-fix | ai-framework/scripts/mcp-install.mts:244-258, 312-317 | non-zero CLI status ignored; the reread records whatever entry carries the id, not necessarily the one written |
| should-fix | ai-framework/scripts/mcp-registry.mts:26, mcp-install.mts:94 | `EXACT_VERSION` allows `1.2`, `1.2.3.4`, `1.2.3a1` for npm: `npx pkg@1.2` resolves a range, non-semver resolves a dist-tag; npm needs strict semver |
| should-fix | ai-framework/scripts/mcp-registry.mts:39,110, mcp-install.mts:93 | required non-secret env literals unchecked by name: `NPM_CONFIG_REGISTRY`, `UV_INDEX_URL`, `NODE_OPTIONS`, `PATH`, `LD_*` would redirect the pinned package or the runtime |
| nit | ai-framework/scripts/mcp-registry.mts:278 | `getServer` for an exact version does not check the returned version |
| nit | ai-framework/scripts/mcp-registry.mts:180-189 | remote URLs to loopback, link-local or IP literals are installable (the MCP client connects, not this tool) |
| nit | ai-framework/scripts/mcp-install.mts:93,105 | a required secret with an ambient name (`GITHUB_TOKEN`) forwards the user's existing value; documented |

Checked clean: `makeHttpsGet` (https only, no credentials, no redirects, size and time caps, fatal UTF-8, TLS verification on),
URL building and encoding, projection (own properties, caps, text cleaning, parsed URLs, name grammars, no bearer value, no secret
defaults), ids (no `__proto__`, no leading `-`), CLI argv with `shell:false`, no secret values in outputs or files, JSON editor
(pinning, `wx` temp, link publish, version and mode rechecks), user-scope handling, digest coverage, grammar copies equal.

Unverified: real npm/uv resolution; config.test R7 (file missing in the copy); TOCTOU against real CLIs.
