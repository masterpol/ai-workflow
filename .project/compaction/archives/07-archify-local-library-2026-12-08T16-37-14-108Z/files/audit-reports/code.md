# Pitch 07 code review

## Findings

| Severity | File and line | Rule violated | Failure scenario and evidence | Fix |
| --- | --- | --- | --- | --- |
| must-fix | `ai-framework/scripts/skill-vendors.mts:103` | Pitch contract for wrapper-directory scope. Coding Standards, Code Quality Principles. | The first slash truncates `.claude/skills/sample/SKILL.md` to `.claude/`. The installer appends a rule that hides unrelated new Claude configuration and skills. Doctor also rejects the exact wrapper rules that the docs prescribe. The targeted vendor test printed actual `.agents/`, `.claude/`, and `.cursor/` in place of the expected per-skill rules. Git returned status 0 for an unrelated wrapper with the generated rule. See commands 1, 2, and 4. | Derive the directory from the final slash and verify both the installed wrapper and an unrelated sibling with Git. |
| must-fix | `ai-framework/scripts/skill-registry.mts:175` | Pitch contract to preserve existing lines. Reviewer hard rule to recheck at the destructive step. | The transaction checks the expected content before staging, then checks path and ancestor identities before rename. An ordinary local edit between those checks is overwritten. A fixture changed `.gitignore` while the temporary file was being synced. The transaction returned success and the editor's line was lost. See command 7. | Check destination content and mode again immediately before replacing the file, and keep the concurrent edit if the comparison fails. Cover the staging-to-rename window with a regression test. |
| must-fix | `ai-framework/scripts/add-skill.mts:120` | Pitch contract for `--expect-gitignore`. Reviewer hard rule to recheck at the destructive step. | If all rules are present, no transaction entry carries the precondition. A guarded installation succeeded after the covered `.gitignore` was edited immediately after its planning read. The resulting wrapper existed and Git returned status 1 for it. See command 6. | Carry a read-only precondition into the transaction when no append is needed. Revalidate under the lock and before committing; leave the file untouched. |
| must-fix | `ai-framework/scripts/skill-vendors.mts:111` | Pitch contract for literal coverage. Coding Standards, Code Quality Principles. | `trim()` turns an indented path or a tab-suffixed path into a matching literal. Git treats those characters as part of the pattern. With a leading space or a trailing tab, the shared helper returned `[]` while Git returned status 1 for the wrapper. The current coverage test at line 83 encodes the leading-space case as success. See commands 1 and 4. | Preserve leading whitespace and trailing tabs, while handling legal trailing spaces and CRLF. Correct the coverage fixture. |
| must-fix | `ai-framework/scripts/add-skill.mts:122` | Pitch contract to emit a covering rule for every recorded wrapper directory. Coding Standards, TypeScript Rules on valid input states. | Accepted local vendor paths can contain brackets or start with `!` or `#`. The generated text has Git pattern syntax, so Git can ignore a different path or leave the wrapper visible. The scanner also rejects those emitted lines and would append them again. For `[dev]/skills/demo/SKILL.md`, Git returned status 1 and the helper still reported the emitted rule missing. Using the full wrapper directory alone leaves the bracket case broken. See command 5. | Encode and recognize generated literal rules consistently, or validate unsupported vendor path syntax before any installation writes. Preserve the documented treatment of arbitrary globs. |
| should-fix | `ai-framework/scripts/workflow-doctor.mts:1026` | Pitch requirement for an offline literal-rule check. Coding Standards, Error Handling and accurate user-facing feedback. | Git permits a later literal negation to reopen the same directory. For `.claude/skills/\n!.claude/skills/\n` the checker found no missing rule, but Git returned 1 for the wrapper. With the same covering rule followed by a negation of only the child, Git returned 0 because it pruned the ignored parent. The stated contract skips negation interpretation, so the doctor cannot generally claim that files “are ignored” from this check alone. See command 4. | Describe the result as literal-rule presence, and document that a negation can defeat coverage. If the guarantee is effective Git coverage, explicitly reconcile that contract with the offline matcher before adding negation semantics. |
| nit | `.claude/skills/add-skill/SKILL.md:58` | Coding Standards, Code Quality Principles. | The approved step passes the preview hash, but the shell example omits it. Copying the example allows the manual apply to proceed after an edit since preview. Command 8 shows the discrepancy. | Include `--expect-gitignore <preview-hash>` in the project apply example. |

## Evidence

Commands were run from the scratch copy. Temporary Git fixtures were removed after each probe. Git status 0 means the path is ignored and 1 means it is eligible to be tracked.

1. `node --experimental-strip-types --experimental-require-module --disable-warning=ExperimentalWarning --test --test-name-pattern='skill ignore' ai-framework/scripts/skill-vendors.test.mts` finished with 2 passed and 1 failed. The derivation assertion at line 78 printed the vendor roots. The normalized-literal and skipped-pattern assertions passed with the current expectations.
2. `TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='doctor skill ignore rules' ai-framework/scripts/workflow-doctor.test.mts` finished with 3 passed and 5 failed. A complete exact rule set yielded `'fail' !== 'pass'`. Missing-rule diagnostics named `.agents/` and `.claude/` in place of wrapper directories. No-registry, global-only, and unreadable-registry cases passed. The assertion that no Git or add-skill command ran was behind a failing status assertion. Source inspection verifies that `checkSkillGitignore` itself has no child-process calls.
3. `TMPDIR="$PWD" NODE_OPTIONS=--experimental-require-module node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='gitignore|rolls back failed|interrupt|updates pinned|installs global|installs project' ai-framework/scripts/add-skill.test.mts` finished with 6 passed and 3 failed. Three assertions printed vendor roots in place of wrapper directories. The guarded preview rejected the initial concurrent edit, then the test failed on the fresh apply's overbroad output. The planning-to-lock race test stopped at its initial preview assertion. Symlink and non-file rejection, global/remove behavior, rollback, interruption recovery, and recovery conflict preservation passed.
4. `node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module -e <Git comparison probe>` compared the shared helper with `git -c core.excludesFile=/dev/null check-ignore .claude/skills/demo/SKILL.md` after writing one pattern set per run. Results follow.

   | Root pattern set | Helper reports wrapper missing | Git status |
   | --- | --- | --- |
   | `# .claude/skills/demo/\n` | Yes | 1 |
   | ` .claude/skills/demo/\r\n` | No | 1 |
   | `/.claude/skills/demo/  \r\n` | No | 0 |
   | `/.claude/skills/demo/\t\n` | No | 1 |
   | `.claude/skills/demo\n` | No | 0 |
   | `.claude/skills/\n!.claude/skills/\n` | No | 1 |
   | `.claude/skills/\n!.claude/skills/demo/\n` | No | 0 |
   | `/.claude/skills/demo/\n!.claude/skills/demo/\n` | No | 1 |
   | `*.md\n` | Yes | 0 |
   | Empty root file with `demo/` in `.claude/skills/.gitignore` | Yes | 0 |

   The same probe wrote the actual generated rules, then ran `git check-ignore .claude/skills/unrelated/SKILL.md`. It logged `{"generated":[".project/skills/packages/",".claude/"],"unrelatedGitStatus":0}`.
5. `node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module -e <custom-vendor comparison probe>` built rules from wrapper paths accepted by `safeRelative`, wrote those rules, and ran `git check-ignore` on each wrapper. Results included `{"adapter":"[dev]/skills/demo/SKILL.md","generated":[".project/skills/packages/","[dev]/"],"missing":["[dev]/"],"gitStatus":1}`. The leading-`!` and leading-`#` paths also had Git status 1 and remained missing on rescan.
6. `TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module -e <guarded-install probe>` installed an offline fixture with covering rules. Its injected `readBytesSync` saved a concurrent edit after reading the original bytes. It logged `{"previewMissing":[],"applied":true,"wrapperExists":true,"gitignore":"# concurrent edit\n","gitStatus":1}`.
7. `node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module -e <rename-window probe>` called `transact` with the expected hash and mode for an existing `.gitignore`. It wrote `user-edit/\n` to the destination during sync of the staged temporary file. It logged `{"edited":true,"transaction":"committed","final":"original/\n.project/skills/packages/\n"}`.
8. `sed -n '39,58p' .claude/skills/add-skill/SKILL.md` showed the approval step with `--expect-gitignore <gitignoreHash>` and an apply example ending at `--apply`.

### Checks that did not run as intended

- The initial plain `node --test` commands could not load `.mts` under Node v22.11.0. Adding type stripping loaded the modules. The vendor suite and the add-skill tests' interrupt subprocesses also needed the experimental require-module flag. Results above use the recovered invocations.
- `TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='installed b26b45b' ai-framework/scripts/installed-upgrade.test.mts` reported 1 skipped, with “Requires bundle baseline commit b26b45b.” The scratch copy has no Git metadata. The installed upgrade path is unverified at runtime. Source inspection confirmed the new assertion expects precise wrapper paths and passes the preview hash to apply.
- The scratch copy has no `.project` scaffold. I used the requested focused tests and the supplied pitch contract. Project-specific rule overrides and pitch records documenting size exceptions are unverified.

## Coding standards checklist

| Item | Result |
| --- | --- |
| Tier markers | Applied the audit tiers to contract failures, data loss, accuracy, and the example. |
| Import order | Existing relative module and `import type` style followed in the reviewed surface. |
| File naming | Utility and test names follow repository conventions. |
| TypeScript strict mode and good patterns | Reviewed named parameter and return types, type-only imports, and object interfaces. The new helpers have explicit return types and use no `any`. Custom adapter strings lack a verified literal-pattern representation, as covered in the findings. The legacy CLI option map and registry scope string leave validation to runtime. No union switch occurs in the target ranges. A standalone strict compiler pass was unverified. |
| Naming, constants, and booleans | Helpers and values use descriptive names and repository casing. No new standalone boolean naming issue in scope. |
| Error handling | Explicit CLI errors for stale preview, symlink, and non-file destinations. Registry failure is surfaced by the external skill check, with an informational skill-ignore row. Transaction race and doctor accuracy findings above. |
| Comments | Transaction comments explain ordering and recovery, and the doctor comment explains why registry errors appear once. |
| Code quality principles | Add-skill and doctor reuse the same rule helpers. Literal-matching and rule-generation failures are covered above. |
| Cohesive module size exception | Unverified. Default utility limit is 80 lines. Add-skill, skill-vendors, registry, and doctor have 225, 229, 295, and 1263 total lines respectively. Project overrides and exception evidence are outside the copy. |
| Function design | The two rule helpers, the append planner, CLI parser, and doctor check are under 50 lines. The existing `run` orchestration spans lines 133–190 and exceeds the default. |
| Data flow | Registry entries flow into shared helpers, then into either the transaction plan or the doctor report. The read-only precondition drops out when no append is planned. |
| Type safety for extensibility | Shared registry types identify the required adapter fields and expose explicit return types. Literal-path validation gap described above. |
| Avoiding refactors and abstraction timing | Shared helper serves two callers, existing transaction remains the writer, paths use named exports, and no new dependency is introduced. |
| Export and download checklist | Inapplicable to this CLI change. |
| Prompt governance | Inapplicable. |
| Revert completeness | Inapplicable. The change introduces behavior without replacing a dependency or leaving a reverted implementation. |
| CSS scoping | Inapplicable. |
| Library version verification | No new third-party API or dependency. Runtime flag details recorded above. |
| Data model migration | Registry schema is unchanged, including the ownership model. Upgrade runtime is unverified as recorded above. |
| Producer and reader share one bound | No size bound is introduced by the rule snapshot pair. Both callers use the same reader and matcher. |
| Resolve caller-supplied limits once | Inapplicable. No caller-supplied size limit is added. Preview hash checks are addressed in the findings. |
| Code organization | Named exports, explicit errors, and shared logic in sibling utilities. No deep feature imports or unexported shared types in target ranges. Function size, module size, runtime validation, and coverage results are recorded above. |

## Architectural boundaries checklist

| Item | Result |
| --- | --- |
| Purpose and layer map | Repository instructions describe a portable Node/Bun workflow bundle. The generic application layout does not apply. |
| Dependency rule | CLI and doctor call sibling vendor and registry utilities. No direct cross-app dependency was introduced. |
| App-local responsibilities | Entry points handle arguments and reporting. Registry and vendor modules own their respective operations. |
| Shared responsibilities and admission | The shared matcher is a pure transform. The vendor and registry modules are existing bundle infrastructure with filesystem responsibilities. No rendering, JSX, app providers, or app-local imports appear in the reviewed paths. |
| Backend responsibilities | No service, query, auth, or generated backend type in this change. |
| Shared-domain subpath exports | Inapplicable to direct sibling script imports. |
| Dependency placement | No dependency manifests or workspace dependencies changed in scope. |
| Refactor triggers | No cross-app, UI-hook, or duplicate cross-app logic found. Both entry points reuse the matcher. |

## Review summary

| Tier | Count |
| --- | --- |
| must-fix | 5 |
| should-fix | 1 |
| nit | 1 |

**Verdict: BLOCK.** Five findings require resolution before merge.
