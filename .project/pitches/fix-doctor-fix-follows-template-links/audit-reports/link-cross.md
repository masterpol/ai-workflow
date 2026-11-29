# Cross-file and cross-pitch review: link fixes

**Result:** I found no caller or parser that breaks on a changed message, JSON field or helper. There is no code must-fix from the interface review. There are three should-fix items and one planned-file overlap with pitch 07, which the checker rubric rates must-fix and which merge order resolves.

`W` below means `<scratch>/link-audit/cross/work`.

"Released" probes use `W/probe/old`, a copy of the tree with `change.diff` reverse-applied. I did not check it against the 2.64.0 tag. "Fixed" probes use `W/probe/fx`.

## 1. Interface check

| Interface | Result |
|---|---|
| `setup-validator.mts` reading doctor JSON (`failures`, and `results[].name` / `status` for "Syntax check") | Shape unchanged. Its tests pass (46/46). |
| `orca-run.mts` running `workflow-doctor.mts --json` | Same arguments. Static check only. |
| Sync JSON `trustNotice` (added field) and the changed scaffold `nextSteps` message | A search of scripts, workflow, integrations and vendor folders found no production parser of either. `installed-upgrade.test.mts` selects next steps by `kind`; its consolidation message match is unaffected (static). |
| Sync `summary.marker`, status file format (`facts-gather`, `workflow-metrics-state`, `workspace-report`) | Format unchanged (static). |
| Changed refusal texts, "unreadable or invalid JSON", "`.codex/hooks.json` missing" | No consumer outside the tests found. |
| Private signatures `walk`, `templatePaths`, `copyMissing` | Local to their files. All three `walk` calls on source trees pass the source root. |
| `consolidation-migrate.mts` `readProjectBytes`, `MAX_TEMPLATE_BYTES` | Call matches the signature. It also enforces `nlink === 1` and a 64 KiB cap (finding S3). The largest template seen is 5,749 bytes. |
| `skill-vendors` / `skill-registry` / `skill-defaults` through `skillReportDeps` | Probes with invalid `registry.json` and `modes.json`: the released tool printed the marker, the fixed tool did not. Invalid `vendors.json` and `global.json` printed it in neither, so those two probes prove nothing about the wrapper. |
| `skill-sync` `ownedPaths` | `.project/skills/registry.json` in the source is in the sync preflight list. |
| `runtime/migrate.mts` source hook files; `runtime` `WriteOptions.flag` | `.claude/settings.json` and `.codex/hooks.json` are in the preflight list. `flag: "wx"` is a declared option. |

### Tests run

- `bundle-sync.test.mts`, pattern `refus|status|trust|scaffold|linked`: 36/36 pass.
- `workflow-doctor.test.mts`, pattern `^fix |sweep|template|Codex startup|invalid JSON`: 15/15 pass.
- `setup-validator` 46/46, `docs-links` 17/17, `command-name-guard` 4/4, `runtime/invariants` 8/8, `skill-sync` 21/21, `consolidation-migrate` 33/33.
- The command form was `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-reporter=tap [--test-name-pattern='<pattern>'] <file>`.
- The tests create their own temporary fixtures through the OS temp directory.

**Unverified:** the full `bundle-sync` and `workflow-doctor` suites, `installed-upgrade.test.mts`, `runtime/upgrade.test.mts`, anything under Bun, and the pre-ship verifier. I did not run the two upgrade tests: their declared timeouts are far above the command limit and they depend on historical Git refs.

## 2. Findings

### S1 (should-fix): the runtime README still describes the old `--fix` behaviour

- **File:** `W/ai-framework/scripts/runtime/README.md:67-68`
- **Rule:** documentation must match shipped behaviour; the contract requires the guides to state trust correctly.
- **Scenario:** a reader is told `--fix` "follows symbolic links in the checked project's templates". This change makes it refuse them, and the main `README.md` was updated to say so.
- **Command and output:** `grep -n 'follows symbolic links in' ai-framework/scripts/runtime/README.md` returns line 68.
- **Origin:** the text was true for released behaviour; this change makes it stale. The advice not to use `--fix` on an untrusted tree should stay, with a new reason.

### S2 (should-fix): the bundle-sync skill does not carry the trust or new-tool guidance

- **File:** `W/.claude/skills/bundle-sync/SKILL.md:46`, `:49`, `:148`
- **Rule:** contract, trust stated plainly. The versioning guide also sends readers to this skill for the full flow.
- **Scenario:** a 2.64.0 project follows `/bundle-sync`, which says to run `node ai-framework/scripts/bundle-sync.mts`. That is the project's own old tool, so the upgrade runs without the link fixes. Line 49 calls the dry run "Read-only", although the preview runs the project's skill-sync script. The Codex and OpenCode adapters point to this file.
- **Command and output:** `grep -n 'bundle-sync.mts\|trusted\|symlink\|--source' .claude/skills/bundle-sync/SKILL.md` shows the own-tool command at lines 46, 122 and 148, and no trust sentence or new-release tool command.
- **Origin:** the text is present in released behaviour. This change adds guidance elsewhere that it does not match. The contract's guide list names the sync guide, the doctor guide and `README.md`, not this skill, so this is not a contract miss.
- **Note:** the skill is synced into projects, so an old project may still be reading its old copy during the first upgrade. Updating it helps later runs only.

### S3 (should-fix, low): the doctor without `--fix` now fails on hard-linked or large templates

- **File:** `W/ai-framework/scripts/workflow-doctor.mts:539-542`
- **Rule:** contract problem 1 names linked or non-regular templates. A size cap and any hard-link count above one are stricter, and neither changed guide mentions the cap or that the check also runs without `--fix`.
- **Scenario:** a template has a second hard-link name (for example, after a `cp -al` or `rsync --link-dest` style snapshot), or a locally extended template exceeds 64 KiB. A plain doctor run now adds a failure, so `setup-validator` would report a blocking doctor issue too (static inference). The message does not say which rule refused it.
- **Command:** on fixture copies, `ln <fixture>/ai-framework/templates/project/knowledge/README.md <probe>/h-second-name`; separately, a 70,000-byte `zz-big.md` template. Then `workflow-doctor.mts --json` with each tool.
- **Output:** released tool, `failures 1` in both cases (the fixture's missing `ai-workflow.toon` baseline). Fixed tool, `failures 2`, adding `... | refused unsafe scaffold template`.
- **Origin:** introduced by this change.
- **Options:** keep the refusal and say why in the message and guide, or accept it explicitly. Refusing hard links is consistent with not copying outside content.

### A1 (acknowledged): a source with a linked flagged file is now refused

- **File:** `W/ai-framework/scripts/bundle-sync.mts:710-719`
- **Rule:** compatibility; this matches the contract's "individually checked files".
- **Scenario:** a source checkout with `CLAUDE.md -> AGENTS.md`. Running each tool with `--source <src> --json`: released exits 0; fixed exits 1 with `error: refusing symlinked source path: "CLAUDE.md"`. `CLAUDE.md` and `AGENTS.md` in the reviewed tree are plain files, and the `find -type l` over the bundle folders and those two files printed nothing.
- **Origin:** introduced by this change, intended. The guides say "directly read source file" without listing the entry files.

### A2 (acknowledged): the status file can lose group or other write bits

- **File:** `W/ai-framework/scripts/bundle-sync.mts:696`
- **Rule:** compatibility. The creation mode is filtered by the umask, and no `chmod` follows.
- **Scenario:** status file at mode 664, umask 022, `--source <src> --apply`. Released leaves `664`; fixed leaves `644`. This matters only for a shared checkout.
- **Origin:** introduced by this change.

### A3 (acknowledged): cosmetic and edge messages

- **File:** `W/ai-framework/scripts/workflow-doctor.mts:630`. An invalid `modes.json` prints `.project/skills/modes.json | invalid: .project/skills/modes.json: invalid JSON`, naming the file twice. Introduced by this change.
- **File:** `W/ai-framework/scripts/workflow-doctor.mts:511`, `:527`. With a linked `ai-framework` folder, a plain doctor run adds `ai-framework | repair refuses symbolic links`, although no repair was asked for. Running both tools on such a fixture gave 2 failures released and 3 fixed. The released tool already failed that fixture (`Runtime boundary ... directory symlink refused`), so the exit code does not change. Introduced by this change.

## 3. Cross-pitch conflict check

**Inputs:** the seven files in `change.diff`, `status.md`, and everything under `W/pitches/` for 06 and 07. Neither has a `plan.md` (`ls pitches/*/plan.md` found no match), and I saw no `deviations.md` or `log.md`. The file sets below therefore come from pitch breadboards and 06's carry notes, which is weaker than a plan comparison. I excluded parked pitch 03.

| Severity | Other pitch | Our file | Their planned file | Overlap class | Merge order |
|---|---|---|---|---|---|
| must-fix (by rubric; sequencing only) | 07-archify-local-library | `ai-framework/scripts/workflow-doctor.mts` | same file (`pitches/07-archify-local-library/pitch.md:24`, new `.gitignore (skill packages)` check) | pure, planned | Ship this fix first; 07 plans and builds on it. |
| should-fix | 06-workflow-v3-rollout | `ai-framework/scripts/bundle-sync.mts` and the upgrade guide | 06 runs sync in three projects and does not edit the tool (`consolidation-carry.md:31`) | adjacent, runtime use rather than imports | Ship this fix first, then revise 06's sequence. |
| acknowledged | 06-workflow-v3-rollout | `ai-framework/docs/versioning-and-sync.md` | `consolidation-carry.md:33`, "Document in ... (P2d-S2)" | same file named | This looks like carried input from earlier consolidation work, not a pending 06 edit; I could not confirm that from the permitted records. |
| acknowledged | 07-archify-local-library | `workflow-doctor.test.mts`, `docs/workflow-doctor.md`, `README.md` | not named; a new doctor check would likely touch the test, and 07 mentions setup docs | possible only | Same order. |

- **06 detail, a real contradiction:** its two-pass sequence says to run the project's **own-version sync first**. The new guides say an upgrade has the link fixes only when started with the **new** release's tool, and 06's projects are on 2.22.5. Before 06 is planned or run, its first pass should use the new-release command, or the owner should explicitly accept the old tool on those trusted projects. If a project has a linked `.project`, status file, synced source path or flagged source file, the new tool now stops. I did not run the new tool against a 2.22.5 project.
- **07 detail:** `status.md` says 07 builds on the 2.62.0 doctor. It should rebase on this release. Its planned `.gitignore` check does not parse JSON; if it reads `registry.json`, it should keep the fixed-text error rule.
- **Disjoint:** `bundle-sync.test.mts` against both pitches, as far as their records name files. 07 explicitly leaves sync's skill-file classification unchanged.
- **Merge order:** this fix, then 07 and 06. I found no file-based reason to order 07 against 06. `status.md` ranks 06 first.

## 4. What did not work or was not covered

- My first two test commands failed because zsh did not split a command stored in a variable. I reran them with the command written out.
- The fixture copies have no `ai-workflow.toon` and no installed `.project`, so every doctor probe has baseline failures. I compared released and fixed output only.
- The `vendors.json` and `global.json` probes did not reach a parse that exposed the marker in either tool.
- I did not check hosts that symlink `.project` between worktrees. Sync now refuses that layout, preview included, as the contract requires.
- I did not repeat the five reproductions, remove guards one at a time, or do a full security sweep; those were outside these two jobs.
- I never ran OpenCode or `--live-opencode`, and I ran neither `--fix` nor `--apply` on the work folder itself. My own sync `--apply` probes ran on a disposable fixture under `probe/`.
- I wrote nothing in the repository checkout. The dispatch also lists an authorized `.project/.../link-cross.md` path; I did not write it, because the brief forbids writes inside the checkout. This file is the only report.
