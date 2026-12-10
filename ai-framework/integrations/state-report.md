# State report

`/state` answers "what is this project and where does it stand?" with a page every reader can check.
It is derived, non-authoritative output: `.project/status.md` and `.project/runs/` remain the lifecycle
authorities, and a stale or wrong report is fixed by regenerating it, never by editing it.

Since pitch `archify-replaces-state` the page is rendered by the [Archify](https://github.com/tt-a1i/archify)
skill. This bundle owns only the fact collector, `ai-framework/scripts/facts-gather.mts`.

## Run it

```sh
node ai-framework/scripts/facts-gather.mts                                  # preview: counts by status, writes nothing
node ai-framework/scripts/facts-gather.mts --json                           # full facts on stdout
node ai-framework/scripts/facts-gather.mts --pages                          # write every page draft and the report map
node ai-framework/scripts/facts-gather.mts --explainer state.explainer.json # the old single-page draft only
```

Then, with Archify installed at the pinned revision (below), validate every written draft before delivering any, and deliver
the pages before the map (`<type>` is the draft name's middle part: `explainer`, `architecture` or `workflow`):

```sh
ARCHIFY_UPDATE_CHECK_DISABLED=1 node .project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs validate <type> .project/reports/<draft> --json
ARCHIFY_UPDATE_CHECK_DISABLED=1 node .project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs deliver <type> .project/reports/<draft> .project/reports/<page>.html --json
```

`--depth simple|project` (default `auto`): `project` depth is used when `.project/.bundle-sync.json` exists, so a
project with the workflow installed gets it and this bundle's own checkout stays `simple`. `--root <dir>` targets another project; `--now <ISO time>` fixes the stamp. Generated files in
`.project/reports/` are git-ignored. `--explainer` takes a draft name from the page list below and
writes only inside `.project/reports/`, creating `.project` and `reports` only after checking that any existing one is a plain directory (never a link).

## Pinned Archify

| Field | Value |
|---|---|
| Repository | `https://github.com/tt-a1i/archify.git` |
| Release | v3.3.0 |
| Pinned commit | `af3aaf3c36762f2afb62a4a09533f6c7273b07e5` |
| Skill path | `archify/SKILL.md` |
| Licence | Apache-2.0 (earlier releases MIT) |
| Size | 596 files, 22.5 MiB of `add-skill`'s 25 MiB cap, so a new upstream release can stop installing |

Archify is **instance data**, like caveman: installed per checkout, git-ignored, never shipped by
bundle-sync. A fresh clone does not have it, and `/state` then stops after the facts preview and prints this
install command. Do not float the revision or update at report time.

```sh
node ai-framework/scripts/add-skill.mts install tt-a1i/archify/archify \
  --ref af3aaf3c36762f2afb62a4a09533f6c7273b07e5 --path archify/SKILL.md \
  --scope project --phases manual --apply
```

`add-skill` gives each git step 60 seconds, and the upstream history is about 1.9 GB. On a slow link make a
local mirror first and point the install at it without changing the recorded source:
`git clone <url> /path/mirror`, then run the install with
`GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=url./path/mirror.insteadOf GIT_CONFIG_VALUE_0=https://github.com/tt-a1i/archify.git`.

### How it is run here

- `ARCHIFY_UPDATE_CHECK_DISABLED=1` always: the only default network call Archify makes is a daily update check.
- Only `validate` and `deliver`, for `explainer`, `architecture` and `workflow`. Not `preview`, `start`, `pr`, `story`, `finalize`
  (`finalize` is fine for an owner who wants a receipt; the playbook does not use it).
- `code-analysis prepare` only through `ai-framework/scripts/state-star-map.mts`, never typed by hand (see "Dependency star map").
  Never `code-analysis serve`, `start`, `check`, `task` or `drift`.
- Archify's own `SKILL.md` defaults to making explainer pages unasked (`proactive`) and tells the agent to edit
  a global rules file. Neither applies to `/state`; the playbook says so, and the wrapper is `manual`-phase only.
- Archify rejects instead of sanitizing: raw HTML and `javascript:` links fail `validate`. A failing `validate`
  is a failed `/state`.

## Pages (pitch `11-state-multi-page`)

`--pages` writes one draft per page, flat in `.project/reports/` because Archify drilldown links are same-folder only
(`relativeHtmlHref`). The entry page is a native architecture "report map": one node per page, a built page drills down to its
HTML, a skipped page is a plain node whose sublabel gives the reason. The explainer cannot link local pages, which is why the map,
not the Overview, is the entry. Workflow and architecture pages get a Back control from the `?from=` parameter the map adds
(workflow has no authored `parentHref`); the Overview has none, so readers use the browser's Back. Spike evidence:
`.project/analysis/2026-12-09-state-multi-page-spike.md`.

| Page | Collector | Reads (names, kinds and counts only) | Skipped when |
|---|---|---|---|
| Report map | `facts-pages.mts` `buildMap` | the other pages' results | never |
| Overview | `facts-gather.mts` `explainer` | the facts contract below, unchanged | never |
| Deployment ownership | `facts-deploy.mts` | root `compose*.y(a)ml`/`docker-compose*.y(a)ml` (services, image names without registry or tag, `depends_on`), `fly.toml` (`app`, `primary_region`), `vercel.json`/`netlify.toml` (presence), `render.yaml`/`app.yaml` (service names), `Procfile` (process names), `k8s/`, `kubernetes/`, `deploy/`, `manifests/` (`kind`, `metadata.name`), `charts/` (chart folder names), a root `Dockerfile` when nothing else, and CI jobs' `environment` names | no deploy evidence ("No deployments found") |
| Delivery workflow | `facts-ci.mts` | `.github/workflows/*.y(a)ml`: workflow name, `on` triggers, job ids and names, `needs`, `environment`, whether a job expands at run time (`strategy`, `uses`) | no workflow with jobs |
| Agent tool-call loop | `facts-pages.mts` `createWorkflowPages().agents` | `ai-framework/workflow/relations.toon` and `.project/relations.toon` (phase skills and the agents they dispatch), `.claude/settings.json` (counts of allow, ask and deny rules; hook event names). Never `settings.local.json` | relations not readable |
| Incident runbook | `facts-pages.mts` `createWorkflowPages().incident` | the hotfix and bug-fix columns of the adaptive gate matrix in `ai-framework/workflow/overview.md`; runbook docs (`RUNBOOK*.md`, `incident*`, `on-call*`, `postmortem*` at the root, `docs/`, `docs/runbooks/`, `runbooks/`) listed by path, never read | gate matrix not readable |

### Dependency star map (Track B)

| Page | Collector | Reads | Skipped when |
|---|---|---|---|
| Dependency star map | `state-star-map.mts` renders it; `facts-pages.mts` `starMapPage` links it | `.project/reports/state-star-map.json` and that the page is a regular file | not prepared, a recorded failure, or the page missing |

`node ai-framework/scripts/state-star-map.mts --apply` runs Archify Code Analysis on the project and copies the page it renders to
`.project/reports/state-star-map.html`. It is opt-in per run: it takes seconds to minutes, and its work folder
`.project/reports/.state-star-map/` holds about 30 MB. The spike that cleared it is `.project/analysis/2026-12-star-map-spike.md`.

- **What runs.** Only `code-analysis prepare <root> --out .project/reports/.state-star-map --locale en --config <work>/analysis-config.json`.
  There is no `--ir` or `--pr`, and the project cannot supply a config. The script writes that config itself: Archify's bundled default
  excludes plus the workflow's own folders (installed skill packages, reports, compaction archives, eval runs, metrics, nested
  `.claude/worktrees`, `graphify-out`). Without it, Archify maps installed skills and eval copies as project source, and a large
  checkout runs out of memory. Archify runs no project code and makes no network call. It spawns only read-only `git` (and
  `go mod edit -json` on a temp copy of `go.mod` for Go projects).
- **Large trees.** Archify still lists every file and reads every `.json` for import resolution, whatever the excludes say. A project
  with very large generated JSON can exceed the 4 GB heap; the run then records `analysis/prepare-failed` and the map says so.
- **Environment.** The child sees only `HOME`, `PATH` (plus `SystemRoot`, `TEMP`, `TMP`, `USERPROFILE` on Windows),
  `ARCHIFY_UPDATE_CHECK_DISABLED=1` and a 4 GB heap. Never the caller's tokens, `GIT_*` or `ARCHIFY_GO`. The run has a 180-second limit.
- **Ownership.** The work folder carries the script's marker and is refused when it is a link or unmarked. Because a project could
  ship a copy of that marker, Archify never writes into the work folder itself: each run creates a fresh `run-XXXXXX` folder inside
  it (`mkdtemp`, mode 0700) for `--out` and the config. The work folder and run folder are pinned and re-checked before the spawn
  and before the page is read, and a link at `analysis` fails the run (`work-folder-changed`). The run folder is removed afterwards;
  older run folders are removed only when they are plain directories. The page and `state-star-map.json` go through the shared
  owned write, so a file the user put there is refused, not replaced.
- **Not pinned.** The script runs the Archify install it finds at `.project/skills/packages/…/bin/archify.mjs`, like the map's
  validate and deliver steps; that install is not hash-checked. Run the star map only on a project whose installed skills you trust.
- **Failures.** A failed run records a fixed or allow-listed reason (for example `timeout`, `crashed`, `extract/source-changed`) and
  keeps any earlier page. The map then shows the reason. Archify's message text is never copied.
- **What the page holds.** Source excerpts as evidence and local absolute paths in its re-run hints. Like every `/state` page it is
  Git-ignored and stays local. bundle-sync does not reset it.

Readers are line-based subsets, never a YAML or TOML library, and never evaluate expressions. They never copy a value of `env`, `with`,
`run`, `environment.url`, ports or registry hosts. Anchors, aliases, merge keys and Helm templates are counted as not understood; a count
above zero, a budget hit (20 workflow files, 100 jobs, 40 services or manifests, 24 drawn workloads) or a file not read makes the page
subtitle say "at least". Owners are never guessed: every deployment group says "owner not recorded". Evidence paths are each node's hover
text (`explanation`); Archify's structured node `sources` need a pinned git revision, which the collector does not read. Labels are cut to
fit Archify's node boxes (22 and 30 characters on workflow nodes).

## Facts contract (`schemaVersion: 1`)

Every leaf is a fact: `{ value, status, evidence: [project-relative paths], note? }`.

| Status | Meaning |
|---|---|
| `observed` | Read directly from a cited file. |
| `proposed` | The source states a direction or proposal, not a decision. (Reserved: no current section produces it.) |
| `unconfigured` | Nothing exists for it yet (for example no skills installed). |
| `stale` | Observed, but weaker than it looks: a bare `VERSION` that sync never updates, or a source cut at the 64 KB read limit. The `note` says why. |
| `unavailable` | Could not be read. The `note` always says why; nothing is guessed. |

Sections: `workflow.installedVersion`, `pitches.active`, `pitches.shippedListed`, `knowledge`, `skills`.
At `project` depth there is also `project.database`, `project.structure` and `project.stack`, collected by
`facts-project.mts`. A section that cannot be built is `unavailable` on its own; the others still report.

### Project depth (pitch `state-project-depth`)

| Section | Source | Page |
|---|---|---|
| `database` | One schema source per project, found at the root or under a workspace (depth ≤5, never `node_modules`, `dist`, `build`, `.next`, `ios`, `android`, `fixtures` or dot folders): the newest `drizzle/meta/NNNN_snapshot.json` when its `_journal.json` covers every migration of that folder, otherwise the SQL migrations replayed in file-name order (`facts-sql.mts`). A migration folder has at least 2 sequentially named `.sql` files, or one file beside a Drizzle `_journal.json` (in the folder or its `meta/`). A migration file name must be letters, digits, `.`, `_`, `-` or a space and must not look like a credential; any other file is skipped, counted ("N migration file(s) not read") and its name is never copied. SQL read per source is capped at 8 MB and per scan at 16 MB. The source with the most tables wins (ties by path); the others are named as alternatives. Prisma, TypeScript (`schema.ts` beside a drizzle config) and Python (`models.py`) schemas are listed by path as "not read". | An `erd` diagram of at most 30 entities (the most connected), with at most 5 drawn relationship ends per table. The note names the source, the alternatives, what was found but not read, and what is not drawn. |
| `structure` | `readdir` two levels deep. It skips `node_modules`, `dist`, `build`, `coverage`, `graphify-out`, `storybook-static` and dot folders, and refuses symlinks. | A `tree` diagram of at most 60 nodes. |
| `stack` | `package.json` (dependency counts, script **names** only, frameworks from a fixed list) and the lockfile name. `pyproject.toml`, `go.mod` and `Cargo.toml` give only the language. | A facts block. |

**SQL reader.** Text in, schema out: a linear, string-, comment- and dollar-quote-aware lexer and a closed statement set
(`CREATE TABLE`, `ALTER TABLE` add/drop column, add foreign key or primary key, `DROP TABLE`, `CREATE UNIQUE INDEX` and `DROP INDEX`; a partial index is understood but adds no unique key, and `ADD COLUMN IF NOT EXISTS` keeps an existing column). Unquoted names fold to lower case and quoted names keep their case; a reference that matches exactly one name ignoring case is linked to it. It never executes, connects or
imports anything. Anything else (`RENAME`, `ALTER COLUMN … TYPE`, functions, triggers) is counted as "not understood"; a table
such a statement names is `approximate` (its label ends in " (approx.)"). Status fails closed: `observed` only when every file
was read in full and every statement touching a table was understood; an un-understood statement, an unterminated quote,
comment or dollar quote, a refused file or a budget hit makes the source `stale` ("at least"), `unavailable` when no table
could be built, and `unconfigured` ("No schema source found") only when detection finished and found nothing. An evidence
path that changes when scrubbed is refused with a fixed reason code, never rewritten.

**Workspaces.** `pnpm-workspace.yaml` (only the top-level `packages:` block) and `package.json` `workspaces` (array or
`{packages}`; block or flow list, and `packages:` may follow other keys): literal paths and one trailing `/*`. Patterns with `!` or mid-path globs are counted as unresolved. At most 20
packages become one Stack row each.

Discovery has its own budgets, separate from the display caps: entries per directory, directories visited, entities,
fields and relationships. A budget hit makes the section `stale` with an "at least" note. Known residual: `readdirSync`
still loads one whole directory listing before its budget applies. The page uses 2 of Archify's 4 native diagrams.

Diagram IDs are generated (`e1`, `d3`, …), never derived from names. Relationships are resolved on the raw names first.
Every label goes through the same redaction and inert-markup step as other text.

### What was dropped from the old report

The old snapshot (`state-snapshot`, `state-render`, fragment checking) is replaced, not ported. Gone, by decision:
the `project`, `doneWork`, `runs`, `metrics` and `tokens` sections; the bespoke folder-structure diagram and
project-type guess (the database and folder-structure sections are back at project depth, rendered by Archify from collector
facts); theme extraction from the project's CSS; the AI-analysis fragments and their
evidence/number-binding checks. Token and time figures come from the token report, not `/state`. What stays:
status labels, evidence paths, bounded reads, secret redaction and symlink refusal.

## What it reads, and what it never does

Reads a fixed allowlist: `.project/status.md` (the "Active pitches" and "Recent ships" tables),
`.project/.bundle-sync.json`, `VERSION`, `graphify-out/graph.json` and `.project/skills/registry.json`.
Every path segment is checked with `lstat`, so a symlink at any level (not only the file) is refused, as is any path that
resolves outside the project. Reads are size-bounded (1 MiB, 64 MiB for the graph, 64 KB of markdown scanned). Lists are
capped at 100 rows and 20 knowledge types (the rest count under `other`); a capped or truncated fact is `stale` with a note,
its true count is still reported, and the page says "at least". An unavailable fact never prints a number.

Never reads `.env*`, `credentials.json`, `settings.local.json` or session transcripts, never opens or queries a database (it reads
SQL files as text) or a network connection, never runs a script the analyzed project supplies, and starts no child process. Every
captured string is cut to 200 characters, normalised, scrubbed of credential-shaped text (replaced with
`(redacted)`) and stripped of characters Archify would parse (`< > ` * [ ] | { } \ ~ _ # !` become inert
look-alikes), so a pitch named `<script>` or `[x](javascript:…)` arrives as plain text.

Counts in the page come from the collector. Any analysis a model adds is chat-only, labelled
"proposed, not observed", and never enters the draft.

## Ownership and reset

- A draft replaces an existing one only when its SHA-256 equals `specification.sha256` in that page's own bounded, non-symlink
  `.project/reports/<page>.delivery.json` (Archify's receipt; `artifact.sha256` is the page; `state.delivery.json` belongs to `state.html`), or the hash it recorded itself in
  `<name>.written-sha256` when it last wrote the draft (so a draft whose `validate` failed stays replaceable). Otherwise it fails with
  `report-not-owned: <name>`. A new draft is published with a hard link, so a file that appears meanwhile is never overwritten; an
  owned draft is re-checked (identity and bytes) immediately before the rename.
- `bundle-sync --apply` runs the reset only when the sync applies or prunes files. For each page it removes the HTML and its drafts when they
  match that page's receipt, then removes the receipt if nothing of that page was kept; a refused receipt stops only its own page. It pins the reports folder's identity and each file's identity after its final hash, and rechecks both before each removal. It never touches legacy
  pages or any other `.project/` file. A NEXT STEPS line asks for a `/state` re-run. A second line prints the `add-skill`
  command when the pinned Archify commit above differs from the installed one.

## Failure modes

| Symptom | Meaning | Action |
|---|---|---|
| Preview prints `unavailable` facts | A source is missing or unreadable; the note says which | Fix the source or accept the gap |
| Archify missing or at another revision | `/state` stops after the facts preview | Run the install command above |
| `validate` fails | The draft held something Archify rejects | Report the diagnostic; never edit the draft by hand |
| `report-not-owned: <name>` | The draft was edited or not written by the last delivery | Move the file aside, then re-run |
| `--explainer` refuses | Bad file name, symlinked destination, or `.project/reports` resolving outside the project | Use a plain name; remove the link |
| `add-skill` says `Unsafe relative path` | Fixed in `skill-source.mts` (inline code spans are no longer read as links); a different skill may still trip it | Inspect the named path |

## Related

- `.project/knowledge/decisions/project-state-report-design.md` — the superseded design and its safety lessons, which
  this collector keeps (bounded reads, symlink refusal, redaction, never run project code).
- `.project/analysis/2026-11-23-archify-v3.3.0-validation.md` — the validation of Archify v3.3.0 this contract rests on.
