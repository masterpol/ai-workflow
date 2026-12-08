# Pitch 07 security review — audit cycle 2

Reviewed the whole transaction, publish, and recovery paths in the supplied scratch copy, plus the targeted tests and the `add-skill` call paths. The new regression test fails on its first case. The other findings below are supported by source inspection.

| Severity | File and line | Rule violated | Failure scenario and evidence | Remediation |
| --- | --- | --- | --- | --- |
| must-fix (F1) | `ai-framework/scripts/skill-registry.mts:312` | §9 refusal versus absence, transaction rollback contract | An edit while the second operation's temp file syncs triggers `notWritten`. The end index `inFlight + 1` still includes that operation. Registry run R reports `Concurrent edit: ignore.txt; rollback refused: Recovery conflict: ignore.txt`. The recovery preflight stops before undoing the first write and leaves the journal pending. If the other writer instead supplied bytes and mode matching the proposed value, the retained entry would pass preflight and recovery could overwrite that writer's file with the old version. | Exclude the known-untouched current index and every later index from the rollback set. Cover both different bytes and bytes matching the proposed value. |
| must-fix (F2) | `ai-framework/scripts/skill-registry.mts:297` | §9 refusal versus absence, transaction rollback contract | A symlink, non-regular replacement, or swapped ancestor can make the snapshot or publish guard throw before the operation mutates its destination. Those paths throw plain errors, so the full journal goes to recovery. Its preflight hits the same refusal and earlier writes stay applied. The cleanup `check()` can also mask an already-raised `notWritten` when the destination becomes a symlink. Source check S shows the marker on the comparison's false branch, raw guard throws, and an unconditional cleanup check. The passing caller tests in C cover ancestor refusal with one operation. | Track publication status at the mutation boundary for all prepublication failures. Preserve the primary failure and publication status if cleanup also fails. Test a refusal at the second operation. |
| must-fix (F3) | `ai-framework/scripts/skill-registry.mts:190` | §9 checklist G, exclusive publication for new files | On a filesystem that rejects hard links, another writer can create the name after the absence check. The fallback rename can then replace that writer's file and commit. Source check S shows that every link error except `EEXIST` reaches plain rename without a new guard. A new guard alone would still leave a race. | Fail closed where exclusive publication is unavailable or use a verified atomic no-replace primitive. Test a simulated unsupported link and a name collision at publication. |
| must-fix (F4) | `ai-framework/scripts/skill-registry.mts:192` | §9 checklist G, destination identity, size and mtime at publication | An editor can change an existing file after the last snapshot returns and before rename or removal. The mutation overwrites or deletes the edit. Replacing the file with a different inode containing the same bytes and mode also passes the comparison. Source check S shows that `same` uses only hash and mode and that existing-file `renameSync` and `rmSync` are unconditional. The sync hook in R runs before the last snapshot. | Capture device, inode, size, and modification time and enforce the precondition at the mutation boundary. If the backend cannot protect arbitrary concurrent writers through that boundary, fail safely or narrow the documented guarantee. Test replacement, deletion, and an edit after the last snapshot. |
| must-fix (F5) | `ai-framework/scripts/skill-registry.mts:259` | §9 checklist G, publish-time validation during rollback | Another writer changes an earlier destination after recovery's global preflight and before its individual restore. Recovery calls `writeAtomic` without an expectation, so it can overwrite a fresh edit or remove a file created during recovery. This also affects the synchronous rollback called by `transact`. Source check S shows that the reverse restore loop passes no expectation, which disables the last-moment check and exclusive creation. | Keep the all-file preflight and apply a protected per-destination mutation with the state observed during that preflight. Skip writes whose pre-transaction state is already restored. |
| must-fix (F6) | `ai-framework/scripts/skill-registry.mts:313` | §9 atomic writes, crash recovery contract | After the first operation publishes, a later untouched destination acquires an external edit. If the process dies before the trimmed journal is published, or that journal rewrite fails before rename, the durable journal still includes the untouched destination. Source check S shows the full operation list is written initially and on every successful iteration, and only trimmed in the catch. The rewrite can throw before the recovery call. A later recovery then refuses the whole journal and leaves earlier writes applied. This persists after changing the slice boundary in F1. | Persist recoverable progress and a publication intent that recovery can reconcile for the current operation. Avoid treating every planned destination as written. Cover interruption during staged publication and failure of the journal rewrite. |
| must-fix (F7) | `ai-framework/scripts/skill-registry.mts:196` | §9 checklist G, cleanup must touch only files the writer created | If exclusive temp creation fails because the path is occupied, the unconditional `finally` still removes it. It can also remove a different file substituted at the same temp path after publication. Source check S shows no successful-open or inode guard for temp removal. Run R's exclusive-open test passes because it checks that the transaction did not create its destination and released the lock, while never asserting that the occupied temp file survived. | Track the descriptor identity of each successfully created temp and verify ownership before cleanup. Add an assertion that a pre-existing temp survives an exclusive-open failure. |
| must-fix (F8) | `ai-framework/scripts/skill-registry.mts:186` | §9 checklist G, crash cleanup | A process exit after temp creation, or after a successful hard link but before removing its staging name, leaves a temp file behind even if recovery restores all destination paths. Source check S shows the temp name exists only in a stack local, while `recoverJournal` restores operations, unlinks the journal, and only cleans up directories. A journal staging file can similarly survive a crash before journal rename. | Give recovery enough durable information to identify and clean up owned staging files safely. Test a process exit before rename and immediately after a successful link. |

## Throw and interruption review

| Boundary | Result |
| --- | --- |
| Planning or initial operation-journal creation | No managed operation has published. The transaction releases an acquired lock on a normal throw. An initial journal temp can survive a process exit (F8). |
| `inFlight` assigned, before destination publication | A comparison mismatch or a link collision explicitly marks the destination untouched. Other preparation failures can lack that classification. The catch includes the marked operation in its trimmed journal (F1, F2). |
| After a successful link or rename and before `inFlight` clears | The remaining filesystem operations are the cleanup check and temp removal. The production adapter does not mark their errors as untouched. The catch therefore retains the current operation, which is appropriate after publication. A process exit here can leave the hard-link staging name, and a future untouched conflict in the full journal can stop recovery (F6, F8). |
| After `inFlight` clears, during the ordinary journal rewrite or `afterWrite` | A throw enters recovery with the full list. The existing fault and process-exit tests exercise successful rollback at `afterWrite`. They do not cover an edit to an untouched future operation blocking that rollback (F6). |
| Inside the catch, during the journal trim write | An error in the rewrite escapes before the call to `recoverJournal`. A process exit before the replacement leaves the full journal. An exit after the replacement leaves the trimmed journal and its recorded operations (F1, F6). |
| During recovery or after final journal removal | Before journal removal, re-entry accepts restored files matching their original state and transaction output matching the recorded after-state. The restore still has the publish-time race (F5). After journal removal the destination state is committed or restored, and a subsequent recovery can remove a stale valid lock. Recovery has no staging-file ledger (F8). |

## Evidence

Commands ran from the scratch copy. `$PWD` below denotes that copy.

**R — Targeted registry tests**

```sh
TMPDIR="$PWD" node --experimental-require-module --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='an edit landing|transact creates|failure mid-transaction|recover restores|recover refuses|exclusive|lock:' ai-framework/scripts/skill-registry.test.mts
```

Output: `# tests 7`, `# pass 6`, `# fail 1`. The failure at test line 190 reported `Concurrent edit: ignore.txt; rollback refused: Recovery conflict: ignore.txt`. The first case aborted before the loop reached the initially absent case. The success, mid-transaction fault, lock, simulated crash, conflicting recovery, and exclusive-open tests passed.

**C — Targeted caller tests**

```sh
TMPDIR="$PWD" NODE_OPTIONS=--experimental-require-module node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='ancestor|guarded apply|transaction hash check|rolls back failed writes|interrupted process|after process interruption|concurrent edit made during a transaction' ai-framework/scripts/add-skill.test.mts
```

Output: `# tests 11`, `# pass 11`, `# fail 0`. The passing process-exit tests inject interruption in `afterWrite`, after operation publication and the ordinary journal rewrite.

**S — Source inspection**

```sh
nl -ba ai-framework/scripts/skill-registry.mts
nl -ba ai-framework/scripts/skill-registry.mts | sed -n '243,335p'
nl -ba ai-framework/scripts/skill-registry.test.mts | sed -n '1,50p;133,199p;277,334p'
nl -ba ai-framework/scripts/add-skill.mts
rg -n 'linkSync|renameSync|fsyncSync' ai-framework/scripts/runtime/{types,node,bun}.mts
```

The output located hash/mode comparison at lines 65–66, pathname resolution and snapshot reads at lines 82–107, the link and rename branches at lines 185–192, unconditional temp removal at lines 193–196, the recovery preflight and restore at lines 250–261, and journal preparation and trimming at lines 290–316. The runtime adapter delegates directly to Node's filesystem calls. The caller passes planned hashes and modes to `transact` at lines 73–87, 113–132, and 187–192, and invokes `recover` at line 151.

**Attempts that failed.** Node v22.11.0 first stopped with `ERR_REQUIRE_ESM` at the registry test's compatibility import. Adding `--experimental-require-module` enabled the test. The caller tests initially returned child exit 1 where 71 and 72 were expected. Propagating the same flag through `NODE_OPTIONS` resolved both. The first registry retry used the test helper's default temporary directory. The recorded run above redirected test fixtures to the scratch copy.

## Checklist

| Rule | Result |
| --- | --- |
| A. Authentication and ownership checks | Inapplicable to this local CLI scope. |
| B. Roles, tenants, and sensitive operations | Inapplicable to this local CLI scope. |
| C. Backend schemas and text bounds | No backend handler. The filesystem input checks are recorded under G. |
| D. Hardcoded, public-prefix, and logged secrets | No credential literals, public-prefix secrets, or credential logging observed in the reviewed paths. |
| E. Raw HTML, rendered URLs, and dynamic evaluation | Inapplicable to the transaction paths. They render no HTML or URLs and use no dynamic evaluation. |
| F. Tenant isolation | Inapplicable to this local CLI scope. |
| G1. Guard reads and directory listings | Path segments receive symlink checks and snapshots reject stable non-regular leaves. The separate pathname stat and read leave race-safe descriptor validation unverified. The lock reader does use descriptor type and size checks. Snapshot size was previously deferred. Directory listings are outside the transaction and recovery paths. |
| G2. Bound regex inputs before matching and after expansion | No expanding normalization in the reviewed transaction path. Registry ownership validation uses an anchored fixed-width digest pattern. General ingest bounds were outside this review. |
| G3. Execute only bundle code | The transaction and recovery paths use bundled helpers and filesystem APIs. Formatter execution was previously deferred. |
| G4. Suppress raw error output and absolute paths | Previously deferred. |
| G5. Refuse non-regular and symlinked destinations and write atomically | Partial. Stable invalid destinations are refused and the write uses an exclusive staging open. Refusal can strand earlier writes, and replacement can race a late destination change (F1–F5). |
| G6. Recheck target identity, publish absent files exclusively, and return the published inode | Failed. The final comparison uses hash and mode, the unsupported-link fallback can clobber a late creation, and `writeAtomic` returns `void` (F3–F5). |
| G7. Cleanup must verify ownership and touch only owned artifacts | Failed for temp cleanup and interruption (F7–F8). Managed add-skill destinations are checked against registry ownership during planning. Recovery inode awareness was previously deferred. |
| G8. Exercise each publish guard through an injected world change | Failed. The new sync-time regression fails on its first case. Existing ancestor and crash tests pass but do not exercise the link fallback, a late overwrite, a concurrent edit during recovery, or a crash inside publication. Guard-removal mutation testing was outside the read-only review. |
| §9. Parse and re-emit untrusted values and allow-list rendered labels | Recovery parses journal data and checks roots and backup digests. The reviewed paths do not render labels into markup, CSS, SQL, or shell commands. |
| §9. Keep refusal distinct from absence | Partial. `snapshot` returns absence on `ENOENT` and propagates stable symlink and type refusals. The caller does not consistently carry those refusals into the rollback set (F1–F2). |
| §9. Resolve tool configuration from a trusted root | The reviewed transaction and recovery paths invoke no configurable tools. Formatter execution was previously deferred. |
| Dependency audit and security linter | No package manifest, dependency lockfile, configured security linter, project stack note, or backend-specific rule was found in the scratch copy. |

## Security summary

| Tier | Count |
| --- | --- |
| must-fix | 8 |
| should-fix | 0 |
| nit | 0 |

**Checked** — Source inspection S, targeted registry tests R, targeted caller tests C, and the per-item checklist above.

**Unverified** — Native Windows and unsupported-hard-link filesystems, instruction-level termination and journal rewrite fault cases, and the absent branch of the new test. Those paths were traced in source, and the existing caller process-exit tests verified the later `afterWrite` boundary. Race-safe descriptor validation and guard-removal mutation testing were not executed.

**Verdict** — BLOCK. Eight must-fix findings require resolution.
