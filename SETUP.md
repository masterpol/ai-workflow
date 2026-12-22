# SETUP — Portable AI Development Workflow

> **You are an AI assistant** (Claude Code, OpenCode, Codex, Cursor, or similar). A human placed
> this bundle in their project. Read this whole file first, then
> execute the steps in order. Every step that writes files ends with a confirmation gate —
> **show the human what you plan to do and wait for approval before writing.**

This bundle installs a ShapeUp-style, 5-phase AI development workflow with specialized
subagents, coding rules, a knowledge graph, and cost-aware model routing. It provisions the
same workflow for Claude Code, OpenCode, Codex, and Cursor so the target project can be opened
with any supported harness after setup.

---

## What's in this bundle

```
ai-workflow-portable/
├── SETUP.md                     ← you are here
├── README.md                    ← human-facing orientation (index into ai-framework/docs/)
├── AGENTS.md                    ← cross-tool workflow index (copied to project root)
├── ai-framework/                ← PORTABLE core (stack-agnostic)
│   ├── rules/                   ← stack-agnostic coding/security/architecture rules
│   ├── workflow/                ← pipeline overview + 6 phase specs
│   ├── hooks/                   ← lifecycle hooks + verification and consumption scripts
│   ├── templates/project/       ← scaffold for the per-project .project/ dir
│   ├── integrations/            ← model profiles + harness guidance
│   └── docs/                    ← human-facing topic docs linked from README.md
├── .claude/                     ← Claude Code role prompts, skills, and hooks
├── .opencode/                   ← OpenCode commands + native role adapters
├── .codex/                      ← Codex configuration + native role adapters
├── .agents/                     ← Codex-native phase skills
└── .cursor/                     ← Cursor role and skill copies (shipped; regenerated from .claude/)
```

Nothing here is project-specific. Secrets, local settings, and prior project data are
intentionally **excluded** from the release archive (`.gitattributes` marks `.project/`, `graphify-out/` and
`critique-out/` as `export-ignore`). A git clone of the bundle repository still has them: if `.project/` came
from the bundle and not from this project, export the bundle with `git archive HEAD | tar x -C <folder>` and install from that. The per-project layer (`.project/` and `AGENTS.md` project specifics)
is generated in Steps 3–4.

---

## Step 0 — Orient

Before touching anything:

1. Confirm the current working directory is the **root of the target project** (where
   `package.json` / `pyproject.toml` / `go.mod` / `.git` lives).
2. Identify **which tool you are** so you can perform the final verification in Step 7. Setup
   still installs every supported harness:
    - Claude Code → uses `.claude/` and requires the `CLAUDE.md` mirror (auto-loaded every session).
    - OpenCode → uses `.opencode/` and reads `AGENTS.md`.
    - Codex → uses `.codex/`, `.agents/skills/`, and `AGENTS.md`.
    - Cursor → uses `.cursor/` + reads `AGENTS.md`.
3. Read `ai-framework/workflow/overview.md` from the same folder as this `SETUP.md`.

Workflow scripts run directly as TypeScript ES modules. Use Node 22.18 or later for the
`node ...mts` commands below; Node 22.12–22.17 needs
`--experimental-strip-types --disable-warning=ExperimentalWarning` before each entry path.
Bun can execute the same files directly. See [runtime details](ai-framework/scripts/runtime/README.md)
for runner selection.

### Check project state on first-time setup

First apply the kickoff recovery check in Step 0 of `.claude/skills/setup/SKILL.md` beside this
`SETUP.md`, before any setup question or re-run menu. Carry the selected route to Step 4.
Run the detector once if neither a definition nor any context document exists.
For an ordinary re-run, skip the detector and use the setup skill's re-run menu when context exists.
Honor the selected files and choices through Steps 4–5. Repeat only unfinished installation and scaffold work.

- **Folder-in-project.** From the project root, before Step 1 copies any files, run:

  ```sh
  node "ai-workflow-portable/ai-framework/scripts/project-state.mts" --root . --json
  ```

  If the source folder has another name or path, use that path throughout setup and keep it quoted
  as one argument. If the path holds a quote, a backslash, `$` or a backtick, do not put it in a
  command: treat the result as `unclear`. The check skips
  the running source folder when it is a direct child of the project root. A deeper source folder
  is scanned, so expect `unclear`.
- **Copy-to-root.** The framework files are already in place. From the project root, run this
  before Steps 2–5 write anything:

  ```sh
  node ai-framework/scripts/project-state.mts --json
  ```

  Expect `unclear` because the scan sees the bundle's root files, such as `README.md` and `VERSION`.

Follow the `state` routing in Step 0 of `.claude/skills/setup/SKILL.md` beside this `SETUP.md`.
`empty` selects `/project-kickoff` at Step 4. For `unclear`, ask the person to choose New project or
Existing project. New project selects the same `/project-kickoff` interview. Existing project
continues ordinary setup. For `resume`, say resume is unavailable and preserve the draft,
following the setup skill's routing. Record any choice note during approved writes.

---

## Step 1 — Place the framework files

On the copy-to-root route, continue to Step 2. On the folder-in-project route, place the files below.

Copy the portable core and **all** harness adapters to the project root. Do not copy generated
dependency directories such as `.opencode/node_modules/`; install dependencies separately only
if a harness requires them.

- `ai-workflow-portable/ai-framework/` → `<root>/ai-framework/`
- `ai-workflow-portable/.claude/` → `<root>/.claude/`  *(merge if `.claude/` already exists — never overwrite an existing `settings.local.json`)*
- `ai-workflow-portable/AGENTS.md` → `<root>/AGENTS.md`  *(see Step 2 for tool nuances)*
- `ai-workflow-portable/CLAUDE.md` → `<root>/CLAUDE.md`  *(the self-triggering bootstrap — see below)*
- `ai-workflow-portable/.opencode/{opencode.json,commands/,agents/,plugins/}` → `<root>/.opencode/`
- `ai-workflow-portable/.codex/` → `<root>/.codex/` and `ai-workflow-portable/.agents/` → `<root>/.agents/`
- `.claude/agents/*.md` → `<root>/.cursor/agents/` and `.claude/skills/*/` → `<root>/.cursor/skills/`
  *(Cursor uses the same agent and skill format; after copying the rest, run
  `node ai-framework/scripts/skill-vendors.mts cursor-mirrors` to preview and add `--apply` to
  create the missing mirrors. It is safe to rerun and never overwrites an existing mirror.)*

On the copy-to-root route, the root entry file starts setup when `.project/` is missing.
Claude Code reads `CLAUDE.md`. OpenCode, Codex and Cursor read `AGENTS.md`.
Place both entry files and all harness adapters so the project can use any supported tool.

If the project already has `.claude/`, `.opencode/`, `.codex/`, `.agents/`, or `.cursor/`,
**merge** rather than replace: keep the human's existing files, add the files from this bundle
that do not exist yet, and list any name collisions for the human to resolve. For existing
`AGENTS.md`, `.opencode/opencode.json`, and `.codex/config.toml`, show a diff and merge only the
bundle settings that are absent. Never overwrite `settings.local.json` or a harness's existing
provider, model, or credential settings.

**If the project already has a `CLAUDE.md`** that predates this bundle (a human-authored one,
unrelated to this workflow): do not overwrite it. Instead show a diff and propose appending an
`## AI Workflow (ai-workflow-portable)` section — the same first-run/normal-session content
from the bundle's `CLAUDE.md` — so the human's existing instructions are preserved and this
workflow's bootstrap still fires. Only replace the whole file if the human explicitly approves.

**Gate:** list every path you will create/merge, then wait for approval.

---

## Step 2 — Wire all harnesses

Complete every section below. The target project will then carry the native integration for each
supported harness; the person using the project only needs to open it with their preferred tool.

### 2a — Claude Code
Nothing extra to convert — Claude Code auto-discovers `.claude/agents/` and `.claude/skills/`.
- Verify skills appear as `/shape`, `/plan`, `/build`, `/audit`, `/ship-pitch`, `/cooldown`.
- (Optional) Wire the post-edit hook — see **Step 6**.
- `AGENTS.md` is the shared project entry point. Claude Code reads `CLAUDE.md`, so Step 4 generates that
  required mirror (or keeps a valid `@AGENTS.md` import).

### 2b — OpenCode

OpenCode reads `AGENTS.md`, `.opencode/commands/`, and `.opencode/agents/` natively.

- Keep `.opencode/opencode.json`; OpenCode discovers the native phase wrappers in `.agents/skills/`.
- `.opencode/plugins/workflow-capture.ts` forwards OpenCode workflow events to the capture hook.
- The included commands and agents pin OpenCode Go models by `fast` / `standard` / `deep` profile; connect
  OpenCode Go first. To route elsewhere, see the OpenCode section of `ai-framework/integrations/harnesses.md`.
- Quit and restart OpenCode after changing its config, commands, agents, or skills.

### 2c — Codex

Codex reads `AGENTS.md`, native skills in `.agents/skills/`, and native subagents in
`.codex/agents/*.toml`.

- Keep `.codex/config.toml`; it sets only a practical concurrency cap and does not override the
  user's provider or global model.
- The included role adapters use Codex models by profile. If a workspace restricts a model, remove
  `model` and `model_reasoning_effort` from that adapter so it inherits the allowed parent model, and set
  `doctor.modelRouting: project` in `ai-workflow.toon`; the doctor otherwise fails the adapter.
- Ask Codex to spawn the named independent role agents, wait for results, then synthesize them.
- Review and trust `.codex/hooks.json` through `/hooks`. Its one hook is the Orca startup check on
  `UserPromptSubmit`; no Codex hook records activity or tokens.

### 2d — Cursor
Cursor reads `AGENTS.md` at the project root as its primary instruction file, and (since
Cursor 2.4) auto-discovers `.cursor/agents/` and `.cursor/skills/`.
- Step 1 already mirrors the Claude agent and skill files into `.cursor/`; no conversion is
  needed. Invoke them with `/agent-name` and `/skill-name`.
- (Optional) Convert the most-used rules into `.cursor/rules/*.mdc` for auto-attachment —
  wrap each rule body with frontmatter `--- \n description: ... \n globs: ... \n alwaysApply: false \n ---`.
  This is optional; rules also work when referenced on demand from `ai-framework/rules/`.
- Cursor uses a **different hook schema** than Claude Code — skip Step 6 or adapt event
  names (`PostToolUse` → `afterFileEdit`, etc.) into `.cursor/hooks/hooks.json`.

### 2e — Other CLI agents
`AGENTS.md` at the project root is the contract — it indexes the pipeline, the agents, and the
rules so the model can follow them.
- Ensure `AGENTS.md` is at the project root (Step 1).
- The subagents in `.claude/agents/` become **role prompts**: when the pipeline calls for
  e.g. `security-reviewer`, open that file and adopt it as a system/role instruction for a
  focused pass. There's no automatic dispatch — you drive it by reading the relevant file.
- Skills in `.claude/skills/*/SKILL.md` are **playbooks**: read the matching `SKILL.md` when
  the human types (or you reach) that phase, and follow it.
- Select an available model using the capability profiles in `ai-framework/integrations/harnesses.md`.

---

## Step 3 — Scaffold the per-project data directory

Create `.project/` from `ai-framework/templates/project/`. Structure to create:

```
.project/
├── analysis/           ← investigations and spike evidence
├── context/            ← product.md, architecture.md, stack.md   (filled in Step 4)
├── rules/              ← stack-specific rule companions, generated in Step 4/5 (only the ones your stack needs)
├── knowledge/          ← decisions/ patterns/ entities/ issues/ meta/ + templates/
├── design/             ← decisions/ plans/ wireframes/
├── requirements/       ← features/ bugs/
├── pitches/            ← _templates/ (hill, pitch, plan) + _followups.md + _parked/ + _archive/
├── evals/              ← datasets/ (tracked golden cases) + runs/ + .cache/ (ignored local eval data)
├── records/            ← shipped/ (one links-only outcome record per compacted pitch, from _template.md)
├── runs/               ← session + phase history
├── reports/            ← generated report pages (ignored, except README.md)
├── done-work.md        ← compact index of shipped work
└── status.md           ← ≤100-line index (from template)
```

Steps:
1. Copy missing scaffold files from `ai-framework/templates/project/` into `.project/`. Preserve existing files.
2. **Merge the bundle's root `.gitignore` rules into the project root `.gitignore`.** At minimum, local workflow instance data must stay untracked: `.project/metrics/`, `.project/evals/runs/`, `.project/evals/.cache/`, `.project/mcp/access.json`, `.project/mcp/managed.json`, `.project/mcp/journal.json`, `.project/tools/` (pinned third-party tools such as ccusage), `.project/reports/*` (with `!.project/reports/README.md`), `ai-workflow.toon`, and the Graphify cache. `bundle-sync` never edits `.gitignore`, so an existing install adds new rules by hand; the doctor's `.gitignore` checks name the missing ones. The dataset specs under `.project/evals/datasets/` are project records and should remain tracked.
3. Seed an empty backlog if absent: create `.project/pitches/_followups.md` with a single `# Followups` heading.
4. Create empty `.project/pitches/_parked/` and `.project/pitches/_archive/` dirs (add `.gitkeep` if your VCS needs it).
5. **Initialize the knowledge graph:** install [`uv`](https://docs.astral.sh/uv/) if missing, then run
   `node ai-framework/scripts/graphify.mts setup` from the project root. It runs Graphify
   (`uv tool run --from graphifyy`, pinned), creates `.graphifyignore` and the `.gitignore` block, installs
   the pre-commit graph rebuild (the commit includes the graph), migrates a legacy `.project/knowledge/graph.json` if present, scans `.project/knowledge/{decisions,patterns,entities,issues}/`, and writes
   `graphify-out/graph.json` (machine-readable — nodes, edges, tag index) and
   `.project/knowledge/index.md` (human-readable catalog). The scaffold has no knowledge entries
   yet, so the catalog is empty, but the graph already holds the project's code, documents and workflow relations. Every later phase
   that writes a knowledge entry rebuilds it the same way, so the graph never drifts from the
   entries on disk. See `ai-framework/scripts/graphify.mts`'s header comment for how it works.
6. **Workflow settings:** copy `ai-framework/templates/ai-workflow.example.toon` to `ai-workflow.toon` in the project
   root. It holds the runner (`node` or `bun`), the `models` block the doctor requires, and the Orca opt-in
   (`integrations.orca.enabled` and `integrations.orca.multiAgent`, both `true` only to opt in)
   and no secrets, so agents may read and edit it; the workflow never reads `.env` for these. Process environment
   variables override it. `workflow-doctor` reports what it sets. A project with the older `ai_workflow_env.json`
   or `.project/orchestration.json` runs `node ai-framework/scripts/config-migrate.mts` to convert it.

**Gate:** show the tree you'll create, and say that item 5 also writes `.graphifyignore`, a `.gitignore`
block and `graphify-out/`, and installs `pre-commit` and `post-checkout` git hooks; then wait for approval.
Item 5 runs under that approval, not behind a second gate.

---

## Step 4 — Generate project context + entry file

**Kickoff branch for every harness.** Reuse the Step 0 route and answer without asking again.
Load `.claude/skills/project-kickoff/SKILL.md` for a new interview or the selected recovery route.
Its approval covers the definition and derived files. This branch replaces the scan-based context,
entry-file specifics, generated rules and convention follow-ups. The kickoff gate also shows the exact Step 0 choice note, without any
credential material, and its approval covers it. Record it according to the setup skill. Skip Step 5 and continue with Step 6.
If the owner stops at the kickoff gate, end setup without publishing the kickoff outputs.

### Ordinary setup

The workflow needs three context docs and a root entry file, all derived from the *actual*
project — never guessed.

**If the active installer is Claude Code:** follow Steps 1–5 of the setup skill for the ordinary scan and generation.
The skill drafts `AGENTS.md`
project specifics, the full `CLAUDE.md` mirror (required — see below; a kept valid `@AGENTS.md` import is
equally valid), and
`.project/context/{product,architecture,stack}.md`, then gates for approval. On a re-run, Refresh all, Merge and Selective never rewrite, delete or regenerate
`.project/context/definition.md` (when it exists, the project kickoff writes it). Continue with Step 6 after these writes.

**If the active installer is OpenCode, Cursor, Codex, or another harness:** do the scan manually, following
`.claude/skills/setup/SKILL.md`. Concretely:
1. Read `package.json` / lockfile / framework configs / `.env.example` (**never** read `.env`,
   `.env.local`, or any secret-bearing file).
2. Draft `.project/context/product.md` (what it is, features, users), `architecture.md`
   (services, routing, data flow, auth, deploy), and `stack.md` (deps, scripts, env vars, aliases).
3. Draft the root entry file:
    - All harnesses → `AGENTS.md`: keep the workflow sections placed in Step 1 and **replace** its `## Project specifics`
      section, which describes the `ai-workflow-portable` bundle, not this project (`setup-validator` fails a kept copy)
    - `CLAUDE.md` → **required**, not optional, whichever tool runs setup. Replace the Step-1
      bootstrap with a full, self-contained mirror of `AGENTS.md`'s content (pipeline table,
      the `## Response style (caveman mode)` section — copy it verbatim from the bundle's `AGENTS.md`
      into both files, and into an appended `## AI Workflow` section if `CLAUDE.md` pre-existed —
      subagent index, rules index, confirmation-gate rule, this project's specifics) — not just a
      pointer. Claude Code auto-loads this file every session, so it is the workflow's primary
      chance to "use itself well": everything a session needs for phase 1 of any task should be
      readable from this one file without a hop to `AGENTS.md`.
      **Equally valid:** a `CLAUDE.md` whose only workflow content is Claude Code's native
      `@AGENTS.md` import line (sibling file, regular file, not a symlink). `setup-validator.mts`
      accepts it only when the imported `AGENTS.md` is complete; keep the import when it is
      already present, and do not expand it into a mirror.
   Both files point at `ai-framework/workflow/overview.md`, `ai-framework/rules/`, and
   `.project/`, and restate the confirmation-gate rule.

**Gate:** present all drafts; write only on approval.

---

## Step 5 — Generate stack-specific rules (and agents, if needed)

The rules in `ai-framework/rules/` are stack-agnostic on purpose — universal principles
with placeholders (`<backend-workspace>`, `<ext>`, `<build-command>`, etc.) instead of a named
framework or vendor. Nothing here needs replacing; instead, `/setup` **generates the concrete
companion** for each placeholder-bearing rule that your detected stack actually uses, and writes
it to `.project/rules/`. This is the same scan from Step 4 — reuse its findings.

Based on what Step 4's scan detected, draft into `.project/rules/` only the files that apply:

- **A coding-standards companion (fills in `coding-standards.md`'s placeholders — import order,
  file naming, error-handling helper name, code-organization size limits) — always applies,
  every project needs it.** Before drafting, check if `.project/rules/coding-standards.md`
  already exists:
    - **Already set up** → reuse it as-is. Don't regenerate or overwrite it outside the normal
      re-run flow (Refresh all / Merge / Selective) in Step 0 of this doc — re-running `/setup`
      later is how it gets refreshed, not a second silent draft now.
    - **Not set up yet** → verify the project's actual dependencies and config before drafting
      anything: the linter/formatter config (ESLint/oxlint/Biome/etc. — real enabled rules, not
      assumed defaults), `tsconfig`'s actual strictness flags, the real path aliases, and any
      existing project rules doc (`.claude/rules.md`, a `CONVENTIONS.md`, etc. — see the
      README/conventions check below, which applies here first). Only fall back to inferring
      from bare dependency presence (e.g. "zod is installed → use it for schema validation")
      when nothing is documented and no config makes it unambiguous — and say so in the summary
      rather than presenting an inference as a discovered fact.
- A frontend-framework companion (fills in `component-architecture.md`'s placeholders with your
  actual framework's conventions) — skip if there's no frontend.
- A styling companion, if a styling system was detected (Tailwind, CSS modules, styled-components, etc.).
- A backend companion (fills in the backend placeholders of `boundaries.md` / `ci-deployment.md` with
  the real layer paths and codegen and deployment commands, and records your actual backend/ORM's auth-guard, validator,
  and schema-migration conventions) — skip if there's no backend.
- A mobile companion, only if a mobile target (Expo/React Native or similar) was detected. If the
  project also needs a mobile-focused coding *agent*, draft one into `.claude/agents/` (mirrored
  into `.opencode/agents/` and `.codex/agents/*.toml` per the existing thin-shim pattern) — this
  bundle does not ship one by default since it only applies to a subset of projects.
- An AI-structured-output companion, only if the project makes LLM calls with structured/schema'd output.

**README/conventions check:** read the project's `README.md`, `CONTRIBUTING.md`, and any
existing project-local rules doc (`.claude/rules.md`, `CONVENTIONS.md`, a `docs/style-guide.md`,
etc. — check for one before assuming there isn't one) for documented coding conventions. If real
conventions are documented, fold them into the relevant `.project/rules/` file instead of
inventing anything — this is the primary source for the coding-standards companion above.
**If none are documented, do not invent conventions** — add an entry to
`.project/pitches/_followups.md` asking the human to define baseline conventions (naming,
formatting, testing philosophy, commit style), and note the gap in the setup summary.

**Gate:** present the list of `.project/rules/` files (and any agent) you propose to generate,
with a one-line rationale each, before writing.

---

## Step 6 — Verify lifecycle hooks

First rebuild the graph so it includes the files Step 4 or 5 wrote: `node ai-framework/scripts/graphify.mts`.

Claude Code's `.claude/settings.json` ships with the workflow-capture hooks and the Orca startup check
(silent while Orca is off) enabled. Merge it with an existing settings file; never overwrite `settings.local.json`.

The token report is optional and needs no hook. To use it, run
`node ai-framework/scripts/token-tool.mts install` once, then `node ai-framework/scripts/token-tool.mts report`, which writes
`.project/metrics/tokens.toon`. It runs
the pinned ccusage offline with telemetry off and reads only usage numbers from local agent logs. Pitch attribution
starts when the session ledger starts, and Cursor is not tracked. Details: `ai-framework/docs/token-consumption.md`.

The remaining hooks are opt-in. `ai-framework/hooks/hooks.json` is a **wiring template** (not
auto-loaded) — copy the entries you want into `.claude/settings.json`:

- `.claude/hooks/post-edit-check.mts` — deterministic PostToolUse gate, stack-agnostic on
  purpose (secrets, `console.log`, oversized files, TODO/FIXME, TS syntax if `typescript` is
  installed). It does not check framework-specific conventions (client/server component
  boundaries, a specific backend's validator API, import-alias rules) — add a project-specific
  hook for those if your stack needs them.
- `ai-framework/hooks/scripts/stuck-uphill-detector.mts` — SessionStart hook that warns when a
  pitch scope sits at the same uphill position across 3+ sessions (rabbit-hole detector).
- `ai-framework/hooks/scripts/pre-ship-verify.mts` — **not** an event hook; it's a build-gate
  script the `/ship-pitch` phase runs. Leave it in place; the ship playbook invokes it.

Minimal merge for the post-edit and hill-chart hooks:

```json
{
  "hooks": {
    "PostToolUse": [
      { "matcher": "Edit|Write", "hooks": [ { "type": "command", "command": "node --experimental-strip-types --disable-warning=ExperimentalWarning \"$CLAUDE_PROJECT_DIR/.claude/hooks/post-edit-check.mts\"" } ] }
    ],
    "SessionStart": [
      { "matcher": "*", "hooks": [ { "type": "command", "command": "node --experimental-strip-types --disable-warning=ExperimentalWarning \"$CLAUDE_PROJECT_DIR/ai-framework/hooks/scripts/stuck-uphill-detector.mts\"" } ] }
    ]
  }
}
```

The hooks have zero external dependencies (post-edit-check optionally uses the project's local
`typescript` if present) and never block an agent on collector parse or write errors. OpenCode's
plugin enables automatically after restart. Codex has only the Orca startup hook (trust it through
`/hooks`) and no activity capture. Cursor has no verified completion-hook payload, so it is intentionally not wired.

---

## Step 7 — Verify

Confirm the install works end-to-end:

1. **Files present:** `ai-framework/`, `.claude/agents/`, `.claude/skills/` (pipeline
   skills), `.opencode/{opencode.json,commands/,agents/,plugins/}`, `.codex/` + `.agents/`,
   `.cursor/{agents/,skills/}`, `.project/` scaffold, `AGENTS.md`, and a `CLAUDE.md` that is either the full
   mirror or a valid one-line `@AGENTS.md` import kept from before (not the Step-1 bootstrap stub — confirm it was
   replaced or kept in Step 4).
2. **Each harness resolves its entry points:** Claude Code loads `/shape` from
   `.claude/skills/`; OpenCode loads `/shape` from `.opencode/commands/` and can dispatch its
   `.opencode/agents/`; Codex exposes the `shape` skill from `.agents/skills/` and its
   `.codex/agents/`; Cursor discovers the mirrored `.cursor/skills/` and `.cursor/agents/`.
   Each also exposes `add-skill` for installing external skills (see
   `ai-framework/integrations/skills.md`). Verify directly in each harness that is available
   locally; otherwise report its files as installed but untested.
3. **Caveman mode is wired:** `node ai-framework/scripts/workflow-doctor.mts` reports a
   `Caveman mode` line — `active` once the `caveman` skill is installed with `/add-skill
   juliusbrussee/caveman/caveman` (recommended phases: all seven plus `manual`), `inert` before
   that. `setup-validator.mts` warns if `AGENTS.md`/`CLAUDE.md` lack the response-style section.
   Every canonical skill and agent must carry the instruction; the doctor fails if one does not.
4. **Knowledge graph is live:** run `node ai-framework/scripts/graphify.mts --check` (and
   `uv --version` — Graphify runs through uv). It must
   exit clean (status `CLEAN` or `OK WITH WARNINGS`, not `NEEDS ATTENTION`) and confirm
   `graphify-out/graph.json` and `.project/knowledge/index.md` exist — this is what lets
   `/shape`'s knowledge gate, `/search`, `/knowledge-health`, and `/cooldown` traverse prior
   knowledge instead of re-reading every file under `.project/knowledge/`.
5. **Dry run:** read the shape playbook to confirm the pipeline flows: shape → plan → build → audit → ship.
   On ordinary setup, you may instead ask the human for a tiny first task and run `/shape` using the active harness.
   After kickoff, leave the first-version draft for the owner to take into `/shape`.
6. **Models and validator:** check model routing against the selected harness profiles and run
   `node ai-framework/scripts/setup-validator.mts`. Report its status and any remaining issues.

Report a short punch list of what's wired vs. what the human still needs to decide (e.g. a
conventions follow-up queued in Step 5 because the README didn't document any).

---

## The pipeline (what you just installed)

```
(brainstorm) → /shape → /critique → bet → /plan → /build → /audit → /ship-pitch
                                                            every 5 ships → /cooldown
```

| Phase | Purpose | Recommended model |
|-------|---------|-------------------|
| `/shape` | Frame problem, appetite, rabbit holes, no-gos | deep |
| `/critique` | Pre-bet red-team (big-batch + AI scopes) | fast×3 + standard×2 |
| `/plan` | Decompose into independent scopes with checkable exits | deep (big) / standard (small) |
| `/build` | Execute scopes, hill-tracked, verification-before-done | standard |
| `/audit` | Parallel review/security/test/ux/i18n/eval fan-out | standard |
| `/ship-pitch` | Reconcile pitch↔impl, extract knowledge, compact status | fast |
| `/cooldown` | Promote issue→pattern→rule, prune, triage backlog | standard |

Select available models by profile; never use an unsupported provider/model identifier. Full routing:
`ai-framework/integrations/harnesses.md` and `ai-framework/rules/model-routing.md`. Full pipeline:
`ai-framework/workflow/overview.md`.

---

## Guardrails (apply during setup and after)

- **Never** read or copy secret-bearing files (`.env`, `.env.local`, `credentials.json`,
  `settings.local.json`).
- **Never** overwrite the human's existing files without showing a diff and getting approval.
- **Never** auto-advance a gated phase — always Approve / Revise / Back / Stop.
- Document only what you can verify from source; ask when uncertain.
