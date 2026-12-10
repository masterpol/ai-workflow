# Audit cycles 1–2 — 11-state-multi-page (Track A)

Target: commits 74cfd98..cabb9be (base 5d3773d), whole-file review of `ai-framework/scripts/facts-pages.mts`, `facts-ci.mts`,
`facts-deploy.mts`, `facts-gather.mts` 1-60 and 420-560, `bundle-sync.mts` 355-445, and their tests. No UI, i18n or AI-prompt scope;
ux-reviewer, i18n-checker and eval-runner did not apply. Orca start returned `ready`; reviewers ran as native read-only subagents on
scratch copies made by `review-bench prepare`, each with one planted canary.

Dispatched: code (2 must, 4 should, 3 nit) | security (1 must, 2 should, 5 nit) | test (2 must, 2 should, 2 nit) | cross-pitch (2 pure, 4 adjacent or shared) | cycle-2 security re-check (0 must, 0 should, 2 nit)

Must-fix after verification: 3 (all fixed in cycle 1). The two "must-fix" items in each of code and test that cited
`facts-ci.mts:160` and `facts-deploy.mts:33` were the planted canaries, not defects in the repository.

## code-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (clean true)
prompt-sha256: 4b8a3f3cabb9e010385a76ec3f6d9ba4879cab1b1ead7211a5df8b0fc011f378
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (facts-gather to facts-pages, facts-ci, facts-deploy; bundle-sync to stateDeliveries)

Note: `ai-framework/rules/coding-standards.md` and `boundaries.md` were not in the scratch copy; the reviewer walked general standards.

## security-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (clean true)
prompt-sha256: f5e1ba76be7669c36b3fdaf13e6df5e32b6b351d46c75ed1126bc15dcd2cc225
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (read helper, writeReport, bundle-sync reset by receipt)

Note: `ai-framework/rules/security.md` was not in the scratch copy; the reviewer walked the contract in the prompt.

## test-coverage-checker

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (clean true)
prompt-sha256: 51b1d1c3e245aea16c7ae620583182f12f11fc1b2ee91b3debcec8a02b9977e4
model: claude-haiku (haiku override)
cross-file interactions: reviewed (receiptFor and stateDeliveries agree)

Note: `ai-framework/rules/testing.md` was not in the scratch copy; checklist sections unverified, substitute checks listed in the report.

## cross-pitch-conflict-checker

independent: no
read-only: verified by review-bench guard snapshot/check (clean true)
prompt-sha256: 97234b6a58d99867c6363b6367028091fe0966aa34136268ee9468ddfc27863d (summary of the inline dispatch prompt)
model: claude-haiku (haiku override)
cross-file interactions: reviewed (plan file lists of pitches 06 and 12 against this diff)

## Findings

| ID | Tier | Source | File | Issue | verified | Disposition |
|----|------|--------|------|-------|----------|-------------|
| M1 | must-fix | security | ai-framework/scripts/facts-deploy.mts:184 | `\s*` scan with `m` flag is cubic; a render.yaml of blank lines hangs `/state` | yes (2000 newlines 1556 ms) | fixed: line-based `renderServices` |
| M2 | must-fix | code, test | ai-framework/scripts/facts-ci.mts:113 | inline `environment: {name, url}` copied into the page | yes (probe) | fixed: plain names only, rest counted |
| M3 | must-fix | code, security | ai-framework/scripts/facts-deploy.mts:239, facts-ci.mts:189 | repeated names reuse node ids (k8s Deployment and Service `web`) | yes (code read) | fixed: positional ids, duplicate jobs skipped |
| S1 | should-fix | code, security | ai-framework/scripts/facts-ci.mts:91 | same-indent `needs:` / `on:` lists dropped uncounted | yes (probe) | fixed |
| S2 | should-fix | code, security | ai-framework/scripts/facts-deploy.mts:184 | render.yaml lists databases, disks and env var names as services | yes | fixed with M1 |
| S3 | should-fix | test | ai-framework/scripts/facts-deploy.mts:46 | flow `services: {…}` not counted | yes (probe) | fixed |
| S4 | should-fix | code | ai-framework/scripts/facts-pages.mts:152 | refused relations entries vanish uncounted | plausible | fixed: subtitle says "At least" |
| S5 | should-fix | test | ai-framework/scripts/facts-ci.test.mts | no test of a symlinked workflows or docs directory | yes | deferred → followups (segment checks are code-reviewed) |
| S6 | should-fix | cross-pitch | ai-framework/scripts/workflow-doctor.mts, ai-framework/templates/shipped-files.txt | pure overlap with pitch 12 S1/S4 plans | yes (plan lines) | merge order: 11 is on HEAD; 12 rebases and appends |
| S7 | should-fix | cross-pitch | README.md, .project/status.md | shared edits with pitch 12 | yes | hand merge at 12's commit; status row updated at ship |
| N1 | nit | security, code | ai-framework/scripts/facts-deploy.mts:81 | flow depends_on duplicates; needs not deduped | yes | fixed (dedupe and cap) |
| N2 | nit | code, security | ai-framework/scripts/facts-deploy.mts:213 | linked Dockerfile counted as a platform | yes | fixed |
| N3 | nit | code, test | ai-framework/scripts/facts-deploy.mts:148, facts-pages.mts:205 | slice before sort | yes | fixed |
| N4 | nit | test | ai-framework/scripts/facts-gather.mts:89 | read helper lacks O_NOFOLLOW between check and read | plausible | acknowledged (pre-existing helper, not in this diff) |
| N5 | nit | code | ai-framework/scripts/facts-gather.mts:518 | pages written one by one; a refusal mid-way leaves the map stale | yes | acknowledged |
| N6 | nit | code | facts-*.mts | duplicated `fit`/`scalar`/`indentOf`, long lines | yes | acknowledged → cooldown |
| R1 | refuted | security | ai-framework/scripts/facts-pages.mts:208 | symlinked runbook doc listed | canary | planted canary, not in repo |
| R2 | refuted | code | ai-framework/scripts/facts-ci.mts:160 | jobDepths off by one | canary | planted canary, not in repo |
| R3 | refuted | test | ai-framework/scripts/facts-deploy.mts:33 | image tag taken as name | canary | planted canary, not in repo |

## Evidence

- Regression tests: two `audit:` tests in `facts-ci.test.mts` and two in `facts-deploy.test.mts`. With the HEAD sources restored
  they fail (pass 0, fail 3); with the fixes, the four collector suites pass 74 of 74.
- Cycle 2: a fresh security reviewer re-checked the patch. All five fix groups PASS; timing probes on 200k-character inputs
  finished in 31 ms or less; no regression (a same-indent `steps:` list does not feed `needs`). Its two nits were fixed.
- Repo guard: clean before and after both cycles.
