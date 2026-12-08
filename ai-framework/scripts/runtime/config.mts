import { createNodeDeps } from "./node.mts";
import { parseRange } from "./semver-range.mts";
import type { RuntimeDeps, StatLike } from "./types.mts";

export const CONFIG_FILE = "ai-workflow.toon";
export const MAX_CONFIG_BYTES = 64 * 1024;

export interface ConfigModel {
    schemaVersion: 3;
    runtime: { runner: "bun" | "node" };
    doctor: { modelRouting: string };
    skills: { modes: { caveman: "lite" | "full" | "ultra" | "wenyan-lite" | "wenyan-full" | "wenyan-ultra" | "off" } };
    integrations: { orca: OrcaIntegration; mcp?: McpIntegration } & Record<string, Record<string, unknown>>;
    models?: ModelsConfig;
}

export type ModelProfile = "fast" | "standard" | "deep";

export interface ModelEntry {
    model: string;
    effort?: "low" | "medium" | "high" | "xhigh";
}

export type ModelsConfig = Record<string, Partial<Record<ModelProfile, ModelEntry>>>;

export interface OrcaCoordinator {
    workers?: string[];
    roles?: Record<string, string | string[]>;
}

export interface OrcaIntegration {
    engine: string;
    enabled: boolean;
    multiAgent: boolean;
    maxConcurrentWorkers: number;
    maxRetriesPerTask: number;
    coordinators?: Record<string, OrcaCoordinator>;
}

/**
 * 09a's MCP transports (`ai-framework/scripts/mcp.mts` TRANSPORTS), duplicated here because the
 * closed config schema never imports a script module (that would pull its CLI and probe code into
 * every `loadConfig` caller); a test pins the two lists equal.
 */
export const MCP_TRANSPORTS = ["stdio", "http", "sse"] as const;
export type McpTransport = (typeof MCP_TRANSPORTS)[number];

/**
 * One `integrations.mcp.servers.<id>` entry (pitch 09b-manage-mcp). Like 09a's registry it holds
 * names only: no command, URL, args, env or header field exists in the schema, so none can be
 * stored in the config file.
 */
export interface McpServer {
    transport: McpTransport;
    /** `"all"` (every vendor discovered in the project) or a non-empty list of vendor ids. */
    vendors: "all" | string[];
    scope?: "project" | "user" | "local";
    /** `"adopted"` (a live vendor entry adopted by the skill) or `registry:<name>@<version>`. */
    source?: string;
}

/** The built-in `integrations.mcp` section: at most `MAX_MCP_SERVERS` servers. */
export interface McpIntegration {
    servers: Record<string, McpServer>;
}

export type Problem = { code: string; text: string; line?: number; column?: number };

interface Location { base: string; file: string; stat: StatLike }
type Refusal = { status: "refused" | "missing"; code?: string; text?: string };

export type ValidatorFn = (key: string, value: unknown) => Problem | undefined;

export const errorCodes = {
    wxRenameAlreadyExists: "WX-RENAME-ALREADY-EXISTS",
    wxRenameIoError: "WX-RENAME-IO-ERROR",
    inspectPathSymlink: "INSPECT-PATH-SYMLINK",
    inspectPathEscape: "INSPECT-PATH-ESCAPE",
    inspectPathOversize: "INSPECT-PATH-OVERSIZE",
    inspectPathMissing: "INSPECT-PATH-MISSING",
    inspectPathNotFile: "INSPECT-PATH-NOT-FILE",
    oexLockBusy: "OEX-LOCK-BUSY",
    oexLockIoError: "OEX-LOCK-IO-ERROR",
    schemaVersionUnknown: "CONFIG-SCHEMA-VERSION-UNKNOWN",
    loadConfigRefused: "CONFIG-LOAD-REFUSED",
    parserUnrecognized: "PARSER-UNRECOGNIZED",
    parserPrototypePollution: "PARSER-PROTOTYPE-POLLUTION",
    parserWithinRoleDuplicate: "PARSER-WITHIN-ROLE-DUPLICATE",
    lexerUnreadable: "LEXER-UNREADABLE",
    lexerOversize: "LEXER-OVERSIZE",
    lexerSymlink: "LEXER-SYMLINK",
    regexpBacktracking: "REGEXP-BACKTRACKING",
    orchestrationWorkersIncomplete: "ORCHESTRATION-WORKERS-INCOMPLETE",
    validationType: "VALIDATION-TYPE",
    mcpServerIdInvalid: "CONFIG-MCP-SERVER-ID-INVALID",
    mcpTransportInvalid: "CONFIG-MCP-TRANSPORT-INVALID",
    mcpVendorsInvalid: "CONFIG-MCP-VENDORS-INVALID",
    mcpScopeInvalid: "CONFIG-MCP-SCOPE-INVALID",
    mcpSourceInvalid: "CONFIG-MCP-SOURCE-INVALID",
    mcpServersOverLimit: "CONFIG-MCP-SERVERS-OVER-LIMIT",
} as const;

let nodeDeps: RuntimeDeps | undefined;
const defaultDeps = (): RuntimeDeps => (nodeDeps ??= createNodeDeps());

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const CAVEMAN_MODES = new Set(["lite", "full", "ultra", "wenyan-lite", "wenyan-full", "wenyan-ultra", "off"]);
const ROOT_KEYS = new Set(["schemaVersion", "runtime", "doctor", "skills", "integrations", "models"]);
const MODEL_PROFILE_KEYS = new Set(["fast", "standard", "deep"]);
const MODEL_VENDOR_KEYS = new Set(["claude", "opencode", "codex"]);
const MODEL_ENTRY_KEYS = new Set(["model", "effort"]);
const MODEL_EFFORT_VALUES = new Set(["low", "medium", "high", "xhigh"]);

const ORCA_KEYS = new Set(["engine", "enabled", "multiAgent", "maxConcurrentWorkers", "maxRetriesPerTask", "coordinators"]);
const COORDINATOR_KEYS = new Set(["workers", "roles"]);
const MCP_KEYS = new Set(["servers"]);
const MCP_SERVER_KEYS = new Set(["transport", "vendors", "scope", "source"]);
const MCP_SCOPES = new Set(["project", "user", "local"]);
/** Allow-list for `integrations.mcp` server ids; equals 09a's `SERVER_NAME` (mcp-vendors.mts) — a test pins the two grammars equal. */
export const MCP_SERVER_ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;
/** Vendor ids in `integrations.mcp.servers.<id>.vendors`, mirroring 09a's vendor-id grammar. */
const MCP_VENDOR_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/**
 * The official registry's name and exact-version grammars (`mcp-registry.mts` `REGISTRY_NAME`, `EXACT_VERSION`),
 * duplicated for the same reason as `MCP_TRANSPORTS`; a test pins them equal.
 */
export const MCP_REGISTRY_NAME_SOURCE = "[a-zA-Z0-9.-]+\\/[a-zA-Z0-9._-]+";
export const MCP_EXACT_VERSION_SOURCE = "\\d{1,9}(?:\\.\\d{1,9}){1,3}(?:(?:a|b|rc)\\d{1,9})?(?:\\.post\\d{1,9})?(?:\\.dev\\d{1,9})?(?:-[0-9A-Za-z]{1,32}(?:\\.[0-9A-Za-z]{1,32}){0,4})?(?:\\+[0-9A-Za-z]{1,32}(?:\\.[0-9A-Za-z]{1,32}){0,4})?";
/**
 * `integrations.mcp.servers.<id>.source`: `"adopted"`, or `registry:<name>@<version>` where the name is a registry
 * name (exactly one slash, 3–200 characters) and the version exact (at most 100 characters). The A1 form without a
 * slash (`registry:demo@1.2.3`) stays valid. No spaces, quotes, commas or control characters either way.
 */
export const MCP_SOURCE = new RegExp(
    `^registry:(?:[a-z0-9][a-z0-9._-]{0,63}@\\d{1,5}\\.\\d{1,5}\\.\\d{1,5}|(?=[^@]{3,200}@[^@]{1,100}$)${MCP_REGISTRY_NAME_SOURCE}@${MCP_EXACT_VERSION_SOURCE})$`,
);
/** Server cap: at this limit a full-size section stays well under `MAX_CONFIG_BYTES` (pitch X6). */
export const MAX_MCP_SERVERS = 64;

const integrationValidators = new Map<string, ValidatorFn>();
// Engine validators receive the value of `integrations.<key>.engine` (e.g. key "orca" gets the Orca engine version string).
const engineValidators = new Map<string, ValidatorFn>();
const coordinatorValidators = new Map<string, ValidatorFn>();

export function registerIntegrationValidator(key: string, fn: ValidatorFn): void {
    integrationValidators.set(key, fn);
}

export function registerEngineValidator(key: string, fn: ValidatorFn): void {
    engineValidators.set(key, fn);
}

export function registerCoordinatorValidator(vendor: string, fn: ValidatorFn): void {
    coordinatorValidators.set(vendor, fn);
}

// A registered validator is third-party code: a throw becomes a problem, never an exception out of loadConfig.
function runValidator(kind: string, fn: ValidatorFn, key: string, value: unknown, problems: Problem[]): void {
    try {
        const finding = fn(key, value);
        if (finding) problems.push(finding);
    } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        problems.push(problem(errorCodes.validationType, `${kind} validator for "${key}" threw: ${reason}`));
    }
}

interface LineParts { indent: number; key: string; arraySize?: number; hasColon: boolean; rest: string }

const KEY_PATTERN = /^([a-zA-Z0-9_-]+)(\[(\d+)\])?$/;
const LINE_TERMINATOR = /[\r\n\u2028\u2029]/;

// Linear scan: split on the first colon, then match only the short key segment.
function scanLine(content: string): LineParts | null {
    let indent = 0;
    while (indent < content.length && content.charCodeAt(indent) === 32) indent++;
    const colon = content.indexOf(":", indent);
    let keyEnd = colon === -1 ? content.length : colon;
    while (keyEnd > indent && content.charCodeAt(keyEnd - 1) === 32) keyEnd--;
    const match = KEY_PATTERN.exec(content.slice(indent, keyEnd));
    if (!match) return null;
    let rest = "";
    if (colon !== -1) {
        let restStart = colon + 1;
        while (restStart < content.length && content.charCodeAt(restStart) === 32) restStart++;
        rest = content.slice(restStart);
        if (LINE_TERMINATOR.test(rest)) return null;
    }
    return { indent, key: match[1], arraySize: match[3] !== undefined ? Number(match[3]) : undefined, hasColon: colon !== -1, rest };
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return value !== null && typeof value === "object" && !Array.isArray(value)
        && [Object.prototype, null].includes(Object.getPrototypeOf(value));
}

function errorCode(error: unknown): unknown {
    return error !== null && typeof error === "object" ? (error as { code?: unknown }).code : undefined;
}

function problem(code: string, text: string, line?: number, column?: number): Problem {
    return { code, text, line, column };
}

function refused(code: string, text: string): Refusal {
    return { status: "refused", code, text };
}

function missing(code: string, text: string): Refusal {
    return { status: "missing", code, text };
}

export function inspectPath(root: string, deps: RuntimeDeps): Location | Refusal {
    const { fs, path } = deps;
    const base = fs.realpathSync(root);
    const parts = CONFIG_FILE.split("/");
    const leaf = parts[parts.length - 1];
    let file = base;
    for (const part of parts) {
        file = path.join(file, part);
        const stat = fs.lstatSync(file);
        if (stat.isSymbolicLink()) return refused(errorCodes.inspectPathSymlink, "config path contains a symlink");
        if (part !== leaf && !stat.isDirectory()) return refused(errorCodes.inspectPathSymlink, "config path ancestor is not a directory");
    }
    const relative = path.relative(base, fs.realpathSync(file));
    if (relative.startsWith(`..${path.sep}`) || relative === ".." || path.isAbsolute(relative)) {
        return refused(errorCodes.inspectPathEscape, "config path escapes the project root");
    }
    const stat = fs.lstatSync(file);
    if (!stat.isFile()) return refused(errorCodes.inspectPathNotFile, "config path is not a regular file");
    if (stat.size > MAX_CONFIG_BYTES) return refused(errorCodes.inspectPathOversize, `config file exceeds ${MAX_CONFIG_BYTES} bytes`);
    return { base, file, stat };
}

export function readBoundedFile(location: Location, deps: RuntimeDeps): Refusal | { text: string } {
    const { fs } = deps;
    let descriptor: number | undefined;
    try {
        descriptor = fs.openSync(location.file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0));
        const opened = fs.fstatSync(descriptor);
        if (!opened.isFile() || opened.size > MAX_CONFIG_BYTES || opened.dev !== location.stat.dev || opened.ino !== location.stat.ino) {
            return refused(errorCodes.inspectPathSymlink, "config file changed between inspect and open");
        }
        const current = inspectPath(location.base, deps);
        if ("status" in current) return current;
        if (current.stat.dev !== opened.dev || current.stat.ino !== opened.ino) {
            return refused(errorCodes.inspectPathSymlink, "config file changed between open and read");
        }
        const buffer = new Uint8Array(MAX_CONFIG_BYTES + 1);
        let size = 0;
        while (size < buffer.length) {
            const count = fs.readSync(descriptor, buffer, size, buffer.length - size, null);
            if (!count) break;
            size += count;
        }
        if (size > MAX_CONFIG_BYTES) return refused(errorCodes.inspectPathOversize, "config file grew during read");
        return { text: new TextDecoder("utf-8", { ignoreBOM: true }).decode(buffer.subarray(0, size)) };
    } finally {
        if (descriptor !== undefined) fs.closeSync(descriptor);
    }
}

function tempPath(target: string, suffix: string, deps: RuntimeDeps): string {
    const dir = deps.path.dirname(target);
    const base = deps.path.basename(target);
    return deps.path.join(dir, `.${base}.${suffix}.tmp`);
}

export function wxRename(
    target: string,
    writer: (tmp: string) => void,
    deps: RuntimeDeps,
): { ok: true } | { refused: Refusal; tempPath?: string; cleanup?: () => void } {
    const temp = tempPath(target, deps.crypto.randomUUID().replace(/-/g, ""), deps);
    const cleanup = (): void => {
        try { deps.fs.unlinkSync(temp); } catch { /* best effort */ }
    };
    try {
        writer(temp);
    } catch (error) {
        cleanup();
        const code = errorCode(error) === "EEXIST" ? errorCodes.wxRenameAlreadyExists : errorCodes.wxRenameIoError;
        return { refused: refused(code, `wxRename write failed: ${errorCode(error)}`), tempPath: temp, cleanup };
    }
    try {
        deps.fs.renameSync(temp, target);
    } catch (error) {
        cleanup();
        return { refused: refused(errorCodes.wxRenameIoError, `wxRename rename failed: ${errorCode(error)}`), tempPath: temp, cleanup };
    }
    return { ok: true };
}

export function oexLock(target: string, deps: RuntimeDeps): { release(): void } | { refused: Refusal } {
    const lockPath = `${target}.lock`;
    try {
        deps.fs.writeFileSync(lockPath, "", { flag: "wx", mode: 0o600 });
        return {
            release: (): void => {
                try { deps.fs.unlinkSync(lockPath); } catch { /* best effort */ }
            },
        };
    } catch (error) {
        const busy = errorCode(error) === "EEXIST";
        const code = busy ? errorCodes.oexLockBusy : errorCodes.oexLockIoError;
        const text = busy
            ? `config lock is held by another process: ${lockPath}`
            : `could not create config lock: ${lockPath}`;
        return { refused: refused(code, text) };
    }
}

function stripComment(line: string): string {
    let inSingle = false;
    let inDouble = false;
    for (let index = 0; index < line.length; index++) {
        const char = line[index];
        if (char === '"' && !inSingle) inDouble = !inDouble;
        else if (char === "'" && !inDouble) inSingle = !inSingle;
        else if (char === '#' && !inSingle && !inDouble) return line.slice(0, index);
    }
    return line;
}

function parseScalar(raw: string, line: number, column: number): { value: unknown; problem?: Problem } {
    const value = raw.trim();
    if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
        return { value: value.slice(1, -1).replace(/\\"/g, '"') };
    }
    if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
        return { value: value.slice(1, -1).replace(/\\'/g, "'") };
    }
    if (value === "true") return { value: true };
    if (value === "false") return { value: false };
    if (value === "null") return { value: null };
    if (/^-?\d+(\.\d+)?$/.test(value)) {
        const asNumber = Number(value);
        if (Number.isFinite(asNumber)) return { value: asNumber };
    }
    if (value.length === 0) return { value: null };
    return { value };
}

function splitArray(value: string): string[] {
    const parts: string[] = [];
    let current = "";
    let inSingle = false;
    let inDouble = false;
    for (const char of value) {
        if (char === '"' && !inSingle) inDouble = !inDouble;
        else if (char === "'" && !inDouble) inSingle = !inSingle;
        else if (char === "," && !inSingle && !inDouble) {
            parts.push(current);
            current = "";
            continue;
        }
        current += char;
    }
    parts.push(current);
    return parts.map((part) => part.trim()).filter((part) => part.length > 0);
}

interface ParseFrame { obj: Record<string, unknown>; indent: number; key: string | null; line: number }

interface ParseResult { root: Record<string, unknown>; problems: Problem[] }

export function parseToon(text: string): ParseResult | Refusal {
    const lines = text.split(/\r?\n/);
    const root: Record<string, unknown> = {};
    const stack: ParseFrame[] = [{ obj: root, indent: -1, key: null, line: 0 }];
    const problems: Problem[] = [];

    for (let lineNumber = 1; lineNumber <= lines.length; lineNumber++) {
        const raw = lines[lineNumber - 1];
        const content = stripComment(raw);
        if (/^\s*$/.test(content)) continue;

        const parts = scanLine(content);
        if (!parts) {
            problems.push(problem(errorCodes.parserUnrecognized, "unrecognized TOON line", lineNumber, 1));
            continue;
        }

        const { indent, key, arraySize, hasColon, rest } = parts;

        if (FORBIDDEN_KEYS.has(key)) {
            problems.push(problem(errorCodes.parserPrototypePollution, `forbidden key at line ${lineNumber}`, lineNumber, indent + 1));
            continue;
        }

        while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
            stack.pop();
        }

        const parent = stack[stack.length - 1];
        if (indent <= parent.indent && parent.indent >= 0) {
            problems.push(problem(errorCodes.parserUnrecognized, "indentation does not open a nested object", lineNumber, indent + 1));
        }

        if (Object.hasOwn(parent.obj, key)) {
            problems.push(problem(errorCodes.parserUnrecognized, `duplicate key "${key}"`, lineNumber, indent + 1));
        }

        const column = indent + 1;

        if (!hasColon || rest.trim() === "") {
            // Object opener.
            const child: Record<string, unknown> = {};
            parent.obj[key] = child;
            stack.push({ obj: child, indent, key, line: lineNumber });
            continue;
        }

        const trimmed = rest.trim();
        if (trimmed === "{}") {
            parent.obj[key] = {};
        } else if (trimmed === "[]") {
            parent.obj[key] = [];
        } else if (arraySize !== undefined) {
            const items = splitArray(rest);
            const parsed = items.map((item) => parseScalar(item, lineNumber, column));
            const values = parsed.map((entry) => entry.value);
            for (const entry of parsed) {
                if (entry.problem) problems.push(entry.problem);
            }
            if (values.length !== arraySize) {
                problems.push(problem(errorCodes.parserUnrecognized, `array size [${arraySize}] does not match ${values.length} values`, lineNumber, column));
            }
            parent.obj[key] = values;
        } else if (rest.includes(",")) {
            const items = splitArray(rest);
            const parsed = items.map((item) => parseScalar(item, lineNumber, column));
            const values = parsed.map((entry) => entry.value);
            for (const entry of parsed) {
                if (entry.problem) problems.push(entry.problem);
            }
            parent.obj[key] = values;
        } else {
            const { value, problem: scalarProblem } = parseScalar(rest, lineNumber, column);
            if (scalarProblem) problems.push(scalarProblem);
            parent.obj[key] = value;
        }
    }

    return { root, problems };
}

function expectString(value: unknown, path: string, line?: number, column?: number): { ok: true; value: string } | { ok: false; problem: Problem } {
    if (typeof value === "string") return { ok: true, value };
    return { ok: false, problem: problem(errorCodes.validationType, `${path} must be a string`, line, column) };
}

function expectBoolean(value: unknown, path: string, line?: number, column?: number): { ok: true; value: boolean } | { ok: false; problem: Problem } {
    if (typeof value === "boolean") return { ok: true, value };
    return { ok: false, problem: problem(errorCodes.validationType, `${path} must be a boolean`, line, column) };
}

function expectInteger(value: unknown, path: string, line?: number, column?: number): { ok: true; value: number } | { ok: false; problem: Problem } {
    if (typeof value === "number" && Number.isInteger(value)) return { ok: true, value };
    return { ok: false, problem: problem(errorCodes.validationType, `${path} must be an integer`, line, column) };
}

function expectStringArray(value: unknown, path: string, line?: number, column?: number): { ok: true; value: string[] } | { ok: false; problem: Problem } {
    if (!Array.isArray(value)) return { ok: false, problem: problem(errorCodes.validationType, `${path} must be an array`, line, column) };
    const items: string[] = [];
    for (const item of value) {
        if (typeof item !== "string") return { ok: false, problem: problem(errorCodes.validationType, `${path} must be an array of strings`, line, column) };
        items.push(item);
    }
    if (new Set(items).size !== items.length) {
        return { ok: false, problem: problem(errorCodes.parserWithinRoleDuplicate, `${path} contains duplicate values`, line, column) };
    }
    return { ok: true, value: items };
}

function validateCoordinators(raw: unknown, problems: Problem[]): OrcaIntegration["coordinators"] {
    const base = "integrations.orca.coordinators";
    if (raw === undefined) return undefined;
    if (!isRecord(raw)) {
        problems.push(problem(errorCodes.validationType, `${base} must be an object`));
        return undefined;
    }
    const coordinators: Record<string, OrcaCoordinator> = {};
    for (const [vendor, entry] of Object.entries(raw)) {
        if (!isRecord(entry)) {
            problems.push(problem(errorCodes.validationType, `${base}.${vendor} must be an object`));
            continue;
        }
        for (const key of Object.keys(entry)) {
            if (!COORDINATOR_KEYS.has(key)) {
                problems.push(problem(errorCodes.parserUnrecognized, `unknown key "${key}" in ${base}.${vendor}`));
            }
        }
        const coordinator: OrcaCoordinator = {};
        if (entry.workers !== undefined) {
            const workers = expectStringArray(entry.workers, `${base}.${vendor}.workers`);
            if (workers.ok) coordinator.workers = workers.value;
            else problems.push(workers.problem);
        }
        const roles: Record<string, string | string[]> = {};
        if (entry.roles !== undefined) {
            if (!isRecord(entry.roles)) {
                problems.push(problem(errorCodes.validationType, `${base}.${vendor}.roles must be an object`));
            } else {
                for (const [role, roleValue] of Object.entries(entry.roles)) {
                    if (typeof roleValue === "string") {
                        roles[role] = roleValue;
                    } else if (Array.isArray(roleValue)) {
                        const items = expectStringArray(roleValue, `${base}.${vendor}.roles.${role}`);
                        if (items.ok) roles[role] = items.value;
                        else problems.push(items.problem);
                    } else {
                        problems.push(problem(errorCodes.validationType, `${base}.${vendor}.roles.${role} must be a string or string array`));
                    }
                }
            }
        }
        coordinator.roles = roles;
        // A coordinator that lists workers must list every worker its roles use.
        if (coordinator.workers !== undefined) {
            const used = new Set<string>();
            for (const roleValue of Object.values(roles)) {
                if (typeof roleValue === "string") used.add(roleValue);
                else for (const worker of roleValue) used.add(worker);
            }
            for (const worker of used) {
                if (!coordinator.workers.includes(worker)) {
                    problems.push(problem(errorCodes.orchestrationWorkersIncomplete, `worker "${worker}" is not listed in ${base}.${vendor}.workers`));
                }
            }
        }
        coordinators[vendor] = coordinator;
        const validator = coordinatorValidators.get(vendor);
        if (validator) runValidator("coordinator", validator, vendor, entry, problems);
    }
    return coordinators;
}

/** Orca when the config does not mention it: off, with the documented limits and no engine pin (the default floor applies). */
const defaultOrca = (): OrcaIntegration => ({ engine: "", enabled: false, multiAgent: false, maxConcurrentWorkers: 3, maxRetriesPerTask: 1 });

function validateOrca(raw: Record<string, unknown>, problems: Problem[]): OrcaIntegration {
    const base = "integrations.orca";
    const orca = defaultOrca();

    for (const key of Object.keys(raw)) {
        if (!ORCA_KEYS.has(key)) problems.push(problem(errorCodes.parserUnrecognized, `unknown key "${key}" in ${base}`));
    }

    if (raw.engine === undefined) {
        problems.push(problem(errorCodes.validationType, `${base}.engine is required`));
    } else {
        const engine = expectString(raw.engine, `${base}.engine`);
        if (engine.ok) {
            orca.engine = engine.value;
            const range = parseRange(engine.value);
            if (!range.ok) problems.push(problem(errorCodes.validationType, `${base}.engine is not a valid version range: ${range.error.message} at position ${range.error.position}`));
            const validator = engineValidators.get("orca");
            if (validator) runValidator("engine", validator, "orca", engine.value, problems);
        } else problems.push(engine.problem);
    }

    const enabled = expectBoolean(raw.enabled, `${base}.enabled`);
    if (enabled.ok) orca.enabled = enabled.value;
    else problems.push(enabled.problem);

    const multiAgent = expectBoolean(raw.multiAgent, `${base}.multiAgent`);
    if (multiAgent.ok) orca.multiAgent = multiAgent.value;
    else problems.push(multiAgent.problem);

    const maxConcurrent = expectInteger(raw.maxConcurrentWorkers, `${base}.maxConcurrentWorkers`);
    if (maxConcurrent.ok) {
        if (maxConcurrent.value < 1 || maxConcurrent.value > 16) {
            problems.push(problem(errorCodes.validationType, `${base}.maxConcurrentWorkers must be between 1 and 16`));
        } else {
            orca.maxConcurrentWorkers = maxConcurrent.value;
        }
    } else problems.push(maxConcurrent.problem);

    const maxRetries = expectInteger(raw.maxRetriesPerTask, `${base}.maxRetriesPerTask`);
    if (maxRetries.ok) {
        if (maxRetries.value < 0) {
            problems.push(problem(errorCodes.validationType, `${base}.maxRetriesPerTask must be >= 0`));
        } else {
            orca.maxRetriesPerTask = maxRetries.value;
        }
    } else problems.push(maxRetries.problem);

    const coordinators = validateCoordinators(raw.coordinators, problems);
    if (coordinators !== undefined) orca.coordinators = coordinators;
    return orca;
}

/**
 * Built-in validator for `integrations.mcp` (09b's MCP server list), run from `validateIntegrations`
 * like `validateOrca`: every `loadConfig`/`inspectConfig` caller accepts the section with zero
 * problems, with nothing registered through `registerIntegrationValidator`. The TOON parser already
 * refuses forbidden keys on every line, so the forbidden-key re-check here is defense in depth for
 * direct callers — also why this function is exported: that guard is unreachable through
 * `loadConfig` and could not be tested otherwise.
 */
export function validateMcp(raw: Record<string, unknown>, problems: Problem[]): McpIntegration | undefined {
    const base = "integrations.mcp";
    for (const key of Object.keys(raw)) {
        if (!MCP_KEYS.has(key)) problems.push(problem(errorCodes.parserUnrecognized, `unknown key "${key}" in ${base}`));
    }
    if (raw.servers === undefined) {
        problems.push(problem(errorCodes.validationType, `${base}.servers is required`));
        return undefined;
    }
    if (!isRecord(raw.servers)) {
        problems.push(problem(errorCodes.validationType, `${base}.servers must be an object`));
        return undefined;
    }
    const ids = Object.keys(raw.servers);
    if (ids.length > MAX_MCP_SERVERS) {
        problems.push(problem(errorCodes.mcpServersOverLimit, `${base}.servers lists ${ids.length} servers; at most ${MAX_MCP_SERVERS} are allowed so the file stays under the ${MAX_CONFIG_BYTES}-byte config limit`));
    }
    const servers: Record<string, McpServer> = {};
    for (const [id, serverRaw] of Object.entries(raw.servers)) {
        // A refused id is never echoed: only an id that passed the allow-list is safe to print.
        if (FORBIDDEN_KEYS.has(id) || !MCP_SERVER_ID.test(id)) {
            problems.push(problem(errorCodes.mcpServerIdInvalid, `${base}.servers has a server id that must match ${MCP_SERVER_ID} and must not be a forbidden key`));
            continue;
        }
        const entryBase = `${base}.servers.${id}`;
        if (!isRecord(serverRaw)) {
            problems.push(problem(errorCodes.validationType, `${entryBase} must be an object`));
            continue;
        }
        // 09a's registry schema refuses an entry with any extra key outright (no command, URL, args, env or header field exists).
        let extraKey = false;
        for (const key of Object.keys(serverRaw)) {
            if (!MCP_SERVER_KEYS.has(key)) {
                problems.push(problem(errorCodes.parserUnrecognized, `unknown key "${key}" in ${entryBase}`));
                extraKey = true;
            }
        }
        const transport = serverRaw.transport;
        const transportOk = typeof transport === "string" && (MCP_TRANSPORTS as readonly string[]).includes(transport);
        if (!transportOk) problems.push(problem(errorCodes.mcpTransportInvalid, `${entryBase}.transport must be one of ${MCP_TRANSPORTS.join(", ")}`));
        const vendors = serverRaw.vendors;
        const vendorsOk = vendors === "all"
            || (Array.isArray(vendors) && vendors.length > 0 && vendors.every((item) => typeof item === "string" && MCP_VENDOR_ID.test(item)));
        if (!vendorsOk) problems.push(problem(errorCodes.mcpVendorsInvalid, `${entryBase}.vendors must be "all" or a non-empty list of vendor ids matching ${MCP_VENDOR_ID}`));
        if (extraKey || !transportOk || !vendorsOk) continue;
        const server: McpServer = { transport: transport as McpTransport, vendors: vendors === "all" ? "all" : [...new Set(vendors as string[])] };
        if (serverRaw.scope !== undefined) {
            if (typeof serverRaw.scope === "string" && MCP_SCOPES.has(serverRaw.scope)) server.scope = serverRaw.scope;
            else problems.push(problem(errorCodes.mcpScopeInvalid, `${entryBase}.scope must be one of ${[...MCP_SCOPES].join(", ")}`));
        }
        if (serverRaw.source !== undefined) {
            if (serverRaw.source === "adopted" || (typeof serverRaw.source === "string" && MCP_SOURCE.test(serverRaw.source))) server.source = serverRaw.source;
            else problems.push(problem(errorCodes.mcpSourceInvalid, `${entryBase}.source must be "adopted" or registry:<namespace/name>@<exact version>`));
        }
        servers[id] = server;
    }
    return { servers };
}

function validateIntegrations(raw: unknown, problems: Problem[]): ConfigModel["integrations"] | undefined {
    // No `integrations` section means no integration is configured: Orca stays off and the normal flow runs.
    if (raw === undefined) return { orca: defaultOrca() };
    if (!isRecord(raw)) {
        problems.push(problem(errorCodes.validationType, "integrations must be an object"));
        return undefined;
    }
    const others: Record<string, Record<string, unknown>> = {};
    let orca: OrcaIntegration | undefined;
    let mcp: McpIntegration | undefined;
    for (const [name, entry] of Object.entries(raw)) {
        if (!isRecord(entry)) {
            problems.push(problem(errorCodes.validationType, `integrations.${name} must be an object`));
            continue;
        }
        // The built-in `orca` and `mcp` validators always run; a registered validator for the same key adds to it.
        if (name === "orca") orca = validateOrca(entry, problems);
        if (name === "mcp") mcp = validateMcp(entry, problems);
        const validator = integrationValidators.get(name);
        if (validator) {
            runValidator("integration", validator, name, entry, problems);
        } else if (name !== "orca" && name !== "mcp") {
            problems.push(problem(errorCodes.parserUnrecognized, `unknown integration "${name}"`));
        }
        if (name !== "orca" && name !== "mcp") others[name] = entry;
    }
    const integrations: ConfigModel["integrations"] = { ...others, orca: orca ?? defaultOrca() };
    if (mcp !== undefined) integrations.mcp = mcp;
    return integrations;
}

function validateModels(raw: unknown, problems: Problem[]): ModelsConfig | undefined {
    if (raw === undefined) return undefined;
    if (!isRecord(raw)) { problems.push(problem(errorCodes.validationType, "models must be an object")); return undefined; }
    const config: ModelsConfig = {};
    for (const [vendor, vendorRaw] of Object.entries(raw)) {
        if (!MODEL_VENDOR_KEYS.has(vendor)) { problems.push(problem(errorCodes.parserUnrecognized, `unknown vendor "${vendor}" in models`)); continue; }
        if (!isRecord(vendorRaw)) { problems.push(problem(errorCodes.validationType, `models.${vendor} must be an object`)); continue; }
        const profiles: Partial<Record<ModelProfile, ModelEntry>> = {};
        for (const [profile, profileRaw] of Object.entries(vendorRaw)) {
            if (!MODEL_PROFILE_KEYS.has(profile)) { problems.push(problem(errorCodes.parserUnrecognized, `unknown profile "${profile}" in models.${vendor}`)); continue; }
            if (!isRecord(profileRaw)) { problems.push(problem(errorCodes.validationType, `models.${vendor}.${profile} must be an object`)); continue; }
            for (const key of Object.keys(profileRaw)) {
                if (!MODEL_ENTRY_KEYS.has(key)) problems.push(problem(errorCodes.parserUnrecognized, `unknown key "${key}" in models.${vendor}.${profile}`));
            }
            const modelField = profileRaw.model;
            if (typeof modelField !== "string" || modelField.length === 0) { problems.push(problem(errorCodes.validationType, `models.${vendor}.${profile}.model must be a non-empty string`)); continue; }
            const entry: ModelEntry = { model: modelField };
            if (profileRaw.effort !== undefined) {
                if (typeof profileRaw.effort !== "string" || !MODEL_EFFORT_VALUES.has(profileRaw.effort)) { problems.push(problem(errorCodes.validationType, `models.${vendor}.${profile}.effort must be one of low, medium, high, xhigh`)); }
                else entry.effort = profileRaw.effort as ModelEntry["effort"];
            }
            profiles[profile as ModelProfile] = entry;
        }
        for (const required of MODEL_PROFILE_KEYS) {
            if (!(required in profiles) && !(required in vendorRaw)) problems.push(problem(errorCodes.validationType, `models.${vendor}.${required} is required`));
        }
        config[vendor] = profiles;
    }
    return config;
}

function validateConfig(raw: Record<string, unknown>, parseProblems: Problem[]): { model: ConfigModel; problems: Problem[] } | Refusal {
    const problems = [...parseProblems];

    for (const key of Object.keys(raw)) {
        if (!ROOT_KEYS.has(key)) {
            problems.push(problem(errorCodes.parserUnrecognized, `unknown root key "${key}"`));
        }
    }

    const schemaVersion = raw.schemaVersion;
    if (schemaVersion !== 3) {
        return refused(errorCodes.schemaVersionUnknown, `unsupported schemaVersion: ${typeof schemaVersion === "number" && Number.isInteger(schemaVersion) && Math.abs(schemaVersion) < 1e9 ? String(schemaVersion) : "(not a small integer)"} (only 3 is supported; ai-workflow.toon v2 files can be converted in place with \`node ai-framework/scripts/config-migrate.mts --apply --root .\`)`);
    }

    const runtimeRaw = raw.runtime;
    if (!isRecord(runtimeRaw)) {
        problems.push(problem(errorCodes.validationType, "runtime must be an object"));
    }
    const runnerResult = expectString(runtimeRaw?.runner, "runtime.runner");
    if (runnerResult.ok && (runnerResult.value !== "bun" && runnerResult.value !== "node")) {
        problems.push(problem(errorCodes.validationType, "runtime.runner must be 'bun' or 'node'"));
    }

    const doctorRaw = raw.doctor;
    if (!isRecord(doctorRaw)) {
        problems.push(problem(errorCodes.validationType, "doctor must be an object"));
    }
    const modelRouting = expectString(doctorRaw?.modelRouting, "doctor.modelRouting");
    const doctor: ConfigModel["doctor"] = { modelRouting: modelRouting.ok ? modelRouting.value : "bundle" };
    if (!modelRouting.ok) problems.push(modelRouting.problem);
    else if (modelRouting.value !== "bundle" && modelRouting.value !== "project") problems.push(problem(errorCodes.validationType, "doctor.modelRouting must be 'bundle' or 'project'"));

    const skillsRaw = raw.skills;
    if (!isRecord(skillsRaw)) {
        problems.push(problem(errorCodes.validationType, "skills must be an object"));
    }
    const modesRaw = isRecord(skillsRaw) ? skillsRaw.modes : undefined;
    const cavemanRaw = isRecord(modesRaw) ? modesRaw.caveman : undefined;
    const cavemanResult = expectString(cavemanRaw, "skills.modes.caveman");
    if (cavemanResult.ok && !CAVEMAN_MODES.has(cavemanResult.value)) {
        problems.push(problem(errorCodes.validationType, "skills.modes.caveman must be a valid caveman mode"));
    }
    const skills: ConfigModel["skills"] = {
        modes: { caveman: cavemanResult.ok && CAVEMAN_MODES.has(cavemanResult.value) ? cavemanResult.value as ConfigModel["skills"]["modes"]["caveman"] : "full" },
    };
    if (!cavemanResult.ok) problems.push(cavemanResult.problem);

    const integrations = validateIntegrations(raw.integrations, problems);
    const models = validateModels(raw.models, problems);

    if (!integrations || !runnerResult.ok) {
        return refused(errorCodes.loadConfigRefused, "required config sections are missing or invalid");
    }

    const model: ConfigModel = {
        schemaVersion: 3,
        runtime: { runner: runnerResult.value as "bun" | "node" },
        doctor,
        skills,
        integrations,
    };
    if (models) model.models = models;

    return { model, problems };
}

export type LoadConfigResult = { model: ConfigModel; problems: Problem[] } | Refusal;

export function loadConfig(root: string, deps: RuntimeDeps = defaultDeps()): LoadConfigResult {
    let location: Location | Refusal;
    try {
        location = inspectPath(root, deps);
    } catch (error) {
        if (errorCode(error) === "ENOENT") {
            return missing(errorCodes.loadConfigRefused, "ai-workflow.toon not found");
        }
        return refused(errorCodes.loadConfigRefused, `could not inspect config path: ${errorCode(error)}`);
    }
    if ("status" in location) {
        if (location.code === errorCodes.inspectPathSymlink) {
            return refused(errorCodes.lexerSymlink, location.text);
        }
        if (location.code === errorCodes.inspectPathOversize) {
            return refused(errorCodes.lexerOversize, location.text);
        }
        return location;
    }

    let contents: Refusal | { text: string };
    try {
        contents = readBoundedFile(location, deps);
    } catch (error) {
        return refused(errorCodes.lexerUnreadable, `could not read config file: ${errorCode(error)}`);
    }
    if ("status" in contents) return contents;

    if (contents.text.charCodeAt(0) === 0xFEFF) {
        return refused(errorCodes.schemaVersionUnknown, "ai-workflow.toon starts with a UTF-8 byte order mark (BOM), so its first key is unreadable; save the file as UTF-8 without a BOM");
    }

    const parsed = parseToon(contents.text);
    if ("status" in parsed) return parsed;

    if (parsed.problems.length > 0) {
        parsed.problems.push(problem(errorCodes.parserUnrecognized, "unparsed content remains after errors"));
    }

    return validateConfig(parsed.root, parsed.problems);
}

export function inspectConfig(root: string, deps: RuntimeDeps = defaultDeps()): ConfigModel | Refusal {
    const result = loadConfig(root, deps);
    if ("status" in result) return result;
    if (result.problems.length > 0) {
        return refused(errorCodes.loadConfigRefused, `config has ${result.problems.length} problem(s); first: ${result.problems[0].text}`);
    }
    return result.model;
}

// ---- integrations.mcp block writer (pitch 09b-manage-mcp, track A1 S3) ----

export const mcpWriteCodes = {
    sourceInvalid: "CONFIG-MCP-WRITE-SOURCE-INVALID",
    blockNoncanonical: "CONFIG-MCP-WRITE-BLOCK-NONCANONICAL",
    lineEndingsMixed: "CONFIG-MCP-WRITE-LINE-ENDINGS-MIXED",
    candidateInvalid: "CONFIG-MCP-WRITE-CANDIDATE-INVALID",
    oversize: "CONFIG-MCP-WRITE-OVERSIZE",
    changed: "CONFIG-MCP-WRITE-CHANGED",
    configMissing: "CONFIG-MCP-WRITE-CONFIG-MISSING",
    lockNotHeld: "CONFIG-MCP-WRITE-LOCK-NOT-HELD",
    ioError: "CONFIG-MCP-WRITE-IO",
} as const;

/**
 * The canonical TOON lines of an `integrations.mcp` section: server ids sorted, then `transport`,
 * `vendors`, `scope`, `source` in that order. Shared by `config-migrate` and the block writer, so
 * equal sections always produce equal bytes. Values must have passed `validateMcp`.
 */
export function mcpBlockLines(mcp: McpIntegration): string[] {
    const problems: Problem[] = [];
    const checked = validateMcp({ servers: mcp.servers } as Record<string, unknown>, problems);
    if (!checked || problems.length) throw new Error("integrations.mcp section is invalid and cannot be written");
    // Rendered from the validated copy, so duplicates it drops never reach the file and equal sections give equal bytes.
    const servers = checked.servers;
    const lines = ["  mcp:"];
    const ids = Object.keys(servers).sort();
    if (!ids.length) return [...lines, "    servers: {}"];
    lines.push("    servers:");
    for (const id of ids) {
        const server = servers[id];
        lines.push(`      ${id}:`, `        transport: ${server.transport}`);
        lines.push(server.vendors === "all" ? "        vendors: all" : `        vendors[${server.vendors.length}]: ${server.vendors.join(",")}`);
        if (server.scope !== undefined) lines.push(`        scope: ${server.scope}`);
        if (server.source !== undefined) lines.push(`        source: ${server.source}`);
    }
    return lines;
}

function validateText(text: string): { model: ConfigModel; problems: Problem[] } | Refusal {
    if (text.charCodeAt(0) === 0xFEFF) return refused(errorCodes.schemaVersionUnknown, "config starts with a byte order mark");
    const parsed = parseToon(text);
    if ("status" in parsed) return parsed;
    return validateConfig(parsed.root, parsed.problems);
}

/** Key-sorted JSON, so two models compare equal regardless of key order. */
function stableJson(value: unknown): string {
    if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
    if (value !== null && typeof value === "object") {
        return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson((value as Record<string, unknown>)[key])}`).join(",")}}`;
    }
    return JSON.stringify(value);
}

function withoutMcp(model: ConfigModel): unknown {
    const { mcp: _mcp, ...integrations } = model.integrations;
    return { ...model, integrations };
}

const isBlank = (line: string): boolean => line.trim() === "" || line.trimStart().startsWith("#");
const indentOf = (line: string): number => line.length - line.trimStart().length;

/**
 * Replaces or inserts the `integrations.mcp` block in `text` and returns the new text; every
 * other line keeps its bytes. An existing block must be exactly the canonical rendering of what it
 * holds (no comments or hand formatting inside it), otherwise the edit is refused rather than
 * dropping what the owner wrote there.
 */
export function patchMcpBlock(text: string, mcp: McpIntegration, current: McpIntegration | undefined): { text: string } | Refusal {
    const crlf = text.includes("\r\n");
    if (crlf && /\r(?!\n)|(?<!\r)\n/.test(text)) return refused(mcpWriteCodes.lineEndingsMixed, "config mixes line endings");
    const eol = crlf ? "\r\n" : "\n";
    const endsWithEol = text.length === 0 || text.endsWith(eol);
    const lines = text.length === 0 ? [] : text.split(eol);
    if (endsWithEol && lines.length) lines.pop();
    const block = mcpBlockLines(mcp);
    const top = lines.findIndex((line) => indentOf(line) === 0 && /^integrations:\s*$/.test(line));
    if (top === -1) {
        const next = [...lines, "integrations:", ...block];
        return { text: next.join(eol) + eol };
    }
    let end = top + 1;
    while (end < lines.length && (isBlank(lines[end]) || indentOf(lines[end]) > 0)) end++;
    while (end > top + 1 && isBlank(lines[end - 1])) end--;
    const header = lines.findIndex((line, index) => index > top && index < end && indentOf(line) === 2 && /^ {2}mcp:\s*$/.test(line));
    if (header === -1) {
        const next = [...lines.slice(0, end), ...block, ...lines.slice(end)];
        return { text: next.join(eol) + (endsWithEol ? eol : "") };
    }
    let stop = header + 1;
    while (stop < end && (isBlank(lines[stop]) || indentOf(lines[stop]) > 2)) stop++;
    while (stop > header + 1 && isBlank(lines[stop - 1])) stop--;
    const existing = lines.slice(header, stop);
    if (current === undefined || existing.join("\n") !== mcpBlockLines(current).join("\n")) {
        return refused(mcpWriteCodes.blockNoncanonical, "the integrations.mcp block is not in canonical form; edit it by hand or remove it first");
    }
    const next = [...lines.slice(0, header), ...block, ...lines.slice(stop)];
    return { text: next.join(eol) + (endsWithEol ? eol : "") };
}

const isSameVersion = (left: StatLike, right: StatLike): boolean =>
    left.dev === right.dev && left.ino === right.ino && left.size === right.size && left.mtimeMs === right.mtimeMs;

function lstatOrNull(file: string, deps: RuntimeDeps): StatLike | null {
    try { return deps.fs.lstatSync(file); } catch (error) {
        if (errorCode(error) === "ENOENT") return null;
        throw error;
    }
}

export type McpWriteResult = { status: "written" | "unchanged"; text: string } | Refusal;

/**
 * Writes `mcp` as the toon's `integrations.mcp` section. A missing toon is refused: it needs the
 * required `runtime`, `doctor` and `skills` sections, which `config-migrate` creates. Under the config lock; the source must load with zero
 * problems; the candidate must load with zero problems, differ from the source only in
 * `integrations.mcp`, and stay under `MAX_CONFIG_BYTES`. The toon, its temp file and the project
 * root are version-checked (identity, size, mtime) just before publishing; the toon keeps its
 * permission bits. `dryRun` returns the candidate without writing.
 */
export function writeMcpSection(root: string, mcp: McpIntegration, deps: RuntimeDeps = defaultDeps(), options: { dryRun?: boolean } = {}): McpWriteResult {
    let base: string;
    try { base = deps.fs.realpathSync(root); } catch { return refused(mcpWriteCodes.ioError, "project root cannot be resolved"); }
    const lock = options.dryRun ? { release: (): void => {} } : oexLock(deps.path.join(base, CONFIG_FILE), deps);
    if ("refused" in lock) return lock.refused;
    try { return writeMcpUnderLock(base, mcp, deps, options.dryRun === true); } finally { lock.release(); }
}

/**
 * The toon lock held across several writes (`sync --apply`: the toon, then the ledger). Only
 * `holdConfigLock` makes one, and the held-lock writers accept nothing else, so they cannot run
 * without the lock. `base` is the project realpath the lock was taken in.
 */
export interface HeldConfigLock { readonly base: string; release(): void }
const heldLocks = new WeakSet<HeldConfigLock>();

export function holdConfigLock(root: string, deps: RuntimeDeps): HeldConfigLock | Refusal {
    let base: string;
    try { base = deps.fs.realpathSync(root); } catch { return refused(mcpWriteCodes.ioError, "project root cannot be resolved"); }
    const lock = oexLock(deps.path.join(base, CONFIG_FILE), deps);
    if ("refused" in lock) return lock.refused;
    const handle: HeldConfigLock = Object.freeze({ base, release: (): void => { if (heldLocks.delete(handle)) lock.release(); } });
    heldLocks.add(handle);
    return handle;
}

/** True only for a lock `holdConfigLock` made and that is not yet released. */
export const isHeldConfigLock = (lock: unknown): lock is HeldConfigLock => typeof lock === "object" && lock !== null && heldLocks.has(lock as HeldConfigLock);

/** `writeMcpSection` under a lock the caller already holds; the lock stays held. */
export function writeMcpSectionHeld(lock: HeldConfigLock, mcp: McpIntegration, deps: RuntimeDeps): McpWriteResult {
    if (!isHeldConfigLock(lock)) return refused(mcpWriteCodes.lockNotHeld, "the config lock is not held");
    return writeMcpUnderLock(lock.base, mcp, deps, false);
}

function writeMcpUnderLock(base: string, mcp: McpIntegration, deps: RuntimeDeps, dryRun: boolean): McpWriteResult {
    const { fs, path } = deps;
    const target = path.join(base, CONFIG_FILE);
    let temp: string | null = null;
    let created: StatLike | null = null;
    let written: StatLike | null = null;
    try {
        const rootStat = fs.lstatSync(base);
        let before: StatLike | null;
        try { before = lstatOrNull(target, deps); } catch { return refused(mcpWriteCodes.ioError, "config cannot be inspected"); }
        let source = "";
        let current: McpIntegration | undefined;
        let sourceModel: ConfigModel | undefined;
        if (before === null) return refused(mcpWriteCodes.configMissing, "ai-workflow.toon does not exist; create it with node ai-framework/scripts/config-migrate.mts --apply");
        {
            const location = inspectPath(base, deps);
            if ("status" in location) return location;
            const read = readBoundedFile(location, deps);
            if ("status" in read) return read;
            source = read.text;
            const loaded = validateText(source);
            if ("status" in loaded || loaded.problems.length) return refused(mcpWriteCodes.sourceInvalid, "ai-workflow.toon must load without problems before its MCP section is written");
            sourceModel = loaded.model;
            current = loaded.model.integrations.mcp;
            before = location.stat;
        }
        const patched = patchMcpBlock(source, mcp, current);
        if ("status" in patched) return patched;
        if (new TextEncoder().encode(patched.text).length > MAX_CONFIG_BYTES) return refused(mcpWriteCodes.oversize, `config would exceed ${MAX_CONFIG_BYTES} bytes`);
        const candidate = validateText(patched.text);
        const wanted = validateMcp({ servers: mcp.servers } as Record<string, unknown>, []);
        if ("status" in candidate || candidate.problems.length || stableJson(candidate.model.integrations.mcp) !== stableJson(wanted)
            || (sourceModel !== undefined && stableJson(withoutMcp(candidate.model)) !== stableJson(withoutMcp(sourceModel)))) {
            return refused(mcpWriteCodes.candidateInvalid, "the edited config does not load to the intended MCP section");
        }
        if (patched.text === source) return { status: "unchanged", text: patched.text };
        if (dryRun) return { status: "written", text: patched.text };
        temp = path.join(base, `.${CONFIG_FILE}.${deps.crypto.randomUUID().replace(/-/g, "")}.tmp`);
        const handle = fs.openSync(temp, "wx", 0o600);
        try {
            // Identity first: a write that fails half way still leaves a temp file this run can prove it created and remove.
            try { created = fs.fstatSync(handle); } catch (error) {
                // No identity to prove: only the empty, single-link file `wx` just made is removed.
                const now = lstatOrNull(temp, deps);
                if (now !== null && now.isFile() && now.nlink === 1 && now.size === 0) fs.unlinkSync(temp);
                throw error;
            }
            fs.fchmodSync(handle, before.mode & 0o777);
            fs.writeFileSync(handle, patched.text);
            written = fs.fstatSync(handle);
            fs.fsyncSync(handle);
        } finally { fs.closeSync(handle); }
        const recheck = (): boolean => {
            const rootNow = lstatOrNull(base, deps);
            const tempNow = lstatOrNull(temp as string, deps);
            return rootNow !== null && rootNow.isDirectory() && rootNow.dev === rootStat.dev && rootNow.ino === rootStat.ino
                && tempNow !== null && tempNow.isFile() && isSameVersion(tempNow, written as StatLike);
        };
        if (!recheck()) return refused(mcpWriteCodes.changed, "the project or the temporary file changed during the write");
        const after = lstatOrNull(target, deps);
        // The mode is compared too: the temp copied it, so a chmod during the write would otherwise be undone.
        if (after === null || after.isSymbolicLink() || !after.isFile() || !isSameVersion(before, after) || after.mode !== before.mode) {
            return refused(mcpWriteCodes.changed, "ai-workflow.toon changed during the write");
        }
        fs.renameSync(temp, target);
        temp = null;
        return { status: "written", text: patched.text };
    } catch (error) {
        return refused(mcpWriteCodes.ioError, `config write failed: ${String(errorCode(error) ?? "error")}`);
    } finally {
        if (temp !== null && created !== null) {
            try {
                const now = lstatOrNull(temp, deps);
                // Ours only while it is the file this run created and, once written, still holds exactly what was written.
                const ours = now !== null && now.isFile() && now.dev === created.dev && now.ino === created.ino
                    && (written === null || isSameVersion(now, written));
                if (ours) fs.unlinkSync(temp);
            } catch { /* best effort; the outcome is already decided */ }
        }
    }
}
