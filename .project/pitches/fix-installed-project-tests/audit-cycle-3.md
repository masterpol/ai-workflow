# Audit cycle 3 — fix-installed-project-tests (2026-11-30)

Orca run `run_49e0ea226838`. Planted defect in every copy of this cycle: the shipped-list membership check removed from the fixture file filter. The real files do not have it.

## code-reviewer

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: e2ab653d6116cb84cb2ee5f08fe3987602c6c7eb98de87f966470575a9b04f91
cross-file interactions: reviewed (copyTree behaviour, shipped-list ownership and its test, doctor assertions against the released test)
canary: caught

Report: `audit-reports/cycle3-code.md`.

## security-reviewer

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: 3a626ca77e1409bef29caf6d6adffb47a1b1faa93b9833c0c09fccd525e8e95f
cross-file interactions: not reviewed (the fixture copy helper only)
canary: caught

Report: `audit-reports/cycle3-security.md`.

## test-coverage-checker

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: c33524ed4fdab0a44a2695e8965ec666f09a7a0a87f4858322770d97d5fc5571
cross-file interactions: not reviewed (coverage of the helper)
canary: caught

Report: `audit-reports/cycle3-tests.md`.

## Findings (planted defect left out)

| ID | Source | Severity | Issue | verified | Disposition |
|----|--------|----------|-------|----------|-------------|
| S6 | security (rated must-fix) | should-fix | The helper reads the shipped list following a link, with no size limit | yes, by reading the code | Deferred, see below |
| A2 | tests | acknowledged | No test fails if the name filters, the owned-skill filter or the folder check is widened | reviewer mutants | Noted |
| A3 | code | acknowledged | A project with no `README.md` fails this test; the released test did too | reviewer runs | Noted |


**S6 rating (coordinator, differs from the reviewer).** The security reviewer rated it must-fix. Rated should-fix here, below the must-fix
tier of high or critical security: the list only chooses among regular files inside the copied folders (links there are skipped), which the
released test copied in full; its content is not printed or written; it needs a project that replaced its own shipped list with a link, and
that project's code already runs in these tests. A very large or blocking file there could stall the test. The owner decides at the audit gate.
