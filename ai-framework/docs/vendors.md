# One source, every vendor

← [Back to README](../../README.md)

> **Caveman mode** rides the same architecture: one instruction, carried by every canonical skill
> and agent (and both entry files), resolved per invocation by `skill-defaults.mts`. Vendor mirrors
> point at the canonical files or are byte copies — see
> [`ai-framework/integrations/skill-defaults.md`](../integrations/skill-defaults.md).

Every skill, agent, and command is written **once**, canonically, and every vendor consumes
that same source — no vendor maintains its own copy of the logic:

- **Skills** — canonical at `.claude/skills/<name>/SKILL.md`. Mirrored as
  `.opencode/commands/<name>.md` (OpenCode) and `.agents/skills/<name>/SKILL.md` (Codex), and as
  `.cursor/skills/<name>/` (Cursor). Every skill has all three mirrors —
  not just the 7 pipeline phases (`workflow-doctor.mts` enforces this, so no count is kept here).
- **Agents** — canonical at `.claude/agents/<name>.md`. Mirrored as `.opencode/agents/<name>.md`
  and `.codex/agents/<name>.toml`, and as `.cursor/agents/<name>.md`.
- **Two mirror mechanisms, never a fork.**
  - *OpenCode and Codex mirrors are pointers.* Their content is "load the canonical file and follow it exactly", plus
    host-native settings: a `model:`/frontmatter line picked from the profile the canonical file declares, and host
    permissions (for example a reviewer's `edit: deny` or `sandbox_mode = "read-only"`). Any other logic in a pointer
    is drift — delete it and point back at the canonical file.
  - *Cursor mirrors are committed byte copies.* Cursor reads the same format as Claude Code, so `.cursor/skills/` and
    `.cursor/agents/` hold exact copies of the canonical files. A difference from the canonical file is drift unless it
    is a deliberate local customization.
- **Refreshing Cursor copies.** `node ai-framework/scripts/skill-vendors.mts cursor-mirrors` lists `created`
  (missing) and `differs` (stale) copies; `--apply` writes only the missing ones and never overwrites a differing
  file. After you change a canonical file, review each `differs` entry and, when it is not a deliberate customization,
  copy the canonical file over it (`cp .claude/<path> .cursor/<path>`). The doctor and the skill-defaults tests fail on
  a stale copy, so the refresh belongs in the same change as the canonical edit.
- **The profile is declared once, in the canonical file** — a skill's
  `> **Recommended capability profile:** `fast`/`standard`/`deep`` banner, or an agent's
  `profile:` frontmatter key (`fast` / `standard` / `deep`). The actual model id for each
  profile lives in the project-root `ai-workflow.toon` `models.<vendor>.<profile>.model` entry
  (see `ai-framework/integrations/harnesses.md`). The mirrors' `model:` lines and
  `workflow-doctor.mts`'s checks both derive from that single toon block.

**This is enforced, not just documented.** `workflow-doctor.mts` doesn't check a fixed list —
it discovers every directory under `.claude/skills/` and every file under `.claude/agents/` at
run time, derives each one's expected profile from its own canonical content, and fails if a
pointer mirror is missing, doesn't load the canonical file, or doesn't carry the model that profile
implies; setup-validator warns when a Cursor copy differs from its canonical file. Add a new skill or agent with a declared profile and working mirrors, and the doctor
validates it automatically on the next run — nothing to register by hand. Run it after adding or
changing any skill or agent to confirm all four vendors would actually work.

## MCP servers: which vendor can reach what

Each vendor keeps its own MCP configuration, so a server can work for one vendor and be missing for another. A project lists the
servers it expects under `integrations.mcp` in `ai-workflow.toon` (Git-ignored, per machine; names only);
`mcp.mts migrate` moves a legacy `.project/mcp/registry.json` there. `node ai-framework/scripts/mcp.mts list` shows, offline,
which vendor configs declare each server. `node ai-framework/scripts/mcp.mts check` asks each installed vendor CLI for its own
status and saves one state per server and vendor (`connected`, `needs-auth`, `failed`, `unknown`, …) in `.project/mcp/access.json`
(Git-ignored, machine-local). The doctor's `MCP access` check reads only the toon and `access.json`: it warns when results are missing, older
than 7 days or miss a server, and never runs a vendor command. Contract and per-vendor probe rules: `integrations/mcp.md`.

Today only Claude Code can report `connected`: Codex reports stored credentials, not a live connection, so its rows stay
`unknown`, and so do OpenCode's and Cursor's.

The toon list is also the control for changing vendor configs. Each write below previews first and applies only with the
preview's `--plan <digest>`:

- `mcp.mts sync` adopts servers added by hand into the toon. It removes the entries the workflow owns whose line was deleted,
  through the Claude and Codex CLIs or a guarded JSON edit for OpenCode and Cursor, and rereads each config to confirm. The
  ownership ledger `.project/mcp/managed.json` keeps only fingerprints and is Git-ignored. An interrupted removal is settled by
  `mcp.mts recover`.
- `mcp.mts find`, `inspect` and `install` read the official MCP registry and add a pinned npm, PyPI or remote server to the toon
  and every listed vendor. Secrets are written only as environment variable references.
- `mcp.mts connect <id>` probes one server and prints, per vendor, the fix and the names of unset variables its entry
  references. It never runs a login.

`/manage-mcp` walks all of these with your approval before every write. Orca uses the same access data to route a plan scope
that declares `needs: mcp:<id>` (see `integrations/orca-vendors.md`, "MCP routing").

---

See also: [versioning-and-sync](versioning-and-sync.md) · [pipeline](pipeline.md) · [extending](extending.md)
