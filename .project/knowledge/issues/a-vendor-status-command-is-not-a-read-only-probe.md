---
id: a-vendor-status-command-is-not-a-read-only-probe
type: issue
created: 2026-12-08
updated: 2026-12-08
tags: [mcp, vendors, probes, side-effects, workflow-tooling]
related: [a-report-over-an-untrusted-tree-runs-only-bundle-code, allow-list-untrusted-labels-at-ingest-and-at-render, untrusted-text-reaches-the-terminal-through-error-messages]
source: 09a-mcp-access-check
severity: medium
resolved: false
---

# Issue: a vendor status command is not a read-only probe

## Summary
Pitch 09a asked each vendor CLI whether an MCP server is reachable. The status commands do more, or less, than their names say:
- `claude mcp list` connects to every server, so it starts approved local servers, and in the S1 capture it rewrote the user
  config (with a backup).
- `codex mcp list --json` reports `auth_status: "o_auth"` when credentials are stored, not when the server is reachable.
- OpenCode 2.4.5's `mcp list` disagreed with its own config, and without `--standalone` it starts a background service.

## Symptoms
A "connected" answer that is only stored credentials; a config file that changed after a "read-only" check.

## Decision
`mcp.mts check` maps Codex configuration-only rows to `unknown` (never access) and OpenCode to `unknown`; the owner kept
`claude mcp list` with a printed warning before it runs. The doctor stays offline and reads only the saved results.

## Prevention
Capture each vendor command in a temporary home before relying on it (`spike/probes.md` in the pitch), and treat "unknown" as
never granting access. Pitch 10 (routing) still needs a Codex command that really connects.
