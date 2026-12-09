/**
 * Read-only client for the official MCP registry and its strict projection (pitch 09b, B1 S2).
 * Every URL is built from one fixed origin and percent-encoded parts; every response is parsed into an
 * allow-listed projection, field by field against a grammar, and the raw document is never returned.
 * A value that fails its grammar drops that field, need or form (with a reason); only a bad name drops the record.
 */
import type { HttpsGetCode, RuntimeDeps } from "./runtime/types.mts";

export const REGISTRY_ORIGIN = "https://registry.modelcontextprotocol.io";
export const REGISTRY_PREFIX = "/v0.1";
export const REGISTRY_TIMEOUT_MS = 10_000;
export const REGISTRY_MAX_BYTES = 1024 * 1024;
export const SEARCH_PAGE_LIMIT = 30;
export const SEARCH_MAX_PAGES = 3;
const OFFICIAL_META = "io.modelcontextprotocol.registry/official";
const MAX_PACKAGES = 16;
const MAX_REMOTES = 16;
const MAX_ENV = 64;
const MAX_HEADERS = 32;
const MAX_ARGUMENTS = 64;
const MAX_TEXT = 100;

/** Registry names: reverse-DNS namespace, one slash (3–200, checked separately). */
export const REGISTRY_NAME = /^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/;
/** An exact version: numeric core, optional PEP 440 pre/post/dev, semver pre-release and build. No ranges, no `latest`. */
export const EXACT_VERSION = /^\d{1,9}(?:\.\d{1,9}){1,3}(?:(?:a|b|rc)\d{1,9})?(?:\.post\d{1,9})?(?:\.dev\d{1,9})?(?:-[0-9A-Za-z]{1,32}(?:\.[0-9A-Za-z]{1,32}){0,4})?(?:\+[0-9A-Za-z]{1,32}(?:\.[0-9A-Za-z]{1,32}){0,4})?$/;
/** npm versions: strict semver `MAJOR.MINOR.PATCH`, no leading zeros, optional `-pre` and `+build`; `1.2` or `1.2.3.4` would resolve a range or a dist-tag. */
const SEMVER_ID = "(?:0|[1-9][0-9]{0,8}|[0-9]{0,31}[A-Za-z-][0-9A-Za-z-]{0,31})";
export const NPM_VERSION = new RegExp(`^(?:0|[1-9][0-9]{0,8})\\.(?:0|[1-9][0-9]{0,8})\\.(?:0|[1-9][0-9]{0,8})(?:-${SEMVER_ID}(?:\\.${SEMVER_ID}){0,4})?(?:\\+[0-9A-Za-z-]{1,32}(?:\\.[0-9A-Za-z-]{1,32}){0,4})?$`);
/** npm package names, scoped allowed (lowercase, no leading dot or underscore). */
export const NPM_NAME = /^(?:@[a-z0-9][a-z0-9._-]{0,100}\/)?[a-z0-9][a-z0-9._-]{0,100}$/;
/** PyPI project names (PEP 508 name form). */
export const PYPI_NAME = /^[A-Za-z0-9](?:[A-Za-z0-9._-]{0,98}[A-Za-z0-9])?$/;
/** Shown-only identifiers (oci, nuget, cargo, mcpb): printable, no spaces, quotes, semicolons or shell metacharacters. */
const DISPLAY_ID = /^[A-Za-z0-9][A-Za-z0-9@._/:+~=-]{0,199}$/;
export const ENV_NAME = /^[A-Z_][A-Z0-9_]{0,63}$/;
/**
 * Variables a server must never set or receive by reference: they redirect the package manager, the runtime, the
 * loader, TLS trust or the proxy, or name the user's home. Compared without regard to case.
 */
const DENIED_ENV_PREFIXES = ["NPM_CONFIG_", "UV_", "PIP_", "LD_", "DYLD_", "SSL_CERT_"];
const DENIED_ENV_NAMES = new Set([
  "NODE_OPTIONS", "NODE_PATH", "PATH", "PYTHONPATH", "PYTHONSTARTUP", "PYTHONHOME", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "NO_PROXY",
  "NODE_TLS_REJECT_UNAUTHORIZED", "NODE_EXTRA_CA_CERTS", "HOME",
]);
export function isDeniedEnvName(name: string): boolean {
  const upper = name.toUpperCase();
  return DENIED_ENV_NAMES.has(upper) || DENIED_ENV_PREFIXES.some((prefix) => upper.startsWith(prefix));
}
/** Header names: a conservative subset of the RFC 9110 token (letters, digits, hyphen). */
export const HEADER_NAME = /^[A-Za-z0-9][A-Za-z0-9-]{0,63}$/;
/** The one header value shape recognized as a bearer token: `Bearer {variable}`, nothing before or after. */
const BEARER_TEMPLATE = /^Bearer \{[A-Za-z0-9_.-]{1,64}\}$/;
/** A non-secret default printed or written as a value: no spaces, quotes, braces or shell metacharacters. */
const SAFE_DEFAULT = /^[A-Za-z0-9._:/@+=,-]{0,128}$/;
const MAX_URL = 2048;
/** C0/C1 controls, soft hyphen, ALM, zero-width, line/paragraph separators, bidi embeddings, overrides and isolates, BOM. */
const CONTROL_CLASS = "[\\u0000-\\u001f\\u007f-\\u009f\\u00ad\\u061c\\u200b-\\u200f\\u2028-\\u202e\\u2060-\\u2064\\u2066-\\u2069\\ufeff]";
const CONTROL_ALL = new RegExp(CONTROL_CLASS, "g");
const CONTROL = new RegExp(CONTROL_CLASS);

export type RegistryCode = HttpsGetCode | "not-found" | "registry-status" | "registry-invalid";
export type RegistryResult<T> = { ok: true; value: T } | { ok: false; code: RegistryCode };
export type PackageKind = "npm" | "pypi" | "oci" | "nuget" | "cargo" | "mcpb" | "unknown";
export type FormReason =
  | "kind-unsupported" | "transport-unsupported" | "arguments-unsupported" | "identifier-invalid"
  | "version-invalid" | "need-invalid" | "url-invalid" | "url-not-https" | "url-template" | "url-credentials";
export interface EnvNeed { name: string; required: boolean; secret: boolean; default: string | null }
/** `bearer`: an `Authorization` header whose registry value is exactly `Bearer {<variable>}` (the value itself is never kept). */
export interface HeaderNeed { name: string; required: boolean; secret: boolean; bearer: boolean }
export interface PackageForm {
  kind: PackageKind; identifier: string | null; version: string | null; transport: "stdio" | "http" | "sse" | null;
  installable: boolean; reason: FormReason | null; env: EnvNeed[]; dropped: number;
}
export interface RemoteForm {
  kind: "remote"; transport: "http" | "sse" | null; url: string | null;
  installable: boolean; reason: FormReason | null; headers: HeaderNeed[]; dropped: number;
}
export type ServerForm = PackageForm | RemoteForm;
export type ServerStatus = "active" | "deprecated" | "unknown";
export interface RegistryEntry {
  name: string; version: string | null; title: string | null; description: string | null;
  status: ServerStatus; isLatest: boolean; forms: ServerForm[];
}

type Doc = Record<string, unknown>;
const isDoc = (value: unknown): value is Doc => typeof value === "object" && value !== null && !Array.isArray(value);
/** Own properties only, so `constructor`, `__proto__` or any inherited key never answers a lookup. */
const own = (doc: Doc, key: string): unknown => (Object.hasOwn(doc, key) ? doc[key] : undefined);
const ownDoc = (doc: Doc, key: string): Doc | undefined => { const value = own(doc, key); return isDoc(value) ? value : undefined; };
const list = (doc: Doc, key: string, cap: number): unknown[] => { const value = own(doc, key); return Array.isArray(value) ? value.slice(0, cap) : []; };
const str = (doc: Doc, key: string, max: number): string | undefined => {
  const value = own(doc, key);
  return typeof value === "string" && value.length <= max ? value : undefined;
};

/** Display text: bounded before any regex, controls and bidi removed, lone surrogates dropped, capped by code point. */
export function cleanText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const chars = Array.from(value.slice(0, 4096).replace(CONTROL_ALL, " ")).filter((char) => {
    const point = char.codePointAt(0) ?? 0;
    return point < 0xd800 || point > 0xdfff;
  });
  const text = chars.join("").replace(/\s+/g, " ").trim();
  return text ? Array.from(text).slice(0, MAX_TEXT).join("") : null;
}

export const isRegistryName = (value: unknown): value is string =>
  typeof value === "string" && value.length >= 3 && value.length <= 200 && REGISTRY_NAME.test(value);
export const isExactVersion = (value: unknown): value is string =>
  typeof value === "string" && value.length <= 100 && EXACT_VERSION.test(value);

function envNeeds(raw: unknown[]): { needs: EnvNeed[]; dropped: number; requiredInvalid: boolean } {
  const needs: EnvNeed[] = [];
  let dropped = 0;
  let requiredInvalid = false;
  for (const item of raw) {
    const name = isDoc(item) ? str(item, "name", 64) : undefined;
    // A denied name is treated like an invalid one: required makes the form not installable, optional is dropped.
    if (!isDoc(item) || name === undefined || !ENV_NAME.test(name) || isDeniedEnvName(name)) {
      dropped++;
      if (isDoc(item) && own(item, "isRequired") === true) requiredInvalid = true;
      continue;
    }
    const secret = own(item, "isSecret") === true;
    const fallback = str(item, "default", 128);
    needs.push({ name, required: own(item, "isRequired") === true, secret, default: !secret && fallback !== undefined && SAFE_DEFAULT.test(fallback) ? fallback : null });
  }
  return { needs, dropped, requiredInvalid };
}

function headerNeeds(raw: unknown[]): { needs: HeaderNeed[]; dropped: number; requiredInvalid: boolean } {
  const needs: HeaderNeed[] = [];
  let dropped = 0;
  let requiredInvalid = false;
  for (const item of raw) {
    const name = isDoc(item) ? str(item, "name", 64) : undefined;
    if (!isDoc(item) || name === undefined || !HEADER_NAME.test(name)) {
      dropped++;
      if (isDoc(item) && own(item, "isRequired") === true) requiredInvalid = true;
      continue;
    }
    const value = str(item, "value", 100);
    const bearer = name.toLowerCase() === "authorization" && value !== undefined && BEARER_TEMPLATE.test(value);
    needs.push({ name, required: own(item, "isRequired") === true, secret: own(item, "isSecret") === true, bearer });
  }
  return { needs, dropped, requiredInvalid };
}

/** B1 writes no arguments: a required or positional argument, a `{variable}` or an unbounded list makes the form not installable. */
function argumentsBlock(pkg: Doc): boolean {
  for (const key of ["packageArguments", "runtimeArguments"]) {
    const value = own(pkg, key);
    if (value === undefined) continue;
    if (!Array.isArray(value) || value.length > MAX_ARGUMENTS) return true;
    for (const arg of value) {
      if (!isDoc(arg) || own(arg, "isRequired") === true || own(arg, "type") === "positional") return true;
      for (const field of ["value", "default", "valueHint", "name"]) {
        const text = own(arg, field);
        if (typeof text === "string" && /[{}]/.test(text.slice(0, 4096))) return true;
      }
    }
  }
  return false;
}

const PACKAGE_KINDS: readonly PackageKind[] = ["npm", "pypi", "oci", "nuget", "cargo", "mcpb"];
const TRANSPORT_MAP: Record<string, "stdio" | "http" | "sse"> = { stdio: "stdio", "streamable-http": "http", sse: "sse" };
const transportOf = (value: unknown): "stdio" | "http" | "sse" | null =>
  typeof value === "string" && Object.hasOwn(TRANSPORT_MAP, value) ? TRANSPORT_MAP[value] : null;

export function projectPackage(raw: unknown): PackageForm {
  const pkg = isDoc(raw) ? raw : {};
  const type = own(pkg, "registryType");
  const kind: PackageKind = typeof type === "string" && (PACKAGE_KINDS as readonly string[]).includes(type) ? (type as PackageKind) : "unknown";
  const rawId = str(pkg, "identifier", 214);
  const grammar = kind === "npm" ? NPM_NAME : kind === "pypi" ? PYPI_NAME : DISPLAY_ID;
  const identifier = kind !== "unknown" && rawId !== undefined && grammar.test(rawId) ? rawId : null;
  const rawVersion = own(pkg, "version");
  const version = isExactVersion(rawVersion) && (kind !== "npm" || NPM_VERSION.test(rawVersion)) ? rawVersion : null;
  const transportDoc = ownDoc(pkg, "transport");
  const transport = transportDoc ? transportOf(own(transportDoc, "type")) : null;
  const env = envNeeds(list(pkg, "environmentVariables", MAX_ENV));
  const form: PackageForm = { kind, identifier, version, transport, installable: false, reason: null, env: env.needs, dropped: env.dropped };
  if (kind === "unknown") form.reason = "kind-unsupported";
  else if (identifier === null) form.reason = "identifier-invalid";
  else if (version === null) form.reason = "version-invalid";
  else if (kind !== "npm" && kind !== "pypi") form.reason = "kind-unsupported";
  else if (transport !== "stdio") form.reason = "transport-unsupported";
  else if (argumentsBlock(pkg)) form.reason = "arguments-unsupported";
  else if (env.requiredInvalid) form.reason = "need-invalid";
  else form.installable = true;
  return form;
}

/** Only an `https:` URL without credentials, templates, controls or whitespace is kept; it is re-emitted from the parsed URL. */
function remoteUrl(value: unknown): { url: string | null; reason: FormReason | null } {
  if (typeof value !== "string" || value.length > MAX_URL || /[\s\u0000-\u001f\u007f-\u009f]/.test(value)) return { url: null, reason: "url-invalid" };
  if (/[{}]/.test(value)) return { url: null, reason: "url-template" };
  let parsed: URL;
  try { parsed = new URL(value); } catch { return { url: null, reason: "url-invalid" }; }
  if (parsed.protocol !== "https:") return { url: null, reason: "url-not-https" };
  if (parsed.username !== "" || parsed.password !== "") return { url: null, reason: "url-credentials" };
  const href = parsed.href;
  return href.length <= MAX_URL && !CONTROL.test(href) ? { url: href, reason: null } : { url: null, reason: "url-invalid" };
}

export function projectRemote(raw: unknown): RemoteForm {
  const remote = isDoc(raw) ? raw : {};
  const transport = transportOf(own(remote, "type"));
  const headers = headerNeeds(list(remote, "headers", MAX_HEADERS));
  const { url, reason } = remoteUrl(own(remote, "url"));
  const form: RemoteForm = { kind: "remote", transport: transport === "stdio" ? null : transport, url, installable: false, reason: null, headers: headers.needs, dropped: headers.dropped };
  if (form.transport === null) form.reason = "transport-unsupported";
  else if (reason !== null) form.reason = reason;
  else if (headers.requiredInvalid) form.reason = "need-invalid";
  else form.installable = true;
  return form;
}

/** `{ server, _meta }` → the projection, or null when the name fails its grammar or the version is deleted. */
export function projectServer(raw: unknown): RegistryEntry | null {
  if (!isDoc(raw)) return null;
  const server = ownDoc(raw, "server");
  if (!server) return null;
  const name = own(server, "name");
  if (!isRegistryName(name)) return null;
  const meta = ownDoc(raw, "_meta");
  const official = meta ? ownDoc(meta, OFFICIAL_META) : undefined;
  const rawStatus = official ? own(official, "status") : undefined;
  if (rawStatus === "deleted") return null;
  const version = own(server, "version");
  return {
    name,
    version: isExactVersion(version) ? version : null,
    title: cleanText(own(server, "title")),
    description: cleanText(own(server, "description")),
    status: rawStatus === "active" || rawStatus === "deprecated" ? rawStatus : "unknown",
    isLatest: official !== undefined && own(official, "isLatest") === true,
    forms: [...list(server, "packages", MAX_PACKAGES).map(projectPackage), ...list(server, "remotes", MAX_REMOTES).map(projectRemote)],
  };
}

async function fetchJson(url: string, deps: RuntimeDeps): Promise<RegistryResult<Doc>> {
  const response = await deps.net.httpsGet({ url, timeoutMs: REGISTRY_TIMEOUT_MS, maxBytes: REGISTRY_MAX_BYTES });
  if (!response.ok) return { ok: false, code: response.code };
  if (response.status === 404) return { ok: false, code: "not-found" };
  if (response.status !== 200) return { ok: false, code: "registry-status" };
  let value: unknown;
  try { value = JSON.parse(response.text); } catch { return { ok: false, code: "registry-invalid" }; }
  return isDoc(value) ? { ok: true, value } : { ok: false, code: "registry-invalid" };
}

/** A search query the registry accepts: 3–100 characters after trimming, no control characters. */
export function searchQuery(raw: string): string | null {
  const query = raw.trim();
  return query.length >= 3 && query.length <= 100 && !CONTROL.test(query) ? query : null;
}

/** Name substring search over the latest versions: at most 3 pages of 30, deleted and invalid records left out. */
export async function searchServers(query: string, deps: RuntimeDeps): Promise<RegistryResult<{ servers: RegistryEntry[]; more: boolean }>> {
  const search = searchQuery(query);
  if (search === null) return { ok: false, code: "invalid-url" };
  const servers = new Map<string, RegistryEntry>();
  let cursor: string | null = null;
  for (let page = 0; page < SEARCH_MAX_PAGES; page++) {
    const next = cursor === null ? "" : `&cursor=${encodeURIComponent(cursor)}`;
    const url = `${REGISTRY_ORIGIN}${REGISTRY_PREFIX}/servers?search=${encodeURIComponent(search)}&limit=${SEARCH_PAGE_LIMIT}&version=latest${next}`;
    const result = await fetchJson(url, deps);
    if (!result.ok) return result;
    const rows = own(result.value, "servers");
    if (!Array.isArray(rows)) return { ok: false, code: "registry-invalid" };
    for (const row of rows.slice(0, 100)) {
      const entry = projectServer(row);
      if (entry && !servers.has(entry.name)) servers.set(entry.name, entry);
    }
    const metadata = ownDoc(result.value, "metadata");
    const nextCursor = metadata ? str(metadata, "nextCursor", 512) : undefined;
    cursor = nextCursor && !CONTROL.test(nextCursor) ? nextCursor : null;
    if (cursor === null) break;
  }
  return { ok: true, value: { servers: [...servers.values()], more: cursor !== null } };
}

/** One version (`latest` or an exact version) of one server. A deleted version, or a record for another name, is `not-found`/`registry-invalid`. */
export async function getServer(name: string, version: string, deps: RuntimeDeps): Promise<RegistryResult<RegistryEntry>> {
  if (!isRegistryName(name) || (version !== "latest" && !isExactVersion(version))) return { ok: false, code: "invalid-url" };
  const url = `${REGISTRY_ORIGIN}${REGISTRY_PREFIX}/servers/${encodeURIComponent(name)}/versions/${encodeURIComponent(version)}`;
  const result = await fetchJson(url, deps);
  if (!result.ok) return result;
  const status = ownDoc(result.value, "_meta");
  const official = status ? ownDoc(status, OFFICIAL_META) : undefined;
  if (official && own(official, "status") === "deleted") return { ok: false, code: "not-found" };
  const entry = projectServer(result.value);
  // An exact request must get exactly that version back, never a substitute.
  return entry && entry.name === name && (version === "latest" || entry.version === version) ? { ok: true, value: entry } : { ok: false, code: "registry-invalid" };
}

/** One-line description of a form, from projected fields only. */
export function describeForm(form: ServerForm): string {
  const head = form.kind === "remote"
    ? `remote ${form.transport ?? "unknown-transport"} ${form.url ?? "(url withheld)"}`
    : `${form.kind} ${form.identifier ?? "(identifier withheld)"} ${form.version ?? "(no exact version)"}${form.transport ? ` (${form.transport})` : ""}`;
  return `${head}   ${form.installable ? "installable" : `not installable (${form.reason})`}`;
}

export function renderInspect(entry: RegistryEntry): string {
  const status = entry.status === "unknown" ? "status-unknown" : entry.status;
  const lines = [`${entry.name} ${entry.version ?? "(no exact version)"}  ${status}${entry.isLatest ? "  latest" : ""}`];
  if (entry.title) lines.push(`  title:  ${entry.title}`);
  if (entry.description) lines.push(`  about:  ${entry.description}`);
  if (!entry.forms.length) lines.push("  forms:  none");
  entry.forms.forEach((form, index) => {
    lines.push(`  ${index === 0 ? "forms: " : "       "} ${describeForm(form)}`);
    const needs = form.kind === "remote"
      ? form.headers.map((need) => `header ${need.name} (${need.secret ? "secret" : "not secret"}, ${need.required ? "required" : "optional"})`)
      : form.env.map((need) => `${need.name} (${need.secret ? "secret" : "not secret"}, ${need.required ? "required" : "optional"}${need.default !== null ? `, default ${need.default}` : ""})`);
    for (const need of needs) lines.push(`          needs: ${need}`);
    if (form.dropped) lines.push(`          needs: ${form.dropped} not shown (invalid name)`);
  });
  return `${lines.join("\n")}\n`;
}

export function renderFind(servers: RegistryEntry[], more: boolean): string {
  if (!servers.length) return "No registry servers found.\n";
  const lines = servers.map((entry) => {
    const kinds = [...new Set(entry.forms.filter((form) => form.installable).map((form) => form.kind))];
    const flag = entry.status === "active" ? "" : `  [${entry.status}]`;
    return `${entry.name} ${entry.version ?? "-"}${flag}  ${entry.title ?? ""}  installable: ${kinds.length ? kinds.join(",") : "none"}`;
  });
  if (more) lines.push(`(more results: first ${SEARCH_MAX_PAGES} pages shown; narrow the query)`);
  return `${lines.join("\n")}\n`;
}
