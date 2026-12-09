---
id: the-toon-mcp-list-is-the-control-for-every-vendor
type: decision
status: accepted
created: 2026-12-09
updated: 2026-12-09
tags: [mcp, vendors, toon, ownership, sync, registry, workflow-tooling]
related: [the-mcp-access-check-reads-vendors-and-never-grants-on-doubt, mcp-routing-sends-a-needs-scope-only-to-proven-access, a-machine-local-ownership-file-proves-its-writer-by-mode, a-project-config-can-be-the-user-config-when-the-project-is-home, a-pinned-package-is-only-pinned-if-its-environment-cannot-redirect-it, read-names-from-a-validated-structure-never-from-a-line-scan, edit-one-block-of-an-owner-edited-file, data-files-use-their-own-toon-grammar-not-the-config-parser, a-vendor-status-command-is-not-a-read-only-probe]
alternatives: [a-shared-tracked-server-list, remove-only-what-the-workflow-installed, rollback-copies-of-removed-entries, own-writers-for-every-vendor]
source: 09b-manage-mcp
---

# Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)

## Summary
Pitch 09b (2026-12-08) shipped in five tracks. The servers a machine expects live under `integrations.mcp.servers` in
`ai-workflow.toon` (Git-ignored, per machine, names only). Deleting a line and running `sync` removes the server from every vendor
the workflow owns it in; hand-added servers are adopted after approval; servers are installed from the official MCP registry and
helped to connect. `/manage-mcp` walks every command with a preview and the human's approval before each write. Builds on
[[the-mcp-access-check-reads-vendors-and-never-grants-on-doubt]]; pitch 10 routes on the same data
([[mcp-routing-sends-a-needs-scope-only-to-proven-access]]).

| Track | Version | What |
|---|---|---|
| A1 | 2.68.0 | `integrations.mcp` schema and validator in `runtime/config.mts`; `list`, `check`, doctor read the toon; `mcp.mts migrate` moves the 09a `registry.json`; `check --vendor` merges one vendor's rows and keeps the oldest `checkedAt` |
| A2a | 2.69.0 | `sync` read-only preview (adopt, own, remove, missing, changed, blocked, skipped-other-home, unchanged) with a plan digest; entry fingerprints; ownership ledger `.project/mcp/managed.json` |
| A2b | 2.70.0 | `sync --apply --plan <digest>`: adoption and guarded removal; intent-only journal `.project/mcp/journal.json`; `recover` |
| B1 | 2.71.0 | bundle's first network path (bounded HTTPS GET); `find`, `inspect`, `install` from the official registry |
| B2 | 2.72.0 | `connect <id>`; the `/manage-mcp` skill with Codex and OpenCode loaders and a Cursor byte copy |

## Owner decisions
- The list moves into the toon and is **per machine**, not a shared tracked file (`registry.json` retired after `migrate`).
- Deleting a line removes the server everywhere, after a preview and approval. Hand-added servers become removable only after an
  approved adoption; the workflow never removes what it does not own.
- One pitch for list, adopt/remove, install and connect, delivered as tracks, each with its own audit and version.

## How it is safe
- **Absent input never reads as "remove all"** (R1): an unreadable toon refuses; an unreadable or non-private ledger, journal or
  vendor config blocks. Mass removal needs `--confirm-count <n>`; a user-scope removal needs `--confirm-user-scope`.
- **Ownership is proven, not assumed** (K10): the ledger records home, label, Claude project key and a SHA-256 fingerprint of the
  canonical entry. Removal and `recover` recheck all of them; another home or project key is skipped. The ledger and journal are
  0600 and refused with group or other bits ([[a-machine-local-ownership-file-proves-its-writer-by-mode]]). A project config that is
  the same file as a user config counts as user scope ([[a-project-config-can-be-the-user-config-when-the-project-is-home]]).
- **Writers by vendor** (S0 spike in temporary homes): Claude and Codex configs are written through their own CLIs (`mcp remove`,
  `mcp add-json`, `mcp add`) and confirmed by reread, because Claude rewrites `~/.claude.json` itself; OpenCode and Cursor use a
  guarded JSON editor (`mcp-json-entry.mts`; `.jsonc` refused). No TOML writer. A timeout after a write is settled by reread;
  `unknown` keeps the journal and ledger (R8/K18).
- **No rollback copies** (R3): the journal records intent only, so no removed secret is ever stored.
- **Toon edits touch one block** (R4, [[edit-one-block-of-an-owner-edited-file]]): `writeMcpSection` edits only `integrations.mcp`,
  version-checked under the toon lock; a non-canonical block is refused. Toon and ledger are written under one held lock.
- **Registry input is hostile** (R6, K5, K22): fixed origin, no redirects, 10 s, 1 MiB, 3 pages; an allow-listed projection with a
  grammar per field; argv with `shell: false`. Exact versions only, shown before approval
  ([[a-pinned-package-is-only-pinned-if-its-environment-cannot-redirect-it]]). A same-name id in the toon, ledger or any vendor
  refuses.
- **Secrets never stored or printed** (R9): environment references only (`MCP_<ID>_TOKEN`, `MCP_<ID>_<HEADER>`); output is names and
  fixed codes; `connect` prints only grammar-checked variable names read from a validated structure
  ([[read-names-from-a-validated-structure-never-from-a-line-scan]]). No OAuth or login is ever run.
- `list`, `check`, `sync`, `recover` and the doctor make no network call (tested).

## Build notes worth knowing before changing this code
- **A1:** `migrate` refuses a missing toon (`toon-missing`): a valid toon needs sections that `config-migrate --apply` creates.
  `writeMcpSection` and the renderer `mcpBlockLines` live in `runtime/config.mts` so `config-migrate` writes identical bytes. The
  transport list is duplicated in `config.mts` (the config module never imports a script) and pinned equal by a test. The
  `check --vendor` merge keeps the older `checkedAt` when it keeps older rows (a worker had set it to now, hiding stale rows), and
  `isMcpAccessData` lives in `mcp.mts` so the merge and the doctor accept the same snapshot. `config-migrate` has `--verify`, not
  `--check`.
- **A2a:** `readVendorEntries` also counts `invalid` names; TOML hashes are sensitive to comments and array reflow (both fail safe as
  `changed`); too-deep entries are `unsupported-form`. Ledger field is `config`; `projectKey` is required for local scope; one
  compact JSON record per line (256 KiB cap can refuse before the 1,280-record cap). Hashing goes through `deps.crypto.sha256Hex`
  (runtime boundary). `sync` exits 2 for usage errors and refusals because 1 means "rows to act on"; `vendors-unresolved` refuses.
  `EntryReading.home` is compared as plain text, so a symlink alias only ever skips a target.
- **A2b:** `holdConfigLock` hands out handles tracked in a module-private WeakSet; `writeMcpSectionHeld` refuses a foreign handle.
  Adoption extends a listed server's vendors (sorted) or adds an unlisted one with `source: adopted` and a transport class read from
  entry structure only (never printed). Removal codes include `already-absent`, `run-timeout`, `run-signal`, `run-output-overflow`,
  `reread-unreadable`, `changed-during-write`; a spawn that throws is settled by reread. The journal is merged across runs and
  cleared, never deleted; `journal-clear-failed`, `lock-not-held`, `invalid-records`. The JSON remover normalizes formatting and
  keeps key order and mode, not owner or group.
- **B1:** `NetDeps.httpsGet` never rejects; codes `invalid-url` (also user info), `not-https`, `redirect`, `too-large`, `timeout`,
  `network`, `bad-encoding`; test-only trust through `makeHttpsGet({ ca })`. `addJsonEntry` keeps OpenCode's flat `mcp.<id>` map flat,
  creates a missing file by hard-link publish (mode 0644) inside a pinned parent. Claude `mcp add-json` stores `${VAR}` literally;
  Codex `mcp add` has `--env`, `--url`, `--bearer-token-env-var` only. The `source` grammar is copied into `config.mts`, pinned by a
  test; user-wide detection in `mcp-install.mts` compares paths after resolving the root.
- **B2:** `connect` probes through `check --server`, unions variable names across a vendor's configs, and exits 1 also when the
  `access.json` write is refused or no vendor resolves. `readVendorConfigTexts` is exported so `connect` needs no second parser.
  `/manage-mcp` reads `rules/security.md` and asks before the first probe (Claude's status command starts servers).

## No-gos that held
No secret values in the toon, ledger, reports or output, and no `.env` read; no OAuth; nothing removed without preview and approval
or because an input was unreadable; nothing removed that the workflow does not own; no shared tracked list; no server started
beyond what `check` already does ([[a-vendor-status-command-is-not-a-read-only-probe]]).

## Limits and followups
- Every track after A1 overran the 1,500-line cap (A2b about 2,000, B1 about 2,800), each recorded and approved by the owner.
  `applySync` and `removeJsonEntry` are over 50 lines as single guarded transactions.
- Last-cycle audit fixes were mutation-checked by the author or fixer, not independently re-reviewed.
- Real vendor CLIs ran only in temporary homes; Claude local-scope project-key resolution, grandchildren after SIGKILL and
  Cursor's reference syntax are unverified. Codex refuses env references, SSE and non-bearer headers (its CLI has no flags).
- Remote URLs to loopback or link-local hosts are installable. No ledger uid check (no runtime accessor); mode check skipped on
  Windows. Fingerprints are unkeyed.
- `connect` covers only variables an entry references.
- The three MCP data files must be Git-ignored in every install; `bundle-sync` never edits `.gitignore`, which 2.73.1's doctor check
  `.gitignore (MCP data)` now enforces.
- Open items: `pitches/_followups.md`, "From the 09b-manage-mcp track … audit" sections (TOON-literal ids, keyed fingerprints,
  the `mcp.mts`/`mcp-connect.mts` import cycle, a refused `access.json` being overwritten).
- Per-track verify counts and hill positions: `.project/runs/2026-12-08-09b-manage-mcp*.md`.
