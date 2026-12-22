---
name: bundle-sync
description: Validate structural drift between an already-unpacked project and a newer copy of the ai-workflow-portable source bundle, and apply approved updates.
---

# Bundle Sync

> **Recommended capability profile:** `standard` — reviewing a structural diff and deciding what to apply requires judgment, not just mechanical diffing.

> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase utility --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.

Run this **inside a target project that already went through `/setup`** (not inside this
source bundle itself). It fetches `https://github.com/masterpol/ai-workflow.git` at `main` into
a temporary directory and answers "what changed upstream since we installed/last
synced, and should we pull it in?" — a gap `/setup`'s re-run mode doesn't cover, since that
mode only refreshes *generated* content (`.project/context/*`, `.project/rules/*`), not the
bundle's own canonical files (skills, agents, rules, scripts, templates, hooks).

## What it compares

Only the bundle's canonical, "never forked per project" directories (per the source bundle's
own docs, `ai-framework/docs/vendors.md`, "One source, every vendor"):

```
ai-framework/{rules,workflow,templates,integrations,docs,scripts,hooks}
.claude/{agents,skills,hooks}
.opencode/{commands,agents,plugins}
.codex/agents
.agents/skills
.cursor/{agents,skills}
```

`AGENTS.md`, `CLAUDE.md`, `.opencode/opencode.json`, `.codex/config.toml`, `SETUP.md`, and `README.md` are **flagged
for manual merging**, because they mix canonical content with project specifics or connected
providers. The narrowly scoped direct-TypeScript migration can update recognized workflow
script references in regular entry files during `--apply`; it does not replace their content.
For example, a missing `## Response style (caveman mode)` section still needs a manual merge.
Recognized workflow hook commands in `.claude/settings.json` and `.codex/hooks.json` receive
the same path migration, preserving unrelated settings. Unsupported/custom commands,
malformed configuration and symlinks are reported for manual review. `.project/` remains
instance data; `.claude/settings.local.json` and credential files are never read or written.

## Step 1 — Dry run

```
node ai-framework/scripts/bundle-sync.mts [--source <path> | --repo <url>] [--base-ref <git-ref>] [--prune]
```

Read-only. Every differing file is compared three ways — local copy, source, and **base** (the
bundle version this project was last synced from) — so project customizations are never
mistaken for stale files:

Use `--source <path-to-ai-workflow-portable-checkout>` only to compare an offline checkout or
an unpublished branch. Use `--repo <https-url>` to compare a different public repository; the
default is the public GitHub repository above.

- **Base** comes from the hash manifest in `.project/.bundle-sync.json`, written by every
  `--apply`. On a project's **first** sync there is no manifest yet: pass `--base-ref` with the
  source-repo commit or tag that was originally unpacked (check the source's `CHANGELOG.md` /
  `git log`, or ask the human). Without a base, differing files are reported as `unverified` and
  are not overwritten.

Statuses:
- **new** — added upstream; applied.
- **changed** — local copy equals base, upstream moved; applied. Case-only renames
  (`skill.md` → `SKILL.md`) are handled here.
- **local** — the project edited it and upstream did not; **kept**.
- **conflict** — both edited; **kept**. Merge by hand: take the upstream file and re-apply the
  project's edit, then refresh its Cursor byte copy using `ai-framework/rules/canonical-mirror-sync.md`.
- **unverified** — no base known; kept unless `--overwrite-unverified`.
- **removed** — gone upstream, tagged `unmodified` / `modified` / `unverified` versus base.
  Files owned by this project's skill registry (installed with `/add-skill`, tracked in
  `.project/skills/registry.json`) never appear here — they were never part of the canonical
  bundle, so they are excluded from the comparison entirely rather than misread as removed.
- **flagged** — the six paths listed above: manual merging,
  apart from recognized workflow paths handled by the direct-TypeScript migration above.

Every dry run and apply also reports a **skill registry** section (from `skill-sync.mts reconcile`, covered by this same approval, never a second gate). Relay it as printed: `current`/`clean` needs nothing; `needs-reconciliation` means `--apply` will render a missing vendor adapter (wrapper files only, package content is never re-fetched); `conflict` leaves that skill untouched; `incompatible`, `coverage-unresolved` and `pending-transaction` block the whole registry until resolved (for an interrupted transaction run `add-skill recover` first). Global skill registries are never read or touched.

If the source bundle has a `CHANGELOG.md`, read the entries newer than the manifest's
`sourceVersion` to explain *why* files changed, not just that they did.

### Next steps (what a sync cannot do for the project)

A dry run or apply prints a **NEXT STEPS** list when something is left to do. Each line names its own command; relay the list verbatim and run nothing from it without approval. These are instance-owned files or choices the sync never writes (missing scaffold files, entry-file sections, recommended skills, the consolidation scaffold, the Archify pin). The one write under `.project/` besides the sync manifest is the report reset: `--apply` removes the last `/state` delivery only where each file's SHA-256 matches its receipt, so re-run `/state` afterwards.

A project on an **older** bundle version, or one that still has JavaScript entries, needs two passes with the same `--base-ref`: follow `ai-framework/docs/versioning-and-sync.md` ("Upgrade from JavaScript entry files" and "Consolidation scaffold migration"). Skills installed with `/add-skill` are instance data on **both** sides: a target's own installs are never overwritten or pruned, and a source checkout's own installs are never shipped (keep them untracked, because an older script in a target would copy a tracked wrapper as an orphan).

## Step 2 — Gate

Present the dry-run summary to the human per this project's confirmation-gate rule —
**Approve / Revise / Back / Stop**. Call out anything in `removed` or `flagged` explicitly;
those need a human decision, not silent application.

## Step 3 — Apply (only after approval)

```
node ai-framework/scripts/bundle-sync.mts [--source <path> | --repo <url>] [--base-ref <ref>] [--prune] --apply
```

Use the same source, base ref and `--prune` in the preview and the apply; preview again and get approval if any of them changes.
The dry run always lists `unverified` files as kept. Add `--overwrite-unverified` only when the human approved overwriting them in Step 2, after you named each one.
Apply writes `new` and `changed` files. It preserves `local` and `conflict` contents, with case-only path normalization where applicable. Flagged content needs
manual merging, apart from the recognized workflow path migration described above.
`--prune` deletes `removed` files only when they are `unmodified` versus base. One exception: `--apply` alone also removes the retired `ship` command adapters (the command is now `ship-pitch`) only when a file's content is exactly one this bundle shipped and the source has the renamed skill (the sync receipt is not consulted); any other copy is kept and named in a next step. Records the
per-file merge base in `.project/.bundle-sync.json`. Applied or equal files advance to the source hash. Kept, differing files retain their previous base hash when one exists. Do this on a branch so the
whole sync is one reviewable diff. On macOS, `git mv -f` any case-only renames afterwards — git
there ignores filename case by default and would otherwise keep the old lowercase name.

After applying, check that `.project/context/stack.md` maps the workflow placeholders
(`<build-command>`, `<typecheck-command>`, `<lint-command>`, `<test-command>`,
`<i18n-check-command>`) to the project's real commands — newer phase docs resolve them there.

## Step 4 — Verify

Run `node ai-framework/scripts/workflow-doctor.mts` to confirm the freshly synced files still
form a consistent set of mirrors. Report any doctor failures back to the human before
considering the sync done.
