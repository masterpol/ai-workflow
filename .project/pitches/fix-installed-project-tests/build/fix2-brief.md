# Brief: replace the fixture copier (approved exception after audit cycle 2)

You are the only writer. The checkout holds uncommitted work; keep it. Change only `ai-framework/scripts/orca-preflight.test.mts`.

Problem: in an installed project, "doctor validates the toon Orca policy" copies whole directory trees, project-owned skills, agents and rules
included, without the project's relations, so the fixture's knowledge check fails. The current fix copies the project's relations and every
file they name. Two reviews found problems in that copier. **Remove it completely.**

Do this instead: start from the released version of the file (`git show HEAD:ai-framework/scripts/orca-preflight.test.mts`, read only; write the
result with your editor). Inside the copied directory trees, copy only files listed in the bundle's `ai-framework/templates/shipped-files.txt`
(and the directories leading to them), so the fixture is a workflow-only install in the source repository and in an installed project alike.
Keep the released name filters, the host-owned skill filter, the explicit top-level files and every assertion. A listed file the project has
removed is simply absent. Do not copy `.project/relations.toon`, `.project/rules` or anything a project file names. Add no new reader of
project content beyond the shipped list itself.

Add a small persisted test of the filter with made-up paths in a temporary fixture: a listed file is copied; an unlisted project skill, agent
and rule-like file under a copied tree, and an unlisted file with a key-like name, are not. It must fail if the list check is removed.

## Exits

- A disposable installed-style copy with a project-only skill and a project relations file: the doctor test fails with the released file and
  passes with yours.
- `node --test ai-framework/scripts/orca-preflight.test.mts`, nothing skipped in this repository; the new test fails when the list check is removed.
- `node ai-framework/hooks/scripts/pre-ship-verify.mts`, nothing excluded.

## Rules

As in `brief.md`. No production script changes.
