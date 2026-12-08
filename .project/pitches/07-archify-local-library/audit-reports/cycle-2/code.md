# Pitch 07 code review, audit cycle 2

Reviewed the complete registry module and traced the CLI apply and recovery callers. Findings block merge.

| Severity | File and line | Rule violated | Failure scenario and evidence | Fix |
| --- | --- | --- | --- | --- |
| must-fix | ai-framework/scripts/skill-registry.mts:312 | Transaction rollback contract and coding standards on explicit error handling | `inFlight` is the zero-based index of the refused destination. `slice(0, inFlight + 1)` retains that destination. The focused test fails at line 190 with `AggregateError: Concurrent edit: ignore.txt; rollback refused: Recovery conflict: ignore.txt`. Probe A reproduces this for an existing and an absent destination. Both leave `earlier.txt` and the journal. If an exclusive link gets `EEXIST` for another writer's file whose bytes and mode happen to match `after`, recovery deletes that file. Probe A prints `linkConflict … <absent> <absent> false false []`. | Exclude the refused operation and all later operations from rollback. Derive the rollback boundary from recorded publication state so restart uses the same boundary. |
| must-fix | ai-framework/scripts/skill-registry.mts:178,190 | Transaction no-overwrite contract and the reviewer rule to verify at the destructive step | The snapshot and the existing-file rename or deletion are separate syscalls. A writer can change the destination after the snapshot. For absent files, every link error other than `EEXIST` leads to an unconditional rename, opening the same window on filesystems without links. Probe A prints `replace before success planned`, `delete before success <absent>`, and `fallback null success planned` after injecting another writer's bytes at those boundaries. | Use an atomic no-replace operation for absent files or refuse when unavailable. Existing replacements and deletions require a safe conditional operation or a lock honored by other editors. Another snapshot alone leaves the window open. |
| must-fix | ai-framework/scripts/skill-registry.mts:297 | Transaction rollback contract and coding standards on explicit error handling | Snapshot can throw before the destination is touched. For example, another writer creates a directory at the destination while the temporary file syncs. The error lacks the marker and enters full-journal recovery, where the same snapshot error blocks all rollback. Probe A prints `directory null Destination is not a file: ignore.txt; rollback refused: Destination is not a file: ignore.txt … first true false []`. Temp preparation errors can also bypass the marker. | Model pre-publication and post-publication failures explicitly and roll back the published prefix. Keep diagnostics for the original failure and cleanup failures. |
| must-fix | ai-framework/scripts/skill-registry.mts:313 | Crash recovery contract and coding standards on explicit error handling | The only durable refusal record is a second journal rewrite, after earlier files changed and after the conflict was observed. A throw in that rewrite bypasses the rollback handler. If the process dies while syncing the replacement journal, restart reads the old full journal. Fixing the slice alone cannot change that old record. Probe A prints `trimEIO before EIO editor first true false []` and `trimCrash recovery Recovery conflict: ignore.txt editor first true false [ … ]`. | Persist publication progress with a recoverable protocol that covers interruption between a destination mutation and its journal update. Test restart from both sides of the journal replacement and a failed journal write. |
| must-fix | ai-framework/scripts/skill-registry.mts:259 | Transaction no-overwrite contract and the reviewer rule to verify at the destructive step | Recovery checks all files, then restores them without passing `expected`. A writer updating a validated destination while its restore temp syncs gets overwritten. Probe A throws from the post-write callback, injects `editor` during recovery fsync, and prints `recoveryWindow before callback before <absent> false false []`. The earlier creation rolls back and the editor's bytes disappear. | Preserve the validated conditions during restore and enforce them at the point of mutation. Apply the same conditional-write guarantees as on the forward path. |
| must-fix | ai-framework/scripts/skill-registry.mts:179,193 | Crash recovery and artifact cleanup contract and coding standards on explicit error handling | Temp paths are local variables and recovery has no record of them. A crash just after exclusive link publication leaves both names. Probe A then reports `linkCrash recovery true <absent> <absent> false false [ '/mem/ignore.txt.skill-4' ]`. A one-time cleanup error after publication likewise leaves the temporary file even though rollback succeeds and removes the journal. An exclusive-open collision also runs cleanup on the other writer's temporary path. | Track owned temp paths before creating them, clean only those the transaction acquired, and let recovery remove abandoned owned temps before discarding the durable record. |

The implementation's own `notWritten` errors are emitted before successful namespace mutations. A successful native link or rename followed by an ordinary cleanup exception stays in flight and takes the full-journal path. The `cleanupEIO` probe confirmed that both destination writes roll back, with the temporary artifact left behind. The outer `finally` calls release before directory cleanup, so a release error can also prevent directory cleanup.

`add-skill.mts:149`–`153` sends applied recovery through `recover` and refuses new work while a journal exists. The normal mutation path at line 192 calls `transact`. These callers have no way to finish rollback after the retained refusal blocks recovery.

## Commands and results

- Probe A ran with `node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module -e '<in-memory probe below>'`. It imported the actual registry module and injected filesystem events through its runtime dependencies. Output columns after the scenario and initial value are outcome, destination bytes, earlier bytes, journal present, lock present, and temporary paths. The process exited 0 and reported the observed states.
- The focused stock test ran with `node --experimental-strip-types --experimental-require-module --disable-warning=ExperimentalWarning --test-name-pattern='an edit landing while the temporary file syncs' --input-type=module -e '<in-memory fixture shim and test-module import>'`. The shim routed the test's fixture paths to a map and called `syncBuiltinESMExports()` before importing `./ai-framework/scripts/skill-registry.test.mts`. Exit 1, one test failed at line 190 with the aggregate error quoted above. The first shim attempt reached real `mkdtemp` and returned `ENOENT` because the builtin named exports had not been synced. No fixture directory existed at that path.
- `node --experimental-strip-types --check` exited 0 for `ai-framework/scripts/skill-registry.mts` and `ai-framework/scripts/skill-registry.test.mts`. The same check with warning suppression exited 0 for `ai-framework/scripts/add-skill.mts`. Plain `node --check` first returned `ERR_UNKNOWN_FILE_EXTENSION` on Node 22.11.0.
- `git diff --staged` and `git diff --stat` with source pathspecs returned exit 129. `git rev-parse --is-inside-work-tree` returned exit 128 and `fatal: not a git repository`. The assigned copy also had no `.project` scaffold. The whole-file review used the scratch files directly.
- Native Windows behavior, actual unsupported-hard-link filesystems, real process termination, and disk power-loss ordering remain unverified. The harness simulates unsupported links and saves the filesystem state at the indicated boundary before calling the real recovery function. The stock test used in-memory fixtures to honor the read-only restriction. Whole-bundle tests were out of scope.

## Per-item checklist

| Coding standards item | Result |
| --- | --- |
| Import order | Registry's type-only import precedes the relative value imports. Existing local grouping differs from the generic convention. |
| File naming | Pass. Kebab-case script names and the `.test.mts` suffix match local conventions. |
| No `any` types | Pass in the reviewed module and targeted test path. |
| Invalid states unrepresentable | Fail. The numeric sentinel and optional error marker allow the rollback boundary to disagree with publication state. |
| Exhaustive switches | Not applicable. The reviewed transaction path has no switches. |
| Explicit return types | Pass for the exported functions under review. |
| Type-only imports | Pass. Uses `import type`. |
| Const assertions and object versus union declarations | Appropriate for the examined types. Publication state could use a discriminated union. |
| Naming | Variables and functions use camel case. The boolean marker uses a state description rather than the prescribed prefix. |
| Explicit catch handling, user feedback, validation, and shared error extraction | Fail for rollback and cleanup paths described above. CLI reports failures. Recovery does basic validation and the modules use local `messageOf` helpers. |
| Comments explain decisions | Mixed. Comments explain why checks exist. The claimed earlier-only rollback contradicts the slice. |
| DRY, single responsibility, simplicity, named exports, optimization | Named exports and shared snapshot logic are present. The nested refusal and rewrite path couples exception handling to incorrect journal state. No optimization was needed for the reported faults. |
| Function length | `writeAtomic` and `recoverJournal` fit the limit. `transact` spans 51 source lines and exceeds the stated under-50 convention when counted as written. |
| File length and cohesive exception | The registry spans 321 lines and shares journal state and one recovery path. The required pitch plan and deviation entry are unverified because the scratch copy omits `.project`. |
| Deep imports from features | Pass. Relative imports stay in the script layer and its runtime adapters. |
| Complex logic extracted, data flow, extensibility, abstractions | Snapshot, path resolution, locking, and recovery are isolated. Publication state is split between mutable local bookkeeping and the persisted journal. |
| Types exported where used externally | Pass for the reviewed types used across modules. |
| Download/export and CSS | Not applicable to the filesystem CLI. |
| Prompt governance | Not applicable to this transaction path. |
| Revert completeness | No dependency, configuration, plugin, route, or import removal in the review scope. |
| Library version verification | Existing runtime adapter exposes the filesystem methods. Node import and syntax checks ran. Native Windows behavior remains unverified. |
| Data model migration | Journal stays at schema version 1. The writer and reader both use `operations`, but its contents do not represent the intended rollback prefix. |
| Producer and reader share one bound | Deferred by the audit brief. |
| Resolve caller-supplied limits once | Not applicable. The transaction path takes no caller-supplied limit. |

| Architectural boundaries item | Result |
| --- | --- |
| Each app's changes stay within its own directory | Not applicable. This is a portable CLI bundle and the reviewed code stays under `ai-framework/scripts/`. |
| Shared code is framework-free | Pass. Helpers use the runtime adapter or neighboring utility modules. |
| Backend imports no app-local code | Not applicable. No application or backend layer participates. |
| No direct cross-app imports | Pass. No cross-app imports appear in the reviewed path. |
| New dependencies in the consuming workspace | Not applicable. The reviewed path adds no package dependency. |

## Probe A source

```js
import { context, digest, transact, recover } from './ai-framework/scripts/skill-registry.mts';
import { createNodeDeps } from './ai-framework/scripts/runtime/node.mts';
const root='/mem', dest=root+'/ignore.txt', earlier=root+'/earlier.txt', state=root+'/.project/skills', journal=state+'/transaction.json', lock=state+'/lock.json';
const err=(code)=>Object.assign(new Error(code),{code});
function fixture(scenario,initial) {
  let entries=new Map(), handles=new Map(), fired=false, crashed, fd=0, uuid=0, journalRenames=0;
  const base=createNodeDeps();
  const add=(p,data='',mode=0o644,dir=false)=>entries.set(p,{data:Buffer.from(data),mode,dir,ino:entries.size+10});
  const get=(p)=>{if(!entries.has(p))throw err('ENOENT');return entries.get(p);};
  const bytes=(p)=>entries.get(p)?.data.toString() ?? '<absent>';
  const edit=()=>add(dest,'editor');
  const stat=(p)=>{const e=get(p);return {...e,dev:1,isSymbolicLink:()=>false,isFile:()=>!e.dir};};
  const deps={...base,proc:{...base.proc,pid:42,kill(){throw err('ESRCH');}},crypto:{...base.crypto,randomUUID:()=>String(++uuid)},fs:{
    constants:base.fs.constants, realpathSync:p=>p, existsSync:p=>entries.has(p), lstatSync:stat, statSync:stat,
    fstatSync:h=>({...stat(handles.get(h)),size:get(handles.get(h)).data.length}),
    readBytesSync:p=>get(p).data, readSync(h,buf){return get(handles.get(h)).data.copy(buf);},
    mkdirSync:p=>add(p,'',0o755,true), rmdirSync(p){get(p);if([...entries.keys()].some(k=>k.startsWith(p+'/')))throw err('ENOTEMPTY');entries.delete(p);},
    openSync(p,flags,mode){if(flags==='wx'){if(entries.has(p))throw err('EEXIST');add(p,'',mode);}else get(p);handles.set(++fd,p);return fd;},
    closeSync:h=>handles.delete(h), fchmodSync(h,mode){get(handles.get(h)).mode=mode;},
    writeFileSync(h,data){get(handles.get(h)).data=Buffer.from(data);},
    fsyncSync(h){
      const p=handles.get(h);
      if(!fired && p.startsWith(dest+'.skill-') && ['sync','trimEIO','trimCrash','directory'].includes(scenario)){
        fired=true;
        if(scenario==='directory')add(dest,'',0o755,true);else edit();
      }
      if(scenario==='recoveryWindow' && fired && p.startsWith(dest+'.skill-'))edit();
      if(scenario==='trimCrash' && fired && p.startsWith(journal+'.skill-'))crashed=new Map(entries);
    },
    linkSync(from,to){
      if(to===dest && scenario==='fallback'){edit();throw err('ENOTSUP');}
      if(to===dest && scenario==='linkConflict')add(dest,'planned');
      if(entries.has(to))throw err('EEXIST');
      entries.set(to,get(from));
      if(to===dest && scenario==='linkCrash')crashed=new Map(entries);
    },
    renameSync(from,to){
      if(to===dest && scenario==='replace')edit();
      if(to===journal && ++journalRenames===3 && scenario==='trimEIO')throw err('EIO');
      entries.set(to,get(from));entries.delete(from);
    },
    rmSync(p){
      if(p===dest && scenario==='delete' && !fired){fired=true;edit();}
      if(scenario==='cleanupEIO' && !fired && p.startsWith(dest+'.skill-')){fired=true;throw err('EIO');}
      entries.delete(p);
    },
    unlinkSync(p){get(p);entries.delete(p);}
  }};
  add(root,'',0o755,true); if(initial)add(dest,initial);
  const ctx=context(root,'project',undefined,deps);
  const op=(path,expected,data)=>({path,expected:expected?digest(expected):null,value:data===null?null:{data:Buffer.from(data),mode:0o644}});
  try {
    transact(ctx,[op('earlier.txt',null,'first'),op('ignore.txt',initial,scenario==='delete'?null:'planned')],scenario==='recoveryWindow'?{afterWrite(i){if(i===1){fired=true;throw new Error('callback');}}}:{},deps);
    console.log(scenario,initial,'success',bytes(dest),bytes(earlier),entries.has(journal),entries.has(lock),[...entries.keys()].filter(p=>p.includes('.skill-')));
  } catch(e) {
    console.log(scenario,initial,e.message,bytes(dest),bytes(earlier),entries.has(journal),entries.has(lock),[...entries.keys()].filter(p=>p.includes('.skill-')));
  }
  if(crashed){
    entries=crashed;
    let result;
    try{result=recover(ctx,deps);}catch(e){result=e.message;}
    console.log(scenario,'recovery',result,bytes(dest),bytes(earlier),entries.has(journal),entries.has(lock),[...entries.keys()].filter(p=>p.includes('.skill-')));
  }
}
for (const [scenario,initial] of [['sync','before'],['sync',null],['linkConflict',null],['directory',null],['replace','before'],['delete','before'],['fallback',null],['trimEIO','before'],['trimCrash','before'],['linkCrash',null],['cleanupEIO',null],['recoveryWindow','before']])fixture(scenario,initial);
```

## Probe A output

```text
sync before Concurrent edit: ignore.txt; rollback refused: Recovery conflict: ignore.txt editor first true false []
sync null Concurrent edit: ignore.txt; rollback refused: Recovery conflict: ignore.txt editor first true false []
linkConflict null Concurrent edit: ignore.txt <absent> <absent> false false []
directory null Destination is not a file: ignore.txt; rollback refused: Destination is not a file: ignore.txt  first true false []
replace before success planned first false false []
delete before success <absent> first false false []
fallback null success planned first false false []
trimEIO before EIO editor first true false []
trimCrash before Concurrent edit: ignore.txt; rollback refused: Recovery conflict: ignore.txt editor first true false []
trimCrash recovery Recovery conflict: ignore.txt editor first true false [ '/mem/.project/skills/transaction.json.skill-5' ]
linkCrash null success planned first false false []
linkCrash recovery true <absent> <absent> false false [ '/mem/ignore.txt.skill-4' ]
cleanupEIO null EIO <absent> <absent> false false [ '/mem/ignore.txt.skill-4' ]
recoveryWindow before callback before <absent> false false []
```

## Review summary

| Tier | Count |
| --- | --- |
| must-fix | 6 |
| should-fix | 0 |
| nit | 0 |

**Verdict** BLOCK. Six must-fix findings require resolution before merge.
