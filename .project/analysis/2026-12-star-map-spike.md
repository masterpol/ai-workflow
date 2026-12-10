# Spike: Archify Code Analysis (the "star map") under the no-project-code rule

Date: 2026-12-10 · Pitch 11 Track B, scope S0 · Archify pinned v3.3.0 (`.project/skills/packages/tt-a1i/archify/archify`)

## Question

Can `/state` add a dependency star map page from `archify code-analysis prepare`, as pitch 11 decided (decision 2)? The
condition is that it never runs project code, loads project plugins, or uses the network. If any of that fails, the page is
cut.

## Static reading of the `prepare` path (no `--ir`, `--pr` or `--config`)

- `bin/prepare.mjs` calls `prepareAnalysisSession` and `runSessionAnalysis` in `bin/serve.mjs`. It never starts the HTTP
  server; that happens only with `serve`/`start`.
- Without `--ir` there is no `deliver` and no `git rev-parse` for evidence. Without `--pr`, `lib/pull-request.mjs` (the only
  network client, which reads `GH_TOKEN`) is never imported.
- The worker is `bin/analyze-run.mjs`, run with `process.execPath`. That is Archify's own code, not the project's.
- Config: `loadConfig` reads only the bundled `config/defaults.json` unless `--config` is passed, and the project cannot
  supply a config by itself.
- `jscpd` runs only when a config sets `duplicates.enabled: true`. The defaults have no `duplicates` key.
- The TypeScript adapter parses with the vendored `typescript@5.9.3` (`vendor/typescript.cjs`). It builds no program that
  runs plugins and executes nothing.
- The Go adapter runs the installed `go mod edit -json` on a copy of `go.mod` in a temp folder, with `GOPROXY=off`,
  `GOTOOLCHAIN=local`, `GOFLAGS=''` and `GOWORK=off`. No project directory, programs or generators reach it.
- `git` calls are read-only: `rev-parse`, `remote get-url origin` (credentials stripped), `ls-tree`, `cat-file --batch`, and
  `diff --no-index` in a scratch folder. None of them refreshes the index, so `core.fsmonitor` and hooks do not run.

## Measured run

```sh
env -i HOME=$HOME PATH=<shim dir>:/usr/bin:/bin:<node dir> NODE_OPTIONS=--max-old-space-size=8192 \
  ARCHIFY_UPDATE_CHECK_DISABLED=1 sandbox-exec -p '(version 1)(allow default)(deny network*)' \
  node <archify>/bin/archify.mjs code-analysis prepare <clean clone> --out <scratch>/out --language ts
```

The `git`, `go`, `jscpd`, `python3`, `java`, `cargo`, `npm` and `npx` shims logged every call. Only `git` passed through to
the real binary.

- Exit 0 in 3.7 s (clean clone of this bundle): 96 files analyzed, 97 excluded (tests and generated files), 240 findings.
- Spawns logged: five read-only `git` calls (`rev-parse --show-toplevel`, `rev-parse HEAD`, `remote get-url origin`,
  `ls-tree -rz`, `cat-file --batch`). Nothing else.
- Network denied by the sandbox; no failure from it.
- Output: `analysis/repo.analysis.html` (6.3 MB, scripts inline), plus `findings.json`, `module-graph.json`,
  `overview.json`, `raw-facts.json`, `review.json` and `view-context.json`. The folder is 31 MB. The HTML loads no external
  resource; the `https://` strings in it are text quoted from source files.
- On the real checkout, the run with the default heap died after 22 s with no exit code. The checkout includes another
  thread's nested worktree under `.claude/worktrees/`, which doubles the tree. With `--max-old-space-size=8192` it got past
  that point and refused with `extract/source-changed`, because another agent was editing files during the run. The tool
  refuses rather than reporting a torn tree.

## Verdict

Pass. The page is kept. Conditions the integration must hold:

1. Run only `code-analysis prepare <root> --out <folder under .project/reports/> --language <detected>`, never `serve`,
   `start`, `--pr`, `--ir` or `--config`.
2. Run with an allow-listed environment: `HOME`, `PATH`, `ARCHIFY_UPDATE_CHECK_DISABLED=1` and a fixed `NODE_OPTIONS`
   heap. Never pass `GIT_*`, `GH_TOKEN`, `GITHUB_TOKEN` or `ARCHIFY_GO`.
3. The output folder is Git-ignored (`.project/reports/`). It is large (about 31 MB), so it is never committed and never
   copied.
4. A failed or refused run, such as `source-changed` or out of memory, drops the page from the report map with its reason.
   It never fails the other pages.
5. The pin stays at v3.3.0, because its Atlas is enough (pitch 11 decision 4).
