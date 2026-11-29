# Pitch: five reproduced link problems in sync and doctor (release 2.64.1)

**Date**: 2026-11-28  •  **Appetite**: big-batch (estimated 7 of 15 files)
**Stack**: workflow tooling, security

Narrowed by the owner on 2026-11-28 after the critique. This section is the pitch; the wider proposal and its critique are kept below.
[Triage](log.md), [audit of the doctor fix](audit.md), [critique](critique/).

## Problem

Release 2.64.0 lets five things happen that reach outside a project through a symbolic link. All were reproduced in temporary folders.

| # | Problem | State |
|---|---|---|
| 1 | `doctor --fix` copies outside files through a linked template or template folder | fixed and audited, uncommitted |
| 2 | `bundle-sync --apply` overwrites an outside file through a linked `.project/.bundle-sync.json` | open |
| 3 | Sync copies outside files into the project through a linked parent folder in the source | open |
| 4 | Sync renames an outside file (letter case) before refusing a linked project folder | open |
| 5 | The doctor prints the first characters of a linked outside file in a JSON parse error | open |

## What this release claims, and what it does not

**Claims:** each of the five cases, as reproduced, no longer happens, and each has a test.

**Does not claim:** that sync or the doctor is safe on a project you do not trust, that no other link route exists, or that sync applies all
or nothing. **Sync, the preview included, runs the project's own skill-sync script** (verified on 2.64.0), so it is for trusted projects only.

## Solution sketch

- **2:** refuse a linked or non-plain status file or `.project` folder; write the status file to a new file and move it into place.
- **3:** before listing or reading a synced folder in the source, check every folder from the source root, not only the last one. A source
  reached through a linked root still works.
- **4:** check both names of a case rename for linked folders before either rename.
- **5:** parse errors in the doctor use fixed text with no parser message, wherever it reads JSON; the first four known places are the start.
- **Trust, stated plainly:** sync's output, the sync guide, the doctor guide and `README.md` say that sync and its preview run project code
  and that an upgrade is protected only when it is started with the **new** release's sync tool (a 2.64.0 project's own old tool is not).
- Where sync refuses (2 and 3), it does so before its first change. For 4 it refuses before renaming. A late step can still leave a partial
  update, as today.

## Knowledge consulted

patterns/`sync-tools-refuse-symlinks-in-source-and-destination`, `path-containment-compares-real-paths`,
`a-writer-reinspects-the-target-at-the-publish-step`; issues/`hardening-a-shared-reader-made-its-writer-destructive`,
`guard-tests-can-fail-for-the-wrong-reason`, `a-temp-helper-that-realpaths-silently-voids-an-alias-guard`; `ai-framework/rules/security.md` §9.

## Rabbit holes

**Resolved here**
- One chokepoint and an all-paths link test? → No. Targeted fixes and tests; the broad guarantee is a follow-up.
- Stop the preview running project code? → Not here. It is a design change with its own compatibility questions. This release only says it plainly.

**Pushed to /plan as risk**
- Keep today's accepted cases working: a linked source root, the existing report-reset check, and tests that pin refusal wording (critique A3).
- Each test needs a clean baseline in the same fixture, must assert the refusal itself, and for 5 must fail on printed content (K4). The
  root-alias case must pass an unresolved path (K6).
- Which other doctor reads print parser or system text: count them before fixing the size.

**Pushed to no-go**
- Everything in the follow-up "Sync and doctor on untrusted projects".

## No-gos

- ✗ No claim beyond the five cases.
- ✗ No new option, dependency or script; no change to which files sync or to conflict handling.
- ✗ No change to skill or instruction wording that a model follows.

## Size

Estimated 7 files: the two scripts and their tests, `ai-framework/docs/versioning-and-sync.md`, `ai-framework/docs/workflow-doctor.md`,
`README.md`; plus the version files at release. About 300 to 450 changed lines, including the 130 already built. Over 15 files or 1,500 lines
returns here. No AI-prompt scope.

**Critique:** the wider proposal's critique covers this subset. No new round was run for the narrowing. Findings that applied are above.

## Bet decision

**2026-11-28: ☑ Bet** (owner).

## Wider proposal (not pursued in this release)

**Date**: 2026-11-28  •  **Appetite**: big-batch (estimated 8 to 9 of 15 files)
**Stack**: workflow tooling, security

Re-shaped from the bug fix in this folder after its audit; the owner chose one release for everything. [Triage](log.md), [audit](audit.md).

### Problem

Someone who syncs a new bundle version into a project, or runs the workflow doctor there, can have a file **outside** the project overwritten,
renamed, copied into the project or partly printed, because the tools follow symbolic links. A cloned repository can carry such links.
Release 2.64.0 is published with a warning.

| Reproduced on 2.64.0 (coordinator, temporary folders) | Effect |
|---|---|
| Linked `.project/.bundle-sync.json`, `bundle-sync --apply` | outside file **overwritten** |
| Linked parent folder in the source bundle, `--apply` | outside files **copied** into the project |
| Linked project folder holding a case-renamed file | outside file **renamed** before sync refuses |
| Linked JSON read by the doctor, no `--fix` | first characters of the outside file **printed** |
| Linked template file or folder, `doctor --fix` | outside files **copied** (fixed and audited in this folder, uncommitted) |

### Knowledge consulted

- patterns/`sync-tools-refuse-symlinks-in-source-and-destination` — this was fixed once; later paths (marker, rename, linked source parent) were not covered.
- patterns/`path-containment-compares-real-paths` — resolve the root once, judge every component below it.
- patterns/`a-writer-reinspects-the-target-at-the-publish-step`, issues/`hardening-a-shared-reader-made-its-writer-destructive` — refused is never absent; list every writer that depends on a stricter reader.
- patterns/`prove-ownership-by-shipped-content-before-removing-a-renamed-file`, issues/`case-aliases-bypassed-compaction-destination-protection`.
- `ai-framework/rules/security.md` section 9 and checklist G.

**Why it came back:** each earlier fix guarded the places a review had found. This pitch needs proof that does not depend on listing the places.

### Solution sketch (breadboard)

**Places:** `bundle-sync.mts` · `workflow-doctor.mts` · their tests · the shared reader in `consolidation-migrate.mts` (used, changed only if needed).

**One rule:** below the project root, and below the source bundle root, neither tool goes through a symbolic link. The root itself is resolved
once, so a project reached through a linked folder (such as macOS temporary paths) still works.

| Operation | On a link, or anything not a plain file or folder |
|---|---|
| Sync: list or read the source | refuse the run before writing anything |
| Sync: write, rename or delete in the project, the sync status file included | refuse before the first change; the status file is written to a new file and moved into place |
| Sync: preview | report the refusal; read nothing through it |
| Doctor: read or list | a failed check naming the project-relative path; the other checks go on |
| Doctor: repair | as already built; the backlog file is created only if nothing is there |
| Any error | fixed text: never file content, a link target, a raw system message or an absolute path |

**All or nothing for sync:** the whole plan is checked before the first write, so a refused path cannot leave a half-applied update. A path is
checked again just before it is changed.

**The proof: a link sweep.** One test builds a project and a source bundle, then for each file and folder either tool touches, swaps it for a
link to a marked outside folder, one at a time, and runs sync preview, sync apply, doctor and doctor repair. It passes only if the outside
folder is byte-for-byte and name-for-name unchanged, no marker or outside name appears in the project or the output, and the run reports the
refusal. The list of swapped paths comes from walking the real trees, not from the code.

### Behavior change (owner-visible)

A project that today uses a link anywhere these tools read or write, even one pointing inside the project, will now get a refusal or a failed
check. The workflow creates no links itself. There is no option to turn this off.

### Rabbit holes

**Resolved here**
- Allow links that stay inside the project? → No. One rule is testable; an in-project link can still point at a secret file.
- Guard each found place, or a chokepoint? → Each tool gets one guarded way to read, list and change, and the sweep proves nothing bypasses it.

**Pushed to /plan as risk**
- `bundle-sync --apply` also starts the synced project's skill-sync script. Probe it with the sweep. If it writes through links, return here with its size.
- The sweep's size and run time over a real tree; sampling must not skip a path the tools write.
- Real setups that use links (installed skill folders, shared agent folders): check how `add-skill` lays files down.
- Hard links at a destination: writing a new file and moving it into place also covers them; confirm.

**Pushed to no-go**
- Other scripts (`add-skill`, `graphify`, setup validator, pitch tools, Orca tools); folders swapped by another process during a run beyond the
  re-check; Windows junctions.

### No-gos (this pitch)

- ✗ No new dependency, no new command or option.
- ✗ No change to which files are shipped or synced, or to conflict handling.
- ✗ No change to skill or instruction wording.
- ✗ No claim that the tools are safe on a hostile project in general: the claim is only what the sweep and tests cover.

### Size and checks

Estimated files: the two scripts and their tests (4), the shared reader and its test only if it must change (0 to 2), `README.md`,
`ai-framework/docs/versioning-and-sync.md`, `ai-framework/docs/workflow-doctor.md` (3). About 450 to 800 changed lines, including the 130
already built. Over 15 files or 1,500 lines returns here. Release is a patch, 2.64.1, even though refusals are new: it closes security holes.

No AI-prompt scope. Release 2.64.0's notes already warn; they are updated when 2.64.1 is published.

### Critique findings (auto-populated by /critique for big-batch + AI scopes)

Four Codex workers, run `run_2a89ccc94489`: 22 findings, 8 high. Reports: `critique/`. **The text above is not revised for them.**

**Verified by the coordinator (2.64.0, temporary project, harmless marker):** a **sync preview**, without `--apply`, started from a trusted copy of
the release, **ran the project's own `ai-framework/scripts/skill-sync.mts`**. The code does this on purpose, so a changed contract is checked by
the files on disk. It means no sync run, preview included, is safe on a project that is not trusted. This is not a link problem and the design
above does not address it.

| Findings | Subject (not rerun by the coordinator unless said) |
|---|---|
| S1, A1, K2 | The skill-sync child: a parent guard cannot limit it; it can create vendor wrappers after publication |
| S2 | Git sources: a checkout can run configuration and integrations before any guard |
| S3 | The doctor reads indirectly: its graph check, Git's hook folder, and links named in documents |
| S4, A2 | "All or nothing" is not true today: migrations, receipt, reconciliation and report reset happen after publication |
| S5, K3 | Success output and JSON also carry paths, labels and child text, not only errors |
| S6, K4, K5, K6 | The link sweep misses paths that do not exist yet, other branches, special files, and reads whose result is thrown away |
| K1 | A 2.64.0 project upgrades by running its **old** sync tool, so the fix only protects an upgrade started with the new tool |
| A3 to A6, X1 to X4 | Compatibility tests to keep; files the estimate missed; land before pitch 07; pitch 06 pins this release |

### Bet decision

(Not bet: the owner narrowed the scope.)
