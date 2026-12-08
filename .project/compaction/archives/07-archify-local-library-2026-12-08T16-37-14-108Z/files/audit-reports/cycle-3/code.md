# Pitch 07 · Audit cycle 3 · Code review

## Findings

All paths are relative to the scratch-copy root. Probes A–C below ran the scratch copy's actual `transact` and `recover` exports with an in-memory filesystem. Their JSON shows the observed state after each call, including when the call threw.

| Severity | File:line | Rule violated | Failure scenario and command output | Fix |
|---|---|---|---|---|
| must-fix | ai-framework/scripts/skill-registry.mts:186 | Transaction contract and reviewer rule that a destructive action must recheck its own precondition | An editor saves just after the loop reads the planned bytes of a file being removed. Probe A, `forward removal`, returned `error:"none"` with only `earlier:"mine"` left. The edit was deleted and the transaction committed. If the transaction created a file and recovery must remove it, an edit after recovery preflight has the same fate. Probe A, `rollback removal`, returned the original `trigger rollback` error with an empty destination map and no journal. The existing regression at ai-framework/scripts/skill-registry.test.mts:222 exercises the forward timing. | Run the expected-state check immediately before removal as well as publication. Add a recovery regression for an edited transaction-created file. |
| must-fix | ai-framework/scripts/skill-registry.mts:332 | Transaction refusal contract and Coding Standards § Error Handling | A later destination becomes a directory after planning. Its first in-loop snapshot throws before execution reaches `writeAtomic` or constructs the untouched error. Probe A, `untouched type change`, returned `Destination is not a file: next; rollback refused: Destination is not a file: next` and left `earlier:"mine"`, the directory, and both journal entries. A symlink or read error can also throw from this snapshot. | Put the first per-operation snapshot under the same untouched classification as the internal pre-mutation checks, or centralize that precheck in `writeAtomic`. |
| must-fix | ai-framework/scripts/skill-registry.mts:207 | Untouched classification contract and Coding Standards § TypeScript Rules / Error Handling | A dependency throws a string during the second operation's exclusive staging open while another writer's bytes are at its destination. Probe A, `non-Error prewrite throw`, returned `open failed; rollback refused: Recovery conflict: next` with the earlier file and both journal entries still present. A frozen `Error` gives the same half-applied state and masks the original EIO with the property-assignment error. | Carry the classification separately from the thrown value, or wrap every pre-mutation throw in an owned error with the original as its cause. |
| must-fix | ai-framework/scripts/skill-registry.mts:323 | In-process rollback and journal cleanup contract | Journal rename has completed when temporary-path cleanup returns EIO. In Probe B, `failed journal persist after publication` failed before `inFlight` was set. The disk journal included `next`; recovery refused due to the editor's bytes and left `earlier:"mine"` and both journal entries. `Initial persist cleanup failure` returned EIO and left an empty journal because the first persist runs outside the rollback handler. The pre-publication counterpart rolled back cleanly. | Make journal publication an explicit transition and handle start-up persist inside the transaction failure boundary. A staged file consumed by rename requires no path cleanup. Distinguish an entry published by the journal writer from a destination write that has actually started. |
| must-fix | ai-framework/scripts/skill-registry.mts:214 | Temporary-file ownership contract | After rename consumes the staged file, another file appears at its old name before cleanup. Probe C printed `recreated temp before cleanup /r/next.skill-3` and then returned success with an empty temporary-file list. Cleanup deleted a file created by someone else. The exclusive-open collision test at ai-framework/scripts/skill-registry.test.mts:272 covers a different point in the lifecycle. | Drop cleanup ownership when rename succeeds. For the hard-link path and failures before publication, verify ownership of the staged directory entry before removing it. |
| must-fix | ai-framework/scripts/skill-registry.mts:255 | No leftover lock after an in-process failure | The new lock file is opened successfully, then its fsync returns EIO. Probe A, `failed lock fsync`, returned EIO with `lock:true` and no journal. The release callback does not exist yet, so a transient failure can block the next call. The same acquisition helper serves manual recovery. | Give `acquire` responsibility for cleaning up its newly created lock if writing, syncing or closing fails, while preserving the originating error. |
| should-fix | ai-framework/scripts/skill-registry.mts:190 | First-error preservation contract and Coding Standards § Error Handling | Probe A, `descriptor cleanup masks first error`, injected EIO on fsync and EBADF on close. The call reported EBADF. Probe C, `temporary cleanup masks null`, threw `null` during staging and EPERM during cleanup. The call reported EPERM because `null` also represents the no-error sentinel. | Track failure presence independently of the thrown value. Apply first-error preservation to descriptor close and temporary cleanup. |
| should-fix | ai-framework/scripts/skill-registry.mts:161 | Coding Standards § Code Organization and Component Architecture § Component Size Rules | `nl -ba ai-framework/scripts/skill-registry.mts` showed `writeAtomic` spans lines 161–221 and `transact` spans 301–358. The intertwined write, descriptor cleanup, journal persistence and recovery branches already caused the failure-classification regressions above. | Give the staging and publication phases explicit ownership and focused functions within the transactional module. |
| nit | ai-framework/scripts/skill-registry.mts:57 | Coding Standards § Error Handling, shared error-message extraction | `rg -n 'export .*getErrorMessage\|function messageOf' ai-framework/scripts -g '*.mts' -g '!*.test.mts'` returned independent definitions at skill-registry line 57, add-skill line 38, and several other scripts. Changes to error formatting need repeated edits. | Reuse the same formatter across the two CLI transaction modules. |

## Coding Standards checklist

| Item | Result |
|---|---|
| Import order | Minor convention deviation. `skill-registry.mts` opens with a type-only import. `add-skill.mts` and the tests interleave type, relative and runtime imports. |
| File naming | Pass. Kebab-case `.mts` modules and `.test.mts` tests match the repo. |
| Strict TypeScript | No explicit `any` in the reviewed files. Journal and API object shapes use interfaces, closed root names use a literal union, and exported functions declare return types. No union switches in scope. The untouched property cast and mutable failure flags do not represent the result reliably. See findings. |
| Naming | Variables and functions use camel case. `LINK_UNSUPPORTED` uses upper snake case. Boolean names such as `mutated` and `untouched` omit the suggested prefix but describe a local state directly. |
| Error handling and validation | Fail. Error identity and cleanup gaps are listed above. Registry and journal use explicit validators and state checks. The CLI surfaces an action failure on stderr with an exit status. |
| Comments | Rationale is present for journal growth, fallback, and recovery checks. The claim that removals recheck immediately before mutation disagrees with the actual delete branch. |
| DRY, responsibility, simplicity, named exports, profiling | Named exports are used. Error formatting is duplicated. Publication and cleanup need clearer ownership. No speculative optimization identified. Incremental prefix serialization adds per-step work as part of the requested journal protocol. |
| Cohesive exception | Cohesion is evident in the shared snapshots, directory ledger and recovery path. The scratch copy has no `.project`; exception ownership in the pitch plan and deviations is unverified. |
| Function design | Fail. The two central functions exceed 50 lines. See findings. |
| Data flow | Plans flow into prepared snapshots, then the journal and recovery. Failure transitions are where state diverges. UI data-flow examples do not apply. |
| Type extensibility | Root names are closed. Untouched classification is attached dynamically and nullable error state overlaps a possible thrown value. See findings. |
| Avoiding future refactors and when to abstract | Local path validation and snapshots are reused along the transaction path. No new public abstraction is needed to represent publication accurately. |
| Export & Download items 1–5 | N/A. No downloadable UI output, UI trigger state, asset loading or canvas. |
| Prompt governance | N/A. The transaction does not build prompts. |
| Revert completeness items 1–5 | N/A. No package, plugin, route, config or import being reverted in the review scope. |
| CSS scoping | N/A. No CSS. |
| Library version | No new third-party import. Filesystem operations come through the existing runtime adapter. |
| Data migration | Format stays schema version 1. The single reader accepts the same before/after records and optional directory ledger. An already-restored entry remained untouched while the other entry was restored in Probe C. |
| Producer/reader bound | Journal writer and reader apply no asymmetric explicit size cap in these paths. Lock reader caps bytes at 4096 and the writer records one PID. |
| Caller-supplied limits | N/A. No caller-supplied numeric limit in the transaction/recovery API. |
| Code organization checkboxes | Functions: fail. File limit/exception: unverified as above. Explicit `any`: pass. Invalid states unrepresentable: fail for failure classification. Exhaustive switches: N/A. Named exports: pass. Deep feature imports: none. Utility extraction: path/snapshot/recovery helpers present, staging/publication findings above. Explicit error handling: fail on the scenarios above. Cross-module types: exported. |

## Architectural Boundaries checklist

| Item | Result |
|---|---|
| Each app's changes stay in its own directory | N/A. These are workflow CLI scripts. |
| Shared packages are framework-free | Pass for the inspected dependency edges. Registry imports the local runtime adapter/types and skill source helper. |
| Backend imports no app-local code | N/A. No backend or app edges. |
| No direct cross-app imports | Pass. No cross-app edges. |
| Workspace dependency placement | N/A. No new package dependencies in scope. |

The role's independent-verifier check used the scratch copy, reviewed the existing test assertions and checked observable filesystem state through a separate in-memory fixture. No HTML, SQL, HTTP, authentication, or dependency changes were in the reviewed execution paths.

## Checks and limitations

- `bun test --test-name-pattern 'digest is sha256|fully fake file system' ai-framework/scripts/skill-registry.test.mts` returned **2 pass, 20 filtered out, 0 fail**. The filesystem-backed tests are unverified as a suite. Their fixture calls `mkdtempSync` outside the scratch copy, and the task authorized only the report write. Probes A–C exercised the transaction and recovery branches without filesystem writes.
- `git diff --stat` printed `warning: Not a git repository`; `git diff --staged --stat` printed `error: unknown option 'staged'`. `git rev-parse --is-inside-work-tree` confirmed that the scratch copy has no Git metadata. The review used complete file reads.
- Successful checks included ordinary create-and-fail rollback, cleanup after partial parent creation, fallback refusing a competing publisher, preflight conflict before any restore, skipping an already-restored entry and rechecking recovery replacement. The failed journal trim preserved the expected manual-recovery journal.

### Reproduction commands

From the scratch root, run `bun run -` with the common fixture followed by the code for the desired probe on standard input. Each probe is a separate invocation. The findings table gives outputs from those runs.

#### Common fixture

```js
import { createNodeDeps } from "./ai-framework/scripts/runtime/node.mts";
import { context, transact, recover, digest } from "./ai-framework/scripts/skill-registry.mts";
const root = "/r", state = "/r/.project/skills", journal = state + "/transaction.json", lock = state + "/lock.json";
const err = (code) => Object.assign(new Error(code), {code});
function fixture(hook = () => {}) {
  const base = createNodeDeps();
  const files = new Map();
  let next = 1, names = 0;
  const put = (p, data, kind = "f", mode = 0o644) =>
    files.set(p, {kind, mode, ino: next++, data: Buffer.from(data ?? "")});
  put(root, "", "d");
  const get = (p) => { if (!files.has(p)) throw err("ENOENT"); return files.get(p); };
  const stat = (p) => {
    const n = get(p);
    return { mode: n.mode, dev: 1, ino: n.ino, isFile: () => n.kind === "f", isSymbolicLink: () => n.kind === "s" };
  };
  const scan = (p) => [...files.keys()].some((key) => key.startsWith(p + "/"));
  const fs = {
    realpathSync: (p) => p,
    existsSync: (p) => files.has(p),
    lstatSync: (p) => { hook("lstat", p, put, files); return stat(p); },
    statSync: stat,
    readBytesSync: (p) => { const bytes = Buffer.from(get(p).data); hook("read", p, put, files); return bytes; },
    mkdirSync: (p) => { hook("mkdir", p, put, files); if (files.has(p)) throw err("EEXIST"); put(p, "", "d"); },
    openSync: (p, flags, mode) => { hook("open", p, put, files); if (files.has(p)) throw err("EEXIST"); put(p, "", "f", mode); return p; },
    fchmodSync: (p, mode) => { get(p).mode = mode; },
    writeFileSync: (p, data) => { get(p).data = Buffer.from(data); },
    fsyncSync: (p) => hook("sync", p, put, files),
    closeSync: (p) => hook("close", p, put, files),
    renameSync: (p, q) => { hook("rename", q, put, files); files.set(q, get(p)); files.delete(p); },
    linkSync: (p, q) => { hook("link", q, put, files); if (files.has(q)) throw err("EEXIST"); files.set(q, get(p)); },
    rmSync: (p) => { hook("rm", p, put, files); files.delete(p); },
    unlinkSync: (p) => { get(p); files.delete(p); },
    rmdirSync: (p) => { get(p); if (scan(p)) throw err("ENOTEMPTY"); files.delete(p); },
  };
  const deps = { ...base, fs, crypto: {...base.crypto, randomUUID: () => String(++names)} };
  const ctx = context(root, "project", undefined, deps);
  return {
    put, files, ctx, deps,
    result(label, action) {
      let error = "none";
      try { action(); } catch (caught) { error = caught instanceof Error ? caught.message : String(caught); }
      const destinations = Object.fromEntries([...files].filter(([p]) => p !== root && !p.startsWith(root + "/.project") && !p.includes(".skill-")).map(([p,n]) => [p.slice(3), n.kind === "d" ? "<dir>" : n.data.toString()]));
      const entries = files.has(journal) ? JSON.parse(get(journal).data).operations.map((op) => op.path) : null;
      console.log(JSON.stringify({label, error, destinations, lock: files.has(lock), journal: entries, temps: [...files.keys()].filter((p) => p.includes(".skill-"))}));
    },
  };
}
const value = (data) => ({ data: Buffer.from(data), mode: 0o644 });
const create = (path, bytes) => ({path, expected: null, value: value(bytes)});
const remove = (path, bytes) => ({path, expected: digest(bytes), value: null});
const apply = (f, ops, options = {}) => transact(f.ctx, ops, options, f.deps);
```

#### Probe A

```js
let reads = 0;
const del = fixture((op,p,put) => { if (op === "read" && p === "/r/gone" && ++reads === 2) put(p, "user edit"); });
del.put("/r/gone", "before");
del.result("forward removal", () => apply(del, [create("earlier", "mine"), remove("gone", "before")]));

let rollback = false, seen = false;
const rb = fixture((op,p,put) => { if (rollback && op === "read" && p === "/r/new" && !seen) { seen = true; put(p, "user edit"); } });
rb.result("rollback removal", () => apply(rb, [create("new", "mine")], {afterWrite: () => { rollback = true; throw new Error("trigger rollback"); }}));

const type = fixture();
type.result("untouched type change", () => apply(type, [create("earlier", "mine"), create("next", "mine")], {afterWrite: (i) => { if (i === 0) type.put("/r/next", "", "d"); }}));

const non = fixture((op,p,put) => { if (op === "open" && p.startsWith("/r/next.skill-")) { put("/r/next", "user edit"); throw "open failed"; } });
non.result("non-Error prewrite throw", () => apply(non, [create("earlier","mine"), create("next","mine")]));

const frozen = fixture((op,p,put) => { if (op === "open" && p.startsWith("/r/next.skill-")) { put("/r/next", "user edit"); throw Object.freeze(err("EIO")); } });
frozen.result("nonextensible prewrite error", () => apply(frozen, [create("earlier","mine"), create("next","mine")]));

const close = fixture((op,p) => { if (p.startsWith("/r/new.skill-") && op === "sync") throw err("EIO"); if (p.startsWith("/r/new.skill-") && op === "close") throw err("EBADF"); });
close.result("descriptor cleanup masks first error", () => apply(close, [create("new","mine")]));

const start = fixture((op,p) => { if (op === "sync" && p === lock) throw err("EIO"); });
start.result("failed lock fsync", () => apply(start, [create("new","mine")]));
```

#### Probe B

```js
let writes = 0;
const before = fixture((op,p,put) => { if (op === "rename" && p === journal && ++writes === 4) { put("/r/next", "user edit"); throw err("EIO"); } });
before.result("failed journal persist before publication", () => apply(before, [create("earlier","mine"), create("next","mine")]));

let journalWrites = 0, afterRename = false;
const after = fixture((op,p,put) => {
  if (op === "rename" && p === journal && ++journalWrites === 4) { put("/r/next","user edit"); afterRename = true; }
  if (op === "rm" && p.startsWith(journal + ".skill-") && afterRename) { afterRename = false; throw err("EIO"); }
});
after.result("failed journal persist after publication", () => apply(after, [create("earlier","mine"), create("next","mine")]));

let initial = true;
const initialPersist = fixture((op,p) => { if (op === "rm" && p.startsWith(journal + ".skill-") && initial) { initial = false; throw err("EIO"); } });
initialPersist.result("initial persist cleanup failure", () => apply(initialPersist, [create("new","mine")]));

const mkdir = fixture((op,p) => { if (op === "mkdir" && p === "/r/outer/inner") throw err("EACCES"); });
mkdir.result("partial mkdir fails", () => apply(mkdir, [create("earlier","mine"), create("outer/inner/next","mine")]));

const normal = fixture();
normal.result("nested creation then callback failure", () => apply(normal, [create("one","mine"), create("outer/inner/two","mine")], {afterWrite: i => { if (i === 1) throw new Error("boom"); }}));

const fallback = fixture((op,p,put) => { if (op === "link" && p === "/r/next") { put(p,"editor"); throw err("EXDEV"); } });
fallback.result("fallback checks for the winner", () => apply(fallback, [create("earlier","mine"), create("next","mine")]));

let persistCount = 0;
const trim = fixture((op,p) => { if (op === "rename" && p === journal && ++persistCount === 5) throw err("EIO"); });
trim.result("failed trim preserves the journal", () => apply(trim, [create("earlier","mine"), create("next","mine")], {afterWrite: i => { if (i === 0) trim.put("/r/next","user edit"); }}));

const reuse = fixture((op,p,put,files) => { if (op === "rm" && p.startsWith("/r/next.skill-") && !files.has(p)) { put(p,"other file"); console.log("recreated temp path", p); } });
reuse.put("/r/next", "old");
reuse.result("cleanup after rename removes a reused pathname", () => apply(reuse, [{path:"next", expected:digest("old"), value:value("mine")}]));
```

#### Probe C

```js
const before = bytes => ({data:Buffer.from(bytes).toString("base64"), mode:0o644, hash:digest(bytes)});
const seed = (f, operations) => {
  f.put("/r/.project","","d");
  f.put(state,"","d");
  f.put(journal,JSON.stringify({schemaVersion:1,roots:f.ctx.roots,operations:operations.map(op => ({root:"target",...op}))}));
};
const preflight = fixture();
preflight.put("/r/a","written");
preflight.put("/r/b","user edit");
seed(preflight,[{path:"a",before:before("base"),after:before("written")},{path:"b",before:null,after:before("written")}]);
preflight.result("preflight before restore", () => recover(preflight.ctx,preflight.deps));

const skip = fixture((op,p,put) => {
  if (op === "sync" && p.startsWith("/r/b.skill-")) put("/r/a", "user edit");
  if (op === "open" && p.startsWith("/r/a.skill-")) throw new Error("already restored a was touched");
});
skip.put("/r/a","base");
skip.put("/r/b","written");
seed(skip,[{path:"a",before:before("base"),after:before("written")},{path:"b",before:before("base"),after:before("written")}]);
skip.result("skip an already-restored entry", () => recover(skip.ctx,skip.deps));

const recheck = fixture((op,p,put) => { if (op === "sync" && p.startsWith("/r/a.skill-")) put("/r/a", "user edit"); });
recheck.put("/r/a","written");
seed(recheck,[{path:"a",before:before("base"),after:before("written")}]);
recheck.result("recheck a recovery replacement", () => recover(recheck.ctx,recheck.deps));

const primitive = fixture((op,p) => { if (p.startsWith("/r/new.skill-") && op === "sync") throw null; if (p.startsWith("/r/new.skill-") && op === "rm") throw err("EPERM"); });
primitive.result("temporary cleanup masks null", () => apply(primitive,[create("new","mine")]));

let renamed = false;
const reuseChecked = fixture((op,p,put,files) => {
  if (op === "rename" && p === "/r/next") renamed = true;
  if (op === "lstat" && p === "/r/next" && renamed) {
    renamed = false;
    const temp = "/r/next.skill-3";
    if (files.has(temp)) throw new Error("expected rename to consume temporary pathname");
    put(temp,"other file");
    console.log("recreated temp before cleanup", temp);
  }
});
reuseChecked.put("/r/next", "old");
reuseChecked.result("cleanup removes a reused pathname before rm", () => apply(reuseChecked,[{path:"next",expected:digest("old"),value:value("mine")}]));
```

## Review summary

| Severity | Count |
|---|---:|
| must-fix | 6 |
| should-fix | 2 |
| nit | 1 |

**Verdict: BLOCK.** The transaction can delete concurrent edits and leave earlier operations applied after an untouched refusal.

