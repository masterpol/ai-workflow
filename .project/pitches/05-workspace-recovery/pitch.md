# Pitch: workspace-local-data (folder: workspace-recovery)

**Date**: 2026-11-28  •  **Appetite**: small-batch (estimated 4 of 5 files)
**Stack**: workflow tooling (one read-only script)

The owner re-aimed this pitch on 2026-11-28. It no longer removes anything. The first draft is kept at the end.

## Problem

Someone who wants to free disk space cannot see what inside the workflow's local folders is large, what could be made again and what may be
the only copy of a result. `workspace-report` shows one total per area.

**Measured 2026-11-28, this checkout (folder totals, not proven savings):** `.project/evals/runs/` 296 MB (254 MB in one pitch's folder);
`graphify-out/` 241 MB (115 MB `cache/`, 108 MB in 17 dated folders each holding graph files); `.opencode/node_modules/` 61 MB;
`.project/metrics/` 58 MB; `.project/skills/` 24 MB. Why the draft's goal was dropped: tracked recovery archives are 7.8 MB, removing them
leaves Git history as large, and the graph already ignores them. Other projects were not measured.

**Honest size of the need:** the figures above took a few commands by hand. This is worth building only if the question comes back, here or
in installed projects.

## Knowledge consulted

- decisions/`workspace-report-reads-and-never-acts` — the report writes nothing, runs no project program, never calls an unrecognised folder
  disposable, and reports an unmeasured figure as incomplete, never zero.
- issues/`live-test-evidence-outlived-its-pitch-path` — a file that looks finished can still be an input.
- issues/`a-missing-tracked-file-is-not-an-undeleted-deletion` — do not recreate a file without checking why it is gone.
- patterns/`a-report-over-an-untrusted-tree-runs-only-bundle-code`, `ai-framework/rules/security.md` §9 — names from the tree are data.

## Solution sketch (breadboard)

**Place:** `workspace-report.mts`, with a new opt-in flag (`--local`). Without the flag the output is unchanged.

**What it shows:** for a fixed list of local folders, each direct child (one level) with disk size, file count, newest change date, and one
**note** from a fixed table, sorted by size:

| Note | Meaning | Where it could apply |
|---|---|---|
| `can be made again by <command or step>` | Only where `/plan` proves it on a copy | candidates: graph cache, installed dependencies |
| `dated copy of generated files` | A copy, not the current file; whether anyone needs it is not known | dated graph folders |
| `may hold results that exist nowhere else` | Keep unless the owner decides | eval runs, metrics |
| `managed by <skill>` | Use that skill, not the file system | installed skill packages |
| `unknown: ask before touching` | Everything else, and the default | any unlisted child |

**Connections:** the person runs the report → reads sizes and notes → decides alone. The report never says "safe to delete" and offers no
delete command.

## Rabbit holes

**Resolved here**
- Report or cleanup? → Report only. Cleanup would be a later pitch with its own bet.
- Check whether a record still cites a local folder? → Not now: it means reading file contents and printing matches (107 distinct local paths
  appear in tracked records today). The note for eval runs and metrics stays "may hold results" whatever cites them.
- How deep? → One level under each listed folder.
- `.opencode/node_modules/` is counted as workflow bundle today (backlog) → the local view lists it as installed dependencies, and the area totals stop counting it as bundle.

**Pushed to /plan as risk**
- Each "can be made again" note needs a proof on a disposable copy: that the step restores it, needs no secret, and what it costs (network,
  time). Without proof the note is `unknown`. `.opencode/package.json` is Git-ignored, so reinstalling its dependencies may not be possible from a clone.
- What creates the dated graph folders, and whether Graphify can be told not to: unverified.
- Folder names are printed: strip control and bidirectional characters, bound the count and length, and never follow a link.
- Scan cost on a folder with tens of thousands of files, within the existing limit; over it, `incomplete`.

**Pushed to no-go**
- Deleting, moving, compressing or ignoring anything; reading file contents; citation checks; recovery records; touching tracked recovery
  archives; changing Git history.

## No-gos (this pitch)

- ✗ No deletion, move or write, and no printed delete command.
- ✗ Never "safe to delete" or "disposable".
- ✗ No file contents read; no secret file opened; no program from the inspected project run.
- ✗ No change to the default report's output except the `.opencode/node_modules/` classification.

## Size and checks

Estimated files: `workspace-report.mts` and its test, `ai-framework/docs/what-you-get.md`, `README.md` (4 of 5). About 150 to 250 changed
lines. No AI-prompt scope: no skill or model instruction changes, so no eval case and no critique is required at small-batch. If `/plan`
finds a sixth file or a needed instruction change, it returns here.

## Bet decision

**2026-11-28: ☑ Bet** (owner). Recreation claims are proven at `/plan` or the note stays `unknown`.

## Earlier draft (not pursued)

**Date**: 2026-11-25  •  **Appetite**: not set  •  **State**: draft, not shaped; holds what was cut from `workspace-slim` so it is not lost

### Problem

After the ignore fix, the remaining bulk is content that can only shrink by removing files: compaction recovery copies (this repo 913 files,
6.2 MB; LAH 405) and session evidence (climbing-lab: about 430 files, 3.5 MB of JSON, logs, images and CPU profiles). Removing them needs a
recovery record that points at Git (path, hash, commit) instead of a second copy, and proof that restore works.

### Findings to start from (critique of 2026-11-25, `../02-workspace-slim/critique/`)

- A failed proof after removal needs a whole-operation rollback, using the existing compaction journal (skeptic S1; historian K2).
- Recovery must be proven from a fresh clone after both merge styles. A commit already on the canonical main survives a later squash; a
  feature-branch commit may not. Refuse shallow and local-only ancestry (skeptic's assessment).
- Prior art: `legacy-upgrade.mts` `committedDestinations` already refuses shallow history and hashes blob bytes; it does not check main
  reachability. Working bytes can differ from blob bytes under line-ending or filter attributes (historian K3).
- `pitch-archive` `verify` and `restore`, `legacy-upgrade` and `done-work.md` read the archive layout: converting existing archives is a
  compatibility change of its own (historian K1; cross-pitch X4).
- Prefer extending `pitch-archive.mts` and `ledger-schema.mts` over a second archive tool (appetite A5).
- A file can be needed by a tracked test or dataset without a record link (eval E3; issue `live-test-evidence-outlived-its-pitch-path`).
- Refusal cases to bind to tests: unreachable commit, uncommitted or untracked content, linked or referenced files (eval E2).

### No-gos (carried)

- ✗ Nothing removed that Git does not hold on the main branch; no history rewrite; knowledge entries and rules are out of scope.
