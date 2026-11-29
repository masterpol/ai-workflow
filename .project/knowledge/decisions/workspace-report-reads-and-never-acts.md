---
id: workspace-report-reads-and-never-acts
type: decision
status: accepted
created: 2026-11-27
updated: 2026-11-28
tags: [workspace, reports, git, knowledge-index, workflow-tooling]
related: [changing-a-shipped-template-or-skill-has-hidden-consumers, git-against-a-workers-tree-runs-worker-code-unless-every-command-is-guarded, a-report-over-an-untrusted-tree-runs-only-bundle-code]
source: workspace-slim
---

# Decision: the workspace report only reads; the knowledge index drops derived data

## Summary
`workspace-report.mts` shows files and bytes on disk and tracked per workflow area, with a fixed next step. It writes nothing and runs no project
program on the tested routes. `knowledge/index.md` no longer repeats the tag index or diagram that `graph.json` holds (2.59.0, 2.59.1).

## Decision
- No `/slim` skill, approval or apply step: with only a generated file to change, a script is enough. Removing records or recovery copies is left
  to a separate recovery pitch. Resolved backlog items are not moved.
- Unrecognised folders are listed and asked about, never called disposable. Package directories that are tracked get a warning.
- Unmeasured figures are reported unknown or incomplete, never zero. A split index gives tracked unknown; a deleted tracked file makes the figure
  incomplete; Git is never taken from anywhere inside the enclosing repository.
- Tag readers use `graphify --check --json` (`tagIndex`).

## Limits
- The first build ran an enclosing repository's `git` and touched a split index; audit fixed both. "Never zero" holds only for tested cases: a
  differently cased scan root, and a submodule path replaced by a plain file, were reported by a re-check and not confirmed.
- Cycle 1 security review was not independent; cycle 2 re-checked security only. Git 2.54.0 on macOS; not run on Windows.
- Read-only observation of installed projects (2026-11-26): totals matched an independent count; two of them tracked installed skill packages.
- Rollback: revert the index, `tagIndex`, skill and README changes together, keep the added template hash, and rebuild the graph.

## The local view (2026-11-28, 2.64.0)
- `--local` shows one level of selected local folders with sizes, dates and a fixed note taken from folder names. It deletes nothing and **no
  note says an entry can be made again** (owner, after the audit; see [[a-git-listing-can-miss-tracked-files-so-it-cannot-prove-a-file-untracked]]).
- A listed folder the walk cannot reach shows as `incomplete`; it may or may not exist.
- Dropped goal: removing tracked recovery archives. Measured: 7.8 MB tracked, Git history unchanged by removal, graph already ignores them.
  The bulk is untracked local data. Measured in this checkout only.
- `cache/semantic*` holds results that cost model calls to rebuild (read of graphify 0.9.80). Dated graph folders are that tool's backups;
  `GRAPHIFY_NO_BACKUP=1` turns them off.

## Limits and rules of the local view (kept from pitch 05)
- No deletion, move or write; no printed delete command; never "safe to delete" or "disposable"; no file contents read; no program of the
  inspected project run. Without `--local`, only the OpenCode dependency row differs.
- Any later "can be made again" claim needs proof beyond folder names and the Git listing. In one offline test on a temporary copy, graphify's
  parse cache (`cache/ast`, `stat-index.json`) was rebuilt by `graphify.mts`; that shows rebuildability, not that deleting is safe.
- Open at ship: links and pipes show as `file`; a missed tracked entry shows another cautious note; the local name-sanitiser test is weak; the
  last audit fix (an unfinished `.opencode` stays listed) has no independent review (the reviewer called it must-fix, the owner should-fix);
  macOS and one checkout only. The owner raised the line limit to 400 (398 used); the script has a recorded cohesive-unit size exception.
