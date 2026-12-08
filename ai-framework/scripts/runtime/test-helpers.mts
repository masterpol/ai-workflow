import { runWorkflowSync } from "./entry.mts";
import { createBunDeps } from "./bun.mts";
import { createNodeDeps } from "./node.mts";
import type { DirEntryLike, FsDeps, HttpsGetOptions, HttpsGetResult, RuntimeDeps, RunResult, SpawnOptions, StatLike } from "./types.mts";

/** Returns RuntimeDeps for the runner currently executing the test (Node or Bun). */
export function createTestDeps(env: Record<string, string | undefined> = process.env): RuntimeDeps {
  return process.versions.bun ? createBunDeps(env) : createNodeDeps(env);
}

export interface FixtureFile { content: string | Uint8Array; mode?: number }

/**
 * Creates a real temp directory using `deps.fs.mkdtempSync`, resolves it through `deps.fs.realpathSync`
 * (so macOS `/var` → `/private/var` aliases are normalized), writes the given files, and returns the root.
 * Caller is responsible for `deps.fs.rmSync(root, { recursive: true, force: true })` after the test.
 * Set `options.resolve: false` to return the un-resolved `mkdtempSync` path (needed for tests that
 * exercise an aliased root, e.g. macOS `/var` vs `/private/var`).
 */
export function tempFixture(deps: RuntimeDeps, files: Record<string, string | FixtureFile>, options?: { resolve?: boolean }): string {
  const resolve = options?.resolve !== false;
  const tmp = deps.fs.mkdtempSync(`${deps.os.tmpdir()}/test-helper-`);
  const root = resolve ? deps.fs.realpathSync(tmp) : tmp;
  for (const [rel, entry] of Object.entries(files)) {
    const file = deps.path.join(root, rel);
    const resolved = deps.path.resolve(file);
    if (resolve && !resolved.startsWith(`${root}${deps.path.sep}`)) {
      throw new Error(`tempFixture: key "${rel}" resolves outside the temp root`);
    }
    deps.fs.mkdirSync(deps.path.dirname(file), { recursive: true });
    if (typeof entry === "string" || entry instanceof Uint8Array) {
      deps.fs.writeFileSync(file, entry);
    } else {
      deps.fs.writeFileSync(file, entry.content);
      if (entry.mode !== undefined) deps.fs.chmodSync(file, entry.mode);
    }
  }
  return root;
}

/**
 * Returns a `Partial<FsDeps>` over an in-memory tree. Directories are implied by file paths. The
 * `links` map is `path -> target`; an empty target means a dangling symlink. `statSync` follows links
 * (throws ENOENT if the target is missing); `lstatSync` reports the link without following.
 * Spread the result over `deps.fs` to inject it: `deps: { ...base, fs: { ...base.fs, ...memoryFs(files, links) } }`.
 */
export function memoryFs(files: Record<string, string>, links: Record<string, string> = {}): Partial<FsDeps> {
  const map = new Map(Object.entries(files));
  const linkMap = new Map(Object.entries(links));
  const linkSet = new Set(linkMap.keys());
  const isDir = (p: string): boolean => {
    if (p === "/") return true;
    if (linkSet.has(p)) return false;
    for (const key of map.keys()) if (key.startsWith(`${p}/`)) return true;
    for (const key of linkSet) if (key.startsWith(`${p}/`)) return true;
    return false;
  };
  const notFound = (file: string): Error => Object.assign(new Error(`ENOENT ${file}`), { code: "ENOENT" });
  const fileStat = (file: string, isLink: boolean, directory: boolean): StatLike => ({
    isFile: () => !isLink && !directory,
    isDirectory: () => directory,
    isSymbolicLink: () => isLink,
    size: map.get(file)?.length ?? 0, mode: 0, mtimeMs: 0, ino: 1, dev: 1, nlink: 1, uid: 0,
  });
  const lstat = (file: string): StatLike => {
    const isLink = linkSet.has(file);
    if (isLink) return fileStat(file, true, false);
    const directory = isDir(file);
    if (!directory && !map.has(file)) throw notFound(file);
    return fileStat(file, false, directory);
  };
  const stat = (file: string): StatLike => {
    const isLink = linkSet.has(file);
    if (isLink) {
      const target = linkMap.get(file) as string;
      if (!map.has(target)) throw notFound(file);
      return fileStat(target, false, false);
    }
    const directory = isDir(file);
    if (!directory && !map.has(file)) throw notFound(file);
    return fileStat(file, false, directory);
  };
  const childrenOf = (dir: string): string[] => {
    const names = new Set<string>();
    const prefix = dir === "/" ? "/" : `${dir}/`;
    for (const key of [...map.keys(), ...linkSet]) {
      if (key === dir) continue;
      if (!key.startsWith(prefix)) continue;
      const rest = key.slice(prefix.length);
      const first = rest.split("/")[0];
      if (first && !names.has(first)) names.add(first);
    }
    return [...names].sort();
  };
  return {
    readFileSync: (file) => {
      if (linkSet.has(file)) {
        const target = linkMap.get(file) as string;
        if (!map.has(target)) throw notFound(file);
        return map.get(target) as string;
      }
      if (!map.has(file)) throw notFound(file);
      return map.get(file) as string;
    },
    readBytesSync: (file) => {
      if (linkSet.has(file)) {
        const target = linkMap.get(file) as string;
        if (!map.has(target)) throw notFound(file);
        return new TextEncoder().encode(map.get(target) as string);
      }
      if (!map.has(file)) throw notFound(file);
      return new TextEncoder().encode(map.get(file) as string);
    },
    writeFileSync: (file, data, options) => {
      // Honour O_EXCL semantics ("wx") so lock and write-then-rename guards are observable in memory.
      if (options?.flag === "wx" && (map.has(file) || linkSet.has(file))) {
        throw Object.assign(new Error(`EEXIST ${file}`), { code: "EEXIST" });
      }
      map.set(file, typeof data === "string" ? data : new TextDecoder().decode(data));
    },
    renameSync: (from, to) => {
      if (!map.has(from)) throw notFound(from);
      map.set(to, map.get(from) as string);
      map.delete(from);
    },
    unlinkSync: (file) => {
      if (linkSet.delete(file)) { linkMap.delete(file); return; }
      if (!map.delete(file)) throw notFound(file);
    },
    existsSync: (file) => map.has(file) || isDir(file) || linkSet.has(file),
    statSync: stat,
    lstatSync: lstat,
    readdirSync: (dir) => { if (!isDir(dir)) throw notFound(dir); return childrenOf(dir); },
    readdirEntriesSync: (dir) => {
      if (!isDir(dir)) throw notFound(dir);
      const entries: DirEntryLike[] = [];
      const seen = new Set<string>();
      const prefix = dir === "/" ? "/" : `${dir}/`;
      for (const key of [...map.keys(), ...linkSet]) {
        if (key === dir) continue;
        if (!key.startsWith(prefix)) continue;
        const rest = key.slice(prefix.length);
        const first = rest.split("/")[0];
        if (!first || seen.has(first)) continue;
        seen.add(first);
        const childPath = dir === "/" ? `/${first}` : `${dir}/${first}`;
        entries.push({
          name: first,
          isFile: () => !linkSet.has(childPath) && (map.has(childPath) || isDir(childPath)),
          isDirectory: () => isDir(childPath),
          isSymbolicLink: () => linkSet.has(childPath),
        });
      }
      return entries.sort((a, b) => a.name.localeCompare(b.name));
    },
  };
}

/**
 * Builds `ai-workflow.toon` text for tests. The default is the schemaVersion-3 baseline that
 * `loadConfig` accepts with zero problems. `schemaVersion` replaces the version line; `extraLines`
 * are appended at the root (use them to inject a mutation).
 */
export function toonFixtureText(options: { schemaVersion?: number | string; extraLines?: string[] } = {}): string {
  const lines = [
    `schemaVersion: ${options.schemaVersion ?? 3}`,
    "runtime:",
    "  runner: node",
    "integrations:",
    "  orca:",
    "    engine: \"1.4.224\"",
    "    enabled: false",
    "    multiAgent: false",
    "    maxConcurrentWorkers: 3",
    "    maxRetriesPerTask: 1",
    "doctor:",
    "  modelRouting: project",
    "skills:",
    "  modes:",
    "    caveman: full",
    ...(options.extraLines ?? []),
  ];
  return lines.join("\n");
}

/**
 * `ai-workflow.toon` text that expresses the same policy as `integrations/orca-vendors.example.json` (three
 * coordinators, `maxConcurrentWorkers` 2, `maxRetriesPerTask` 1), with `enabled` / `multiAgent` set from `enabled`.
 * Reader tests use it to prove the TOON branch and the legacy branch return identical policy decisions.
 */
export function orcaPolicyToonText(enabled = true): string {
  return [
    "schemaVersion: 3",
    "runtime:",
    "  runner: node",
    "integrations:",
    "  orca:",
    "    engine: \">=1.4.224\"",
    `    enabled: ${enabled}`,
    `    multiAgent: ${enabled}`,
    "    maxConcurrentWorkers: 2",
    "    maxRetriesPerTask: 1",
    "    coordinators:",
    "      claude:",
    "        workers[2]: codex,opencode",
    "        roles:",
    "          implementation[1]: codex",
    "          review[1]: opencode",
    "      codex:",
    "        workers[2]: claude,opencode",
    "        roles:",
    "          implementation[1]: claude",
    "          review[1]: opencode",
    "      opencode:",
    "        workers[2]: claude,codex",
    "        roles:",
    "          implementation[1]: claude",
    "          review[1]: codex",
    "doctor:",
    "  modelRouting: project",
    "skills:",
    "  modes:",
    "    caveman: full",
    "",
  ].join("\n");
}

/**
 * TOON fixture writer on `memoryFs(files, links)`: places `text` at `<root>/<name>` (default
 * `ai-workflow.toon`) in an in-memory tree and forwards `links` so symlink/alias layouts follow
 * `existsSync`/`statSync`/`lstatSync` correctly. `extraFiles` are merged in unchanged.
 */
export function memoryToonFs(
  root: string,
  text: string,
  options: { name?: string; links?: Record<string, string>; extraFiles?: Record<string, string> } = {},
): Partial<FsDeps> {
  const files = { ...(options.extraFiles ?? {}), [`${root}/${options.name ?? "ai-workflow.toon"}`]: text };
  return memoryFs(files, options.links ?? {});
}

/** Returns a new RuntimeDeps with `stdout.write` / `stderr.write` captured into arrays on the returned object. `isTTY` is forced to `false` so results do not depend on the host terminal. */
export interface CapturedDeps extends RuntimeDeps { out: string[]; err: string[] }
export function captureIo(deps: RuntimeDeps): CapturedDeps {
  const out: string[] = [];
  const err: string[] = [];
  const captured: CapturedDeps = {
    ...deps,
    out,
    err,
    io: {
      ...deps.io,
      stdout: { ...deps.io.stdout, write: (text) => { out.push(text); }, isTTY: false },
      stderr: { ...deps.io.stderr, write: (text) => { err.push(text); }, isTTY: false },
    },
  };
  return captured;
}

/**
 * Spawns `script` through the shared workflow dispatcher, so it selects the same executable the
 * runtime would select for that runner: an explicit `options.env.AI_WORKFLOW_RUNNER` wins, then
 * `deps.proc.env.AI_WORKFLOW_RUNNER`, then the runtime executing the test. Adds Node type-stripping
 * flags for `.mts` scripts on Node 22.12-22.17 (Node 22.18+ strips types natively).
 */
export function runScript(deps: RuntimeDeps, script: string, args: string[] = [], options: SpawnOptions = {}): RunResult {
  return runWorkflowSync(deps, [script, ...args], options);
}

/** Filesystem path of a `file:` URL (e.g. `import.meta.url`): the test-side stand-in for `node:url`'s `fileURLToPath`. */
export function urlPath(url: string | URL): string {
  const parsed = new URL(String(url));
  if (parsed.protocol !== "file:") throw new TypeError(`not a file URL: ${parsed.protocol}`);
  const decoded = decodeURIComponent(parsed.pathname);
  return /^\/[A-Za-z]:/.test(decoded) ? decoded.slice(1).replace(/\//g, "\\") : decoded;
}

/** `file:` URL href for an absolute path, percent-encoding `#`, `?`, `%` and spaces: the stand-in for `pathToFileURL(path).href`. */
export function fileUrl(path: string): string {
  const url = new URL("file:///");
  url.pathname = path.replace(/\\/g, "/").replace(/%/g, "%25").replace(/#/g, "%23").replace(/\?/g, "%3F");
  return url.href;
}

/** Every entry under `dir` (files, directories and links, not followed) as sorted relative paths: the stand-in for `readdirSync(dir, { recursive: true })`. */
export function listTree(deps: RuntimeDeps, dir: string): string[] {
  const out: string[] = [];
  const visit = (relative: string): void => {
    for (const entry of deps.fs.readdirEntriesSync(relative ? deps.path.join(dir, relative) : dir)) {
      const child = relative ? `${relative}${deps.path.sep}${entry.name}` : entry.name;
      out.push(child);
      if (entry.isDirectory()) visit(child);
    }
  };
  visit("");
  return out.sort();
}

/**
 * Recursively copies a file or directory (symlinks copied as links, file modes kept by `copyFileSync`): the
 * stand-in for `cpSync(from, to, { recursive: true, filter })`. `filter` sees each source path, the root included.
 */
export function copyTree(deps: RuntimeDeps, from: string, to: string, filter: (source: string) => boolean = () => true): void {
  if (!filter(from)) return;
  const stat = deps.fs.lstatSync(from);
  if (stat.isSymbolicLink()) { deps.fs.symlinkSync(deps.fs.readlinkSync(from), to); return; }
  if (!stat.isDirectory()) { deps.fs.mkdirSync(deps.path.dirname(to), { recursive: true }); deps.fs.copyFileSync(from, to); return; }
  deps.fs.mkdirSync(to, { recursive: true });
  for (const name of deps.fs.readdirSync(from)) copyTree(deps, deps.path.join(from, name), deps.path.join(to, name), filter);
}

export { adapterHttps, adapterNet, makeHttpsGet, moduleRequire, spawnTestChild, stripTypes } from "./node.mts";

/** A `NetDeps.httpsGet` stub that answers from a script (by URL, else in order) and records every call. */
export function scriptedHttpsGet(script: Record<string, HttpsGetResult> | HttpsGetResult[]): {
  httpsGet: (options: HttpsGetOptions) => Promise<HttpsGetResult>; calls: HttpsGetOptions[];
} {
  const calls: HttpsGetOptions[] = [];
  const queue = Array.isArray(script) ? [...script] : undefined;
  const httpsGet = async (options: HttpsGetOptions): Promise<HttpsGetResult> => {
    calls.push({ ...options });
    const next = queue ? queue.shift() : Object.hasOwn(script, options.url) ? (script as Record<string, HttpsGetResult>)[options.url] : undefined;
    return next ?? { ok: false, code: "network" };
  };
  return { httpsGet, calls };
}

/** The subset of Node's `spawnSync` options the tests use; anything else is refused rather than silently ignored. */
export interface SpawnSyncLike {
  cwd?: string; env?: Record<string, string | undefined>; input?: string; encoding?: "utf8" | "utf-8";
  timeout?: number; maxBuffer?: number; killSignal?: string; shell?: boolean; windowsHide?: boolean;
  stdio?: "pipe" | "ignore" | "inherit" | Array<"pipe" | "ignore" | "inherit">;
}
export interface SpawnSyncResult { status: number | null; signal: string | null; stdout: string; stderr: string; error?: NodeJS.ErrnoException }

const sharedDeps = createTestDeps();

/**
 * `spawnSync`-shaped call over `deps.child.runSync` (text output only). Like Node, a launch failure or a timeout
 * is returned as `error` (code ENOENT, ETIMEDOUT, ENOBUFS) instead of thrown.
 */
export function spawnSync(command: string, args: string[] = [], options: SpawnSyncLike = {}): SpawnSyncResult {
  const known = new Set(["cwd", "env", "input", "encoding", "timeout", "maxBuffer", "killSignal", "shell", "windowsHide", "stdio"]);
  const unknown = Object.keys(options).filter((key) => !known.has(key));
  if (unknown.length) throw new TypeError(`spawnSync helper does not support: ${unknown.join(", ")}`);
  if (options.encoding !== undefined && options.encoding !== "utf8" && options.encoding !== "utf-8") throw new TypeError("spawnSync helper returns text only");
  // A mixed stdio array keeps pipes (output is captured); a uniform one maps to the runner's single value.
  const stdio = Array.isArray(options.stdio) ? (options.stdio.every((mode) => mode === options.stdio![0]) ? options.stdio[0] : "pipe") : options.stdio;
  try {
    const result = sharedDeps.child.runSync(command, args, {
      cwd: options.cwd, env: options.env, input: options.input, timeoutMs: options.timeout, maxBufferBytes: options.maxBuffer,
      killSignal: options.killSignal, shell: options.shell, stdio,
    });
    const out: SpawnSyncResult = { status: result.status, signal: result.signal, stdout: result.stdout, stderr: result.stderr };
    if (result.errorCode) out.error = Object.assign(new Error(`spawnSync ${command} ${result.errorCode}`), { code: result.errorCode });
    return out;
  } catch (error) {
    return { status: null, signal: null, stdout: "", stderr: "", error: error as NodeJS.ErrnoException };
  }
}

/** `execFileSync`-shaped call: returns stdout; throws (with `status`, `stdout`, `stderr`) on a launch failure or a non-zero exit. */
export function execFileSync(command: string, args: string[] = [], options: SpawnSyncLike = {}): string {
  const result = spawnSync(command, args, options);
  if (result.error) throw result.error;
  if (result.status !== 0) throw Object.assign(new Error(`Command failed: ${command} ${args.join(" ")}\n${result.stderr}`), { status: result.status, signal: result.signal, stdout: result.stdout, stderr: result.stderr });
  return result.stdout;
}
