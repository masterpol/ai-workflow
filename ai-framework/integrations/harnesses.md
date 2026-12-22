# Harness Integration Guide

The workflow has one portable core for four vendors: Claude Code reads the canonical files, OpenCode and Codex use pointer adapters, and Cursor uses byte copies. `AGENTS.md` is the shared project contract; `ai-framework/workflow/` is the canonical phase specification; `.claude/agents/` contains the canonical role prompts.

## Mandatory: project-root `ai-workflow.toon`

A project-root `ai-workflow.toon` is **mandatory**. It holds the `models` block the workflow doctor uses to validate every agent and skill against the active capability profile. The doctor emits a top-level `ai-workflow.toon (mandatory)` failure if the file is absent, refused, or missing the `models` block. Copy `ai-framework/templates/ai-workflow.example.toon` to the project root and edit the `models` block for your project. The file is git-ignored (project-local). To migrate an older `schemaVersion: 2` file, run `node ai-framework/scripts/config-migrate.mts --apply --root .`.

The example toon encodes exactly the model table below. Future bundle updates ship a new example and a new migrator default; the project's local `ai-workflow.toon` is untouched.

## Capability Profiles

Select a model available in the active harness that meets the profile. Never substitute an unavailable provider or model just to match this table.

| Profile | Work | Claude Code | OpenCode | Codex |
|---|---|---|---|---|
| `fast` | Checklist review, repository search, templated reconciliation | Haiku | `opencode-go/minimax-m3.1-flash` for non-sensitive, bounded work | `gpt-6-luna` at high effort |
| `standard` | Implementation, security, UX, test reasoning | Sonnet at medium effort | `opencode-go/minimax-m3` | `gpt-6.2-sol` at medium effort |
| `deep` | Shaping, architecture, ambiguous trade-offs | Fable at high effort | `opencode-go/kimi-k2.7-code` at xhigh effort | `gpt-6.2-astra` at high effort |

These are the `ai-workflow.toon` defaults. Under bundle routing the doctor checks each OpenCode and Codex adapter's model id, and the
reasoning effort only for deep Codex adapters; other adapters set their own effort or none. Cursor copies carry only
`profile:`, so Cursor uses whatever model its session or agent settings select.

Escalate one profile only when the returned work is demonstrably incomplete or unreliable. A harness that cannot select per-agent models should use its current model and preserve the same role separation.

## Role Profiles

| Profile | Roles |
|---|---|
| `fast` | appetite-auditor, code-reviewer, cross-pitch-conflict-checker, cross-pitch-projector, eval-runner, i18n-checker, knowledge-historian, refactor-cleaner, test-coverage-checker |
| `standard` | build-error-resolver, eval-regression-projector, security-reviewer, skeptic, ux-reviewer |
| `deep` | architect, planner |

## Claude Code

Claude Code discovers `.claude/skills/` and `.claude/agents/` directly. The canonical
agents declare their capability profile via a `profile:` frontmatter key (not a `model:`
line). Claude Code does **not** read `ai-workflow.toon`; it resolves an omitted `model:`
to the parent conversation's model (or the per-invocation `CLAUDE_CODE_SUBAGENT_MODEL`
override). The toon's `models` block is read by the workflow doctor and by future dispatchers.
Phase skills state a profile, so another harness can make an equivalent selection.

**Pass `model` on every dispatch (cost).** Because an omitted `model` becomes the session's model, a `fast` role
dispatched without one runs on whatever the session uses, a multiple of Haiku's price per token, and the cheap tier
is never used. The dispatcher (a phase skill or the coordinator) therefore sets `model` on each Agent call from the
role's profile: `fast` to `haiku`, `standard` to `sonnet`, `deep` to `fable`, matching the ids in `models.claude`.
Canonical agent files keep only `profile:`; the agent-frontmatter invariant test forbids a `model:` line in them.
Escalate one profile only when the returned work is incomplete or unreliable (see the profile table above).

## OpenCode

`.opencode/opencode.json` loads `AGENTS.md`. OpenCode discovers the phase wrappers in `.agents/skills/`; `.opencode/commands/` provides native phase commands, and `.opencode/agents/` provides native subagent definitions. Commands and adapters load the canonical playbooks and role prompts from `.claude/`.

The included OpenCode routes are explicit and all run on OpenCode Go, so a single provider
connection covers them (a route through an unconnected provider errors instead of falling back):
fast roles use `opencode-go/minimax-m3.1-flash`, standard roles use `opencode-go/minimax-m3`, and deep
roles (the `shape` command, the `architect` and `planner` agents, and the default model in
`.opencode/opencode.json`) use `opencode-go/kimi-k2.7-code`; the `plan` command runs on the standard route.
Three commands are pinned outside the profile mapping (`skillModelOverrides` in `workflow-doctor.mts`):
`workflow-doctor` and `setup-validator` run on `opencode-go/minimax-m3` because diagnostics can expose broad
project context, and `changelog` runs on `opencode-go/muse-spark-1.3-contributor`. Before assuming a model id from this doc
still resolves, check `opencode models | grep opencode-go` against your own installation — the
catalog changes over time. Connect OpenCode Go before running the workflow. The fast route is for
short, mechanical work; change the affected fast adapters to the standard route when source or
task context is confidential. If another provider is available in your OpenCode installation and
you would rather route work there, that is a local choice to make deliberately — it isn't the
bundle's default. Change `models.opencode` and the adapters together, or set `doctor.modelRouting: project`
in `ai-workflow.toon`, or the doctor fails them. Do not commit credentials or provider setup to this bundle.

## Codex

Codex reads `AGENTS.md`, discovers native skills in `.agents/skills/`, and loads native subagents from `.codex/agents/*.toml`. The included adapters use Codex model profiles. If a workspace restricts model availability, remove the `model` and `model_reasoning_effort` keys from the affected adapter; Codex then inherits the parent session's allowed model. Also set `doctor.modelRouting: project` in `ai-workflow.toon`, because under bundle routing the doctor fails an adapter without its profile's model.

`.codex/config.toml` only enables a practical concurrency cap. It does not set a provider or a global model, so it does not override a user's Codex configuration.

### Orca coordinator startup

The Codex coordinator follows the startup and Run-binding contract in `AGENTS.md`.
Always pass `--vendor codex` to `orca-run start`, then verify or create the correct bound
Orca Run before dispatch. Use `coordinator: "codex"` in dispatch input. A successful start
is readiness evidence; it does not create the Run or authenticate a worker vendor.

`.codex/hooks.json` registers one hook, `UserPromptSubmit`,
through `ai-framework/hooks/scripts/orca-start-codex-hook.mts`. The adapter recognizes a
leading `/phase` or `$phase`, passes raw arguments to the existing decision library with
the Codex vendor, adds ready/bypass context, and blocks a refused startup. Ordinary prose
and quoted command examples pass through; phases inferred from conversation still require
the explicit startup command in the entry instructions. Dispatched Orca workers follow their
worker brief and are suppressed by the decision library's terminal-membership check.

Project hooks require trust of the current hook definition. Open `/hooks` in Codex to review
changed definitions, then use a fresh session to verify activation. Do not bypass trust or
edit global settings to obtain proof. Unavailable or untrusted hooks do not excuse skipping
the instructed startup check. Hook commands force Node and require a POSIX shell, Git, and a Git checkout. Root lookup
runs before the adapter: a failed Git lookup blocks every prompt, including when Orca is off.
The adapter's off/no-probe behavior applies after root bootstrap succeeds. Windows cmd and
missing Node are not proven blocking paths.

Codex coordinator dispatch, authoritative collection and worker release have been observed
with Claude and OpenCode workers. Host startup-hook activation is a separate claim and remains
unverified until observed in a trusted fresh session. See
[the Orca contract](orca-vendors.md#codex-startup-and-coordinator-preparation).

## Caveman Mode

One instruction, carried by every canonical skill (`.claude/skills/*`), every canonical agent
(`.claude/agents/*`), and both entry files, resolved per invocation by
`ai-framework/scripts/skill-defaults.mts` (scopes: the seven phases, `utility`, `agent`). Each
vendor reaches it through the file it already loads:

| Vendor | Skills | Agents | Main session |
|---|---|---|---|
| Claude Code | canonical `.claude/skills` | canonical `.claude/agents` | `CLAUDE.md` |
| OpenCode | `.opencode/commands` load the canonical skill | `.opencode/agents` load the canonical role prompt | `AGENTS.md` |
| Codex | `.agents/skills` load the canonical skill | `.codex/agents` load the canonical role prompt | `AGENTS.md` |
| Cursor | `.cursor/skills` byte copies | `.cursor/agents` byte copies | `AGENTS.md` |

Verification status, kept honest: file coverage and mirror parity are checked mechanically for
all four vendors (`workflow-doctor.mts`, `skill-defaults.test.mts`). The `caveman=<mode>` token was
exercised end to end only in **Claude Code**; OpenCode passes command text through `$ARGUMENTS`
the same way, but Codex and Cursor invocation with an inline argument, and whether each host
honors an installed skill's wrapper, are **unverified** — do not assume parity without running
it there. A vendor that cannot dispatch nested agents applies the mode in its sequential role
pass. 

## Instance-managed Skills

External skills are installed through the `add-skill` entry point in every vendor (Claude Code
skill, Codex skill, OpenCode command, Cursor mirror). One installation writes a wrapper into each
project vendor's descriptor path in `ai-framework/integrations/skill-vendors.json`, extended or
overridden by `.project/skills/vendors.json`, and all wrappers load the same package under
`.project/skills/packages/`. Some hosts also read other vendors' skill directories (OpenCode reads `.claude/skills/` and `.agents/skills/`);
a wrapper per vendor keeps each host's own discovery path covered without relying on that.
See `ai-framework/integrations/skills.md` for the contract.

## Token Usage

Token numbers come from the pinned, offline ccusage report: `node ai-framework/scripts/token-tool.mts report`
writes `.project/metrics/tokens.toon` (by pitch and vendor). Details: `ai-framework/docs/token-consumption.md`.
Cursor is not tracked. No hook collects tokens.

Workflow capture per vendor:

- **OpenCode:** `.opencode/plugins/workflow-capture.ts` forwards workflow events to `workflow-capture.mts`.
- **Claude Code:** `.claude/settings.json` hooks call `workflow-capture.mts`.
- **Codex:** not wired. Codex token rows stay `(unattributed)` by pitch.
- **Cursor:** not wired.

Automatic workflow activity capture uses `ai-framework/hooks/scripts/workflow-capture.mts`. Claude captures session starts, prompt/Stop turns, session ends, subagent starts/stops,
and phase starts from slash-command expansion or Skill tool use; OpenCode captures V2 step starts,
ends and failures plus phase skill calls in V1/V2. It never reads prompt, response or transcript text.
OpenCode wait is `Unavailable` when no verified user-turn boundary exists; V1 completions do not imply
intervals. Codex and Cursor automatic workflow activity capture is not wired. Capture writes bounded
metadata to `.project/metrics/workflow-usage.json`.

## Sub-agent Dispatch

Any phase skill (`.claude/skills/*/SKILL.md`) or role prompt (`.claude/agents/*.md`) may spawn
its own sub-agents for independent subtasks — not only the fan-outs a skill already names
explicitly (audit's 7 reviewers, critique's 5 perspectives). This applies one level deeper too:
an agent invoked *by* a phase can itself dispatch further sub-agents for its own subtasks, when
the harness allows it.

**When to dispatch, not do it inline:**
- The subtask is genuinely independent — read-only, or writes to a disjoint file set — with a
  clear, checkable exit condition.
- It's parallelizable with other subtasks already running, or isolating it keeps the parent's
  context clean (a large or noisy exploration that would otherwise bloat the parent's context).
- Never dispatch for a single atomic step you could just do yourself — spawn overhead only pays
  off for parallelizable or context-isolatable work.

**Per-harness nested-dispatch capability:**

| Harness | Sub-agent can itself spawn further sub-agents | Notes |
|---|---|---|
| Claude Code | Not for the bundled roles | Every `.claude/agents` file declares `tools:` without the Agent tool. The main session and phase skills dispatch; a role does its subtasks sequentially. |
| OpenCode | Yes, where the installed version's subagent config supports it | Confirm with `opencode debug config`; treat as unsupported if unclear. |
| Codex | Yes | Codex does not spawn nested agents implicitly — the parent must explicitly ask it to. |
| Cursor | Case-by-case | Depends on the installed Cursor version's agent-nesting support; verify before relying on it. |

If the active harness doesn't support nested dispatch (or support is unclear), fall back to a
sequential pass with the same role prompt and the same constrained context — skip the
parallelism, never the subtask itself.

**Model selection per spawned subtask, not per phase.** Pick the capability profile the subtask
itself needs, not the profile of whatever spawned it:
- A `deep`-profile phase (e.g. `/plan`) spawning a sub-agent to do a mechanical file inventory
  should dispatch that sub-agent at `fast` — inheriting `deep` for a checklist task spends
  budget for no quality gain.
- A `fast`-profile role spawning a sub-agent to resolve an ambiguous trade-off should escalate
  that one subtask to `standard` or `deep`, not force everything else it does up to match.
This is the "escalate one profile only when the returned work is demonstrably incomplete or
unreliable" rule above, applied per subtask instead of per phase.

**Other dispatch rules:**
- Parallel writers share one worktree only through Orca dispatch; otherwise use isolated worktrees or run write scopes one at a time. The rule is owned by **Parallel subagents** in `ai-framework/workflow/phases/2-build.md`.
- Each dispatched sub-agent gets a constrained context: only the slice of work it needs, not the full parent history — this is what keeps nested/parallel dispatch worth the overhead.
- Harness commands are convenience entry points. Gates, hill updates, evidence requirements, and phase transitions are enforced by the playbooks and `AGENTS.md`, not by the command name.
