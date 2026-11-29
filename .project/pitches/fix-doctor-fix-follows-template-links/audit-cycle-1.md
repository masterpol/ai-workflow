# Audit of the combined 2.64.1 fix, cycle 1 of 3: OPEN, incomplete

2026-11-29. Orca run `run_b9a2c13cca5e`. Codex wrote the code, so no reviewer is Codex. The coordinator (Claude) also made three small
corrections during the build. **One confirmed must-fix. The code review is not completed.** The earlier `audit.md` covers the first doctor fix only.

## Security reviewer

model: claude-sonnet-5-5 (medium), Claude
independent: yes
read-only: verified by scratch copy and repository guard (clean at collection)
prompt-sha256: 900e7b239a4fe0a81454c4e261ee68b63610f710336f05a3b40108f6a50822d5
cross-file interactions: reviewed (sync, the doctor, their imported modules and the skill-sync child)
canary: caught

Its finding 1 is the planted defect (the `VERSION` check is present in the real code). [Report](audit-reports/link-security.md)

## Test coverage reviewer

model: opencode-go/minimax-m3 requested, OpenCode (its screen showed MiniMax-M3)
independent: yes
read-only: verified by scratch copy and repository guard (clean at collection)
prompt-sha256: 3594cf9ed3d2b8074d6af5368f577fe8f170c839c05ce13d3584c09718952984
cross-file interactions: reviewed (both scripts, their tests and the guides)
canary: caught

Its F1 is the planted defect. [Report](audit-reports/link-tests.md)

## Cross-file and cross-pitch reviewer

model: claude-sonnet-5-5 (medium), Claude
independent: no (no planted defect by design)
read-only: verified by scratch copy and repository guard (clean at collection)
prompt-sha256: f7cf163a9ae7d698eda2b2441c188cae5c18ad5d1d021fb8b02f78b581b7be1d
cross-file interactions: reviewed; no caller or parser breaks on a changed message, field or helper
canary: none

[Report](audit-reports/link-cross.md)

## Code reviewer

model: opencode-go/kimi-k2.7-code requested; the model that ran is unconfirmed
independent: not-completed
read-only: verified by scratch copy and repository guard (clean when the other reviews were collected; this worker is still listed active)
prompt-sha256: b6eabe6da8f1692b3be306d8406fb1e72e4e89c93973c1d860b0523b441a5ad1
cross-file interactions: not reviewed

OpenCode worker `ctx_5ddd9cf0c0bf` (kimi requested). Its screen showed "Reconnecting to the server automatically", a different model label
("Seaglass Alpha Free"), the same 61 lines on every look and no probe files. **Likely cause, coordinator error:** it freed OpenCode's port for
the second OpenCode reviewer after the first had started. Not confirmed. `worker-release` refused (`dispatch_inactive`: still active; Orca
suggests `worker-stop`). It was **not stopped** (owner rule: never close a running worker). A Claude retry was refused (`task-already-owned`,
route `resume`). No workaround was tried.

## Findings

| ID | Severity | Finding | verified |
|----|----------|---------|----------|
| M1 | must-fix | A broken `skill-defaults.json` or `skill-vendors.json`, or a link to a broken outside `.json`, makes the doctor crash and print part of it. Static JSON imports in `skill-defaults.mts` and `skill-vendors.mts` run before the doctor's handling. Present in 2.64.0 and in the fix. Within claim 5. | yes, coordinator, both files, both versions |
| T1 | should-fix | No test fails when the existing destination link check in sync's apply is removed; the removal overwrites an outside file. The check predates this change. | partly: line exists in 2.64.0; mutation is the reviewer's |
| T2 | should-fix | No test for the doctor's message when a JSON file cannot be read; the separate text check still prints the raw system message with a full path (predates). | partly: a planted raw message broke no test (coordinator) |
| C1 | should-fix | `ai-framework/scripts/runtime/README.md` still says `--fix` follows template links. | yes |
| C2 | should-fix | The `/bundle-sync` skill still runs the project's own tool, calls the preview read-only and has no trust sentence. Skill wording is a pitch no-go: needs an owner decision. | no |
| C3 | should-fix | Plain doctor now fails on hard-linked or over-64 KiB templates; the message does not say why. Introduced. | no |
| C4 | acknowledged | Status file can lose group write permission (umask). Introduced. | no |
| S1 | follow-up | **Apply writes through a hard-linked project file to an outside file.** Not claimed. | yes, both versions |
| S2 | follow-up | Sync `--json` carries the child's parser text; preview lists through a linked parent; a pipe hangs sync; case rename overwrites an existing temp file. Not claimed. | no |
| X1 | order | Pitch 07 plans an edit to `workflow-doctor.mts`: land this first. Pitch 06's plan runs the project's old sync first, which lacks these fixes. | no (07 has no plan yet) |
| T3 | acknowledged | Guide sentences have no test; sweep does not exercise a bad value in `modes.json`. A third test claim (the walk check is dead code) overlooks that it also guards the project side: not removed, untested there. | no |

## Correction to build evidence

The build record says the full-copy check found parser text for 0 of 21 JSON paths with the fix. **That check was flawed**: it ran the doctor
from a separate tool folder, so the project's two imported files were never loaded. M1 shows two paths that leak.

## Why this stops here

M1 needs changes to two files outside the plan (`skill-defaults.mts`, `skill-vendors.mts`), and the plan stops at an eighth source file.
With T1 the change would also pass the 600-line limit (565 now).
