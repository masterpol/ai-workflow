# Pitch 07 security review, audit cycle 3

Reviewed the scratch copy’s complete `ai-framework/scripts/skill-registry.mts`, its registry tests, and the `add-skill` apply and recovery entry points. Findings marked **source** were established by reading the named control flow. The removal finding also failed an existing injected-hook test.

## Findings

| Severity | File and line | Rule violated | Failure scenario and evidence | Fix |
|---|---|---|---|---|
| must-fix | `ai-framework/scripts/skill-registry.mts:186` | Security §9 G, re-inspect before deletion. Transaction and recovery must preserve edits made after planning or preflight. | `value === null` returns before `unchanged()`. The existing test edits `gone.txt` after the loop reads it. The registry run **R** reported `not ok 10` and `Missing expected exception.` at `skill-registry.test.mts:235`. The deletion branch removes the edit and commits the earlier write. The same branch rolls back a creation by deleting it, so `recoverJournal` also misses edits between preflight and that restore. Source **S1** shows the return above the only destination comparison. | Check the expected state immediately before removal. Test both the forward deletion and the deletion used to roll back a creation. |
| must-fix | `ai-framework/scripts/skill-registry.mts:332` | Security §9, distinguish absence from refusal. The untouched destination must be excluded while earlier writes are rolled back. | If a later destination becomes a directory or symlink after planning, `snapshot()` throws before `writeAtomic()` can mark the failure. The loop marks only a returned mismatch. `recoverJournal()` then refuses the same destination in its preflight and never restores earlier writes. The journal stays behind. Source **S2** shows the direct `snapshot()` call and the marker-dependent trim. | Perform the preliminary destination check inside the mutation-aware error boundary, or mark the thrown read failure as an untouched destination at the loop boundary. Test a refusal after an earlier creation. |
| must-fix | `ai-framework/scripts/skill-registry.mts:189` | Security §9 G, publish and remove only the inode the writer created. | `wx` establishes ownership when the staged file is opened. The recorded value is only its pathname. If that pathname is replaced during staging, `linkSync` or `renameSync` can publish the replacement. Cleanup can also remove a replacement, including a new file at the old name after a successful rename. Source **S1** shows publication by pathname and cleanup resolving `relative` instead of checking the staged file’s inode. Run **R** passed the pre-existing `wx` collision test, which exercises an earlier point in the lifecycle. | Record the descriptor’s inode and check the staged pathname and ancestor identity before publication and cleanup. After rename succeeds, drop ownership of the old pathname. Add an injected replacement test. |
| must-fix | `ai-framework/scripts/skill-registry.mts:181` | Security §9 G, the existing target’s inode, size and mtime must participate in the publish check. | Forward writes compare only hash and mode. A same-bytes editor save can replace an existing destination with a new inode while staging and still pass the check. The transaction then replaces the editor’s file. Also, the unsupported-link fallback repeats the snapshot check but skips the ancestor identity check, so a regular parent replacement during that attempt can pass the absence check. Source **S1** shows the two distinct guards and where they run. Run **R** tested fallback success and exclusive-link collision. | Carry the forward destination’s identity and metadata from planning and revalidate at publish time. Re-run the ancestor guard alongside the absence check before fallback rename, and test both cases. |
| must-fix | `ai-framework/scripts/skill-registry.mts:100` | Security §9 G, read only guarded regular files inside the project. | `snapshot()` resolves the pathname, stats it and then opens it separately. A file-type change between the stat and the read can make `readBytesSync` follow a symlink out of the project or wait on a FIFO. This concerns which file is read. Source **S3** shows that `readBytesSync` calls path-based `fs.readFileSync`; `acquire()` already has a descriptor-based guard for lock reads. Run **R** covers static refused paths. | Open without following the leaf and without blocking on a FIFO where supported, confirm the opened object is the expected regular file, and read from that descriptor. Verify ancestor containment at the open boundary. |
| should-fix | `ai-framework/scripts/skill-registry.mts:254` | In-process failure must release the newly acquired lock and clear transaction-owned journal state. | If writing or syncing the newly created lock fails, `acquire()` never returns its release callback. A partial `lock.json` can block recovery. Separately, the first `persist()` is outside the rollback handler. If its publication succeeds and subsequent cleanup raises, the empty published journal survives. Source **S1** shows the lock callback returned only after the I/O. Source **S2** shows the initial `persist()` above the inner `try`. | Clean up an owned lock on initialization failure. Include journal initialization in the failure handler and distinguish publication from staging cleanup so only the owned journal is removed. |
| should-fix | `ai-framework/scripts/skill-registry.mts:207` | Every pre-mutation failure must carry the untouched state, and cleanup must preserve the first error. | A dependency can throw a string, `null`, or a frozen `Error` before publication. A string receives no marker. Marking a frozen error throws a second error. A thrown `null` collides with the no-failure sentinel, so temp cleanup can replace it. A failing descriptor close can also replace an earlier write or sync failure before the outer catch sees it. Source **S1** shows `instanceof Error`, the `null` sentinel and the inner `finally` close. | Use a transaction-owned failure representation or explicit publication state, preserve the original cause, and track failure presence separately from its value. Preserve the first descriptor or pathname error and test these injected failures. |
| should-fix | `ai-framework/scripts/skill-registry.mts:272` | Security §9, parse and validate untrusted values before mutation. | Recovery only validates the journal header and some operation fields. A damaged `created` value can first fail inside `cleanup()` after files are restored and the journal is unlinked. Source **S1** shows `cleanup(ctx, journal.created || [], deps)` after unlink and the unvalidated spread in `cleanup()`. Run **R** covered an invalid digest and changed roots. | Validate the full recovery record, including the optional directory ledger and operation path/root fields, before the first restore. Reject duplicates and overlaps as planning does. |

## Evidence

- **R** ran `env TMPDIR="$PWD" node --experimental-strip-types --experimental-require-module --disable-warning=ExperimentalWarning --test --test-name-pattern='digest|context|resolveFile|snapshot|readRegistry|transact|exclusive|removal|recovery|journal|temporary|optimistic|symlinked|lock|recover' ai-framework/scripts/skill-registry.test.mts`. Result was 21 passed and 1 failed. The unguarded removal was the only failing test.
- **A** ran `env TMPDIR="$PWD" NODE_OPTIONS='--experimental-require-module' node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='rejects oversized and FIFO|rejects ancestor replacement|rejects a swapped ancestor|rejects a replaced regular|rejects a managed ancestor|guarded apply|between apply planning|remove never writes|rolls back failed writes|recovers an actual|refuses recovery|keeps a concurrent edit|rolls back global' ai-framework/scripts/add-skill.test.mts`. Result was 14 passed. The cases include global/project rollback, same-transaction creation followed by failure, and recovery from process interruption.
- **S1** ran `nl -ba ai-framework/scripts/skill-registry.mts | sed -n '155,298p'`. Relevant output included `186 ... fs.rmSync(full, { force: true }); return`, `190 ... finally { fs.closeSync(handle); }`, `200 unchanged()`, `207 if (!mutated && error instanceof Error)`, `214 fs.rmSync(temporary, { force: true })`, `255 ... fs.fsyncSync(handle)`, and lines 285–291 for restore and cleanup.
- **S2** ran `nl -ba ai-framework/scripts/skill-registry.mts | tail -66`. Output placed the initial `persist()` at line 324, the operation persist at 330, the `inFlight` assignment at 331, `snapshot()` at 332, and the trim at 345–350. The post-write persist and `afterWrite` hook run after `inFlight` resets.
- **S3** ran `nl -ba ai-framework/scripts/skill-registry.mts` and `rg -n 'readBytesSync|linkSync|unlinkSync|rmSync|fstatSync' ai-framework/scripts/runtime/node.mts ai-framework/scripts/runtime/types.mts`. Registry lines 100–104 show the resolver, `statSync`, then `readBytesSync`. The runtime output at `node.mts:316` shows `new Uint8Array(fs.readFileSync(file))`.

The first registry run failed during loading with `ERR_REQUIRE_ESM` on Node 22.11.0. Adding `--experimental-require-module` fixed it. Passing that flag only on the `add-skill` test runner’s command line left three child-process tests failing. Exporting it via `NODE_OPTIONS` for run **A** fixed all three. The dependency audit returned `ENOLOCK`, and the scoped file search found no package manifest, lockfile or configured security linter. The scratch copy also lacks `.project/context/stack.md` and `.project/rules/backend.md`.

## Transaction focus checks

| Check | Result |
|---|---|
| Remove branch and `finally` | Fails before `finally` matters. A normal early return has no temporary file, and the destination guard has already been skipped. |
| Refusal during path resolution or parent creation | `writeAtomic` marks ordinary errors while the destination itself is untouched. Successful `mkdirSync` calls enter the outer ledger before subsequent failures. Existing tests cover swapped ancestors. A partial parent-creation failure was reviewed in source only. |
| Replace, exclusive link and fallback | Run **R** passed staged replacement conflicts and link collision. Forward target identity and fallback ancestor checks have the gaps above. |
| Recovery preflight and before-state skip | Preflight checks all operations before the restore loop. A file already at `before` is skipped entirely, so the recovery code does not touch it even if it changes after that observation. The restore loop passes each preflight observation to `writeAtomic`. A restore that deletes still has the removal defect. |
| Journal growth and failures before `inFlight` | Run **R** observed visible journal lengths of `1, 2, 3` after writes. An ordinary pre-publication failure of an operation persist leaves the prior journal on disk, with `inFlight` clear. The initial persist can escape rollback after publication. The untouched-refusal trim excludes the in-flight entry and reports both causes if trim fails. The failed-trim path was inspected in source only. |
| A creation followed by failure | Run **R** passed ordinary rollback of a new file and earlier writes, and **A** passed the cross-root case. Edits made to a creation just before its rollback deletion still lack the last-moment comparison. |
| First error and marker | Normal `Error` instances from the writer are marked before publication. Non-`Error` throws, immutable errors and descriptor cleanup expose the gaps above. |

## Per-item security checklist

| Rule | Result |
|---|---|
| A1 write authentication | N/A. The entry point is a local CLI using OS access. |
| A2 sensitive-read ownership | N/A for application account ownership. Filesystem containment is checked under G. |
| A3 API authentication | N/A. No API routes. |
| B1 server-side role checks | N/A. No client/server role boundary. |
| B2 tenant context | N/A. No application tenant context. |
| B3 role-gated operations | N/A. No application roles. |
| C1 typed backend validators | N/A for backend handlers. CLI checks scope and flags. Recovery-record validation is incomplete. |
| C2 client and backend validation | N/A. No form or server. |
| C3 bounded user text | Partial. Skill-name length is capped. `safeRelative` matches before enforcing any explicit pathname length limit. Snapshot size was previously dispositioned. |
| D1 hardcoded credentials | Pass in the review scope. The credential-pattern `rg --count-matches` scan returned no matches and no secret files were opened. |
| D2 public-prefixed secrets | N/A. No public environment configuration in the reviewed paths. |
| D3 logging credentials | No explicit credential logging found. CLI error text was previously dispositioned. |
| E1 raw HTML | N/A. No HTML rendering. |
| E2 URL rendering | N/A for rendered links. `skill-source.mts:65` parses URLs and allow-lists the host before generating the repository URL. |
| E3 dynamic evaluation | Pass in the reviewed code. `rg` found no `eval` or `Function` call in the reviewed entry points. |
| F1 tenant-scoped queries | N/A. No database queries. |
| F2 tenant identity source | N/A. No tenants. |
| G1 guarded reader and directory listings | Fail for the snapshot open boundary. The ordinary resolver and tests reject static symlinks and non-regular files. Lock reads check the descriptor and cap the bytes. `checkNamespace` resolves the directory before listing it. Snapshot size was previously dispositioned. |
| G2 regex complexity and input bounds | Partial. The reviewed registry and path expressions are linear. `safeRelative` has no explicit pre-match length cap. No expanding normalization occurs in the registry matcher. |
| G3 execute only bundle code | Transaction and recovery call imported bundle helpers and OS primitives. Caller formatter behavior was previously dispositioned. |
| G4 parse and re-emit untrusted values | Partial. Registry and lock validation are explicit. Recovery should validate its whole record before mutation. No CSS, SQL, HTML or shell interpolation occurs in the reviewed transaction code. |
| G5 atomic writer and sanitized errors | Writer stages with exclusive open and uses rename or an exclusive link for managed files. The control-file and ownership gaps are listed above. CLI error text was previously dispositioned. |
| G6 distinguish refused from absent | Partial. `snapshot` propagates static refusals. The transaction’s preliminary refusal misses the untouched state and blocks rollback. |
| G7 trusted config root | Transaction and recovery load no external tool config. Caller formatter behavior was previously dispositioned. |
| G8 refuse unsafe targets and replace atomically | Partial. Existing guarded writes use atomic publication. The snapshot and deletion gaps leave the guards incomplete. |
| G9 publish-time identity, exclusive link and returned inode | Fail. Forward verification lacks target identity, size and mtime. Ordinary creation uses a link, with rename fallback and a fresh absence check. Journal initialization passes no expected state, so it uses rename. `writeAtomic` returns `void`. |
| G10 inode and ownership checks for cleanup/deletion | Fail. Temp cleanup uses its pathname, lock release and journal deletion also use names, and directory cleanup checks the path and emptiness without checking the identity recorded at creation. The registry’s managed hashes are checked at planning, but the removal branch omits its final check. |
| G11 injected test per publish-time guard | Partial. Existing tests inject content changes, temp-name collisions, and ancestor swaps. There is no direct test for staged inode replacement, target identity changes, or fallback ancestor/absence rechecks under a concurrent change. The existing removal test is red. |

## Security summary

| Tier | Count |
|---|---|
| must-fix | 5 |
| should-fix | 3 |
| nit | 0 |

Checked with the per-item results and evidence above. Additional runtime fault injection for the source findings, including failed trim, was unverified. Dependency CVE scanning was unavailable without a lockfile. The whole-bundle suite was outside this targeted run.

**Verdict: BLOCK.** Five must-fix findings require resolution. The existing removal test demonstrates a transaction that deletes a concurrent edit.
