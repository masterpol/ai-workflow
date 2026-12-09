# Pitch: 09b-manage-mcp

**Date**: 2026-12-08 (reshaped from the 2026-12-07 draft split from `09-mcp-registry`; see `../09a-mcp-access-check/pitch-v1-before-split.md`)
**Appetite**: epic as a whole (critique projected 22 + 17 files, about 3,700 changed lines), kept as one pitch by owner choice and
delivered as three tracks, each a big-batch (15 files, 1,500 lines) with its own audit and version:
- **A1 — list in the toon (read-only):** toon section and validator, `migrate`, `list`/`check`/doctor cutover, read-only inventory,
  and the 09a `check --vendor` fix.
- **A2 — adopt and remove:** ownership ledger, approved adoption, guarded removal, recovery, and the `/manage-mcp` skill.
- **B — install and connect:** public-registry `find`/`inspect`/`install`; `connect` moves to a later pitch if B exceeds its cap.

`/plan` sizes each track after the R2 spike and stops if one exceeds its cap.
**Stack**: backend (Node `.mts` scripts), workflow config (`ai-workflow.toon`), workflow skill and mirrors
**Status**: bet 2026-12-08; planning track A1. Depends on `09a-mcp-access-check` (shipped 2026-12-08, v2.67.0).

## Problem

MCP servers are configured separately in every vendor, in four formats, and nothing shows in one place which servers this machine
has. Removing one means finding and editing each vendor's config by hand, and a server left behind in one vendor is easy to miss.
The owner wants `ai-workflow.toon` to list every installed MCP server for visibility, and wants that list to be the control: delete
a server's line, run the MCP skill, and the server is removed from every vendor. The same skill should install new servers and
help connect them.

## Knowledge consulted

- `decisions/unified-toon-config-schema-v2`: `ai-workflow.toon` is Git-ignored (per machine); a present but invalid file
  "contributes nothing". Here that must never read as "every server deleted".
- `decisions/data-files-use-their-own-toon-grammar-not-the-config-parser`: the config parser is a closed schema with a 64 KiB cap;
  a new section goes through a registered validator, not a widened grammar.
- `decisions/workflow-tooling-pitches-share-standing-no-gos-and-design-answers`: no silent override of instance customization;
  transaction and recovery boundaries are defined before mutation code; same-name upstream results abort until chosen; mirrors from
  a testable script.
- `patterns/parse-untrusted-values-and-re-emit-them` and `allow-list-untrusted-labels-at-ingest-and-at-render`: vendor config
  entries and public-registry values are parsed and re-emitted, never pasted.
- `patterns/a-writer-reinspects-the-target-at-the-publish-step` (updated by 07 and 09a): the version-check checklist every writer
  here must meet.
- `issues/a-vendor-status-command-is-not-a-read-only-probe` (09a): vendor CLIs have side effects; capture them in a temporary home
  first. 09a's spike (`../09a-mcp-access-check/spike/probes.md`) recorded `claude mcp add/remove`, `codex mcp add/remove` (blocks on
  OAuth for URL servers), OpenCode with no remove command, and no Cursor CLI here.

## Solution sketch (breadboard, NOT wireframe)

**Places**
- `ai-workflow.toon` → `integrations.mcp.servers.<id>`: `transport`, `vendors` (`all` or a list), `scope`, `source` (`adopted` or
  a public-registry name and version). Its validator is registered where every `loadConfig` caller gets it (in `config.mts` or a
  module it always imports), and `config-migrate.mts` emits and classifies the section (S1, X1, X7). No `schemaVersion` bump.
  Server ids that are forbidden TOON keys (`constructor`, `prototype`) are refused; a lower server cap keeps the whole file under
  the 64 KiB config limit (X6).
- `.project/mcp/managed.json` (Git-ignored, machine-local): what the skill owns, per server and vendor: config file, scope and a
  hash of the entry it wrote or adopted. Never holds config values.
- `mcp.mts` gains `sync` (preview by default, `--apply`), `find`, `inspect`, `install`, `connect`, `recover`, and a one-time
  `migrate` from `.project/mcp/registry.json`.
- 09a's `list`, `check` and doctor `MCP access` read the toon list instead of `registry.json`.
- `/manage-mcp` skill: canonical `.claude/skills/manage-mcp/SKILL.md` plus Codex, OpenCode and Cursor mirrors.

**Affordances**
- **Track A1/A2 — see and remove**
  - `sync` preview lists four groups:
    - *adopt*: servers in a vendor config but not in the toon;
    - *remove*: servers the skill manages whose line was deleted from the toon;
    - *missing*: servers in the toon that a listed vendor lacks;
    - *unchanged*.
  - On approval (`--apply`), adopt writes the toon lines and the ownership records. Remove deletes the server from every vendor
    config that has it, then `check` (09a) runs.
  - The toon must be present and valid, with an `integrations.mcp` section; otherwise `sync` refuses. Removing more than half of
    the managed servers at once needs the count typed back.
  - **Removal rules (S2, K16, K17):** remove only the exact recorded target (vendor, resolved home, config file, scope, Claude
    project key, server key), and only while the live entry hash matches the recorded one; a mismatch is reported as *changed*
    and left alone. Any unreadable input for a vendor (config, ledger, toon) blocks removal and ledger cleanup for that vendor. A
    run whose vendor home differs from the recorded one (an Orca session against a terminal) skips that target. User-scope
    removal needs an extra confirmation that it affects every project. `--apply` takes the digest of the previewed plan and
    refuses if the recomputed plan differs. After each removal, including one done by a vendor CLI, the config is read again
    before the ledger record is dropped.
  - Project-scope writes change tracked, shared files (`.mcp.json`, `.codex/config.toml`, `opencode.json`, `.cursor/mcp.json`); the
    preview names them and says they are shared (S3).
  - `migrate` moves `registry.json` servers into the toon once (desired state only: a migrated name gains removal authority only
    after an approved adoption of the live entry), resumes after interruption, and switches readers only after the written toon
    validates (K20).
  - `check --vendor <id>` merges its rows into `access.json` instead of replacing the file (X2, a 09a defect fixed in A1).
- **Track B — install and connect**
  - `find` (official MCP registry) → `inspect` the chosen source → preview the entry for every listed vendor → Approve → `install`
    writes the toon line and each vendor config → `check`.
  - `connect`: for each vendor not `connected`, print 09a's fixed fix line (login, trust approval, missing environment variable
    name), wait for the human, then re-probe that vendor.

**Connections**
- toon list → `sync` → vendor configs (through each vendor's own `mcp add`/`mcp remove` where the spike proves it non-interactive;
  otherwise a guarded writer for that file) → `managed.json` → `check` → `access.json` → doctor.

## Rabbit holes

| # | Unknown | Resolution |
|---|---|---|
| R1 | An absent, invalid or emptied toon looks like "remove every server" | **Resolved here**: `sync` refuses unless the toon parses and has `integrations.mcp`; mass removal needs the count typed back; nothing is removed without approval |
| R2 | Which writes go through the vendor's CLI and which need our own writer (Claude and Codex have `mcp add/remove`; Codex blocks on OAuth for URL servers; OpenCode has no remove; Cursor unknown) | **Pushed to plan**: a spike scope in temporary homes, as in 09a S1, before any writer |
| R3 | Rollback of a vendor config can hold secrets (env, headers) | **Pushed to plan**: journal only the managed entry boundary (S2), mode 0600, deleted on success, never printed; if a vendor CLI does the write, its own semantics apply |
| R4 | Writing to `ai-workflow.toon` without disturbing hand edits, comments or other sections | **Pushed to plan**: edit only the `integrations.mcp` block, version-checked at publish; refuse if the block is not in the canonical shape |
| R5 | User-scope configs (`~/.claude.json` is rewritten by Claude itself) | **Pushed to plan**: project scope writes first; user-scope entries are adopted and shown, and removed only through the vendor CLI |
| R6 | Public-registry values (names, packages, URLs) injected into TOML or JSON | **Resolved here**: strict grammar, re-emitted from parsed forms (K5); same-name results abort until chosen (K9) |
| R7 | The new toon section breaks every other toon reader (validators are per process; none is registered in production) | **Resolved here**: validator in `config.mts`' import path; a test loads a toon with `integrations.mcp` through the doctor, `skill-defaults`, Orca start and `config-migrate` (S1, X1, X7) |
| R8 | A vendor CLI times out or crashes after changing a config (`codex mcp add` was killed with its entry left) | **Pushed to plan**: the spike records on-disk outcomes for success, refusal, interruption and timeout; ambiguous removals stay pending until a reread confirms (K18) |
| R9 | Credentials in nested fields, URLs, ids and CLI or parser diagnostics | **Resolved here**: output is a projection with fixed refusal codes; credential-shape checks run after normalization on every printed field (K2, K23) |
| R10 | The ledger and journal reach Git | **Resolved here**: ignore rules for `managed.json` and the journal ship in A1, verified with `git check-ignore` in the source and an installed project (K21) |
| R11 | Orca worktrees do not get the Git-ignored toon, and pitch 10 needs server ids | **Pushed to 10**: pitch 10 resolves ids from the coordinator's toon and passes them to workers (X4) |

## No-gos (this pitch)

- ✗ Storing secret values in the toon, `managed.json`, reports or output; reading `.env`.
- ✗ Running OAuth flows; the human runs the vendor's own login.
- ✗ Removing anything without a preview and approval, or because the toon could not be read.
- ✗ Removing a server the skill does not manage (adoption must be approved first).
- ✗ A shared, tracked server list: the list is per machine (owner decision; `registry.json` is retired after migration).
- ✗ Starting MCP servers or calling their tools, beyond what `check` (09a) already does.

## Carried critique findings (from the 2026-12-07 draft)

A3 (global scope, TOML writing and `recover` failure cases), K2 (secret-shaped literal check), K5 (strict grammar for registry
values), K9 (same-name abort; mirrors from a script), K10 (ownership from recorded transactions), K14 (check against host built-ins;
Claude Code has `/mcp`), K15 (Cursor byte copy with every skill edit), S2 (journal only the managed-key boundary), X3 (relations.toon
entry), X5 (sync reviews flag vendor configs). Answered above: K5, K9, K10 (via `managed.json` and approved adoption), S2 (R3).

## Critique findings (auto-populated by /critique for big-batch + AI scopes)

Reports: `critique-reports/` (skeptic, historian, crosspitch, appetite; Orca run `run_ae3f573e894f`).

| ID | Perspective | Severity | Type | Disposition |
|----|-------------|----------|------|-------------|
| S1 / X1 / X7 | skeptic, cross-pitch | high | missed rabbit hole | Addressed: R7 |
| S2 / K16 / K17 | skeptic, historian | high | missed rabbit hole | Addressed: removal rules in Affordances |
| S3 | skeptic | medium | missed rabbit hole | Addressed: preview names shared tracked files |
| K18 | historian | high | missed knowledge | Addressed: R8 (spike) |
| K19 | historian | medium | missed pattern | Pushed to plan with R4: byte-preserving patch of the MCP span, strict round trip |
| K20 | historian | medium | missed pattern | Addressed: migrate rules |
| K21 | historian | high | missed knowledge | Addressed: R10 |
| K22 | historian | medium | missed pattern | Pushed to plan: fixed registry origin, redirect, time, byte and page bounds; offline `list` and doctor unchanged |
| K23 | historian | high | missed knowledge | Addressed: R9 |
| K24 | historian | medium | missed knowledge | Pushed to plan: mirrors and Cursor copy in the first track that adds the skill (A2) |
| X2 | cross-pitch | high | 09a defect | Addressed: fixed in A1 |
| X3 | cross-pitch | high | contract gap for 10 | Acknowledged: only Claude can report `connected`; carried to pitch 10 with 09a finding 7 |
| X4 | cross-pitch | medium | data model | Addressed: R11, pushed to 10 |
| X5 | cross-pitch | medium | contract drift | Pushed to plan: pin `registry.status` meaning and exit codes after the cutover |
| X6 | cross-pitch | medium | limits | Addressed: lower server cap under the 64 KiB config limit |
| X8 | cross-pitch | medium | sequencing | Prerequisite: commit 07 and 09a before 09b build (Orca workers start from HEAD) |
| X9, X10, X12 | cross-pitch | medium/low | sequencing, rollout, records | Plan: ship A1 before 10's build; rollout notes per track; status updated at bet |
| X11 / A1 / A2 / A3 | cross-pitch, appetite | high/medium | scope overrun | Addressed: three tracks (A1, A2, B); re-sized after the spike |

## Bet decision

- [x] **Bet** (2026-12-08): owner chose Bet → /plan. Track A1 is planned first, with the vendor CLI spike; A2 and B are planned after A1 ships. Prerequisite: 07 and 09a committed before build.

 Owner decisions recorded 2026-12-08: the list moves into `ai-workflow.toon`; deletion removes everywhere after
preview and approval; hand-added servers are adopted and become removable; one pitch covering install and connect too.
