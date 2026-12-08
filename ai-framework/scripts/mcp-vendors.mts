/**
 * Where each vendor keeps its MCP servers, how to take server NAMES from those files, and how to
 * probe each vendor's CLI. Contract: `ai-framework/integrations/mcp.md`.
 *
 * Vendor configs may hold literal tokens. Nothing but the key names of the MCP map leaves the
 * readers: no command, args, env, header or URL, and no parser or filesystem error text. Probes
 * read only allow-listed server names and mapped states from vendor CLI output; every other byte
 * of that output is discarded, and the probe child itself is spawned only through the injected
 * RuntimeDeps, from an executable resolved on absolute PATH entries.
 */
import type { RunResult, RuntimeDeps, SpawnOptions, StatLike } from "./runtime/types.mts";

/** Allow-list for server ids, applied to the registry and to every name found in a vendor config. */
export const SERVER_NAME = /^[a-z0-9][a-z0-9_-]{0,63}$/;
/** ANSI escape and control sequences a vendor CLI may print (CSI, OSC and two-byte escapes). */
const TERMINAL_CONTROL = /\u001b(?:\[[0-?]*[ -\/]*[@-~]|\][^\u0007\u001b]*(?:\u0007|\u001b\\)|[@-Z\\-_])|\u009b[0-?]*[ -\/]*[@-~]/g;
/** User configs such as `~/.claude.json` also carry history, so the bound is generous. */
export const MAX_CONFIG_BYTES = 8 * 1024 * 1024;
const MAX_HEADER_LINE = 4096;

export type ConfigScope = "project" | "user" | "local";
export type RefusalCode = "symlink" | "not-regular-file" | "oversize" | "outside-root" | "changed" | "unreadable" | "encoding" | "no-home" | "bad-override";
export type ConfigCode = RefusalCode | "unparseable" | "unsupported-form";

/** `absent` means the file does not exist and nothing else; every other failure is `refused`. */
export type GuardedRead =
  | { status: "read"; text: string }
  | { status: "absent" }
  | { status: "refused"; code: RefusalCode };

export interface ConfigLocation {
  scope: ConfigScope;
  /** Relative to the project root or to the user's home, by scope. */
  file: string;
  format: "json" | "toml";
  /** Key of the MCP server map. */
  key: string;
  /** When this variable is set, the config is `file` under the directory it names instead. */
  relocation?: { variable: string; file: string };
  /** OpenCode 2.4+ nests the server map under `mcp.servers`; the flat `mcp.<name>` form is read only when `mcp` has no `servers` object. */
  nestedServers?: boolean;
  /** Claude Code local scope: `projects.<realpath of the project>.mcpServers` inside the user config, names only. */
  projectScoped?: boolean;
}

const json = (scope: ConfigScope, file: string, key: string): ConfigLocation => ({ scope, file, format: "json", key });
const toml = (scope: ConfigScope, file: string): ConfigLocation => ({ scope, file, format: "toml", key: "mcp_servers" });

const relocated = (location: ConfigLocation, variable: string, file: string): ConfigLocation => ({ ...location, relocation: { variable, file } });
/** OpenCode 2 reads `mcp.servers.<name>` (S1 real capture); the older flat map stays as a fallback. */
const opencodeJson = (scope: ConfigScope, file: string): ConfigLocation => ({ ...json(scope, file, "mcp"), nestedServers: true });
const opencodeUser = (name: string): ConfigLocation => relocated(opencodeJson("user", `.config/opencode/${name}`), "XDG_CONFIG_HOME", `opencode/${name}`);
const claudeUserConfig = relocated(json("user", ".claude.json", "mcpServers"), "CLAUDE_CONFIG_DIR", ".claude.json");

/**
 * Vendor config locations, per the S1 spike and real capture. Claude Code's "local" scope (where
 * `claude mcp add` writes by default) is `projects.<realpath of the project>.mcpServers` inside the
 * user config, read as names only.
 */
export const MCP_CONFIG_LOCATIONS: Readonly<Record<string, readonly ConfigLocation[]>> = {
  "claude-code": [
    json("project", ".mcp.json", "mcpServers"),
    claudeUserConfig,
    { ...claudeUserConfig, scope: "local", projectScoped: true },
  ],
  codex: [
    toml("project", ".codex/config.toml"),
    relocated(toml("user", ".codex/config.toml"), "CODEX_HOME", "config.toml"),
  ],
  opencode: [
    opencodeJson("project", "opencode.json"),
    opencodeJson("project", ".opencode/opencode.json"),
    opencodeJson("project", "opencode.jsonc"),
    opencodeUser("opencode.json"),
    opencodeUser("opencode.jsonc"),
  ],
  // S1: both Cursor paths and the map key are unverified; `cursor-agent` is not installed here.
  cursor: [
    json("project", ".cursor/mcp.json", "mcpServers"),
    json("user", ".cursor/mcp.json", "mcpServers"),
  ],
};

export function hasMcpAdapter(vendor: string): boolean {
  return Object.hasOwn(MCP_CONFIG_LOCATIONS, vendor);
}

function errno(error: unknown): unknown {
  return typeof error === "object" && error !== null ? (error as { code?: unknown }).code : undefined;
}

const refused = (code: RefusalCode): GuardedRead => ({ status: "refused", code });

function isInside(base: string, target: string, deps: RuntimeDeps): boolean {
  const relative = deps.path.relative(base, target);
  return relative !== ".." && !relative.startsWith(`..${deps.path.sep}`) && !deps.path.isAbsolute(relative);
}

/** Walks the path so that a broken or escaping link in any component is a refusal, never an absence. */
function inspect(base: string, relative: string, deps: RuntimeDeps): { file: string; stat: StatLike } | GuardedRead {
  const parts = relative.split("/");
  let current = base;
  for (let index = 0; index < parts.length; index++) {
    current = deps.path.join(current, parts[index]);
    let stat: StatLike;
    try { stat = deps.fs.lstatSync(current); }
    catch (error) { return errno(error) === "ENOENT" ? { status: "absent" } : refused("unreadable"); }
    const isLeaf = index === parts.length - 1;
    if (stat.isSymbolicLink()) {
      if (isLeaf) return refused("symlink");
      try { current = deps.fs.realpathSync(current); }
      catch { return refused("symlink"); }
      if (!isInside(base, current, deps)) return refused("outside-root");
    } else if (isLeaf) {
      if (!stat.isFile()) return refused("not-regular-file");
      return { file: current, stat };
    } else if (!stat.isDirectory()) return refused("not-regular-file");
  }
  return refused("unreadable");
}

function readPinned(file: string, expected: StatLike, maxBytes: number, deps: RuntimeDeps): GuardedRead {
  const { fs } = deps;
  let descriptor: number | undefined;
  try {
    // O_NONBLOCK keeps a FIFO swapped in after lstat from blocking; O_NOFOLLOW refuses a swapped-in link.
    descriptor = fs.openSync(file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0));
    const opened = fs.fstatSync(descriptor);
    if (!opened.isFile() || opened.dev !== expected.dev || opened.ino !== expected.ino) return refused("changed");
    if (opened.size > maxBytes) return refused("oversize");
    // One spare byte detects a file that grew after fstat.
    const buffer = new Uint8Array(opened.size + 1);
    let size = 0;
    while (size < buffer.length) {
      const count = fs.readSync(descriptor, buffer, size, buffer.length - size, null);
      if (!count) break;
      size += count;
    }
    if (size > opened.size) return refused("changed");
    try { return { status: "read", text: new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, size)) }; }
    catch { return refused("encoding"); }
  } catch {
    return refused("unreadable");
  } finally {
    if (descriptor !== undefined) {
      try { fs.closeSync(descriptor); }
      catch { /* the read outcome is already decided; a close failure cannot change it */ }
    }
  }
}

/** The one file reader for MCP data. `relative` is a constant `/`-separated path under `root`. */
export function readGuarded(root: string, relative: string, maxBytes: number, deps: RuntimeDeps): GuardedRead {
  let base: string;
  try { base = deps.fs.realpathSync(root); }
  catch (error) { return errno(error) === "ENOENT" ? { status: "absent" } : refused("unreadable"); }
  const found = inspect(base, relative, deps);
  if ("status" in found) return found;
  let real: string;
  try { real = deps.fs.realpathSync(found.file); }
  catch { return refused("unreadable"); }
  if (!isInside(base, real, deps)) return refused("outside-root");
  if (found.stat.size > maxBytes) return refused("oversize");
  return readPinned(real, found.stat, maxBytes, deps);
}

export type NameScan =
  | { ok: true; names: string[]; invalid: number }
  | { ok: false; code: "unparseable" | "unsupported-form" };

/** Splits raw names into allow-listed ones and a count; a rejected name is never kept. */
function allowed(raw: Iterable<string>): NameScan {
  const names: string[] = [];
  let invalid = 0;
  for (const name of new Set(raw)) {
    if (SERVER_NAME.test(name)) names.push(name);
    else invalid++;
  }
  return { ok: true, names: names.sort(), invalid };
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

export function scanJsonNames(text: string, key: string): NameScan {
  let value: unknown;
  try { value = JSON.parse(text); }
  catch { return { ok: false, code: "unparseable" }; }
  if (!isRecord(value)) return { ok: false, code: "unparseable" };
  if (!Object.hasOwn(value, key)) return allowed([]);
  const map = value[key];
  return isRecord(map) ? allowed(Object.keys(map)) : { ok: false, code: "unsupported-form" };
}

/**
 * OpenCode 2.4+ nests the server map under `mcp.servers` (S1 real capture). The older flat
 * `mcp.<name>` map is read only when `mcp` has no `servers` object, so a server is never invented
 * and a bogus `servers` value never reads as a server named `servers`.
 */
export function scanOpenCodeNames(text: string): NameScan {
  let value: unknown;
  try { value = JSON.parse(text); }
  catch { return { ok: false, code: "unparseable" }; }
  if (!isRecord(value)) return { ok: false, code: "unparseable" };
  if (!Object.hasOwn(value, "mcp")) return allowed([]);
  const mcp = value.mcp;
  if (!isRecord(mcp)) return { ok: false, code: "unsupported-form" };
  if (Object.hasOwn(mcp, "servers")) {
    const servers = mcp.servers;
    return isRecord(servers) ? allowed(Object.keys(servers)) : { ok: false, code: "unsupported-form" };
  }
  return allowed(Object.keys(mcp));
}

/**
 * Claude Code local scope: the names of `projects.<realpath of the project>.mcpServers` inside the
 * user config. The rest of the `projects` map (other projects' servers, trust state, history) is
 * never read.
 */
export function scanJsonProjectNames(text: string, projectKey: string): NameScan {
  let value: unknown;
  try { value = JSON.parse(text); }
  catch { return { ok: false, code: "unparseable" }; }
  if (!isRecord(value)) return { ok: false, code: "unparseable" };
  if (!Object.hasOwn(value, "projects")) return allowed([]);
  const projects = value.projects;
  if (!isRecord(projects)) return { ok: false, code: "unsupported-form" };
  if (!Object.hasOwn(projects, projectKey)) return allowed([]);
  const entry = projects[projectKey];
  if (!isRecord(entry)) return { ok: false, code: "unsupported-form" };
  if (!Object.hasOwn(entry, "mcpServers")) return allowed([]);
  const map = entry.mcpServers;
  return isRecord(map) ? allowed(Object.keys(map)) : { ok: false, code: "unsupported-form" };
}

interface TomlState {
  /** Open multi-line string delimiter, if any. */
  quote: '"""' | "'''" | null;
  /** Open `[` and `{` of a value that continues on later lines. */
  depth: number;
  /** The open brackets, innermost last, so `[}` is a mismatch rather than a balanced pair. */
  open: string[];
}

/** A bare TOML scalar: boolean, number (decimal, hex, octal, binary, inf, nan) or date and time. */
const TOML_BARE_VALUE = new RegExp("^(?:true|false|[+-]?(?:inf|nan)"
  + "|[+-]?(?:0|[1-9](?:_?[0-9])*)(?:\\.[0-9](?:_?[0-9])*)?(?:[eE][+-]?[0-9](?:_?[0-9])*)?"
  + "|0x[0-9A-Fa-f](?:_?[0-9A-Fa-f])*|0o[0-7](?:_?[0-7])*|0b[01](?:_?[01])*"
  + "|\\d{4}-\\d{2}-\\d{2}(?:[Tt ]\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d+)?)?(?:[Zz]|[+-]\\d{2}:\\d{2})?)?"
  + "|\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d+)?)?)[ \\t]*(?:#.*)?\\r?$");

/**
 * Checks what follows `=`: a bare scalar must be the whole rest of the line; a one-line string must be
 * followed only by a comment. Multi-line strings, arrays and inline tables are left to the bracket and
 * quote tracking, which refuses them if they never close.
 */
function isTomlValueStart(text: string): boolean {
  const value = text.replace(/^[ \t]+/, "");
  if (value.startsWith('"""') || value.startsWith("'''") || value.startsWith("[") || value.startsWith("{")) return true;
  if (value.startsWith('"') || value.startsWith("'")) {
    const quote = value[0];
    let end = 1;
    while (end < value.length && value[end] !== quote) end += quote === '"' && value[end] === "\\" ? 2 : 1;
    return end < value.length && /^[ \t]*(?:#.*)?\r?$/.test(value.slice(end + 1));
  }
  return TOML_BARE_VALUE.test(value);
}

/** Advances string, comment and bracket state over one line. Returns false for an unterminated string. */
function advance(line: string, state: TomlState): boolean {
  let index = 0;
  while (index < line.length) {
    if (state.quote) {
      if (state.quote === '"""' && line[index] === "\\") index += 2;
      else if (line.startsWith(state.quote, index)) { index += 3; state.quote = null; }
      else index++;
      continue;
    }
    const char = line[index];
    if (char === "#") return true;
    if (line.startsWith('"""', index) || line.startsWith("'''", index)) {
      state.quote = char === '"' ? '"""' : "'''";
      index += 3;
      continue;
    }
    if (char === '"' || char === "'") {
      let end = index + 1;
      while (end < line.length && line[end] !== char) end += char === '"' && line[end] === "\\" ? 2 : 1;
      if (end >= line.length) return false;
      index = end + 1;
      continue;
    }
    if (char === "[" || char === "{") { state.open.push(char); state.depth++; }
    else if (char === "]" || char === "}") {
      if (state.open.pop() !== (char === "]" ? "[" : "{")) { state.depth = -1; return true; }
      state.depth--;
    }
    index++;
  }
  return true;
}

const TOML_KEY_PART = /^[ \t]*("(?:[^"\\\x00-\x08\x0a-\x1f\x7f]|\\.)*"|'[^'\x00-\x08\x0a-\x1f\x7f]*'|[A-Za-z0-9_-]+)[ \t]*/;

function readTomlKey(text: string): { parts: string[]; rest: string } | null {
  const parts: string[] = [];
  let rest = text;
  do {
    const part = TOML_KEY_PART.exec(rest);
    if (!part) return null;
    parts.push(part[1]);
    rest = rest.slice(part[0].length);
    if (!rest.startsWith(".")) return { parts, rest };
    rest = rest.slice(1);
  } while (true);
}

function tomlKeyPart(part: string): string | null {
  // Escaped basic keys may spell an MCP key. Refuse them where they affect the scan.
  if (part.startsWith('"') && part.includes("\\")) return null;
  return part.startsWith('"') || part.startsWith("'") ? part.slice(1, -1) : part;
}

/**
 * Bounded line scan for `[mcp_servers.<name>]` headers; no value is parsed or kept. Servers written any
 * other way (inline table, dotted key) are `unsupported-form`, so they never read as not declared.
 */
export function scanTomlNames(text: string): NameScan {
  const state: TomlState = { quote: null, depth: 0, open: [] };
  const names: string[] = [];
  let table: "root" | "mcp" | "server" | "other" = "root";
  for (const line of text.split("\n")) {
    const isStatement = !state.quote && state.depth === 0;
    const trimmed = line.trimStart();
    if (isStatement && trimmed.startsWith("[")) {
      if (line.length > MAX_HEADER_LINE) return { ok: false, code: "unparseable" };
      const arrayTable = trimmed.startsWith("[[");
      const key = readTomlKey(trimmed.slice(arrayTable ? 2 : 1));
      if (!key) return { ok: false, code: "unparseable" };
      const close = arrayTable ? "]]" : "]";
      const trailing = key.rest.slice(close.length);
      if (!key.rest.startsWith(close) || !/^[ \t]*(?:#.*)?\r?$/.test(trailing)) {
        return { ok: false, code: "unparseable" };
      }
      const root = tomlKeyPart(key.parts[0]);
      if (root === null) return { ok: false, code: "unsupported-form" };
      table = "other";
      if (root === "mcp_servers") {
        const parts = key.parts.map(tomlKeyPart);
        if ((arrayTable && parts.length <= 2) || parts.includes(null)) return { ok: false, code: "unsupported-form" };
        const name = parts[1];
        table = name === undefined ? "mcp" : "server";
        if (name !== undefined && name !== null) names.push(name);
      }
      continue;
    } else if (isStatement && trimmed && !trimmed.startsWith("#")) {
      if (table === "mcp") return { ok: false, code: "unsupported-form" };
      if (table === "root") {
        const key = TOML_KEY_PART.exec(line);
        if (key) {
          const root = tomlKeyPart(key[1]);
          if (root === null || root === "mcp_servers") return { ok: false, code: "unsupported-form" };
        }
      }
      // Every statement, in any table, must be `key = value`; anything else makes the file unparseable.
      const statement = readTomlKey(line);
      if (!statement || !statement.rest.startsWith("=") || !isTomlValueStart(statement.rest.slice(1))) return { ok: false, code: "unparseable" };
    }
    if (!advance(line, state) || state.depth < 0) return { ok: false, code: "unparseable" };
  }
  if (state.quote || state.depth !== 0) return { ok: false, code: "unparseable" };
  return allowed(names);
}

export type ConfigOutcome =
  | { status: "read"; names: string[]; invalid: number }
  | { status: "absent" }
  | { status: "config-unreadable"; code: ConfigCode };

export type ConfigReading = ConfigOutcome & {
  scope: ConfigScope;
  /** Constant label such as `project:.mcp.json` or `user:~/.claude.json`; never text from disk. */
  config: string;
};

export interface McpRoots {
  project: string;
  /** Null when the environment names no absolute home directory. */
  home: string | null;
}

export function userHome(deps: RuntimeDeps): string | null {
  const home = deps.proc.env.HOME || deps.proc.env.USERPROFILE;
  return home && deps.path.isAbsolute(home) ? home : null;
}

interface ResolvedLocation {
  /** Null when no usable directory is known; `code` says why. */
  root: string | null;
  code: "no-home" | "bad-override";
  file: string;
  label: string;
}

/** The label is built from constants; the variable's value is never printed. */
function resolveLocation(location: ConfigLocation, roots: McpRoots, deps: RuntimeDeps): ResolvedLocation {
  const { scope, file, relocation } = location;
  if (scope === "project") return { root: roots.project, code: "no-home", file, label: `project:${file}` };
  const prefix = scope === "local" ? "local" : "user";
  const directory = relocation ? deps.proc.env[relocation.variable] : undefined;
  if (relocation && directory) {
    const root = deps.path.isAbsolute(directory) ? directory : null;
    return { root, code: "bad-override", file: relocation.file, label: `${prefix}:$${relocation.variable}/${relocation.file}` };
  }
  return { root: roots.home, code: "no-home", file, label: `${prefix}:~/${file}` };
}

/** Names only: each location shape has one bounded scan; no value is parsed or kept. */
function scanLocation(location: ConfigLocation, text: string, projectKey: string, deps: RuntimeDeps): NameScan {
  if (location.format === "toml") return scanTomlNames(text);
  if (location.projectScoped) return scanJsonProjectNames(text, projectKey);
  if (location.nestedServers) return scanOpenCodeNames(text);
  return scanJsonNames(text, location.key);
}

/** The one place a location is resolved to guarded file text; names and fingerprints both start here. */
function loadLocation(location: ConfigLocation, target: ResolvedLocation, roots: McpRoots, deps: RuntimeDeps):
  | { status: "loaded"; text: string; projectKey: string }
  | { status: "absent" }
  | { status: "config-unreadable"; code: ConfigCode } {
  // Without a directory we cannot know what the scope holds.
  if (target.root === null) return { status: "config-unreadable", code: target.code };
  const read = readGuarded(target.root, target.file, MAX_CONFIG_BYTES, deps);
  if (read.status === "absent") return { status: "absent" };
  if (read.status === "refused") return { status: "config-unreadable", code: read.code };
  let projectKey = "";
  if (location.projectScoped) {
    // The local scope is keyed by the project's real path, exactly as `claude mcp add -s local` writes it.
    try { projectKey = deps.fs.realpathSync(roots.project); }
    catch { return { status: "config-unreadable", code: "unreadable" }; }
  }
  return { status: "loaded", text: read.text, projectKey };
}

function readConfig(location: ConfigLocation, target: ResolvedLocation, roots: McpRoots, deps: RuntimeDeps): ConfigOutcome {
  const loaded = loadLocation(location, target, roots, deps);
  if (loaded.status !== "loaded") return loaded;
  const scan = scanLocation(location, loaded.text, loaded.projectKey, deps);
  return scan.ok ? { status: "read", names: scan.names, invalid: scan.invalid } : { status: "config-unreadable", code: scan.code };
}

/** Reads every known config of one vendor. A vendor without an adapter yields nothing. */
export function readVendorConfigs(vendor: string, roots: McpRoots, deps: RuntimeDeps): ConfigReading[] {
  if (!hasMcpAdapter(vendor)) return [];
  return MCP_CONFIG_LOCATIONS[vendor].map((location) => {
    const target = resolveLocation(location, roots, deps);
    return { scope: location.scope, config: target.label, ...readConfig(location, target, roots, deps) };
  });
}

/*
 * Entry fingerprints (`sync`). Per server name, a SHA-256 of its canonical entry, so a later removal
 * can prove it is deleting the entry that was adopted. The hash is the only thing derived from a
 * value; it is never printed, and no other byte of an entry leaves these readers.
 */

/**
 * The transport class of an entry, from its structure only (which keys it has, and a `type` matched
 * against fixed words); no value is copied. `null` when the structure does not say.
 */
export type EntryTransport = "stdio" | "http" | "sse";
export type EntryScan =
  | { ok: true; entries: Map<string, string>; transports: Map<string, EntryTransport | null>; invalid: number }
  | { ok: false; code: "unparseable" | "unsupported-form" };

/** `type` words of Claude Code, Cursor and OpenCode (`local`, `remote`) mapped to the toon's transports. */
const TYPE_TRANSPORTS: Readonly<Record<string, EntryTransport>> = { stdio: "stdio", http: "http", sse: "sse", local: "stdio", remote: "http" };

/** JSON entry: a known `type` word, else `url` → http, else `command` → stdio, else null. */
function jsonTransport(entry: unknown): EntryTransport | null {
  if (!isRecord(entry)) return null;
  if (typeof entry.type === "string" && Object.hasOwn(TYPE_TRANSPORTS, entry.type)) return TYPE_TRANSPORTS[entry.type];
  return Object.hasOwn(entry, "url") ? "http" : Object.hasOwn(entry, "command") ? "stdio" : null;
}


/** Recursively sorted object keys, so key order never changes the fingerprint. */
function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (!isRecord(value)) return value;
  return Object.fromEntries(Object.keys(value).sort().map((key) => [key, sortKeys(value[key])]));
}

/** Hashes the entries of a server map under the same name allow-list as `allowed`; a rejected name is counted, never kept. */
function hashMap(map: Record<string, unknown>, deps: RuntimeDeps): EntryScan {
  const entries = new Map<string, string>();
  const transports = new Map<string, EntryTransport | null>();
  let invalid = 0;
  try {
    for (const name of Object.keys(map).sort()) {
      if (!SERVER_NAME.test(name)) { invalid++; continue; }
      entries.set(name, deps.crypto.sha256Hex(JSON.stringify(sortKeys(map[name]))));
      transports.set(name, jsonTransport(map[name]));
    }
  } catch { return { ok: false, code: "unsupported-form" }; } // an entry nested deeper than the stack is not fingerprinted
  return { ok: true, entries, transports, invalid };
}

/** Picks the server map the way `scanJsonNames`, `scanOpenCodeNames` and `scanJsonProjectNames` do, then hashes each entry. */
export function scanJsonEntries(text: string, location: ConfigLocation, projectKey: string, deps: RuntimeDeps): EntryScan {
  let value: unknown;
  try { value = JSON.parse(text); }
  catch { return { ok: false, code: "unparseable" }; }
  if (!isRecord(value)) return { ok: false, code: "unparseable" };
  let map: unknown = value;
  const path = location.projectScoped ? ["projects", projectKey, "mcpServers"] : [location.key];
  for (const [depth, key] of path.entries()) {
    if (!Object.hasOwn(map as Record<string, unknown>, key)) return hashMap({}, deps);
    map = (map as Record<string, unknown>)[key];
    // Every level but the server map itself must be an object, exactly as the name scanners require.
    if (!isRecord(map)) return { ok: false, code: "unsupported-form" };
    if (depth === path.length - 1 && location.nestedServers && Object.hasOwn(map, "servers")) {
      map = map.servers;
      if (!isRecord(map)) return { ok: false, code: "unsupported-form" };
    }
  }
  return hashMap(map as Record<string, unknown>, deps);
}

/**
 * Codex: the normalized text of each `[mcp_servers.<id>]` table and its sub-tables, hashed as one
 * entry. Blank lines, full-line comments, indentation and trailing whitespace drop out; a header is
 * rebuilt from its parts. The names pass (`scanTomlNames`) runs first, so its refusals are the same;
 * a multi-line string inside a server table cannot be bounded and is `unsupported-form`.
 */
export function scanTomlEntries(text: string, deps: RuntimeDeps): EntryScan {
  const named = scanTomlNames(text);
  if (!named.ok) return named;
  const state: TomlState = { quote: null, depth: 0, open: [] };
  const lines = new Map<string, string[]>();
  /** Top-level keys of each server's own table (not its sub-tables): only `url` and `command` are kept. */
  const keys = new Map<string, Set<string>>();
  let current: string[] | null = null;
  let own: Set<string> | null = null;
  for (const line of text.split("\n")) {
    const isStatement = !state.quote && state.depth === 0;
    const trimmed = line.trim();
    if (isStatement && trimmed.startsWith("[")) {
      const arrayTable = trimmed.startsWith("[[");
      const key = readTomlKey(trimmed.slice(arrayTable ? 2 : 1))!;
      const parts = key.parts.map(tomlKeyPart);
      current = null;
      own = null;
      if (parts[0] === "mcp_servers" && parts.length > 1) {
        const name = parts[1] as string;
        current = lines.get(name) ?? [];
        lines.set(name, current);
        if (parts.length === 2) own = keys.get(name) ?? keys.set(name, new Set()).get(name)!;
        current.push(`${arrayTable ? "[[" : "["}${JSON.stringify(parts)}`);
      }
    } else if (current && trimmed && !trimmed.startsWith("#")) {
      const statement = isStatement ? readTomlKey(line) : null;
      current.push(statement ? `${statement.parts.join(".")}=${statement.rest.slice(1).trim()}` : trimmed);
      const key = statement?.parts.length === 1 ? tomlKeyPart(statement.parts[0]) : null;
      if (own && (key === "url" || key === "command")) own.add(key);
    }
    advance(line, state);
    if (current && state.quote) return { ok: false, code: "unsupported-form" };
  }
  const entries = new Map<string, string>();
  const transports = new Map<string, EntryTransport | null>();
  for (const name of [...lines.keys()].sort()) {
    if (!SERVER_NAME.test(name)) continue;
    entries.set(name, deps.crypto.sha256Hex(lines.get(name)!.join("\n")));
    const found = keys.get(name);
    transports.set(name, found?.has("url") ? "http" : found?.has("command") ? "stdio" : null);
  }
  return { ok: true, entries, transports, invalid: named.invalid };
}

export type EntryOutcome =
  | { status: "read"; entries: Map<string, string>; transports: Map<string, EntryTransport | null>; invalid: number }
  | { status: "absent" }
  | { status: "config-unreadable"; code: ConfigCode };

export type EntryReading = EntryOutcome & {
  scope: ConfigScope;
  /** The same constant label `readVendorConfigs` gives the location. */
  config: string;
  /** Claude Code local scope only: the real project path the entries were read under. */
  projectKey?: string;
  /**
   * The absolute directory a user or local location was resolved under (the relocation variable's
   * value, else the user home), exactly as given, not resolved through links; `null` for project
   * scope and when no usable directory is known. The ledger records it so a run under another home
   * never touches the target. Never printed.
   */
  home: string | null;
};

/** Reads and fingerprints every known config of one vendor through the same guarded path as `readVendorConfigs`. */
export function readVendorEntries(vendor: string, roots: McpRoots, deps: RuntimeDeps): EntryReading[] {
  if (!hasMcpAdapter(vendor)) return [];
  return MCP_CONFIG_LOCATIONS[vendor].map((location) => {
    const target = resolveLocation(location, roots, deps);
    const base = { scope: location.scope, config: target.label, home: location.scope === "project" ? null : target.root };
    const loaded = loadLocation(location, target, roots, deps);
    if (loaded.status !== "loaded") return { ...base, ...loaded };
    const scan = location.format === "toml" ? scanTomlEntries(loaded.text, deps) : scanJsonEntries(loaded.text, location, loaded.projectKey, deps);
    if (!scan.ok) return { ...base, status: "config-unreadable" as const, code: scan.code };
    return { ...base, ...(location.projectScoped ? { projectKey: loaded.projectKey } : {}), status: "read" as const, entries: scan.entries, transports: scan.transports, invalid: scan.invalid };
  });
}

/**
 * The guarded text of each loadable config of one vendor, with its location, for `connect`'s scan of
 * environment variable names an entry references. The text is never printed.
 */
export function readVendorConfigTexts(vendor: string, roots: McpRoots, deps: RuntimeDeps): { location: ConfigLocation; text: string; projectKey: string }[] {
  if (!hasMcpAdapter(vendor)) return [];
  return MCP_CONFIG_LOCATIONS[vendor].flatMap((location) => {
    const loaded = loadLocation(location, resolveLocation(location, roots, deps), roots, deps);
    return loaded.status === "loaded" ? [{ location, text: loaded.text, projectKey: loaded.projectKey }] : [];
  });
}

/** Lines one referenced value may span before the whole scan gives up. */
export const MAX_TOML_VALUE_LINES = 64;

type TomlToken = { kind: "string"; text: string | null } | { kind: "punct"; text: string } | { kind: "bare"; text: string };

/**
 * Tokens of one value: one-line basic and literal strings (`text` null when a basic string has an
 * escape, so it is never read as a name), `[ ] { } , = .`, bare keys; whitespace, newlines and
 * comments drop out. Null for anything else, a multi-line string included.
 */
function tomlTokens(value: string): TomlToken[] | null {
  const tokens: TomlToken[] = [];
  let index = 0;
  while (index < value.length) {
    const char = value[index];
    if (char === " " || char === "\t" || char === "\r" || char === "\n") { index++; continue; }
    if (char === "#") { const end = value.indexOf("\n", index); index = end < 0 ? value.length : end; continue; }
    if (value.startsWith('"""', index) || value.startsWith("'''", index)) return null;
    if (char === '"' || char === "'") {
      let end = index + 1;
      while (end < value.length && value[end] !== char && value[end] !== "\n") end += char === '"' && value[end] === "\\" ? 2 : 1;
      if (end >= value.length || value[end] !== char) return null;
      const text = value.slice(index + 1, end);
      tokens.push({ kind: "string", text: char === '"' && text.includes("\\") ? null : text });
      index = end + 1;
      continue;
    }
    if ("[]{},=.".includes(char)) { tokens.push({ kind: "punct", text: char }); index++; continue; }
    const bare = /^[A-Za-z0-9_-]+/.exec(value.slice(index));
    if (!bare) return null;
    tokens.push({ kind: "bare", text: bare[0] });
    index += bare[0].length;
  }
  return tokens;
}

/** The value as a string, a list of strings or an inline table of strings; null when it is not exactly that shape. */
function tomlStringValues(value: string, shape: "string" | "array" | "table"): (string | null)[] | null {
  const tokens = tomlTokens(value);
  if (!tokens) return null;
  const isPunct = (at: number, text: string): boolean => tokens[at]?.kind === "punct" && tokens[at].text === text;
  const stringAt = (at: number): string | null | undefined => { const token = tokens[at]; return token?.kind === "string" ? token.text : undefined; };
  if (shape === "string") {
    const text = stringAt(0);
    return tokens.length === 1 && text !== undefined ? [text] : null;
  }
  const [open, close] = shape === "array" ? ["[", "]"] : ["{", "}"];
  if (!isPunct(0, open)) return null;
  const out: (string | null)[] = [];
  let at = 1;
  while (!isPunct(at, close)) {
    if (shape === "table") {
      // A key, possibly dotted, of bare or quoted parts, then `=`.
      for (;;) {
        if (tokens[at]?.kind !== "bare" && tokens[at]?.kind !== "string") return null;
        at++;
        if (!isPunct(at, ".")) break;
        at++;
      }
      if (!isPunct(at, "=")) return null;
      at++;
    }
    const text = stringAt(at);
    if (text === undefined) return null;
    out.push(text);
    at++;
    if (isPunct(at, ",")) at++;
    else if (!isPunct(at, close)) return null;
  }
  return at === tokens.length - 1 ? out : null;
}

/**
 * Codex `connect` names: the string values of `env_vars` (a list), `bearer_token_env_var` and
 * `env_http_headers` (inline table, sub-table or dotted keys) in `[mcp_servers.<id>]`. Rides the
 * same line state as `scanTomlNames`, so text inside a multi-line string is never a statement, and
 * runs only when that scan accepts the file. Any referenced value that is not exactly its expected
 * shape, holds a multi-line string or spans more than `MAX_TOML_VALUE_LINES` lines discards every
 * name: malformed input yields no names, never wrong ones. Only these strings leave the scan.
 */
export function scanTomlEnvNames(text: string, id: string): string[] {
  if (!scanTomlNames(text).ok) return [];
  const state: TomlState = { quote: null, depth: 0, open: [] };
  const names: string[] = [];
  let table: "own" | "headers" | null = null;
  let pending: { shape: "string" | "array" | "table"; value: string; lines: number } | null = null;
  for (const line of text.split("\n")) {
    const isStatement = !state.quote && state.depth === 0;
    const trimmed = line.trim();
    if (isStatement && trimmed.startsWith("[")) {
      const arrayTable = trimmed.startsWith("[[");
      const parts = readTomlKey(trimmed.slice(arrayTable ? 2 : 1))!.parts.map(tomlKeyPart);
      const isOwn = !arrayTable && parts[0] === "mcp_servers" && parts[1] === id;
      table = isOwn && parts.length === 2 ? "own" : isOwn && parts.length === 3 && parts[2] === "env_http_headers" ? "headers" : null;
    } else if (isStatement && table !== null && trimmed && !trimmed.startsWith("#")) {
      const statement = readTomlKey(line)!;
      const parts = statement.parts.map(tomlKeyPart);
      const path = table === "headers" ? ["env_http_headers", ...parts] : parts;
      const shape = parts.includes(null) ? null
        : path.length === 1 && path[0] === "env_vars" ? "array"
        : path.length === 1 && path[0] === "bearer_token_env_var" ? "string"
        : path.length === 1 && path[0] === "env_http_headers" ? "table"
        : path.length > 1 && path[0] === "env_http_headers" ? "string" : null;
      if (shape !== null) pending = { shape, value: statement.rest.slice(1), lines: 1 };
    } else if (pending) {
      pending.value += `\n${line}`;
      if (++pending.lines > MAX_TOML_VALUE_LINES) return [];
    }
    advance(line, state);
    if (pending && state.quote) return [];
    if (pending && state.depth === 0) {
      const values = tomlStringValues(pending.value, pending.shape);
      if (values === null) return [];
      for (const value of values) if (value !== null) names.push(value);
      pending = null;
    }
  }
  return names;
}

/*
 * Probes (`check`). One adapter per vendor, per the S1 spike and the owner's decisions: every vendor
 * is probed, each probe contains its own side effects (Claude Code starts approved servers and
 * rewrites its user config; OpenCode's default list mode starts a background service, so only
 * `--standalone` is ever run), and anything not recognised maps to `unknown`.
 */

/** Probe states, as fixed by the plan's Access shape. */
export type ProbeState = "connected" | "failed" | "needs-auth" | "needs-approval" | "unsupported" | "not-declared" | "unknown";

/** Fixed reason codes; never vendor CLI text. */
export type ProbeReason =
  | "cli-missing" | "vendor-cli-missing"
  | "probe-failed" | "probe-timeout" | "probe-signal" | "probe-output-overflow" | "probe-exit"
  | "unrecognised-output" | "probe-not-listed"
  | "vendor-reports-config-only" | "vendor-list-disagrees" | "disabled";

/**
 * Fix template table. `access.json` stores only the id; the CLI renders the constant text. The ids
 * are fixed, so no vendor CLI text can enter the table.
 */
export const FIX_TEMPLATES = {
  "claude-login": "run `claude mcp login <server>` (or `/mcp` inside Claude Code) and complete the server's authentication",
  "codex-login": "run `codex mcp login <server>` and complete the server's authentication",
  "codex-enable": "remove the disabled flag from the server's Codex MCP config",
  "opencode-auth": "run `opencode mcp auth <server>` and complete the server's authentication",
  "approve-in-claude": "run `claude` in the project and approve the pending server",
  "vendor-cli-missing": "install the vendor CLI, or put it on an absolute PATH entry",
} as const satisfies Record<string, string>;
export type FixId = keyof typeof FIX_TEMPLATES;

/** Each vendor's CLI. `cursor-agent` is not installed on this machine (S1), so cursor resolves to nothing here. */
export const MCP_PROBE_COMMANDS: Readonly<Record<string, string>> = {
  "claude-code": "claude",
  codex: "codex",
  opencode: "opencode",
  cursor: "cursor-agent",
};

/** Probe arguments. OpenCode runs `--standalone` only: the default mode starts a background service (S1). */
const MCP_PROBE_ARGS: Readonly<Record<string, readonly string[]>> = {
  "claude-code": ["mcp", "list"],
  codex: ["mcp", "list", "--json"],
  opencode: ["mcp", "list", "--standalone"],
  cursor: ["mcp", "list"],
};

export const PROBE_TIMEOUT_MS = 30_000;
export const PROBE_MAX_OUTPUT_BYTES = 256 * 1024;

/** The relocation variable that holds each vendor's home directory (cursor has none). */
const VENDOR_HOME_VARIABLES: Readonly<Record<string, string>> = {
  "claude-code": "CLAUDE_CONFIG_DIR",
  codex: "CODEX_HOME",
  opencode: "XDG_CONFIG_HOME",
};

/** Resolve PATH entries before passing them on so a project directory cannot hide behind an alias. */
function probePathEntries(project: string, env: Record<string, string | undefined>, deps: RuntimeDeps): string[] {
  const directories = (env.PATH || "").split(deps.path.delimiter).filter((directory) => deps.path.isAbsolute(directory)).slice(0, 64);
  return directories.flatMap((directory) => {
    try {
      const real = deps.fs.realpathSync(directory);
      return real.includes(deps.path.delimiter) || isInside(project, real, deps) ? [] : [real];
    } catch { return []; }
  });
}

function realProjectRoot(project: string, deps: RuntimeDeps): string | null {
  try { return deps.fs.realpathSync(project); }
  catch { return null; }
}

/** One PATH entry: the executable file it holds for `command`, or null. Follows orca-preflight `executablePresent`. */
function executableIn(directory: string, command: string, platform: string, deps: RuntimeDeps): string | null {
  const extensions = platform === "win32" ? ["", ".exe"] : [""];
  for (const extension of extensions) {
    const file = deps.path.join(directory, `${command}${extension}`);
    try {
      if (!deps.fs.statSync(file).isFile()) continue;
      deps.fs.accessSync(file, platform === "win32" ? deps.fs.constants.F_OK : deps.fs.constants.X_OK);
      return file;
    } catch { /* a missing or inaccessible candidate is skipped, never requested */ }
  }
  return null;
}

/**
 * Resolves the vendor CLI on absolute PATH entries only, then flattens the winner to its realpath
 * and returns that path for spawning. A realpath inside the project root is a forged or project-local
 * executable: that PATH entry is skipped, so it is never spawned.
 */
export function resolveProbeExecutable(
  command: string,
  project: string,
  env: Record<string, string | undefined>,
  platform: string,
  deps: RuntimeDeps,
): { exe: string } | { refused: true } {
  const root = realProjectRoot(project, deps);
  if (root === null) return { refused: true };
  for (const directory of probePathEntries(root, env, deps)) {
    const found = executableIn(directory, command, platform, deps);
    if (found === null) continue;
    let real: string;
    try { real = deps.fs.realpathSync(found); }
    catch { continue; }
    if (isInside(root, real, deps)) continue;
    return { exe: real };
  }
  return { refused: true };
}

/**
 * The probe child's whole environment: the sanitized PATH, an absolute HOME when there is one, the
 * vendor's home variable when it names an absolute directory, and PWD pinned to the project.
 * Nothing else is passed through.
 */
export function probeEnvironment(
  vendor: string,
  project: string,
  env: Record<string, string | undefined>,
  deps: RuntimeDeps,
): Record<string, string> {
  const root = realProjectRoot(project, deps);
  const directories = root === null ? [] : probePathEntries(root, env, deps);
  const allow: Record<string, string> = { PATH: directories.join(deps.path.delimiter), PWD: project };
  const home = env.HOME || env.USERPROFILE;
  if (home && deps.path.isAbsolute(home)) allow.HOME = home;
  const variable = VENDOR_HOME_VARIABLES[vendor];
  const value = variable ? env[variable] : undefined;
  if (variable && value && deps.path.isAbsolute(value)) allow[variable] = value;
  return allow;
}

/** Which home a vendor's user config was read from, as a label: the variable name, or `HOME`; never the path value. */
export function homeLabel(vendor: string, env: Record<string, string | undefined>, deps: RuntimeDeps): string | null {
  const variable = VENDOR_HOME_VARIABLES[vendor];
  const value = variable ? env[variable] : undefined;
  if (variable && value && deps.path.isAbsolute(value)) return variable;
  const home = env.HOME || env.USERPROFILE;
  return home && deps.path.isAbsolute(home) ? "HOME" : null;
}

/** `claude mcp list` line states, mapped by fixed status prefixes from the S1 capture. */
const CLAUDE_STATUS_MAP: readonly (readonly [string, ProbeState])[] = [
  ["✔ Connected", "connected"],
  ["! Needs authentication", "needs-auth"],
  ["⏸ Pending approval", "needs-approval"],
  ["Not checked (folder not trusted", "needs-approval"],
  ["✘ Failed to connect", "failed"],
];

export interface ClaudeProbeEntry { state: ProbeState; reason: ProbeReason | null }
export interface ClaudeProbe {
  /** Allow-listed server name → mapped state. A line whose status is not recognised maps to `unknown`. */
  entries: Map<string, ClaudeProbeEntry>;
  /** Connected lines whose name fails the allow-list (claude.ai connectors); the names are never kept. */
  vendorOnlyConnected: number;
}

/**
 * Parses `claude mcp list` text: the name is the text before the first ': ', the state the fixed
 * marker at the start of the text after the last ' - '. The middle of the line — the server's full
 * command line or URL, which can hold tokens — is never kept.
 */
export function parseClaudeList(text: string): ClaudeProbe {
  return scanClaudeList(text).probe;
}

function scanClaudeList(text: string): { probe: ClaudeProbe; recognised: boolean } {
  const entries = new Map<string, ClaudeProbeEntry>();
  let vendorOnlyConnected = 0;
  let recognised = false;
  for (const raw of text.split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    const colon = line.indexOf(": ");
    if (colon < 1) continue;
    const dash = line.lastIndexOf(" - ");
    if (dash <= colon) continue;
    const name = line.slice(0, colon);
    const status = line.slice(dash + 3);
    // A marker must end at a word boundary: "✔ Connectedness" is not "✔ Connected".
    const state = CLAUDE_STATUS_MAP.find(([marker]) => status.startsWith(marker)
      && !/^[\p{L}\p{M}\p{N}_]/u.test(status.slice(marker.length)))?.[1] ?? "unknown";
    if (state !== "unknown") recognised = true;
    if (!SERVER_NAME.test(name)) {
      if (state === "connected") vendorOnlyConnected++;
      continue;
    }
    if (!entries.has(name)) entries.set(name, { state, reason: state === "unknown" ? "unrecognised-output" : null });
  }
  return { probe: { entries, vendorOnlyConnected }, recognised };
}

/** Only name, enabled, auth_status and transport.type are read; args and env stay untouched. */
export interface CodexProbeEntry { name: string; enabled: boolean; authStatus: string | null; transportType: string | null }

/** Parses `codex mcp list --json`. Anything that is not a JSON array of named entries is refused. */
export function parseCodexList(text: string): { ok: true; entries: CodexProbeEntry[] } | { ok: false } {
  let value: unknown;
  try { value = JSON.parse(text); }
  catch { return { ok: false }; }
  if (!Array.isArray(value)) return { ok: false };
  const entries: CodexProbeEntry[] = [];
  for (const item of value) {
    if (!isRecord(item) || typeof item.name !== "string") return { ok: false };
    const { enabled, auth_status: authStatus, transport } = item;
    entries.push({
      name: item.name,
      enabled: typeof enabled === "boolean" ? enabled : true,
      authStatus: typeof authStatus === "string" ? authStatus : null,
      transportType: isRecord(transport) && typeof transport.type === "string" ? transport.type : null,
    });
  }
  return { ok: true, entries };
}

/** OpenCode's one recognised answer (S1: even this contradicted the config, so it only ever yields `unknown`). */
export const OPENCODE_NONE_CONFIGURED = "No MCP servers configured";
const CLAUDE_NONE_CONFIGURED = "No MCP servers configured. Use `claude mcp add` to add a server.";

function isOpenCodeEmptyLine(line: string): boolean {
  // OpenCode can wrap the status in a Clack warning with either the Unicode or ASCII marker.
  const message = line.replace(TERMINAL_CONTROL, "").trim().replace(/^(?:▲|!)[ \t]+/, "");
  return message === OPENCODE_NONE_CONFIGURED;
}

export type VendorProbeOutcome =
  /** The vendor probe produced nothing usable; every row of the vendor is `unknown` with this reason. */
  | { kind: "no-data"; reason: ProbeReason }
  | { kind: "claude"; probe: ClaudeProbe }
  | { kind: "codex"; entries: CodexProbeEntry[] }
  | { kind: "opencode" };

type ProbeRun = { ok: true; stdout: string } | { ok: false; reason: ProbeReason };

/** Runs one probe child: allow-listed env, stdin closed, cwd/PWD at the project, a timeout and an output cap. */
function runProbeChild(exe: string, args: readonly string[], vendor: string, project: string, deps: RuntimeDeps): ProbeRun {
  const options: SpawnOptions = {
    cwd: project,
    env: probeEnvironment(vendor, project, deps.proc.env, deps),
    input: "",
    shell: false,
    stdio: "pipe",
    timeoutMs: PROBE_TIMEOUT_MS,
    maxBufferBytes: PROBE_MAX_OUTPUT_BYTES,
    killSignal: "SIGKILL",
  };
  let result: RunResult;
  try { result = deps.child.runSync(exe, [...args], options); }
  catch { return { ok: false, reason: "probe-failed" }; }
  if (result.errorCode === "ETIMEDOUT") return { ok: false, reason: "probe-timeout" };
  if (result.errorCode === "ENOBUFS") return { ok: false, reason: "probe-output-overflow" };
  if (result.signal !== null && result.signal !== undefined) return { ok: false, reason: "probe-signal" };
  if (result.status !== 0) return { ok: false, reason: "probe-exit" };
  return { ok: true, stdout: result.stdout };
}

/**
 * Runs the vendor's status command and reduces it to allow-listed names and mapped states. Every
 * path that yields nothing usable is `no-data`, so such a vendor is `unknown` everywhere and never
 * `connected`. Cursor has no output format on record (S1): anything it prints is `unknown`.
 */
export function runVendorProbe(vendor: string, project: string, deps: RuntimeDeps): VendorProbeOutcome {
  if (!hasMcpAdapter(vendor)) return { kind: "no-data", reason: "cli-missing" };
  const resolved = resolveProbeExecutable(MCP_PROBE_COMMANDS[vendor], project, deps.proc.env, deps.proc.platform, deps);
  if ("refused" in resolved) return { kind: "no-data", reason: vendor === "cursor" ? "vendor-cli-missing" : "cli-missing" };
  const run = runProbeChild(resolved.exe, MCP_PROBE_ARGS[vendor], vendor, project, deps);
  if (!run.ok) return { kind: "no-data", reason: run.reason };
  if (vendor === "claude-code") {
    const { probe, recognised } = scanClaudeList(run.stdout);
    return recognised || run.stdout.trim() === CLAUDE_NONE_CONFIGURED
      ? { kind: "claude", probe }
      : { kind: "no-data", reason: "unrecognised-output" };
  }
  if (vendor === "codex") {
    const parsed = parseCodexList(run.stdout);
    return parsed.ok ? { kind: "codex", entries: parsed.entries } : { kind: "no-data", reason: "unrecognised-output" };
  }
  if (vendor === "opencode") return run.stdout.split("\n").some(isOpenCodeEmptyLine)
    ? { kind: "opencode" }
    : { kind: "no-data", reason: "unrecognised-output" };
  return { kind: "no-data", reason: "unrecognised-output" };
}
