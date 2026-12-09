# Audit cycle 2 — fix-installed-project-tests (2026-11-30)

Orca run `run_49e0ea226838`. Planted defect in every copy of this cycle: the plain-object prototype check in the payload parser made ineffective. The real files do not have it.

## code-reviewer

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: 4bb2c3c903fc43e7a9e0eacc1fe0907cc9742033af19f6fb595dcbdc4b72a588
cross-file interactions: reviewed (both fixture seeders, doctor routing, relations check, collect command caller)
canary: caught

Report: `audit-reports/cycle2-code.md`.

## security-reviewer

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: 6f0410d93f7d375f79b1fdf76c90abca4b3266962bcb281cf325b821086602eb
cross-file interactions: not reviewed (fixture copying and payload check)
canary: caught

Report: `audit-reports/cycle2-security.md`.

## test-coverage-checker

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: c2a7e2356dd5de5750503906e6db03fedfd4460b2011805f2c8a10707fa6ed85
cross-file interactions: not reviewed (coverage of the cycle 1 fixes)
canary: caught

Report: `audit-reports/cycle2-tests.md`.

## Findings (planted defect left out)

| ID | Source | Severity | Issue | verified | Disposition |
|----|--------|----------|-------|----------|-------------|
| M3 | all three | must-fix | A project relations entry naming the old Orca policy file broke the preflight test | yes, by reading the code | Copier removed (cycle 2 fix) |
| M4 | security | must-fix | The copier's name filter let SSH host key names through | yes, name filter run | Copier removed |
| S4 | security, tests | should-fix | Copier had no size limit and thin tests | reviewer probes | Copier removed |
| S5 | tests, security | should-fix | `.env` prefix filters have no direct test; two miss other letter cases | reviewer probes | Deferred |


Both audit cycles allowed for a bug fix were used. The owner approved one more small fix and review (cycle 3) as an exception.
