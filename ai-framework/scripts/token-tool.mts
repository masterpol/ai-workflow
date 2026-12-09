#!/usr/bin/env node
import { runDirect } from "./runtime/cli.mts";
/**
 * Pinned ccusage install and offline verification (pitch 12, track A, S1).
 *
 *   node ai-framework/scripts/token-tool.mts install   download the pinned tarballs, check them, unpack, write a receipt
 *   node ai-framework/scripts/token-tool.mts verify    offline: re-hash every unpacked file against the receipt
 *
 * The pin is `ai-framework/integrations/ccusage.pin.json` (exact version, tarball URLs, sha512 integrity per package). Install
 * never spawns a process (no npm, no lifecycle scripts): it fetches two tarballs, checks the pinned integrity before
 * writing anything, reads the archive with a small linear tar reader that refuses everything except regular files and
 * folders under `package/`, and renames a finished temp folder into `.project/tools/ccusage/<version>/` (git-ignored).
 * `verify` and `readVerifiedReceipt` never execute the binary. Later scopes (run, report) take the binary path only from
 * `readVerifiedReceipt`, which re-hashes first.
 * Background: patterns/a-pinned-package-is-only-pinned-if-its-environment-cannot-redirect-it, rules/security.md section 9.
 */

import type { RuntimeDeps } from "./runtime/types.mts";

export const PIN_PATH = "ai-framework/integrations/ccusage.pin.json";
export const TOOL_DIR = ".project/tools/ccusage";
export const REGISTRY = "https://registry.npmjs.org";
export const MAX_TARBALL_BYTES = 32 * 1024 * 1024;
export const MAX_UNPACKED_BYTES = 256 * 1024 * 1024;
export const MAX_ENTRIES = 4096;
const MAX_PATH_BYTES = 512;
const MAX_RECEIPT_BYTES = 4 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 120_000;
const EXACT_SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const INTEGRITY = /^sha512-[A-Za-z0-9+/]{86}==$/;
const PLATFORM_KEY = /^(darwin|linux|win32)-(x64|arm64)$/;
const HEX64 = /^[0-9a-f]{64}$/;

/** Fixed, path-free failure texts. Nothing from the network, the archive or the file system is copied into them. */
export const MESSAGES = {
  "pin-invalid": "token-tool: the ccusage pin file is missing or not valid",
  "pin-version": "token-tool: the pinned ccusage version must be an exact X.Y.Z release",
  "unsupported-platform": "token-tool: no pinned ccusage build exists for this platform; nothing was installed",
  "download-failed": "token-tool: a pinned package could not be downloaded; nothing was written",
  "too-large": "token-tool: a downloaded package is larger than the allowed size; nothing was written",
  "integrity": "token-tool: a downloaded package does not match its pinned sha512 integrity; nothing was written",
  "archive-invalid": "token-tool: a downloaded package is not a valid archive; nothing was written",
  "archive-unsafe": "token-tool: a downloaded package holds an entry that is not a plain file or folder under package/; nothing was written",
  "package-mismatch": "token-tool: a downloaded package does not name the pinned package and exact version; nothing was written",
  "binary-ambiguous": "token-tool: the platform package must hold exactly one native binary; nothing was written",
  "unsafe-destination": "token-tool: the tools folder is a link or not a folder; nothing was written",
  "write-failed": "token-tool: the install could not be written",
  "not-installed": "token-tool: ccusage is not installed; run: node ai-framework/scripts/token-tool.mts install",
  "receipt-invalid": "token-tool: the install receipt is missing fields or not valid; reinstall",
  "version-differs": "token-tool: the installed ccusage version differs from the pin; reinstall",
  "platform-differs": "token-tool: the installed ccusage was unpacked for another platform; reinstall",
  "hash-mismatch": "token-tool: an installed ccusage file changed since install; reinstall",
  usage: "usage: node ai-framework/scripts/token-tool.mts <install|verify>",
} as const;
export type FailureCode = Exclude<keyof typeof MESSAGES, "usage">;

export class TokenToolError extends Error {
  readonly code: FailureCode;
  constructor(code: FailureCode) {
    super(MESSAGES[code]);
    this.code = code;
  }
}

export interface PackagePin { package: string; tarball: string; integrity: string }
export interface Pin {
  schema: 1;
  name: "ccusage";
  version: string;
  registry: string;
  main: PackagePin;
  platforms: Record<string, PackagePin>;
}

export interface ReceiptFile { path: string; sha256: string }
export interface Receipt {
  schema: 1;
  name: "ccusage";
  version: string;
  platform: string;
  /** Relative to the version folder, for example `platform/ccusage`. */
  binary: string;
  installedAt: string;
  integrity: { main: string; platform: string };
  files: ReceiptFile[];
}

/** Injectable edges. Tests pass a fake fetch, a pin and a platform; the CLI uses the defaults. */
export interface TokenToolIo {
  /** Returns the body bytes, or rejects. Must refuse redirects and bodies over `maxBytes`. */
  fetchBytes?: (url: string, maxBytes: number) => Promise<Uint8Array>;
  pin?: unknown;
  platformKey?: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

// ---------------------------------------------------------------------------------------------------------------- pin

function tarballFor(pkg: string, version: string): string {
  const base = pkg.startsWith("@") ? pkg.slice(pkg.indexOf("/") + 1) : pkg;
  return `${REGISTRY}/${pkg}/-/${base}-${version}.tgz`;
}

function parsePackagePin(value: unknown, expectedPackage: string, version: string): PackagePin {
  if (!isRecord(value)) throw new TokenToolError("pin-invalid");
  const { package: pkg, tarball, integrity } = value;
  if (pkg !== expectedPackage || typeof tarball !== "string" || tarball !== tarballFor(expectedPackage, version)) throw new TokenToolError("pin-invalid");
  if (typeof integrity !== "string" || !INTEGRITY.test(integrity)) throw new TokenToolError("pin-invalid");
  return { package: pkg, tarball, integrity };
}

/** Exact semver only (a range or dist-tag would let the registry choose), https on the npm registry only, no extra keys trusted. */
export function parsePin(value: unknown): Pin {
  if (!isRecord(value) || value.schema !== 1 || value.name !== "ccusage") throw new TokenToolError("pin-invalid");
  const { version } = value;
  if (typeof version !== "string" || !EXACT_SEMVER.test(version)) throw new TokenToolError("pin-version");
  if (value.registry !== REGISTRY) throw new TokenToolError("pin-invalid");
  const main = parsePackagePin(value.main, "ccusage", version);
  if (!isRecord(value.platforms)) throw new TokenToolError("pin-invalid");
  const platforms: Record<string, PackagePin> = {};
  for (const [key, entry] of Object.entries(value.platforms)) {
    if (!PLATFORM_KEY.test(key)) throw new TokenToolError("pin-invalid");
    platforms[key] = parsePackagePin(entry, `@ccusage/ccusage-${key}`, version);
  }
  return { schema: 1, name: "ccusage", version, registry: REGISTRY, main, platforms };
}

let bundledPin: unknown;
/** The bundle's own pin, resolved from this script's folder (never from the analyzed project). */
function loadBundledPin(deps: RuntimeDeps): unknown {
  if (bundledPin !== undefined) return bundledPin;
  const url = new URL("../integrations/ccusage.pin.json", import.meta.url);
  const file = decodeURIComponent(url.pathname).replace(/^\/([A-Za-z]:)/, "$1");
  try { bundledPin = JSON.parse(deps.fs.readFileSync(file)); }
  catch { throw new TokenToolError("pin-invalid"); }
  return bundledPin;
}

export function hostPlatformKey(deps: RuntimeDeps): string {
  return `${deps.proc.platform}-${process.arch}`;
}

// ---------------------------------------------------------------------------------------------------------- integrity

/** `sha512-<base64>`, the form npm records in `dist.integrity`. */
export async function sriSha512(bytes: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-512", bytes as Uint8Array<ArrayBuffer>);
  return `sha512-${Buffer.from(digest).toString("base64")}`;
}

/** Gunzips with a hard output cap, so a small bomb cannot exhaust memory. */
export async function gunzip(bytes: Uint8Array, maxBytes: number = MAX_UNPACKED_BYTES): Promise<Uint8Array> {
  const reader = new Blob([bytes as Uint8Array<ArrayBuffer>]).stream().pipeThrough(new DecompressionStream("gzip")).getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.length;
      if (total > maxBytes) { await reader.cancel(); throw new TokenToolError("too-large"); }
      chunks.push(value);
    }
  } catch (error) {
    if (error instanceof TokenToolError) throw error;
    throw new TokenToolError("archive-invalid");
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { out.set(chunk, offset); offset += chunk.length; }
  return out;
}

// ------------------------------------------------------------------------------------------------------------- tar

export interface TarFile { path: string; data: Uint8Array }

const decoder = new TextDecoder("utf-8", { fatal: true });

function cString(bytes: Uint8Array): string {
  const end = bytes.indexOf(0);
  try { return decoder.decode(end < 0 ? bytes : bytes.subarray(0, end)); }
  catch { throw new TokenToolError("archive-invalid"); }
}

function octal(bytes: Uint8Array): number {
  if (bytes[0] & 0x80) throw new TokenToolError("archive-invalid"); // base-256 sizes are not used by npm packages
  const text = cString(bytes).trim();
  if (!/^[0-7]+$/.test(text)) throw new TokenToolError("archive-invalid");
  return parseInt(text, 8);
}

/** Pax extended header records: `<length> <key>=<value>\n`, linear; only `path` and `size` are used. */
function parsePax(data: Uint8Array): { path?: string; size?: number } {
  const out: { path?: string; size?: number } = {};
  let offset = 0;
  while (offset < data.length) {
    let space = offset;
    while (space < data.length && data[space] !== 0x20) space++;
    const length = Number(decoder.decode(data.subarray(offset, space)));
    if (!Number.isInteger(length) || length < 4 || offset + length > data.length || data[offset + length - 1] !== 0x0a) throw new TokenToolError("archive-invalid");
    let record: string;
    try { record = decoder.decode(data.subarray(space + 1, offset + length - 1)); }
    catch { throw new TokenToolError("archive-invalid"); }
    const eq = record.indexOf("=");
    if (eq < 0) throw new TokenToolError("archive-invalid");
    const key = record.slice(0, eq), value = record.slice(eq + 1);
    if (key === "path") out.path = value;
    else if (key === "size") {
      if (!/^\d{1,15}$/.test(value)) throw new TokenToolError("archive-invalid");
      out.size = Number(value);
    }
    offset += length;
  }
  return out;
}

/** An entry path must stay a plain relative path under `package/`. Returns the path below `package/` ("" for the folder itself). */
function packageRelative(name: string): string {
  if (!name || new TextEncoder().encode(name).length > MAX_PATH_BYTES || /[\x00-\x1f\x7f\\]/.test(name) || name.startsWith("/") || /^[A-Za-z]:/.test(name)) throw new TokenToolError("archive-unsafe");
  const parts = name.replace(/\/+$/, "").split("/");
  if (parts.some((part) => !part || part === "." || part === "..")) throw new TokenToolError("archive-unsafe");
  if (parts[0] !== "package") throw new TokenToolError("archive-unsafe");
  return parts.slice(1).join("/");
}

/**
 * Reads a ustar archive (with pax and GNU long-name headers) into regular files below `package/`. Refuses `..`, absolute paths,
 * links, devices, FIFOs, case-insensitive duplicates and anything over the caps. Linear in the input.
 */
export function readTar(archive: Uint8Array): TarFile[] {
  const files: TarFile[] = [];
  const seen = new Set<string>();
  let pending: { path?: string; size?: number } = {};
  let total = 0;
  let offset = 0;
  while (offset + 512 <= archive.length) {
    const header = archive.subarray(offset, offset + 512);
    if (header.every((byte) => byte === 0)) break;
    let sum = 0;
    for (let i = 0; i < 512; i++) sum += i >= 148 && i < 156 ? 0x20 : header[i];
    if (octal(header.subarray(148, 156)) !== sum) throw new TokenToolError("archive-invalid");
    const type = String.fromCharCode(header[156] || 0x30);
    const size = pending.size ?? octal(header.subarray(124, 136));
    if (size > MAX_UNPACKED_BYTES || offset + 512 + size > archive.length) throw new TokenToolError("archive-invalid");
    const data = archive.subarray(offset + 512, offset + 512 + size);
    offset += 512 + Math.ceil(size / 512) * 512;
    if (type === "x") { pending = { ...pending, ...parsePax(data) }; continue; }
    if (type === "g") continue;
    if (type === "L") { pending = { ...pending, path: cString(data) }; continue; }
    let name = pending.path;
    if (name === undefined) {
      name = cString(header.subarray(0, 100));
      if (cString(header.subarray(257, 262)) === "ustar") {
        const prefix = cString(header.subarray(345, 500));
        if (prefix) name = `${prefix}/${name}`;
      }
    }
    pending = {};
    if (type !== "0" && type !== "5") throw new TokenToolError("archive-unsafe"); // links, devices, FIFOs, unknown
    const relative = packageRelative(name);
    if (type === "5") {
      if (size !== 0) throw new TokenToolError("archive-invalid");
      continue;
    }
    if (!relative || name.endsWith("/")) throw new TokenToolError("archive-unsafe");
    const folded = relative.toLowerCase();
    if (seen.has(folded)) throw new TokenToolError("archive-unsafe");
    seen.add(folded);
    total += size;
    if (files.length >= MAX_ENTRIES || total > MAX_UNPACKED_BYTES) throw new TokenToolError("too-large");
    files.push({ path: relative, data });
  }
  return files;
}

// ---------------------------------------------------------------------------------------------------------- install

interface Unpacked { files: TarFile[] }

async function fetchAndUnpack(pkg: PackagePin, version: string, io: TokenToolIo): Promise<Unpacked> {
  let bytes: Uint8Array;
  try { bytes = await (io.fetchBytes as NonNullable<TokenToolIo["fetchBytes"]>)(pkg.tarball, MAX_TARBALL_BYTES); }
  catch (error) {
    if (error instanceof TokenToolError) throw error;
    throw new TokenToolError("download-failed");
  }
  if (bytes.length > MAX_TARBALL_BYTES) throw new TokenToolError("too-large");
  if (await sriSha512(bytes) !== pkg.integrity) throw new TokenToolError("integrity");
  const files = readTar(await gunzip(bytes));
  const manifest = files.find((file) => file.path === "package.json");
  let parsed: unknown;
  try { parsed = manifest ? JSON.parse(decoder.decode(manifest.data)) : undefined; }
  catch { throw new TokenToolError("package-mismatch"); }
  if (!isRecord(parsed) || parsed.name !== pkg.package || parsed.version !== version) throw new TokenToolError("package-mismatch");
  return { files };
}

const NOT_BINARY = /^(package\.json|readme(\..*)?|license(\..*)?|licence(\..*)?)$/i;

/** The native binary is the single regular file in the platform package that is not metadata. */
export function findBinary(files: readonly TarFile[]): string {
  const candidates = files.filter((file) => !NOT_BINARY.test(file.path.split("/").pop() as string));
  if (candidates.length !== 1) throw new TokenToolError("binary-ambiguous");
  return candidates[0].path;
}

export interface InstallResult { status: "installed" | "unchanged"; version: string; platform: string; files: number }

function checkDestination(root: string, deps: RuntimeDeps): void {
  const { fs, path } = deps;
  for (const part of [".project", ".project/tools", TOOL_DIR]) {
    const target = path.join(root, part);
    let stat;
    try { stat = fs.lstatSync(target); }
    catch { continue; }
    if (stat.isSymbolicLink() || !stat.isDirectory()) throw new TokenToolError("unsafe-destination");
  }
}

export async function installTool(root: string, deps: RuntimeDeps, io: TokenToolIo = {}): Promise<InstallResult> {
  const { fs, path } = deps;
  const pin = parsePin(io.pin !== undefined ? io.pin : loadBundledPin(deps));
  const platform = io.platformKey ?? hostPlatformKey(deps);
  const platformPin = Object.hasOwn(pin.platforms, platform) ? pin.platforms[platform] : undefined;
  if (!platformPin) throw new TokenToolError("unsupported-platform");
  if (!io.fetchBytes) throw new TokenToolError("download-failed");

  checkDestination(root, deps);
  const target = path.join(root, TOOL_DIR, pin.version);
  const existing = readVerifiedReceipt(root, deps, { pin, platformKey: platform });
  if (existing.ok) return { status: "unchanged", version: pin.version, platform, files: existing.receipt.files.length };

  // Everything is downloaded, checked and parsed in memory before the first byte is written.
  const main = await fetchAndUnpack(pin.main, pin.version, io);
  const native = await fetchAndUnpack(platformPin, pin.version, io);
  const binary = findBinary(native.files);

  const entries: { rel: string; data: Uint8Array; mode: number }[] = [
    ...main.files.map((file) => ({ rel: `main/${file.path}`, data: file.data, mode: 0o644 })),
    ...native.files.map((file) => ({ rel: `platform/${file.path}`, data: file.data, mode: file.path === binary ? 0o755 : 0o644 })),
  ];
  const receipt: Receipt = {
    schema: 1,
    name: "ccusage",
    version: pin.version,
    platform,
    binary: `platform/${binary}`,
    installedAt: new Date(deps.clock.now()).toISOString(),
    integrity: { main: pin.main.integrity, platform: platformPin.integrity },
    files: entries.map((entry) => ({ path: entry.rel, sha256: deps.crypto.sha256Hex(entry.data) })),
  };

  const parent = path.join(root, TOOL_DIR);
  let staging = "";
  let aside = "";
  try {
    fs.mkdirSync(parent, { recursive: true });
    staging = fs.mkdtempSync(path.join(parent, ".staging-"));
    for (const entry of entries) {
      const file = path.join(staging, ...entry.rel.split("/"));
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, entry.data, { mode: entry.mode, flag: "wx" });
      fs.chmodSync(file, entry.mode);
    }
    fs.writeFileSync(path.join(staging, "receipt.json"), `${JSON.stringify(receipt, null, 2)}\n`, { mode: 0o644, flag: "wx" });
    if (fs.existsSync(target)) {
      aside = fs.mkdtempSync(path.join(parent, ".replaced-"));
      fs.renameSync(target, path.join(aside, "old"));
    }
    fs.renameSync(staging, target);
    staging = "";
  } catch (error) {
    if (aside && !fs.existsSync(target)) { try { fs.renameSync(path.join(aside, "old"), target); aside = ""; } catch { /* the old copy stays under .replaced-* */ } }
    if (error instanceof TokenToolError) throw error;
    throw new TokenToolError("write-failed");
  } finally {
    for (const leftover of [staging, aside]) if (leftover) { try { fs.rmSync(leftover, { recursive: true, force: true }); } catch { /* best effort */ } }
  }
  return { status: "installed", version: pin.version, platform, files: entries.length };
}

// ----------------------------------------------------------------------------------------------------------- verify

export type VerifyResult =
  | { ok: true; receipt: Receipt; binaryPath: string }
  | { ok: false; code: Extract<FailureCode, "not-installed" | "receipt-invalid" | "version-differs" | "platform-differs" | "hash-mismatch" | "pin-invalid" | "pin-version">; count?: number };

const SAFE_REL = /^(main|platform)\/[^\x00-\x1f\x7f\\:]+$/;

function parseReceipt(text: string): Receipt | undefined {
  let value: unknown;
  try { value = JSON.parse(text); } catch { return undefined; }
  if (!isRecord(value) || value.schema !== 1 || value.name !== "ccusage") return undefined;
  const { version, platform, binary, installedAt, integrity, files } = value;
  if (typeof version !== "string" || !EXACT_SEMVER.test(version) || typeof platform !== "string" || !PLATFORM_KEY.test(platform)) return undefined;
  if (typeof binary !== "string" || !SAFE_REL.test(binary) || typeof installedAt !== "string") return undefined;
  if (!isRecord(integrity) || typeof integrity.main !== "string" || typeof integrity.platform !== "string") return undefined;
  if (!Array.isArray(files) || !files.length || files.length > 2 * MAX_ENTRIES) return undefined;
  const seen = new Set<string>();
  const list: ReceiptFile[] = [];
  for (const entry of files) {
    if (!isRecord(entry) || typeof entry.path !== "string" || typeof entry.sha256 !== "string") return undefined;
    if (!SAFE_REL.test(entry.path) || entry.path.split("/").some((part) => !part || part === "." || part === "..") || !HEX64.test(entry.sha256) || seen.has(entry.path)) return undefined;
    seen.add(entry.path);
    list.push({ path: entry.path, sha256: entry.sha256 });
  }
  if (!seen.has(binary)) return undefined;
  return { schema: 1, name: "ccusage", version, platform, binary, installedAt, integrity: { main: integrity.main, platform: integrity.platform }, files: list };
}

/** Every regular file below `dir` as a relative path; null when a link or special file is found. */
function listFiles(dir: string, prefix: string, deps: RuntimeDeps, out: string[] = []): string[] | null {
  for (const entry of deps.fs.readdirEntriesSync(dir)) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isSymbolicLink()) return null;
    if (entry.isDirectory()) { if (!listFiles(deps.path.join(dir, entry.name), rel, deps, out)) return null; }
    else if (entry.isFile()) out.push(rel);
    else return null;
    if (out.length > 2 * MAX_ENTRIES) return null;
  }
  return out;
}

/**
 * Offline check of an installed tool: reads the receipt, re-hashes every file, refuses extra files, links and a version other
 * than the pin. Never executes anything. On success `binaryPath` is the only path later scopes may spawn.
 */
export function readVerifiedReceipt(root: string, deps: RuntimeDeps, options: { pin?: unknown; platformKey?: string } = {}): VerifyResult {
  const { fs, path } = deps;
  // Nothing under .project/tools/ccusage means "not installed", even where the bundle's pin file was not shipped.
  try {
    for (const part of [".project", ".project/tools", TOOL_DIR]) {
      const stat = fs.lstatSync(path.join(root, part));
      if (stat.isSymbolicLink() || !stat.isDirectory()) return { ok: false, code: "receipt-invalid" };
    }
  } catch { return { ok: false, code: "not-installed" }; }
  let pin: Pin;
  try { pin = parsePin(options.pin !== undefined ? options.pin : loadBundledPin(deps)); }
  catch (error) { return { ok: false, code: error instanceof TokenToolError && error.code === "pin-version" ? "pin-version" : "pin-invalid" }; }
  const dir = path.join(root, TOOL_DIR, pin.version);
  const receiptFile = path.join(dir, "receipt.json");
  try {
    const stat = fs.lstatSync(dir);
    if (stat.isSymbolicLink() || !stat.isDirectory()) return { ok: false, code: "receipt-invalid" };
  } catch { return { ok: false, code: "not-installed" }; }
  let receipt: Receipt | undefined;
  try {
    const stat = fs.lstatSync(receiptFile);
    if (!stat.isFile() || stat.size > MAX_RECEIPT_BYTES) return { ok: false, code: "receipt-invalid" };
    receipt = parseReceipt(fs.readFileSync(receiptFile));
  } catch { return { ok: false, code: "not-installed" }; }
  if (!receipt) return { ok: false, code: "receipt-invalid" };
  if (receipt.version !== pin.version) return { ok: false, code: "version-differs" };
  if (receipt.platform !== (options.platformKey ?? hostPlatformKey(deps))) return { ok: false, code: "platform-differs" };

  let bad = 0;
  for (const entry of receipt.files) {
    const file = path.join(dir, ...entry.path.split("/"));
    try {
      const stat = fs.lstatSync(file);
      if (!stat.isFile() || stat.size > MAX_UNPACKED_BYTES || deps.crypto.sha256Hex(fs.readBytesSync(file)) !== entry.sha256) bad++;
    } catch { bad++; }
  }
  let actual: string[] | null = null;
  try { actual = listFiles(dir, "", deps); } catch { actual = null; }
  if (!actual) bad++;
  else {
    const expected = new Set([...receipt.files.map((entry) => entry.path), "receipt.json"]);
    bad += actual.filter((file) => !expected.has(file)).length;
  }
  if (bad) return { ok: false, code: "hash-mismatch", count: bad };
  return { ok: true, receipt, binaryPath: path.join(dir, ...receipt.binary.split("/")) };
}

// ------------------------------------------------------------------------------------------------------------- CLI

/** One bounded GET with no redirect following; used only by the CLI, never by tests. */
async function defaultFetchBytes(url: string, maxBytes: number): Promise<Uint8Array> {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(FETCH_TIMEOUT_MS), headers: { accept: "application/octet-stream" } });
  if (!response.ok || !response.body) throw new TokenToolError("download-failed");
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) throw new TokenToolError("too-large");
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > maxBytes) { await reader.cancel(); throw new TokenToolError("too-large"); }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { out.set(chunk, offset); offset += chunk.length; }
  return out;
}

/** Exit codes: 0 ok, 1 refused or failed, 2 usage. */
export async function main(argv: string[], deps: RuntimeDeps, io: TokenToolIo = {}): Promise<number> {
  const [command, ...rest] = argv;
  if ((command !== "install" && command !== "verify") || rest.length) {
    deps.io.stderr.write(`${MESSAGES.usage}\n`);
    return 2;
  }
  const root = deps.proc.cwd();
  try {
    if (command === "install") {
      const result = await installTool(root, deps, { fetchBytes: defaultFetchBytes, ...io });
      deps.io.stdout.write(`token-tool: ccusage ${result.version} ${result.status === "unchanged" ? "already installed and verified" : "installed"} (${result.files} files, ${result.platform})\n`);
      return 0;
    }
    const result = readVerifiedReceipt(root, deps, io);
    if (!result.ok) {
      deps.io.stderr.write(`${MESSAGES[result.code]}${result.count ? ` (${result.count} file(s))` : ""}\n`);
      return 1;
    }
    deps.io.stdout.write(`token-tool: ccusage ${result.receipt.version} verified (${result.receipt.files.length} files, ${result.receipt.platform})\n`);
    return 0;
  } catch (error) {
    deps.io.stderr.write(`${error instanceof TokenToolError ? error.message : MESSAGES["write-failed"]}\n`);
    return 1;
  }
}

runDirect(import.meta.url, main);
