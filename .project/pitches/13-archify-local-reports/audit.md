# Audit cycle 1 — 13-archify-local-reports (Track A)

Target: commits c6d62c4..1ad593f (base d450dbe). Whole-file review of `ai-framework/scripts/archify-draft.mts` (new),
`workflow-metrics-report.mts`, `workflow-metrics.mts`, the write path of `token-usage-report.mts`, `facts-gather.mts`
`writeReport`, their tests, and `ai-framework/integrations/workflow-metrics.md`. There is no UI, i18n or AI-prompt scope, so
ux-reviewer, i18n-checker and eval-runner did not apply. Orca start returned `ready`. No Orca worker edited this pitch, so the
reviewers ran as native read-only subagents. Each worked on its own scratch copy made by `review-bench prepare` (67 files, the
rules included) with one planted canary. /build also ran with in-session subagents, not Orca workers.

Dispatched: code (1 must, 4 should, 3 nit) | security (0 must, 3 should, 3 nit; incomplete, retried narrowly: 1 must, 1 nit) |
test (1 must, 3 should, 5 nit) | cross-pitch (4 "must", 3 should, 2 nit; refuted, see R1)

Must-fix after verification: 0. Each reviewer's must-fix was its planted canary, and the repository code does not have them:
- `windowText` printing the same day twice
- the directory re-check comparing only for a symlink
- the facts-gather message mapping removed
- one receipt used for every /state draft

The cross-pitch must-fixes came from a stale local `main` (R1).

## code-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (clean, HEAD and status unchanged)
prompt-sha256: 6c5e8afc04f831c53eeab20a17c12fb62f579ae30d0bd7feed1d000f4f6fb2b6
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (archify-draft with its three callers; workflow-metrics.mts against generateReport result fields; lease to draft write)

## security-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (clean)
prompt-sha256: d4f762b5b7f8c9efb8177a16789020f0cbba008987bf3aa625634adbe8e89a5f; narrow retry d26237a6729fc63d0ddb41a0d57a382cee9e8d581492ba6082d4e76dc34683a8
model: claude-sonnet (sonnet override), both passes
cross-file interactions: reviewed (receipt option from the three callers to writeOwned; ArchifyDraftError mapping in facts-gather and token-usage-report; validState bounds that the draft builder relies on)

The first pass reported INCOMPLETE because it did not get to the facts-gather tests, run the suite or audit dependencies. A
narrow retry covered the facts-gather write path and its race tests on a second scratch copy with its own canary. The retry
caught that canary and judged that the race hooks moved to `openSync` still exercise the guards. No dependency changed in
this pitch, so no dependency audit was needed.

## test-coverage-checker

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (clean); mutants ran in its own copies under the scratch folder
prompt-sha256: 2f2cbc790d30cc4d61c86a33ee794e0ab91e0c36e2a349c4d9f60e580cb71920
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (S1 and S4 exit criteria mapped to tests; 20 guard mutants across archify-draft, facts-gather and the draft builder)

## cross-pitch-conflict-checker

independent: no
read-only: verified by review-bench guard snapshot/check (read-only git commands only)
prompt-sha256: 7916476ca1da79a0f2e349ca94ae6b82ae7b97a7d2516c0cbfbec9a177d7d359
model: claude-haiku (haiku override)
cross-file interactions: reviewed (this diff against the planned files of pitches 06, 11, 12 and the open README branch)

## Owner-flagged items

- **A, the two-hash marker.** Its crash orderings are safe, and all three reviewers walked them. A foreign writer gains
  nothing: anyone who can write a valid marker can already write the data. The real defect was the concurrent-run race. A
  second run restored a stale marker over the first run's record, so the next run refused the file (S1, reproduced by
  security and test). Fixed with a compare-and-swap marker publish. One foreign-marker case is also fixed (S3).
- **B, draft failure after the Markdown.** A real caller defect with no data loss: stdout stayed empty and the exit code was
  1 (S2). Fixed.
- **C, untrusted text in the draft.** No value bypasses `inert` or `inertProse` (all three reviewers traced every field).
  Control and bidi characters are now stripped too (N1). The `_`→`-` collision and possible autolinking of bare URLs are
  acknowledged (N3).

## Findings

| ID | Tier | Source | File | Issue | verified | Disposition |
|----|------|--------|------|-------|----------|-------------|
| S1 | should-fix | code, security, test | ai-framework/scripts/archify-draft.mts:220 | Drafts are written after the lease, so two runs interleave. Run B restores its stale prior marker over run A's, and the next run refuses the file. | yes (security and test PoCs; new race test red without the check) | fixed: `publishMarker` only replaces a marker that still holds what this call read (compare-and-swap); the losing run fails with "changed while it was written" |
| S2 | should-fix | code, security, test | ai-framework/scripts/workflow-metrics-report.mts:207 | A draft failure after the Markdown was replaced returned `written:false`, so stdout stayed empty with exit 1, and the message never said the Markdown was current | yes (code CLI repro: rc=1, 0 bytes) | fixed: output returned with `draftError`; json/markdown exit 0, explainer exits 1; the stderr line names workflow-usage.md as updated; draft written before chart data |
| S3 | should-fix | code, test | ai-framework/scripts/archify-draft.mts:279 | A foreign marker on a new file with no receipt published the data once, then every later run refused it, naming the data file | yes (test `foreign.mts` repro) | fixed for callers without a receipt (refused up front, naming the marker); with a receipt the delivery can still prove the file, so pitch 11's contract is kept |
| S4 | should-fix | code, security | ai-framework/scripts/workflow-metrics-report.mts:187 | The producer bound is 4 MiB but `writeOwned` defaults to 1 MiB | yes (code read) | fixed: `maxBytes: LIMITS.stateBytes` |
| S5 | should-fix | code | ai-framework/scripts/archify-draft.mts:124 | Two first runs race on `mkdirSync`, giving a raw EEXIST | yes (code read) | fixed: EEXIST falls through to the lstat check |
| S6 | should-fix | test | ai-framework/scripts/workflow-metrics-report.test.mts | Surviving mutants: chart block, unique id suffixes, the visible "…" cut, chart date filter, retention facts, `inertProse` on notes; in archify-draft, the chain re-check before a markerless publish and the foreign check inside `publishMarker` | yes (test reviewer mutants) | deferred → followups |
| S7 | should-fix | cross-pitch | ai-framework/templates/shipped-files.txt | The README branch (from the same base d450dbe) adds 2 lines | yes (`git diff --stat d450dbe claude/readme-professional-1796876281`) | merge order: regenerate the list after the README branch lands |
| N1 | nit | security | ai-framework/scripts/archify-draft.mts:40 | `inert` kept newlines, controls and bidi characters | yes | fixed (control, format and line-separator characters become one space; test added) |
| N2 | nit | code, security, test | ai-framework/scripts/archify-draft.mts:216 | Temp files left by a crash are never removed | yes | acknowledged → followups |
| N3 | nit | code, test | ai-framework/scripts/archify-draft.mts:41 | `_`→`-` makes `a_b` and `a-b` identical in the draft; bare `https://` labels may autolink in Archify | yes / unverified | acknowledged → followups |
| N4 | nit | code | ai-framework/scripts/archify-draft.mts:235 | `writeOwned` is about 90 lines (one write transaction) | yes | acknowledged (cohesion exception logged in plan deviations) |
| N5 | nit | code | ai-framework/scripts/workflow-metrics-report.mts:163 | `emptyCallout` title is passed then cleared; summary reads "Unavailable ships recorded" when ships are unknown | yes | acknowledged |
| N6 | nit | test | ai-framework/scripts/archify-draft.test.mts:255 | The crash test writes the two-hash marker by hand; only the next test proves the ordering | yes | acknowledged |
| N7 | nit | test, security | ai-framework/scripts/facts-gather.test.mts:535 | The third race test removed `root`, not `root3` (temp folder leak) | yes | fixed |
| N8 | nit | code | ai-framework/scripts/archify-draft.mts:124 | `.project/reports` is created with the default mode; the metrics folder is 0700 | yes | acknowledged (report output is meant to be read) |
| N9 | nit | code, security | ai-framework/scripts/facts-gather.mts:400 | The error mapping keys on an exact message; non-draft errors are rethrown raw | yes | acknowledged |
| N10 | nit | cross-pitch | ai-framework/scripts/workflow-metrics-report.mts | Pitch 12 B2 must keep metrics-lock (already stated in 12 pitch.md); 11 Track B should use archify-draft | yes | acknowledged → noted for those plans |
| R1 | refuted | cross-pitch | facts-gather.mts, token-usage-report.mts, status.md | "Pure overlap" with the README branch | no: the reviewer diffed against a stale local `main`; from the shared base the README branch touches only README.md, two new docs, shipped-files.txt and graphify-out | refuted |
| R2 | refuted | code | ai-framework/scripts/workflow-metrics-report.mts:132 | `windowText` prints one day twice | canary | planted canary, not in repo |
| R3 | refuted | security | ai-framework/scripts/archify-draft.mts:141 | Chain (dev, ino) never compared | canary | planted canary, not in repo |
| R4 | refuted | test | ai-framework/scripts/facts-gather.test.mts:146 | Symlink message case no longer mapped | canary | planted canary, not in repo |
| R5 | refuted | security (retry) | ai-framework/scripts/facts-gather.mts:397 | One receipt used for every draft | canary | planted canary, not in repo |

## Evidence

- **Mutant proofs.** Removing the compare-and-swap, the up-front foreign-marker refusal, or the `draftError` return each adds
  one failing test (cumulative 1, 2, 3 failures). With the fixes, archify-draft, workflow-metrics-report, workflow-metrics,
  token-tool and facts-gather pass 144 of 144, plus the new `inert` assertion.
- **New tests.** One race test (run A completes inside run B's marker write, so B fails and A's file stays owned). The
  foreign-marker test now covers both the refusal without a receipt and the publish with one. The writer-failure test checks
  the CLI exit codes, stdout and stderr.
- **Clean clone.** `pre-ship-verify` exit 0 in a clean clone of 2a50dee with `ai-workflow.toon` copied in: 3209 tests, 3195
  pass, 0 fail, 14 skipped (Archify-dependent; they run in this checkout). Knowledge graph, process relations, doctor and
  diff-sanity all passed.
- **Cycle 2 not run.** There is no must-fix, and each fix has its own guard test.
