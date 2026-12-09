# Appetite audit: 09-mcp-registry

Declared appetite: big-batch. Caps: 15 files and 1500 LOC.

Projection: about 19 files (range 18 to 23) and about 3,400 added lines including tests and mirrors.
The file count is about 1.3 times the cap and the line count about 2.3 times the cap. This is an
appetite mismatch. These are estimates from the breadboard and from the size of comparable files,
not measurements of any implementation.

## Findings

| ID | Perspective | Severity | Type | Suggestion |
|----|-------------|----------|------|------------|
| A1 | appetite-auditor | high | scope-overrun | Projected about 3,400 LOC for big-batch (cap 1500), about 2.3 times the cap. The non-test part alone (about 1,900 lines) is also over. The breadboard holds eight subcommands, four vendor config formats at two scopes, a network search client, CLI output parsers, an ownership and recovery lifecycle, a new skill and doctor wiring. Split before betting (see Suggested cut). |
| A2 | appetite-auditor | medium | scope-overrun | Projected about 19 files for big-batch (cap 15), about 1.3 times the cap. The breadboard names the main surfaces but not the shipped-file manifest, doctor tests, relations entry, existing docs, `.gitignore` or version files. A separate registry module or fixture files would take the count to about 23 (over 1.4 times). |
| A3 | appetite-auditor | medium | underestimated-surface | `--scope global`, the `config.toml` editor without a TOML library, and `recover` each add their own failure and test cases. If the pitch is not split, move global scope and `find` to no-gos first. These cuts reduce lines much more than files and would not by themselves bring the pitch under 1500 LOC. |
| A4 | appetite-auditor | low | unlisted-file | `.project/mcp/access.json` holds timestamped, machine-specific probe results, but the breadboard only says `registry.json` is Git-tracked. Decide whether `access.json` is ignored, and count the `.gitignore` change. |

## File projection

| # | File | Change | Estimated added LOC |
|---|------|--------|---------------------|
| 1 | `ai-framework/scripts/mcp.mts` | new (CLI, find, inspect, lifecycle, ownership) | 700 |
| 2 | `ai-framework/scripts/mcp-vendors.mts` | new (four writers, probes) | 550 |
| 3 | `ai-framework/scripts/mcp.test.mts` | new | 850 |
| 4 | `ai-framework/scripts/mcp-vendors.test.mts` | new | 650 |
| 5 | `.claude/skills/manage-mcp/SKILL.md` | new | 100 |
| 6 | `.cursor/skills/manage-mcp/SKILL.md` | new (byte copy of 5) | 100 |
| 7 | `.agents/skills/manage-mcp/SKILL.md` | new mirror | 10 |
| 8 | `.opencode/commands/manage-mcp.md` | new mirror | 6 |
| 9 | `ai-framework/integrations/mcp.md` | new contract | 200 |
| 10 | `ai-framework/scripts/workflow-doctor.mts` | run `check`, report drift | 70 |
| 11 | `ai-framework/scripts/workflow-doctor.test.mts` | doctor cases | 120 |
| 12 | `ai-framework/workflow/relations.toon` | new skill entry | 4 |
| 13 | `ai-framework/templates/shipped-files.txt` | list the new shipped files | 8 |
| 14 | `ai-framework/integrations/harnesses.md` | per-vendor MCP entry point | 15 |
| 15 | `ai-framework/docs/what-you-get.md` | user-facing mention | 8 |
| 16 | `.gitignore` | local MCP data | 4 |
| 17 | `CHANGELOG.md` | version entry | 12 |
| 18 | `VERSION` | bump | 1 |
| 19 | `SETUP.md` or `ai-framework/docs/workflow-doctor.md` | install and doctor notes | 10 |

Total: about 3,420 lines, of which about 1,620 are tests (rows 3, 4 and 11). Both docs in row 19 may
need edits, and a third script (a registry module, as `add-skill` has) with its test would add two
more files. `.project/mcp/registry.json` and `access.json` are written at run time and are not
counted.

The role prompt does not say whether the LOC cap counts tests, so both figures are given. The
conclusion is the same either way.

## Suggested cut

Split part A into two pitches, in this order.

1. **Access check (ship first).** A hand-edited `registry.json`, `check` and `list`, read-only vendor
   config readers and CLI probes, `access.json`, the contract doc and doctor wiring. No config
   writers, no new skill and therefore no mirrors or relations entry. Projected about 12 files and
   about 1,400 LOC including tests: within both caps but close to the LOC cap. Part B
   (`10-mcp-aware-routing`) consumes only `access.json` and the fix text from `check`, so it can
   depend on this pitch alone. The vendor CLI output spike belongs here.
2. **Managed lifecycle (later).** `install`, `remove`, `recover`, `inspect`, `connect` and the
   `/manage-mcp` skill with its mirrors. Defer `--scope global` and `find`. This part may still
   exceed 1500 LOC once the four writers and their tests are counted (rough estimate 2,000), so
   re-size it when shaping it; a further option is to ship `install` and `remove` for JSON-config
   vendors first and add Codex TOML writing afterwards.

## Evidence

- `.claude/agents/appetite-auditor.md`: caps, estimation rules and severity bands.
- `.claude/skills/critique/SKILL.md`: findings table format.
- `.project/pitches/09-mcp-registry/pitch.md`: appetite, breadboard, rabbit holes and no-gos.
- `.project/pitches/10-mcp-aware-routing/pitch.md`: read for context only (what part B consumes).
- Comparable sizes by `wc -l`: `add-skill.mts`, `skill-registry.mts`, `skill-vendors.mts` and
  `skill-source.mts` total 934 lines, with 1,416 lines of tests; `integrations/skills.md` is 208
  lines; `.claude/skills/add-skill/SKILL.md` is 90 lines.
- `.agents/skills/add-skill/SKILL.md`, `.opencode/commands/add-skill.md`: mirror shape.
- `ai-framework/templates/shipped-files.txt`: lists each skill mirror, script and test individually.
- `ai-framework/workflow/relations.toon`: one entry per canonical skill.
- `ai-framework/scripts/workflow-doctor.mts`: skill profile and mirror checks.
- `ai-framework/docs/what-you-get.md`, `ai-framework/integrations/harnesses.md`, `SETUP.md`: places
  that mention `add-skill` today.
- `.claude/skills/changelog/SKILL.md`, `.gitignore`: version files and local-data handling.
- `.project/runs/`: listed and searched in four related records for size figures; they gave no usable
  per-pitch file or LOC totals, so the estimate rests on current file sizes instead.
