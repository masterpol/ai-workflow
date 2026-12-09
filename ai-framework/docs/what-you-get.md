# What you get

← [Back to README](../../README.md)

```
ai-framework/      Portable core — rules/ workflow/ templates/ integrations/ scripts/ hooks/
.claude/           Claude Code role prompts, skills, and hooks (canonical — see below)
.opencode/         OpenCode commands and native role adapters (thin mirrors)
.codex/            Codex configuration and native role adapters (thin mirrors)
.agents/           Codex-native phase skills (thin mirrors)
AGENTS.md          Cross-tool entry point (OpenCode/Codex/Cursor auto-read this)
CLAUDE.md          Claude Code entry point — self-triggers setup on first load
SETUP.md           The AI-followable install guide (start here)
```

`.cursor/{agents,skills}/` aren't shipped in the bundle — `SETUP.md` generates them at install
time as mirrors of `.claude/agents/` and `.claude/skills/`, since Cursor uses the same format
(`node ai-framework/scripts/skill-vendors.mts cursor-mirrors --apply` creates missing ones).

External skills (for example from skills.sh) are added with `/add-skill`, which installs one
verified skill for every vendor in the project with an explicit scope and workflow phases. A project install also adds the
`.gitignore` rules that keep the package and its wrapper folders out of Git. See `ai-framework/integrations/skills.md`.

MCP servers are managed with `/manage-mcp`: the server list in `ai-workflow.toon` is the control for every vendor. It adopts
hand-added servers, removes the ones whose line was deleted, installs servers from the official MCP registry and helps connect
them, with a preview and approval before every write. A plan scope can declare `needs: mcp:<id>`, and Orca then routes it
only to a vendor with proven access. See `ai-framework/integrations/mcp.md`.

To see what the workflow's own folders take up, run `node ai-framework/scripts/workspace-report.mts` (add `--json`, `--local` or `--root <dir>`). It
reports files and bytes on disk and tracked in Git per area, with the next step for each. It only reads: it opens no file, changes nothing and
suggests no deletion. A figure it cannot measure shows as `unknown` or `incomplete`.

Add `--local` to see the largest entries in `graphify-out`, `graphify-out/cache`, `.project/evals/runs`,
`.project/metrics` and `.project/skills/packages`, plus a single entry for `.opencode/node_modules`.
Each row shows the entry type, file count, bytes, measurement status, newest file modification time and a note.
Each folder shows up to 20 entries and summarizes the rest. Add `--json` to get the same detail in a `local` array.
Notes come from folder names and metadata, not file contents. Git tracking can override a note.
A note is not a recommendation to delete anything, and no note says an entry can be made again. The report deletes
nothing. A listed folder the walk could not reach (a linked or unreadable path, or the entry limit) shows as
`incomplete` with nothing counted; it may or may not exist.

---

See also: [vendors](vendors.md) · [pipeline](pipeline.md)
