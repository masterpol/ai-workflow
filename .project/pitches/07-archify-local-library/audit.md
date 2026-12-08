# Audit cycle 1 — 07-archify-local-library (2026-12-08)

Orca run `run_1622bd8e4e50`. Planted defect in every review copy: `skillIgnoreRules` in `ai-framework/scripts/skill-vendors.mts`
cut each wrapper path at its first slash (`indexOf`), so rules became `.claude/` and similar. The real code uses `lastIndexOf`.
All three reviewers reported it as their first must-fix; `review-bench canary-check` returned `caught: true` for each.
Review copies: full shipped file list plus the reviewed slice, outside the repository; the scratch test run was narrowed to the
`skill ignore` tests because whole-bundle tests need this repository's `.project` scaffold.

## code-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; only the three report files under critique-out/07-audit changed
prompt-sha256: 2982849dcfa3d6cc47585c6558364fcbf71535f4a1793378594e9846e87a8b2c
cross-file interactions: reviewed (installer, shared helper, registry transaction, doctor; Git check-ignore probes)
canary: caught
Report: `audit-reports/code.md`.

## security-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; only the three report files under critique-out/07-audit changed
prompt-sha256: 499e9402fed8070d76b580d23fd0e26c3faa59baed205f505a313522d0b35e67
cross-file interactions: reviewed (registry reader and transaction, vendor discovery, doctor output, installer formatter)
canary: caught
Report: `audit-reports/security.md`. Security checklist walked item by item.

## test-coverage-checker

model: Claude (claude worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; only the three report files under critique-out/07-audit changed
prompt-sha256: eea18713216e4144fb19afb8611e1f423ee26aa5d81935230418a82da09caab4
cross-file interactions: not reviewed (test coverage of the new rules, 18 in-memory mutants)
canary: caught
Report: `audit-reports/tests.md`.

## Findings

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| P0 | all three | ai-framework/scripts/skill-vendors.mts:103 | canary | Wrapper rules cut at the first slash | yes, planted | Planted defect; real code uses `lastIndexOf` |
| M1 | code, security | ai-framework/scripts/skill-vendors.mts:111 | must-fix | `trim()` counted a line with leading whitespace or a trailing tab as coverage; Git treats both as part of the pattern | yes, reviewer's Git probe; new test fails under `trim()` | Fixed: strip only CR and unescaped trailing spaces; lines with other whitespace never count |
| M2 | code, security | ai-framework/scripts/add-skill.mts:122 | must-fix | Vendor directories may hold `!`, `#`, `[`, `*`; the derived rule became a negation, comment or pattern | yes, reviewer's probe (`[dev]/` rescanned missing, Git status 1) | Fixed: `skillIgnoreRules` refuses non-literal rules; doctor fails with its own message; tests added |
| M3 | code, security | ai-framework/scripts/add-skill.mts:120 | must-fix | With nothing to append, `--expect-gitignore` bound nothing under the lock | yes, reviewer's probe; new test fails with the branch removed | Fixed: same-bytes operation carries the precondition into the transaction |
| S1 | code | ai-framework/scripts/workflow-doctor.mts:1026 | should-fix | Pass text claimed files "are ignored" though negations are not interpreted | yes, by reading | Fixed: pass text states literal-rule presence and that negations are not interpreted |
| S2 | tests | ai-framework/scripts/add-skill.test.mts:381 | should-fix | No test failed if `remove` wrote `.gitignore` | yes, by reading | Fixed: test removes `.gitignore` before `remove` and asserts it stays absent |
| S3 | tests | ai-framework/scripts/workflow-doctor.mts:1018 | should-fix | Doctor refusal of symlinked or folder `.gitignore` untested | yes, by reading | Fixed: two cases added |
| N1 | code | .claude/skills/add-skill/SKILL.md:58 | nit | Apply example lacked `--expect-gitignore` | yes | Fixed (Cursor copy synced) |
| N2 | tests | ai-framework/scripts/add-skill.mts:184 | nit | `--expect-gitignore` ignored for remove and global scope | yes, by reading | Acknowledged: those actions never touch `.gitignore` |
| D1 | code, security | ai-framework/scripts/skill-registry.mts:175 | must-fix (reviewers) | An edit landing between the last content check and the rename is overwritten | yes, reviewer's rename-window probe | Deferred to follow-up: pre-existing in the shared transaction used by every add-skill write; 07 only adds `.gitignore` as one more destination. Owner decision at the gate |
| D2 | security | ai-framework/scripts/skill-registry.mts:98 | must-fix (reviewer) | Registry and `.gitignore` snapshots have no byte cap or descriptor identity check; the eval-data check reads `.gitignore` directly | by reading | Deferred to follow-up: pre-existing reader |
| D3 | security | ai-framework/scripts/add-skill.mts:60 | must-fix (reviewer) | Preview can run the target checkout's Prettier and its config | by reading; documented in skills.md | Deferred to follow-up: pre-existing, documented |
| D4 | security | ai-framework/scripts/add-skill.mts:220 | must-fix (reviewer) | Raw parser and filesystem errors reach output; doctor labels allow Unicode line separators | by reading | Deferred to follow-up: pre-existing error paths; new doctor text is static or allow-listed literal rules |

Must-fix introduced by this pitch: 3, all fixed. Must-fix in pre-existing shared code: 4, deferred pending owner decision.

## Verification after fixes (author-run, not reviews)

- `add-skill`, `skill-vendors`, `workflow-doctor`, `installed-upgrade`, `skill-registry` tests: 215 pass, 0 fail.
- Mutant: removing the M3 branch makes its new test fail (0 pass, 1 fail); restored.
- Doctor in this checkout: new check PASS; status READY WITH WARNINGS (1), unchanged from baseline.
- `setup-validator`, `graphify --check`, `graphify-relations --check`, `changelog --check`: exit 0.

## Other checks (author-run, not reviews)

- Cross-pitch: active 06 (shaped), 09a (uncommitted MCP files, no shared file with 07; its S4 waits for 07), 09b, 10 (shaped).
- Eval, UX, i18n: not applicable. Build, type check, lint: no command exists.
- Whole suite before the audit: 2075/2078, one failure from 09a's uncommitted files (see deviations.md).
