---
id: add-skill-git-ignores-installed-skill-packages
type: decision
status: accepted
created: 2026-12-08
updated: 2026-12-08
tags: [add-skill, gitignore, instance-data, skills, workflow-doctor, transactions, workflow-tooling]
related: [archify-renders-the-state-report, a-literal-gitignore-check-must-follow-gits-line-rules, a-writer-reinspects-the-target-at-the-publish-step, installed-skill-wrappers-ship-as-orphans, local-eval-data-is-gitignored, zsh-does-not-split-a-command-held-in-a-variable]
alternatives: [blanket-ignore-of-every-vendor-skill-folder, repo-wide-cleanup-of-already-committed-packages]
source: 07-archify-local-library
---

# Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0)

## Summary
2.66.0 (2026-12-08). Installed skill packages, Archify above all, were landing as tracked source in projects (601 tracked Archify
files against 390 project TypeScript files in one case). [[archify-renders-the-state-report]] already said packages are instance
data; this pitch enforces it. Project-scope `add-skill` install, update, enable and disable now append the missing `.gitignore`
rules for `.project/skills/packages/` and each installed skill's wrapper folders, in the same transaction as the package files.
The doctor's new `.gitignore (skill packages)` check fails when a rule is missing.

## Decision
- **Append only.** Existing `.gitignore` lines are never removed or reordered. Rules are literal lines that follow Git's line
  rules; comment, negation and glob lines do not count as covering, a parent folder line covers its children, and vendor folder
  names that are Git syntax are refused. See [[a-literal-gitignore-check-must-follow-gits-line-rules]].
- **Per-skill wrapper rules, not a blanket `.claude/skills/*/`,** so canonical workflow skills are never ignored by accident.
  Wrapper rules are required only for skills the registry lists at project scope; a project with only global skills passes.
- **`--expect-gitignore <hash>`:** preview reports `gitignoreHash` (`absent` with no file) and apply with the flag refuses if
  `.gitignore` changed since. Preview and apply are separate runs, so only the preview's hash can catch an edit between them. The
  `/add-skill` playbook shows the rules at preview and passes the flag on apply.
- **Doctor fix text** names `add-skill.mts update <id> --scope project --apply`, since `add-skill` refuses a command without
  `--scope`. A linked or non-file `.gitignore` with installed project skills fails.
- **Projects upgraded with skills from an older `add-skill`** fail the new check until `add-skill update` runs once per skill. That
  is intended. The `installed-upgrade` test now runs the update before the doctor.
- **The shared skill transaction was hardened in the same pitch** (owner's choice at the audit gate, audit cycles 2 and 3): a
  last-moment recheck before each publish, exclusive creation, rollback and recovery that skip untouched files and recheck before
  restoring, a journal that grows one operation at a time, and cleanup of only the temporary file this call created. See
  [[a-writer-reinspects-the-target-at-the-publish-step]].

## Boundaries kept
- Packages stay in `.project/skills/packages/`; no bundled or vendored Archify copy; `bundle-sync` classification unchanged.
- No automated removal of files a project already committed: run `git rm -r --cached <path>` by hand.

## Limits and open items
- Size: 12 code, test and doc files against the small-batch cap of 5 (shared helper, playbook and its Cursor copy, upgrade test).
- The cycle-3 transaction fixes were not independently reviewed (loop limit of 3 cycles reached).
- Transaction residuals: one system call between the last check and the rename (no portable compare-and-swap); a crash can leave
  a temporary file that recovery does not remove; a same-bytes inode swap passes the hash-and-mode check. Windows untested.
- Pre-existing shared-code findings the owner deferred (unbounded skill reads, preview running project Prettier, raw error text,
  recovery not inode-aware) and both transaction residual lists live in the pitches followups file, section
  "From the 07-archify-local-library audit (2026-12-08)".
- Verification false alarms came from a zsh loop, not the checks: [[zsh-does-not-split-a-command-held-in-a-variable]].

## References
- Ship-time log: `.project/runs/2026-12-08-07-archify-local-library.md`
- Contract: `ai-framework/integrations/skills.md`; playbook `.claude/skills/add-skill/SKILL.md`
