# Cross-pitch projection: 09-mcp-registry

Pre-bet projection for pitch 09 (part A of the MCP pair). Compared against the two active pitches
in `.project/status.md` — 06-workflow-v3-rollout and 07-archify-local-library — and against
10-mcp-aware-routing (part B), read for context only. None of the four pitches has a `plan.md`,
so every set below is projected from its breadboard, not extracted from a plan. All overlaps are
projected, not actual; `cross-pitch-conflict-checker` at /audit time remains the ground truth.

## Projected file sets

- **09 (this pitch)**: new `ai-framework/scripts/mcp.mts` with a probable `mcp-vendors.mts` sibling
  and `mcp.test.mts` / `mcp-vendors.test.mts`; new `ai-framework/integrations/mcp.md`; edits to
  `ai-framework/scripts/workflow-doctor.mts` and `workflow-doctor.test.mts` (run `check`, report
  drift); new `.claude/skills/manage-mcp/SKILL.md` with mirrors `.agents/skills/manage-mcp/SKILL.md`,
  `.cursor/skills/manage-mcp/SKILL.md` and `.opencode/commands/manage-mcp.md`; a new
  `ai-framework/workflow/relations.toon` entry (not named in the pitch); a root `.gitignore` rule for
  the machine-local `.project/mcp/access.json` (not named in the pitch); and writes to four vendor
  configs — `.mcp.json` (new), `.codex/config.toml` (tracked today), `opencode.json` /
  `.opencode/opencode.json` (tracked today), `.cursor/mcp.json` (new). Runtime data:
  `.project/mcp/registry.json` (tracked) and `.project/mcp/access.json` (local).
- **07**: edits to `ai-framework/scripts/add-skill.mts` and its test (install-time `.gitignore`
  guarantee); edits to `ai-framework/scripts/workflow-doctor.mts` and `workflow-doctor.test.mts`
  (new `.gitignore (skill packages)` check); possibly root `.gitignore` / `SETUP.md` visibility
  work in the bundle.
- **06**: edits no files in this repository beyond its own pitch records. Its places are the three
  other projects' `ai-framework/`, `.project/` and root `ai-workflow.toon`, driven by the existing
  `bundle-sync.mts`, `config-migrate.mts`, `consolidation-migrate.mts` and `legacy-upgrade.mts`.
  Its gauntlet gates each project PR on doctor clean, `graphify --check` relations coverage and the
  Orca preflight. The consolidation work it carries owns `relations.toon` coverage (P1 already
  shipped); the not-yet-bet tracks P2b/P3a/P3b will add entries there when they ship.
- **10 (context)**: edits to `ai-framework/scripts/orca-dispatch.mts`, the `plan.md` scope template,
  the `/plan` and `/build` playbooks and their mirrors, and `ai-framework/integrations/orca-vendors.md`
  and `harnesses.md`. It consumes `.project/mcp/access.json` from 09 and touches no config file 09
  owns.

09 and 10 are disjoint by design: 09's no-go "Changing Orca dispatch or plan templates (part B)"
and 10's no-go "Installing or editing MCP configs (part A owns that)" split the file sets exactly,
and 10 already declares it waits for 09 to ship. 06's in-repository set is also disjoint from 09.
The contention is concentrated in pitch 07.

## Findings

| ID | Perspective | Severity | Type | Suggestion |
|----|-------------|----------|------|------------|
| X1 | cross-pitch-projector | high | projected-conflict | 07 and 09 both project edits to `ai-framework/scripts/workflow-doctor.mts` (1,227 lines) and `workflow-doctor.test.mts` (1,514 lines): 07 adds a `.gitignore (skill packages)` check, 09 adds running `mcp.mts check` and drift reporting. Serialize them — 07 is queued earlier (folder order 07 before 09) and smaller — or extract a shared check-registration table both extend, so the two builds never collide on the same script and test. |
| X2 | cross-pitch-projector | medium | projected-adjacent | 09's `check` writes timestamped, machine-local `.project/mcp/access.json`, and the root `.gitignore` has no `.project/mcp/` rule today; 07's places also include the bundle `.gitignore` and `SETUP.md`. Both pitches would append to the same root files. Appends rarely conflict semantically, but 09 should name both files in its scope and land its rule independently of 07's rather than assuming 07's `.gitignore` pass covers it. |
| X3 | cross-pitch-projector | medium | projected-adjacent | The new `/manage-mcp` skill needs an entry in `ai-framework/workflow/relations.toon` (one entry per canonical skill; `graphify --check` fails without it), which the pitch does not list. The same manifest is where 06's carried consolidation tracks will add entries and where 10 will later edit the `/plan` and `/build` entries. Budget the entry at /plan and keep it purely additive. |
| X4 | cross-pitch-projector | medium | ordering-risk | 06 gates every rollout project PR on doctor clean. If 09 ships into the release 06 pins, the three projects gain the MCP doctor check with no `.project/mcp/` data, so it must degrade to `info` or `pass` on an absent registry — never `fail` — or 06's gauntlet fails for a reason unrelated to 06 (mirror how `checkGitignore` degrades to `info` when no `.gitignore` exists). Doctor would also start running vendor CLI probes inside a gate tool; 09's /plan must confirm they cannot hang or prompt. If 06 runs first against a pre-09 release there is no interaction, and a later sync delivers MCP tooling under the same absent-registry requirement. |
| X5 | cross-pitch-projector | medium | ordering-risk | `bundle-sync.mts` treats `.opencode/opencode.json` and `.codex/config.toml` as FLAGGED_FILES — never written, always reported for manual review. After any project uses `/manage-mcp`, every sync 06 runs will flag those two files; an operator resolving the flag by reverting would silently drop managed MCP entries in three projects. 09 should state in `ai-framework/integrations/mcp.md` that vendor MCP configs are per-project instance data and never bundle-shipped, and 06's PR checklist should expect the flags. Also verify `.mcp.json` and `.cursor/mcp.json` stay outside sync's owned paths (they are outside today). |
| X6 | cross-pitch-projector | medium | projected-adjacent | `access.json` is the contract 10 routes on, but its schema exists only as prose in 09's pitch, and the rabbit holes already add states (`needs-approval`, `unsupported`, `unknown`) beyond the affordances list. Pin the fields, the state vocabulary and a version stamp in `ai-framework/integrations/mcp.md` — already a breadboard place — with a fixture test, so 10's /plan cites the contract instead of pitch text that may drift during 09's build. |
| X7 | cross-pitch-projector | low | projected-acknowledged | 09 adds `ai-framework/integrations/mcp.md` while 10 later edits `harnesses.md` and `orca-vendors.md` in the same directory: same directory, no shared file. No action beyond normal review ordering. |

## Ordering summary

The status ranking already lands 06 and 07 before 09, and 10 only after 09 ships. That order
resolves X1 naturally if 07 actually ships before 09's build starts — the risk is the two doctor
edits being built concurrently. 10's dependency on 09 is declared on both sides, so the only 09↔10
exposure is contract drift (X6). Either 06-before-09 or 09-before-06 order works provided 09
specifies the absent-registry doctor behavior now (X4) and documents the flagged-config
expectation (X5).

## Evidence

- `.claude/agents/cross-pitch-projector.md` — role process, classification and severity scheme.
- `.claude/skills/critique/SKILL.md` — findings table format.
- `.project/pitches/09-mcp-registry/pitch.md` — breadboard places, affordances, rabbit holes, no-gos.
- `.project/pitches/07-archify-local-library/pitch.md` — places: `add-skill`, `workflow-doctor`, `.gitignore` / `SETUP.md`.
- `.project/pitches/06-workflow-v3-rollout/pitch.md` and `consolidation-carry.md` — other-repo places, the doctor-clean and `graphify --check` gauntlet, consolidation-owned `relations.toon` tracks.
- `.project/pitches/10-mcp-aware-routing/pitch.md` — read for context only; its file set, the declared wait on 09, and what it consumes from `access.json`.
- `.project/status.md` — active pitches and the folder-number implementation order.
- `ai-framework/scripts/bundle-sync.mts` — `FLAGGED_FILES` includes `.opencode/opencode.json` and `.codex/config.toml`; header contract says they are "only flagged for manual review".
- `ai-framework/scripts/workflow-doctor.mts` — `checkGitignore` and the checks area both pitches would extend; 1,227 lines, test 1,514 lines by `wc -l`.
- `ai-framework/workflow/relations.toon` — one entry per canonical skill (165 lines).
- `.gitignore` — no `.project/mcp/` rule today; the skill-package rules 07 builds on are already present.
- Root, `.codex/`, `.cursor/` and `.opencode/` listings — which vendor config files exist today: `.codex/config.toml` and `.opencode/opencode.json` are tracked; `.mcp.json` and `.cursor/mcp.json` do not exist yet.
- `critique-out/09-mcp-registry/appetite-auditor.md` — sibling report whose file projection independently corroborates the doctor, `relations.toon` and `.gitignore` inclusions.
