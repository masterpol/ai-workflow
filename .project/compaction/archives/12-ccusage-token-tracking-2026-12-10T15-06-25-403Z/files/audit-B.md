# Audit cycle 1 — 12-ccusage-token-tracking (Track B)

Target: commits 0e49016..1688281 (base 541affa). This is a whole-file review of:
- `ai-framework/scripts/runtime/migrate.mts` (pruning the retired collector, repointing the OpenCode plugin)
- `flow-report.mts`, `flow-join.mts` and `flow-render.mts` (tokens now come from `tokens.toon`)
- `withMetricsLease` in `workflow-metrics-state.mts`
- `workflow-capture.mts` and the new `.opencode/plugins/workflow-capture.ts`
- the doctor's wiring checks
- the bundle-sync next step
- the four hook wiring files
- their tests

There is no UI, i18n or AI-prompt scope, so ux-reviewer, i18n-checker and eval-runner did not apply. Orca start returned
`ready`. No Orca worker was used: /build ran with in-session subagents (B3's flow-report part, the B4 docs), and the reviewers
ran as native read-only subagents. Each reviewer worked on its own scratch copy made by `review-bench prepare` (255 files, the
rules included) with one planted canary. All owner gates were pre-approved as recommended picks on 2026-12-10.

Dispatched: code (1 must, 2 should, 1 nit) | security (1 must, 1 should, 1 nit) | test (1 must, 2 should, 3 nit) | cross-pitch (author-run)

Must-fix after verification: 0. Each reviewer's must-fix was its own planted canary, and none of the canaries is in the
repository code:
- code: the compound-command check removed
- security: the post-lease ancestor recheck removed
- test: joined-group parts not validated

## code-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (every change listed is the author's own commit 1688281 or the audit fixes, plus two Finder .DS_Store files; the reviewer worked only in its scratch copy)
prompt-sha256: 08975f6dcf5acdbe40efba013ed7eb9e46eb56295a412c99b1bfab9d8c643786
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (migrate RETIRED_HOOK against the doctor's lacks pattern and bundle-sync's next step; opencode.json result against the plugin file; flow-report lease read against guardedMetricsDeps; flow-join null token cells against flow-render)

## security-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (same result as above; its PoC files stayed under its scratch copy)
prompt-sha256: 3dd1e63c87763c469e8cd8cf2bd5974580c24330b3d8d0d606e65df389d90755
model: claude-opus (opus override)
cross-file interactions: reviewed (flow-report to withMetricsLease to readText; flow-report to readData and projectTokens; flow-join redaction to flow-render escaping; migrate pruning against addMissingHooks and the doctor; capture plugin to resolvePhaseContext)

## test-coverage-checker

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (same result as above; its mutants ran in its own copy and were restored)
prompt-sha256: 480080656b7765847e045f11dcd49b8ac9a0d6494f01d56dfbb4fdee91e025cc
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (migrate against the shipped wiring and addMissingHooks; opencode.json against the plugin file; the doctor's lacks against the bundle-sync message; the flow-report lease read against the metrics-state recheck test)

## cross-pitch-conflict-checker

independent: no
read-only: verified by author-run read-only commands (grep of each changed file's name in the pitch 06 and 11 pitch and plan files)
prompt-sha256: 7b2a6c74b25ba000bb17f606610c6067616cb48c3f4106efca1995f542f7946e
model: author (no dispatch)
cross-file interactions: reviewed (this diff's 52 files against pitch 06, pitch 11 Track A's plan and pitch 13 Track B's planned flow-render work)

Pitch 06 names none of these files. Pitch 11's plan names bundle-sync, the doctor and `.claude/settings.json` only in
Track A, which has shipped (it reads permission counts from settings and does not write them). Tracks B and C have no plan
yet. Pitch 13 Track B will rewrite `flow-render.mts`'s HTML. It is sequenced after this track by its own pitch, so it starts
from these changes.

## Owner-flagged items

- **Code A / security C, can migrate remove a hook the owner wrote?** It never writes outside its fixed file list (security
  PoC). It did prune compound commands that also ran the collector, such as `… & mine.sh`, `$(…)`, backticks, redirections,
  absolute paths and `token-report.mjs.wrapper.mjs`, and the owner's extra work went with them. That is fixed (S1). A hook is
  pruned only when its whole command is a node or bun run of the bundle's own relative collector script. Everything else is
  kept and reported manual.
- **Code B, plugin list shapes.** Tuple, object and unprefixed forms were skipped silently. They are now reported manual and
  left as found (S2).
- **Code C / test B, the token projection.** It is correct both ways: tokens only and usage only. Joined labels with non-slug
  parts are refused (the canary showed the tests catch it).
- **Security A, the ancestor recheck after the lease.** It is in place in the repository. Removing it is the canary, and three
  contract tests fail when it is gone.
- **Security B, a hostile tokens.toon.** Symlinks, FIFOs, oversize files, directories, overflow counts and secret-shaped or
  markup labels are each refused or redacted, and nothing outside `.project/metrics` is read (security PoC).
- **Test C, migrate coverage.** Dry-run no-write, a second-run no-op and a kept wrapped command are all covered. Mixed
  manual-plus-applied results for one file are acknowledged (N2).

## Findings

| ID | Tier | Source | File | Issue | verified | Disposition |
|----|------|--------|------|-------|----------|-------------|
| S1 | should-fix | code, security, test | ai-framework/scripts/runtime/migrate.mts:100 | Compound commands (`&`, `$(…)`, backticks, redirection, an env-prefix substitution), absolute paths and other file names ending in a retired name were pruned with the owner's own work | yes (security PoC: 7 hooks removed) | fixed: only a plain node/bun run of the bundle's relative collector path (`$CLAUDE_PROJECT_DIR/`, `./` or the bundle's `$(git rev-parse --show-toplevel)/`) is pruned; tests cover each case and the old Codex form |
| S2 | should-fix | code | ai-framework/scripts/runtime/migrate.mts:120 | A retired plugin in a tuple, object or unprefixed form was skipped silently | yes (code read) | fixed: reported manual and left as found; test added |
| S3 | should-fix | code, security | ai-framework/scripts/workflow-doctor.mts:1391 | The leftover-wiring check missed `token-report`, `transcript-usage` and `.mjs` | yes | fixed; test added |
| S4 | should-fix | test | ai-framework/scripts/runtime/migrate.mts:126 | The check that the bundle ships the capture plugin had no test | yes (mutant survived) | fixed: test added (missing plugin gives manual and no write) |
| S5 | should-fix | test | ai-framework/scripts/bundle-sync.mts:838 | The retired-plugin next step had no test | yes | fixed: test added |
| N1 | nit | code | ai-framework/scripts/runtime/migrate.mts:99 | A hook group that was already empty was dropped and counted as a change | yes | fixed: only groups this prune emptied are removed; test added |
| N2 | nit | test | ai-framework/scripts/runtime/migrate.mts:204 | One file can get both a manual and an applied entry | yes | acknowledged (both are true; bundle-sync lists manual entries as next steps) |
| N3 | nit | test | ai-framework/scripts/flow-report.mts:50 | The sourceBytes re-check survives removal because `readData` already caps the size | yes (mutant survived) | acknowledged (defence in depth, kept) |
| N4 | nit | code | ai-framework/scripts/runtime/migrate.mts:95 | A flat retired hook (no group) is neither pruned nor reported | yes (code read) | acknowledged (neither host writes that form) |
| R1 | refuted | code | ai-framework/scripts/runtime/migrate.mts:100 | Compound `;` command pruned | canary | planted canary, not in repo |
| R2 | refuted | security | ai-framework/scripts/workflow-metrics-state.mts:649 | No ancestor recheck after the lease | canary | planted canary, not in repo |
| R3 | refuted | test | ai-framework/scripts/flow-join.mts:92 | Joined-group parts not validated | canary | planted canary, not in repo |

## Evidence

- **Tests after the fixes.** migrate, doctor and upgrade: 194 of 194. bundle-sync with migrate: 115 of 115. B3 suites (flow,
  migrate, bundle-sync, doctor, token-usage-report, workflow-metrics): 402 of 402 before the fixes.
- **Live run.** `flow-report.mts --root .` exits 0 on real data. It shows a joined `12-… + 13-…` row and an `(unattributed)`
  row per vendor, and phase and scope token cells read "not split by phase".
- **Clean clone.** See the ship verification in SHIPPED.md.
- **Cycle 2 not run.** There is no must-fix, and each fix has its own guard test.
