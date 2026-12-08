---
id: the-2-65-1-fix-tests-installed-projects-by-the-shipped-list
type: decision
status: accepted
created: 2026-12-08
updated: 2026-12-08
tags: [bug-fix, testing, installed-project, fixtures, orca]
related: [an-install-fixture-copies-the-shipped-list-not-the-host-tree, fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds, the-2-65-0-fix-covers-three-reported-bugs-only]
alternatives: [copy-project-relations-and-rules-into-the-preflight-fixture]
source: fix-installed-project-tests
---

# Decision: 2.65.1 makes workflow tests pass in installed projects by copying only shipped files

## Summary
2.65.1 (2026-11-30) fixed six workflow tests that failed in an installed project (three visible, three hidden behind local edits) and made
Orca's `collectReport` accept a plain-object payload. Seven code and test files; bug-fix variant, no plan or hill chart.

## Decision
- Object payload: accepted under the same size limit and checks as the string form.
- The upgrade test skips when its baseline commit is absent. Fresh setup and real-dataset tests run only in the source repository.
- Routing fixtures keep the host's choice only in installed projects; source copies always use bundled routes (audit cycle 1, so a local
  route cannot hide a bundle route fault).
- **Design change:** triage planned to copy a project's relations and rules into the preflight fixture. Two audit cycles kept finding holes
  in that copier (an old policy file collision, SSH host key names passing the filter, no size limit). After cycle 2 it was removed: inside
  the copied folders the fixture copies only files in `ai-framework/templates/shipped-files.txt`. See
  [[an-install-fixture-copies-the-shipped-list-not-the-host-tree]].
- A third audit cycle, beyond the bug-fix limit of two, was an owner-approved exception. Cycle 3 finding S6 (the helper reads the shipped
  list following a link, no size limit) was rated should-fix against the reviewer's must-fix: it only selects among regular files the
  released test already copied, prints and writes nothing, and needs a project that replaced its own list with a link. The owner accepted the
  rating and deferred it.

## Limits and open items
- Orca 1.4.253 was not available to confirm the object form end to end.
- The installed-project check used a temporary copy with the affected files replaced; local edits are not replaced by an ordinary sync. It
  did not run the project's application tests or Linux. Windows untested.
- The preflight test no longer checks a project's own skills, rules or relations, and still needs the project's `README.md`.
- Deferred should-fix: object getters and `toJSON` run before validation for direct code callers; `.env` filter tests and letter cases.
- One dispatch was refused for a coordinator input error (`invalid-timeoutMs`) and relaunched after approval.
- Open items live in the pitches followups file, section "From the 2.65.1 installed-project test fix".

## References
- Ship-time log with the audit summary and final verifier: `.project/runs/2026-11-30-fix-installed-project-tests.md`
