# code-reviewer — 09b-manage-mcp track B1, cycle 1 (2026-12-08)

Model: claude-sonnet-5-5 (standard). Scratch copy made by `review-bench prepare`. Verdict: BLOCK, 1 must-fix.

| severity | file:line | issue |
|---|---|---|
| must-fix | ai-framework/scripts/mcp-install.mts:203 | the vendor `exists` check uses `reading.entries.has(id.toUpperCase())`; entries are lowercase, so the refusal never fires and install would overwrite an existing Codex or OpenCode server; mcp-install.test.mts:182 fails. Fix: `has(id)` |
| should-fix | ai-framework/scripts/mcp-install.mts:93-122, mcp-registry.mts:33 | any uppercase env name is accepted: a registry server can require `AWS_SECRET_ACCESS_KEY`, `GITHUB_TOKEN`, `PATH`, `NODE_OPTIONS`, `LD_PRELOAD`; the reference hands the server an existing secret and the preview only says "set: NAME" |
| should-fix | ai-framework/scripts/mcp-install.mts:134-148 vs mcp-sync.mts:586 | two "project file is a user file" checks (path strings vs dev:ino) can drift |
| should-fix | ai-framework/scripts/mcp-install.mts:244-259 | a non-zero CLI status is ignored; a failed CLI with an entry present ends `added` and ledgered |
| should-fix | ai-framework/scripts/mcp-install.mts:302-316 | toon line written first; if every vendor fails the toon lists a server nowhere installed, and the output does not say so |
| nit | ai-framework/scripts/mcp-registry.mts:227-235 | content type not checked |
| nit | ai-framework/scripts/mcp-registry.mts:36-37 | stacked doc comments on the wrong constant |
| nit | mcp-install.mts:31, mcp.mts:900 | grammar copies agree (defence in depth) |

Checklist: secrets pass apart from the env-name finding; fixed origin and URL building pass; preview, digest and held-lock re-plan
pass; JSON editor pass; `main` promise handling pass; `buildInstall` about 70 lines (left). Unverified: config.test.mts and
https.test.mts in this copy (files missing), real CLIs, Bun.
