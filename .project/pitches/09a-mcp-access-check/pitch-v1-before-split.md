# Pitch: 09-mcp-registry

**Date**: 2026-12-07  •  **Appetite**: big-batch (part A of two; part B is `10-mcp-aware-routing`)
**Stack**: backend (Node `.mts` scripts), workflow docs and skills

## Problem

A project that uses MCP servers has no single record of which servers it expects, and each vendor
(Claude Code, Codex, OpenCode, Cursor) keeps its own config in its own format. A server added in one
tool is silently missing in the others, and nobody can tell which vendor can actually reach which
server until a task fails halfway through.

## Knowledge consulted

- [scripts/add-skill.mts, skill-registry.mts, skill-vendors.mts, integrations/skills.md] — the model to
  copy: one identity, inspect then review then preview then `--apply`, a registry with tracked
  ownership, one install covering every vendor, doctor integration and recovery.
- [patterns/opt-in-before-runtime-discovery] — applies: separate "declared in config", "binary present",
  "authenticated" and "reachable". The check must report each layer, never collapse them into one flag.
- [patterns/a-gate-spawns-exactly-what-it-probed] — applies to the vendor CLI probes: run only the
  resolved vendor executable with an allow-listed argument list, never free text from a registry entry.
- [issues/a-failed-stage-of-any-type-is-not-positive-proof] — applies: an unparseable vendor CLI answer
  means `unknown`, not `ok` and not `missing`.
- [issues/changing-a-shipped-template-or-skill-has-hidden-consumers] — constrains: the new skill needs
  its vendor mirrors (`.agents/`, `.cursor/`, `.opencode/commands/`) and `cursor-mirrors` must pass.
- [issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds] — constrains testing:
  keep at least one check against real vendor config files written by the vendors' own CLIs.
- [rules/security.md, AGENTS.md guardrails] — constrains: never read `.env`; MCP configs often carry
  API keys, so the registry stores environment variable names only.

## Solution sketch (breadboard, NOT wireframe)

**Places**

1. `.project/mcp/registry.json` — the project's record of managed MCP servers (Git-tracked, no secrets).
2. `ai-framework/scripts/mcp.mts` — one CLI with subcommands `find`, `inspect`, `install`, `connect`,
   `remove`, `list`, `check`, `recover`.
3. Vendor config writers (inside `mcp.mts` or a sibling `mcp-vendors.mts`): `.mcp.json` (Claude),
   `.codex/config.toml` `[mcp_servers.*]` (Codex), `opencode.json` `mcp` (OpenCode), `.cursor/mcp.json`
   (Cursor), plus the matching user-level files for `--scope global`.
4. `/manage-mcp` skill: `.claude/skills/manage-mcp/SKILL.md` and its vendor mirrors. Three actions the
   human names: **install**, **connect**, **remove** (find, list and check run inside them).
5. `ai-framework/integrations/mcp.md` — the contract (registry schema, ownership, access levels).
6. `workflow-doctor.mts` — runs `mcp.mts check` and reports drift.

**Affordances**

- `find <words>` — searches the official MCP registry (`registry.modelcontextprotocol.io`) and prints
  candidates with name, transport, package and repository. Read-only.
- `inspect <id>` — shows the exact launch command or URL, required environment variable names and
  the source the human is about to trust. No writes.
- `install <id> --scope project|global [--env NAME ...]` — previews the change in every vendor
  config; `--apply` writes it and records ownership (which keys in which file we wrote).
- `connect <id> [--vendor V]` — for each vendor that has the server but cannot reach it, prints the
  exact fix (the vendor's own login command, the trust/approval step, the missing environment
  variable name) and, after the human acts, reruns that vendor's probe. Writes nothing to configs
  except re-adding a managed entry that drifted (previewed, `--apply`).
- `remove`, `list`, `recover` — same preview then `--apply` lifecycle as `add-skill`; `remove` takes
  the server out of every vendor config we own it in.
- `check [--json]` — per server, per vendor: `declared` (config has it), `probe` (vendor CLI reports
  connected / failed / needs-auth / unknown), and `managed` or `unmanaged` (hand-added servers are
  reported, never touched). Writes the result to `.project/mcp/access.json` with a timestamp, the
  input part B will route on.

**Connections**

Human asks for an MCP → `/manage-mcp install` runs `find` → human picks → `inspect` → skill summarizes the source
and its secrets needs → human chooses scope → `install` preview → Approve → `--apply` → `check` →
skill reports which vendors can reach the server. Vendors that cannot → `/manage-mcp connect` walks the
human through each fix (for example "run `codex mcp login notion`" or "approve the project server in
Claude Code") and re-probes until every vendor is `connected` or the human stops. `/manage-mcp remove`
previews and removes the server from every vendor and the registry.

## Rabbit holes

**Resolved here** (with answer):
- Secrets in MCP config → registry and vendor configs written by us hold environment variable
  references only (`${NOTION_TOKEN}` or the vendor's equivalent). An install that is given a literal
  value that looks like a secret refuses. `.env` is never read.
- Hand-added servers → reported as `unmanaged` by `check`; `install` refuses to overwrite a key it does
  not own unless the human adopts it explicitly (`--adopt`).
- Depth of validation → config presence plus each vendor's own CLI status (decided with the user,
  2026-12-07). Our scripts never start a third-party server themselves.
- Find source → the official MCP registry only. Results are untrusted data, shown for human review,
  like skills.sh for `add-skill`.

**Pushed to /plan as risk** (with named owner):
- Vendor CLI probe commands and output formats (`claude mcp list`, `codex mcp list`,
  `opencode mcp list`, `cursor-agent mcp list`): confirm each exists in the installed versions, that it
  does not prompt, and what it prints for failed and needs-auth. Spike: capture the real output of each
  before designing the parser. Missing CLI → `probe: unknown`, never a failure of the whole check.
- Writing `.codex/config.toml` without a TOML library: edit only tables we own, between markers,
  and keep every other byte. Spike against the existing file in this repository.
- Per-vendor transport support (stdio, streamable HTTP, SSE) and how each spells headers and env:
  a server a vendor cannot express is recorded as `unsupported` for that vendor, not silently dropped.
- Project trust prompts: Claude Code asks before using project `.mcp.json` servers and Codex reads
  project config only for trusted projects. `check` must show these as `needs-approval` with the fix.

**Pushed to no-go** (deferred):
- Routing tasks by MCP access → part B, `10-mcp-aware-routing`.
- OAuth login flows run by our scripts → the human runs the vendor's own login command.

## No-gos (this pitch)

- ✗ Starting MCP servers or calling their tools from our scripts.
- ✗ Storing or reading secret values; reading `.env`.
- ✗ Any registry other than the official MCP registry for `find`.
- ✗ Changing Orca dispatch or plan templates (part B).
- ✗ Rewriting or deleting servers the registry does not own.

## Critique findings (auto-populated by /critique for big-batch + AI scopes)

Run 2026-12-07 through Orca Run `run_9149d8412414`: knowledge-historian (OpenCode), skeptic (Codex),
appetite-auditor (Claude), cross-pitch-projector (OpenCode). Full reports with evidence:
`critique-reports/*.md`.

| ID | Perspective | Severity | Type | Suggestion |
|----|-------------|----------|------|------------|
| A1 | appetite-auditor | high | scope-overrun | About 3,400 LOC projected (cap 1,500), about 1,900 without tests. Split: 09a read-only access check (about 12 files, 1,400 LOC, enough for part B), 09b `/manage-mcp` lifecycle later. |
| A2 | appetite-auditor | medium | scope-overrun | About 19 files projected (cap 15); unlisted: shipped-files list, relations entry, doctor test, `.gitignore`, docs, version files. |
| A3 | appetite-auditor | medium | underestimated-surface | Global scope, TOML writing and `recover` each add their own failure cases; defer global scope and `find` first if not split. |
| A4 | appetite-auditor | low | unlisted-file | Decide that `access.json` (machine-local, timestamped) is Git-ignored; count the `.gitignore` change. |
| K1 | knowledge-historian | high | missed-pattern | Doctor stays offline (`a-doctor-check-stays-offline-and-the-live-check-is-its-own-command`): doctor reads `access.json` and its age, never runs live probes. |
| K2 | knowledge-historian | high | missed-issue | Secret-shaped literal check must handle joined and long names, NFKC first, test every segment (`a-word-boundary-credential-check-misses-joined-and-long-names`). |
| K3 | knowledge-historian | high | missed-issue | Hand-added servers may hold literal tokens: never copy their args or env into `access.json`, `list` or `check` output; name only (`history-projections-can-leak-hidden-values`). |
| K4 | knowledge-historian | high | missed-rule | `security.md` section 9: guarded reader, refused is not missing, atomic write with re-inspection at publish (vendor CLIs write the same files). |
| K5 | knowledge-historian | high | missed-pattern | Public-registry data is untrusted: strict grammar for name, package, command, URL and env names; emit from parsed values so nothing injects TOML or JSON keys (`parse-untrusted-values-and-re-emit-them`). |
| S1 | skeptic | high | missed-rabbit-hole | A vendor status command can start background work after it returns (OpenCode loads project plugins). Probe side-effect acceptance test per vendor in a temp home; live probes only on explicit `check`. |
| X1 | cross-pitch-projector | high | projected-conflict | 07 and 09 both edit `workflow-doctor.mts` and its test; build 09 only after 07 ships, or share a check-registration table. |
| S2 | skeptic | medium | missed-rabbit-hole | A whole-file recovery journal would copy secrets from unrelated entries; recover at the managed-key boundary only, refuse if recovery needs a secret value. |
| S3 | skeptic | medium | missed-rabbit-hole | User-level configs are shared by every worktree and differ per user: lock at the resolved destination; each probe result names the scope and definition it describes. |
| K6 | knowledge-historian | medium | missed-issue | Probe children: resolve vendor executables on absolute PATH entries only; test forged `./claude` in the project root, relative and empty PATH entries. |
| K7 | knowledge-historian | medium | missed-issue | Record each vendor CLI's cwd, PWD and stdin rules before writing the parser; quick exits map to `unknown`. |
| K8 | knowledge-historian | medium | missed-pattern | Capture one real probe output per vendor early in /plan and build fixtures from it (`capture-the-real-receipt-before-designing-recovery`). |
| K9 | knowledge-historian | medium | missed-decision | Cite `workflow-tooling-pitches-share-standing-no-gos-and-design-answers`: ambiguous same-name `find` results abort until chosen; mirrors made by a testable script. |
| K10 | knowledge-historian | medium | missed-pattern | Derive managed, unmanaged and adopted positively from recorded transactions, one test per state, so `remove` cannot delete what it does not own. |
| K11 | knowledge-historian | medium | missed-pattern | Never interpolate untrusted text into errors; quote, strip and cap registry descriptions and vendor CLI output (also a prompt-injection path). |
| K12 | knowledge-historian | medium | missed-rule | Apply the machine-data-format TOON test to `registry` and `access`; a corrupt registry is refused, never recreated. |
| X2 | cross-pitch-projector | medium | projected-adjacent | Name `.gitignore` in scope and land the `.project/mcp/` rule independently of 07. |
| X3 | cross-pitch-projector | medium | projected-adjacent | Budget the `relations.toon` entry for the new skill; keep it additive. |
| X4 | cross-pitch-projector | medium | ordering-risk | With no `.project/mcp/` data the doctor reports `info` or `pass`, never `fail`, so 06's doctor-clean gate is not broken. |
| X5 | cross-pitch-projector | medium | ordering-risk | `bundle-sync` flags `.codex/config.toml` and `.opencode/opencode.json`; document vendor MCP configs as project instance data so a sync review does not revert managed entries. |
| X6 | cross-pitch-projector | medium | projected-adjacent | Pin the `access.json` schema, state vocabulary and version in `integrations/mcp.md` with a fixture test, so part B cites the contract. |
| K13 | knowledge-historian | low | missed-pattern | Allow-list server names at record time and re-check at render. |
| K14 | knowledge-historian | low | missed-issue | Check `/manage-mcp` against each host's built-in commands (Claude Code has `/mcp`). |
| K15 | knowledge-historian | low | missed-rule | Every later edit of the skill ships its Cursor byte copy in the same commit. |
| X7 | cross-pitch-projector | low | projected-acknowledged | `integrations/` shared with part B, no shared file; no action. |

## Bet decision

☐ **Bet** (→ /plan)  
☐ Re-shape — named gap: {…}  
☐ Pass — moved to `.project/pitches/_parked/09-mcp-registry/`; reason: {…}
