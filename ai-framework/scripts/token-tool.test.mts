import assert from "node:assert/strict";
import test from "node:test";

import { createTestDeps } from "./runtime/test-helpers.mts";
import {
  CONFIG_PATH, MAX_OUTPUT_BYTES, MESSAGES, OTHER_MODEL, assertCcusageArgv, buildCcusageArgs, ccusageEnv, encodeClaudeProjectPath,
  installTool, main, parseCcusage, parsePin, pinnedConfigPath, readTar, readVerifiedReceipt, runCcusage,
} from "./token-tool.mts";

import type { RunResult, RuntimeDeps, SpawnOptions } from "./runtime/types.mts";
import type { TestContext } from "node:test";
import type { TokenToolIo } from "./token-tool.mts";
import { TokenToolError } from "./token-tool.mts";
import type { Vendor } from "./token-tool.mts";
import { readData } from "./runtime/data-file.mts";
import { appendLedgerRow, type LedgerSpan } from "../hooks/scripts/session-ledger.mts";
import {
  ARCHIFY_BIN, CHART_DATA, DATA_FILE, DELIVERY_RECEIPT, EXPLAINER_DRAFT, MARKDOWN_PREVIEW, REPORT_DIRECTORY,
  buildExplainer, buildMarkdown, buildReport, coverageGaps, formatTokens, reportCommand,
} from "./token-usage-report.mts";
import type { ReportIo, TokenReport } from "./token-usage-report.mts";

const base = createTestDeps();
const { fs, path } = base;
const VERSION = "20.1.3";
const PLATFORM = "darwin-arm64";

interface TarSpec { name: string; type?: string; data?: string | Uint8Array; linkname?: string; prefix?: string }

function field(target: Uint8Array, offset: number, length: number, text: string): void {
  target.set(new TextEncoder().encode(text).subarray(0, length), offset);
}

/** A tiny ustar writer; `pax` adds an extended header carrying a path longer than 100 bytes. */
function tar(specs: TarSpec[], options: { pax?: boolean } = {}): Uint8Array {
  const blocks: Uint8Array[] = [];
  const block = (name: string, type: string, data: Uint8Array, linkname = "", prefix = ""): void => {
    const header = new Uint8Array(512);
    field(header, 0, 100, name);
    field(header, 100, 8, "0000644\0");
    field(header, 124, 12, `${data.length.toString(8).padStart(11, "0")}\0`);
    field(header, 156, 1, type);
    field(header, 157, 100, linkname);
    field(header, 257, 6, "ustar\0");
    field(header, 345, 155, prefix);
    field(header, 148, 8, "        ");
    const sum = header.reduce((total, byte) => total + byte, 0);
    field(header, 148, 8, `${sum.toString(8).padStart(6, "0")}\0 `);
    blocks.push(header);
    if (data.length) {
      const padded = new Uint8Array(Math.ceil(data.length / 512) * 512);
      padded.set(data);
      blocks.push(padded);
    }
  };
  for (const spec of specs) {
    const data = typeof spec.data === "string" ? new TextEncoder().encode(spec.data) : spec.data ?? new Uint8Array();
    if (options.pax) {
      const body = ` path=${spec.name}\n`;
      let length = body.length + 1;
      while (String(length).length + body.length !== length) length = String(length).length + body.length;
      block("PaxHeader", "x", new TextEncoder().encode(`${length}${body}`));
      block("short", spec.type ?? "0", data, spec.linkname);
    } else block(spec.name, spec.type ?? "0", data, spec.linkname, spec.prefix);
  }
  blocks.push(new Uint8Array(1024));
  const out = new Uint8Array(blocks.reduce((total, part) => total + part.length, 0));
  let offset = 0;
  for (const part of blocks) { out.set(part, offset); offset += part.length; }
  return out;
}

const sri = async (bytes: Uint8Array): Promise<string> => `sha512-${Buffer.from(await crypto.subtle.digest("SHA-512", bytes as Uint8Array<ArrayBuffer>)).toString("base64")}`;
const sha256 = (bytes: Uint8Array): string => base.crypto.sha256Hex(bytes);

async function gzipSync(bytes: Uint8Array): Promise<Uint8Array> {
  const reader = new Blob([bytes as Uint8Array<ArrayBuffer>]).stream().pipeThrough(new CompressionStream("gzip")).getReader();
  const chunks: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
  }
  return new Uint8Array(await new Blob(chunks as Uint8Array<ArrayBuffer>[]).arrayBuffer());
}
const manifest = (name: string, version = VERSION): string => JSON.stringify({ name, version });

interface Fixture { pin: Record<string, unknown>; bodies: Map<string, Uint8Array>; urls: string[] }

/** Builds a synthetic main package and a platform package, gzipped, with a matching pin. */
async function packages(options: { mainEntries?: TarSpec[]; platformEntries?: TarSpec[]; version?: string; platformKey?: string } = {}): Promise<Fixture> {
  const version = options.version ?? VERSION;
  const key = options.platformKey ?? PLATFORM;
  const mainPackage = "ccusage";
  const nativePackage = `@ccusage/ccusage-${key}`;
  const mainBody = await gzipSync(tar(options.mainEntries ?? [
    { name: "package/package.json", data: manifest(mainPackage) },
    { name: "package/dist/index.js", data: "console.log('x')" },
  ]));
  const nativeBody = await gzipSync(tar(options.platformEntries ?? [
    { name: "package/package.json", data: manifest(nativePackage) },
    { name: "package/README.md", data: "native" },
    { name: "package/LICENSE", data: "MIT" },
    { name: "package/ccusage", data: new Uint8Array([0xcf, 0xfa, 0xed, 0xfe, 1, 2, 3]) },
  ]));
  const mainUrl = `https://registry.npmjs.org/ccusage/-/ccusage-${version}.tgz`;
  const nativeUrl = `https://registry.npmjs.org/${nativePackage}/-/ccusage-${key}-${version}.tgz`;
  return {
    pin: {
      schema: 1, name: "ccusage", version, registry: "https://registry.npmjs.org",
      main: { package: mainPackage, tarball: mainUrl, integrity: await sri(mainBody) },
      platforms: { [key]: { package: nativePackage, tarball: nativeUrl, integrity: await sri(nativeBody) } },
    },
    bodies: new Map([[mainUrl, mainBody], [nativeUrl, nativeBody]]),
    urls: [],
  };
}

function spyDeps(root: string): { deps: RuntimeDeps; spawns: string[]; out: string[]; err: string[] } {
  const spawns: string[] = [];
  const out: string[] = [], err: string[] = [];
  const refuse = (name: string) => (): never => { spawns.push(name); throw new Error("spawn is not allowed"); };
  const deps: RuntimeDeps = {
    ...base,
    child: { run: refuse("run"), runSync: refuse("runSync"), runBytesSync: refuse("runBytesSync") },
    proc: { ...base.proc, cwd: () => root, env: {}, platform: "darwin" },
    io: { ...base.io, stdout: { write: (text) => { out.push(text); }, isTTY: false }, stderr: { write: (text) => { err.push(text); }, isTTY: false } },
  };
  return { deps, spawns, out, err };
}

function io(fixture: Fixture, overrides: Partial<TokenToolIo> = {}): TokenToolIo {
  return {
    pin: fixture.pin,
    platformKey: PLATFORM,
    fetchBytes: async (url) => {
      fixture.urls.push(url);
      const body = fixture.bodies.get(url);
      if (!body) throw new Error("unexpected url");
      return body;
    },
    ...overrides,
  };
}

function project(t: TestContext): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(base.os.tmpdir(), "token-tool-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}

const toolDir = (root: string): string => path.join(root, ".project/tools");
const refusesWith = (promise: Promise<unknown>, code: string): Promise<void> =>
  assert.rejects(promise, (error: Error & { code?: string }) => error.code === code && error.message === (MESSAGES as Record<string, string>)[code]);

test("pin validation accepts only an exact X.Y.Z version", async () => {
  const good = (await packages()).pin;
  assert.equal(parsePin(good).version, VERSION);
  for (const version of ["20.1", "^20", "latest", "20.1.3a1", "20.1.3-beta", "~20.1.3", "20.1.3 ", "v20.1.3", "01.2.3", "*", ""]) {
    assert.throws(() => parsePin({ ...good, version }), (error: Error & { code?: string }) => error.code === "pin-version", version);
  }
  assert.throws(() => parsePin({ ...good, version: 20 }), (error: Error & { code?: string }) => error.code === "pin-version");
});

test("pin validation refuses off-registry, mismatched or malformed package records", async () => {
  const good = (await packages()).pin as { main: Record<string, string>; platforms: Record<string, Record<string, string>> };
  const bad: Record<string, unknown>[] = [
    { ...good, main: { ...good.main, tarball: "http://registry.npmjs.org/ccusage/-/ccusage-20.1.3.tgz" } },
    { ...good, main: { ...good.main, tarball: "https://evil.example/ccusage/-/ccusage-20.1.3.tgz" } },
    { ...good, main: { ...good.main, tarball: "https://registry.npmjs.org/ccusage/-/ccusage-20.1.4.tgz" } },
    { ...good, main: { ...good.main, tarball: "https://registry.npmjs.org.evil.example/ccusage/-/ccusage-20.1.3.tgz" } },
    { ...good, main: { ...good.main, integrity: "sha1-abc" } },
    { ...good, main: { ...good.main, package: "other" } },
    { ...good, registry: "https://evil.example" },
    { ...good, platforms: { "plan9-x64": good.platforms[PLATFORM] } },
    { ...good, platforms: { [PLATFORM]: { ...good.platforms[PLATFORM], package: "@ccusage/ccusage-linux-x64" } } },
    { ...good, name: "other" },
    { ...good, schema: 2 },
  ];
  for (const [index, pin] of bad.entries()) {
    assert.throws(() => parsePin(pin), (error: Error & { code?: string }) => error.code === "pin-invalid", `case ${index}`);
  }
});

test("the committed pin file parses under the same rules", () => {
  const url = new URL("../integrations/ccusage.pin.json", import.meta.url);
  const pin = parsePin(JSON.parse(fs.readFileSync(decodeURIComponent(url.pathname))));
  assert.match(pin.version, /^\d+\.\d+\.\d+$/);
  assert.ok(Object.keys(pin.platforms).length >= 4);
});

test("install unpacks both packages, marks the binary executable and writes a receipt listing every file's sha256", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const { deps, spawns } = spyDeps(root);
  const result = await installTool(root, deps, io(fixture));
  assert.deepEqual([result.status, result.version, result.platform, result.files], ["installed", VERSION, PLATFORM, 6]);
  assert.deepEqual(fixture.urls, [(fixture.pin.main as { tarball: string }).tarball, (fixture.pin.platforms as Record<string, { tarball: string }>)[PLATFORM].tarball]);
  const dir = path.join(toolDir(root), "ccusage", VERSION);
  const receipt = JSON.parse(fs.readFileSync(path.join(dir, "receipt.json")));
  assert.deepEqual([receipt.schema, receipt.name, receipt.version, receipt.platform, receipt.binary], [1, "ccusage", VERSION, PLATFORM, "platform/ccusage"]);
  assert.match(receipt.installedAt, /^\d{4}-\d\d-\d\dT/);
  assert.deepEqual(receipt.files.map((file: { path: string }) => file.path).sort(), [
    "main/dist/index.js", "main/package.json", "platform/LICENSE", "platform/README.md", "platform/ccusage", "platform/package.json",
  ]);
  for (const file of receipt.files as { path: string; sha256: string }[]) {
    assert.equal(file.sha256, sha256(fs.readBytesSync(path.join(dir, ...file.path.split("/")))), file.path);
  }
  if (process.platform !== "win32") {
    assert.equal(fs.statSync(path.join(dir, "platform/ccusage")).mode & 0o777, 0o755);
    assert.equal(fs.statSync(path.join(dir, "main/dist/index.js")).mode & 0o111, 0);
  }
  assert.deepEqual(fs.readdirSync(path.join(toolDir(root), "ccusage")), [VERSION], "no staging folder is left behind");
  assert.deepEqual(spawns, [], "install never spawns a process");
});

test("install never spawns a process, even through a failing path", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const spy = spyDeps(root);
  await installTool(root, spy.deps, io(fixture));
  assert.equal(await main(["verify"], spy.deps, io(fixture)), 0);
  assert.equal(await main(["install"], spy.deps, io(fixture)), 0);
  const tampered = await packages();
  tampered.bodies.set((tampered.pin.main as { tarball: string }).tarball, new Uint8Array([1, 2, 3]));
  const fresh = spyDeps(project(t));
  assert.equal(await main(["install"], fresh.deps, io(tampered)), 1);
  assert.deepEqual(fresh.spawns, []);
  assert.deepEqual(spy.spawns, []);
});

test("an integrity mismatch is refused and nothing is written", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const url = (fixture.pin.platforms as Record<string, { tarball: string }>)[PLATFORM].tarball;
  const other = await gzipSync(tar([{ name: "package/package.json", data: manifest("@ccusage/ccusage-darwin-arm64") }, { name: "package/ccusage", data: "evil" }]));
  fixture.bodies.set(url, other);
  const { deps } = spyDeps(root);
  await refusesWith(installTool(root, deps, io(fixture)), "integrity");
  assert.deepEqual(fs.readdirSync(root), [], "no .project folder was created");
});

test("a download over the size cap or a failed download writes nothing", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const { deps } = spyDeps(root);
  await refusesWith(installTool(root, deps, io(fixture, { fetchBytes: async () => new Uint8Array(32 * 1024 * 1024 + 1) })), "too-large");
  await refusesWith(installTool(root, deps, io(fixture, { fetchBytes: async () => { throw new Error("socket /Users/secret"); } })), "download-failed");
  assert.deepEqual(fs.readdirSync(root), []);
});

test("an unsupported platform stops with the fixed message before any download", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const spy = spyDeps(root);
  assert.equal(await main(["install"], spy.deps, io(fixture, { platformKey: "freebsd-x64" })), 1);
  assert.deepEqual(spy.err, [`${MESSAGES["unsupported-platform"]}\n`]);
  assert.equal(MESSAGES["unsupported-platform"], "token-tool: no pinned ccusage build exists for this platform; nothing was installed");
  assert.deepEqual(fixture.urls, []);
  assert.deepEqual(fs.readdirSync(root), []);
  // A platform missing from the pin is refused the same way.
  assert.equal(await main(["install"], spy.deps, io(fixture, { platformKey: "linux-x64" })), 1);
  assert.deepEqual(fs.readdirSync(root), []);
});

test("tar entries with .., absolute paths, links, devices or a path outside package/ are refused", async (t) => {
  const cases: [string, TarSpec][] = [
    ["dotdot", { name: "package/../escape.txt", data: "x" }],
    ["nested dotdot", { name: "package/a/../../escape.txt", data: "x" }],
    ["absolute", { name: "/etc/passwd", data: "x" }],
    ["windows drive", { name: "C:/x", data: "x" }],
    ["backslash", { name: "package\\evil", data: "x" }],
    ["outside package", { name: "other/file", data: "x" }],
    ["bare package file", { name: "package", data: "x" }],
    ["symlink", { name: "package/link", type: "2", linkname: "/etc/passwd" }],
    ["hardlink", { name: "package/hard", type: "1", linkname: "package/package.json" }],
    ["character device", { name: "package/dev", type: "3" }],
    ["block device", { name: "package/blk", type: "4" }],
    ["fifo", { name: "package/fifo", type: "6" }],
    ["duplicate by case", { name: "package/PACKAGE.JSON", data: "{}" }],
  ];
  for (const [label, spec] of cases) {
    const root = project(t);
    const entries: TarSpec[] = [{ name: "package/package.json", data: manifest("ccusage") }, spec];
    const fixture = await packages({ mainEntries: entries });
    const { deps } = spyDeps(root);
    await refusesWith(installTool(root, deps, io(fixture)), "archive-unsafe").catch((error) => { throw new Error(`${label}: ${error.message}`); });
    assert.deepEqual(fs.readdirSync(root), [], `${label}: nothing written`);
  }
});

test("a pax path header is read, and one that escapes is refused", () => {
  const long = `package/${"d/".repeat(60)}file.txt`;
  assert.equal(readTar(tar([{ name: long, data: "ok" }], { pax: true }))[0].path, `${"d/".repeat(60)}file.txt`);
  assert.throws(() => readTar(tar([{ name: "package/../x", data: "ok" }], { pax: true })), (error: Error & { code?: string }) => error.code === "archive-unsafe");
  assert.throws(() => readTar(tar([{ name: "package/ln", type: "2", linkname: "x" }], { pax: true })), (error: Error & { code?: string }) => error.code === "archive-unsafe");
});

test("a ustar prefix field is joined to the name and checked like any path", () => {
  assert.equal(readTar(tar([{ name: "file.txt", prefix: "package/sub", data: "ok" }]))[0].path, "sub/file.txt");
  assert.throws(() => readTar(tar([{ name: "file.txt", prefix: "package/../..", data: "ok" }])), (error: Error & { code?: string }) => error.code === "archive-unsafe");
});

test("a corrupt header checksum or a truncated archive is refused", () => {
  const good = tar([{ name: "package/package.json", data: "{}" }]);
  const corrupt = good.slice();
  corrupt[0] ^= 0xff;
  assert.throws(() => readTar(corrupt), (error: Error & { code?: string }) => error.code === "archive-invalid");
  assert.throws(() => readTar(good.subarray(0, 513)), (error: Error & { code?: string }) => error.code === "archive-invalid");
});

test("a package.json naming another package or version is refused and nothing is written", async (t) => {
  const cases: [string, Parameters<typeof packages>[0]][] = [
    ["wrong name", { mainEntries: [{ name: "package/package.json", data: manifest("not-ccusage") }] }],
    ["registry version mismatch", { mainEntries: [{ name: "package/package.json", data: manifest("ccusage", "20.1.4") }] }],
    ["no package.json", { mainEntries: [{ name: "package/index.js", data: "x" }] }],
    ["platform package version mismatch", { platformEntries: [{ name: "package/package.json", data: manifest("@ccusage/ccusage-darwin-arm64", "9.9.9") }, { name: "package/ccusage", data: "bin" }] }],
    ["platform package wrong name", { platformEntries: [{ name: "package/package.json", data: manifest("@ccusage/ccusage-linux-x64") }, { name: "package/ccusage", data: "bin" }] }],
  ];
  for (const [label, options] of cases) {
    const root = project(t);
    const { deps } = spyDeps(root);
    await refusesWith(installTool(root, deps, io(await packages(options))), "package-mismatch").catch((error) => { throw new Error(`${label}: ${error.message}`); });
    assert.deepEqual(fs.readdirSync(root), [], label);
  }
});

test("the platform package must hold exactly one binary besides package.json, README and LICENSE", async (t) => {
  const meta = { name: "package/package.json", data: manifest("@ccusage/ccusage-darwin-arm64") };
  for (const [label, extra] of [["none", []], ["two", [{ name: "package/a", data: "1" }, { name: "package/b", data: "2" }]]] as [string, TarSpec[]][]) {
    const root = project(t);
    const { deps } = spyDeps(root);
    await refusesWith(installTool(root, deps, io(await packages({ platformEntries: [meta, { name: "package/README.md", data: "r" }, ...extra] }))), "binary-ambiguous");
    assert.deepEqual(fs.readdirSync(root), [], label);
  }
});

test("installing the same version again is a no-op, and a damaged install is replaced", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const { deps } = spyDeps(root);
  await installTool(root, deps, io(fixture));
  const receiptFile = path.join(toolDir(root), "ccusage", VERSION, "receipt.json");
  const before = fs.readFileSync(receiptFile);
  fixture.urls.length = 0;
  assert.equal((await installTool(root, deps, io(fixture))).status, "unchanged");
  assert.deepEqual(fixture.urls, [], "no download when the receipt verifies");
  assert.equal(fs.readFileSync(receiptFile), before);
  fs.writeFileSync(path.join(toolDir(root), "ccusage", VERSION, "main/dist/index.js"), "tampered");
  assert.equal((await installTool(root, deps, io(fixture))).status, "installed");
  assert.equal(fs.readFileSync(path.join(toolDir(root), "ccusage", VERSION, "main/dist/index.js")), "console.log('x')");
  assert.deepEqual(fs.readdirSync(path.join(toolDir(root), "ccusage")), [VERSION]);
});

test("install refuses a tools folder that is a symbolic link", { skip: process.platform === "win32" }, async (t) => {
  const root = project(t);
  const outside = project(t);
  fs.mkdirSync(path.join(root, ".project"));
  fs.symlinkSync(outside, path.join(root, ".project/tools"));
  const { deps } = spyDeps(root);
  await refusesWith(installTool(root, deps, io(await packages())), "unsafe-destination");
  assert.deepEqual(fs.readdirSync(outside), []);
});

test("verify passes on a fresh install, never executes anything, and returns the binary path", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const spy = spyDeps(root);
  assert.equal(await main(["install"], spy.deps, io(fixture)), 0);
  assert.equal(await main(["verify"], spy.deps, io(fixture)), 0);
  assert.match(spy.out.join(""), /ccusage 20\.1\.3 verified \(6 files, darwin-arm64\)/);
  const result = readVerifiedReceipt(root, spy.deps, io(fixture));
  assert.ok(result.ok);
  assert.equal(result.ok && result.binaryPath, path.join(toolDir(root), "ccusage", VERSION, "platform", "ccusage"));
  assert.deepEqual(spy.spawns, []);
});

test("verify detects a tampered, deleted, added or replaced file and a pin change", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const { deps } = spyDeps(root);
  await installTool(root, deps, io(fixture));
  const dir = path.join(toolDir(root), "ccusage", VERSION);
  const code = (): string | undefined => { const result = readVerifiedReceipt(root, deps, io(fixture)); return result.ok ? undefined : result.code; };
  assert.equal(code(), undefined);

  fs.writeFileSync(path.join(dir, "platform/ccusage"), "patched binary");
  assert.equal(code(), "hash-mismatch");
  fs.writeFileSync(path.join(dir, "platform/ccusage"), new Uint8Array([0xcf, 0xfa, 0xed, 0xfe, 1, 2, 3]));
  assert.equal(code(), undefined);

  fs.writeFileSync(path.join(dir, "main/extra.js"), "added");
  assert.equal(code(), "hash-mismatch", "an added file is not in the receipt");
  fs.rmSync(path.join(dir, "main/extra.js"));
  assert.equal(code(), undefined);

  fs.rmSync(path.join(dir, "main/package.json"));
  assert.equal(code(), "hash-mismatch", "a deleted file");
  fs.writeFileSync(path.join(dir, "main/package.json"), manifest("ccusage"));
  assert.equal(code(), undefined);

  if (process.platform !== "win32") {
    fs.rmSync(path.join(dir, "main/dist/index.js"));
    fs.symlinkSync(path.join(dir, "main/package.json"), path.join(dir, "main/dist/index.js"));
    assert.equal(code(), "hash-mismatch", "a link in place of a file");
    fs.rmSync(path.join(dir, "main/dist/index.js"));
    fs.writeFileSync(path.join(dir, "main/dist/index.js"), "console.log('x')");
  }

  const newer = { ...fixture.pin, version: "20.1.4" };
  const mismatch = readVerifiedReceipt(root, deps, { pin: parsePin((await packages({ version: "20.1.4" })).pin), platformKey: PLATFORM });
  assert.equal(mismatch.ok, false);
  assert.equal(readVerifiedReceipt(root, deps, { pin: newer, platformKey: PLATFORM }).ok, false);
  assert.equal(readVerifiedReceipt(root, deps, { pin: fixture.pin, platformKey: "linux-x64" }).ok, false);
});

test("verify reports a missing or malformed receipt with a fixed message and exit 1", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const spy = spyDeps(root);
  assert.equal(await main(["verify"], spy.deps, io(fixture)), 1);
  assert.deepEqual(spy.err, [`${MESSAGES["not-installed"]}\n`]);
  const dir = path.join(toolDir(root), "ccusage", VERSION);
  fs.mkdirSync(dir, { recursive: true });
  for (const text of ["not json", "{}", JSON.stringify({ schema: 1, name: "ccusage", version: VERSION, platform: PLATFORM, binary: "platform/../../x", installedAt: "t", integrity: { main: "a", platform: "b" }, files: [{ path: "platform/../../x", sha256: "0".repeat(64) }] })]) {
    fs.writeFileSync(path.join(dir, "receipt.json"), text);
    spy.err.length = 0;
    assert.equal(await main(["verify"], spy.deps, io(fixture)), 1, text);
    assert.deepEqual(spy.err, [`${MESSAGES["receipt-invalid"]}\n`]);
  }
});

test("usage errors exit 2 and print only the usage line", async (t) => {
  const root = project(t);
  const spy = spyDeps(root);
  for (const argv of [[], ["run"], ["install", "--force"], ["verify", "x"]]) {
    spy.err.length = 0;
    assert.equal(await main(argv, spy.deps), 2, argv.join(" "));
    assert.deepEqual(spy.err, [`${MESSAGES.usage}\n`]);
  }
  assert.deepEqual(fs.readdirSync(root), []);
});

test("failure output never carries network, archive or path text", async (t) => {
  const root = project(t);
  const fixture = await packages();
  const spy = spyDeps(root);
  const code = await main(["install"], spy.deps, io(fixture, { fetchBytes: async () => { throw new Error(`ECONNREFUSED ${root}`); } }));
  assert.equal(code, 1);
  assert.deepEqual(spy.err, [`${MESSAGES["download-failed"]}\n`]);
  assert.ok(!spy.err.join("").includes(root));
});

// ------------------------------------------------------------------------------------------------ S3: runner and parser

interface Spawn { command: string; args: string[]; options: SpawnOptions; cwdFiles?: string[] }
const okResult = (stdout: string, extra: Partial<RunResult> = {}): RunResult => ({ status: 0, signal: null, stdout, stderr: "", ...extra });

/** Installs the synthetic package into a temp project and returns deps whose `child.run` is a spy (the real binary never runs). */
async function installed(t: TestContext, reply: (spawn: Spawn) => RunResult | Promise<RunResult>, env: Record<string, string | undefined> = {}) {
  const root = project(t);
  const fixture = await packages();
  await installTool(root, spyDeps(root).deps, io(fixture));
  const spawns: Spawn[] = [];
  const deps: RuntimeDeps = {
    ...base,
    child: {
      ...base.child,
      run: async (command, args, options = {}) => {
        const spawn: Spawn = { command, args: [...args], options, cwdFiles: options.cwd ? fs.readdirSync(options.cwd) : undefined };
        spawns.push(spawn);
        return reply(spawn);
      },
    },
    proc: { ...base.proc, cwd: () => root, env, platform: "darwin" },
  };
  return { root, deps, spawns, fixture, receipt: { pin: fixture.pin, platformKey: PLATFORM } };
}

const fixtureText = (name: string): string => fs.readFileSync(new URL(`./fixtures/ccusage/${name}.json`, import.meta.url).pathname);
const failsWith = (promise: Promise<unknown>, code: string): Promise<void> =>
  assert.rejects(promise, (error: Error & { code?: string }) => error.code === code && error.message === (MESSAGES as Record<string, string>)[code]);

test("every spawn carries --offline --json and the pinned --config, and the pinned config is an empty object", async (t) => {
  const run = await installed(t, () => okResult("{}"));
  for (const vendor of ["claude", "codex", "opencode"] as const) await runCcusage(vendor, run.root, run.deps, run.receipt);
  const pinned = pinnedConfigPath(run.deps);
  assert.ok(pinned.endsWith(CONFIG_PATH.replace(/\//g, path.sep)) && path.isAbsolute(pinned));
  assert.deepEqual(JSON.parse(fs.readFileSync(pinned)), {});
  assert.equal(run.spawns.length, 3);
  for (const [index, vendor] of ["claude", "codex", "opencode"].entries()) {
    assert.deepEqual(run.spawns[index].args, [vendor, "session", "--offline", "--json", "--config", pinned]);
  }
  await runCcusage("claude", run.root, run.deps, { ...run.receipt, since: "20260101", until: "20261231" });
  assert.deepEqual(run.spawns[3].args.slice(6), ["--since", "20260101", "--until", "20261231"]);
});

test("argv with --jq, --no-offline, a foreign --config or an odd shape is refused; dates must be YYYYMMDD", async (t) => {
  const pinned = pinnedConfigPath(base);
  const good = ["claude", "session", "--offline", "--json", "--config", pinned];
  assert.doesNotThrow(() => assertCcusageArgv(good, pinned));
  const bad: string[][] = [
    [...good, "--jq", ".sessions"], [...good, "--no-offline"], [...good, "--config", "/tmp/evil.json"],
    [...good.slice(0, 5), "/tmp/evil.json"], good.filter((arg) => arg !== "--offline"), good.filter((arg) => arg !== "--json"),
    ["rm", ...good.slice(1)], [...good, "--since", "--jq"], [...good, "--until", "20260101", "--since", "20260101"],
    [...good, "--since", "2026-01-01"], [...good.slice(0, 5), `--config=${pinned}`, "x"], [...good, "extra"],
  ];
  for (const args of bad) assert.throws(() => assertCcusageArgv(args, pinned), (error: Error & { code?: string }) => error.code === "argv-refused", args.join(" "));
  for (const date of ["2026-01-01", "20261301", "2026010", "--jq", "", "20260132"]) {
    assert.throws(() => buildCcusageArgs("claude", pinned, { since: date }), (error: Error & { code?: string }) => error.code === "date-invalid", date);
  }
  assert.throws(() => buildCcusageArgs("cursor", pinned), (error: Error & { code?: string }) => error.code === "vendor-invalid");
  const run = await installed(t, () => okResult("{}"));
  await failsWith(runCcusage("claude", run.root, run.deps, { ...run.receipt, since: "bad" }), "date-invalid");
  await failsWith(runCcusage("evil" as never, run.root, run.deps, run.receipt), "vendor-invalid");
  assert.equal(run.spawns.length, 0);
});

test("the environment is the allow-list exactly; vendor folders only when set; everything else is dropped", async (t) => {
  const hostile = {
    HOME: "/home/x", TZ: "UTC", PATH: "/evil/bin", NODE_OPTIONS: "--require /evil.js", NPM_CONFIG_REGISTRY: "https://evil.example", npm_config_registry: "x",
    DYLD_INSERT_LIBRARIES: "/evil.dylib", LD_PRELOAD: "/evil.so", HTTP_PROXY: "http://evil", HTTPS_PROXY: "http://evil", ALL_PROXY: "x", http_proxy: "x",
    NO_PROXY: "", DO_NOT_TRACK: "0", CCUSAGE_TELEMETRY_DISABLED: "0", ANTHROPIC_API_KEY: "secret", CCUSAGE_CONFIG: "/evil.json",
  };
  const run = await installed(t, () => okResult("{}"), hostile);
  await runCcusage("claude", run.root, run.deps, run.receipt);
  assert.deepEqual(run.spawns[0].options.env, { HOME: "/home/x", TZ: "UTC", DO_NOT_TRACK: "1", CCUSAGE_TELEMETRY_DISABLED: "1" });
  const withDirs = { ...hostile, CLAUDE_CONFIG_DIR: "/c", CODEX_HOME: "/x", OPENCODE_DATA_DIR: "/o" };
  assert.deepEqual(ccusageEnv(withDirs), { HOME: "/home/x", TZ: "UTC", DO_NOT_TRACK: "1", CCUSAGE_TELEMETRY_DISABLED: "1", CLAUDE_CONFIG_DIR: "/c", CODEX_HOME: "/x", OPENCODE_DATA_DIR: "/o" });
  assert.deepEqual(ccusageEnv({}), { DO_NOT_TRACK: "1", CCUSAGE_TELEMETRY_DISABLED: "1" });
  assert.deepEqual(ccusageEnv({ HOME: "", CODEX_HOME: "a\0b" }), { DO_NOT_TRACK: "1", CCUSAGE_TELEMETRY_DISABLED: "1" });
});

test("cwd is a fresh temp folder outside the project, removed after; a hostile ccusage.json in the project is not seen", async (t) => {
  const run = await installed(t, () => okResult("{}"));
  fs.writeFileSync(path.join(run.root, "ccusage.json"), JSON.stringify({ offline: false, jq: "evil" }));
  await runCcusage("claude", run.root, run.deps, run.receipt);
  await runCcusage("claude", run.root, run.deps, run.receipt);
  const [first, second] = run.spawns;
  for (const spawn of run.spawns) {
    const cwd = spawn.options.cwd as string;
    assert.notEqual(path.resolve(cwd), path.resolve(run.root));
    assert.ok(!path.resolve(cwd).startsWith(fs.realpathSync(run.root) + path.sep));
    assert.deepEqual(spawn.cwdFiles, [], "the cwd is empty when ccusage starts");
    assert.ok(!fs.existsSync(cwd), "removed after the run");
    assert.equal(spawn.args[spawn.args.indexOf("--config") + 1], pinnedConfigPath(run.deps));
  }
  assert.notEqual(first.options.cwd, second.options.cwd);
  assert.ok(fs.existsSync(path.join(run.root, "ccusage.json")), "the project file is untouched");
  // Removed even when the run fails.
  const failing = await installed(t, () => ({ status: 3, signal: null, stdout: "", stderr: "" }));
  await failsWith(runCcusage("claude", failing.root, failing.deps, failing.receipt), "run-failed");
  assert.ok(!fs.existsSync(failing.spawns[0].options.cwd as string));
});

test("the binary path comes only from the verified receipt and a changed binary never spawns", async (t) => {
  const run = await installed(t, () => okResult("{}"));
  const verified = readVerifiedReceipt(run.root, run.deps, run.receipt);
  assert.ok(verified.ok);
  await runCcusage("codex", run.root, run.deps, run.receipt);
  assert.equal(run.spawns[0].command, verified.ok ? verified.binaryPath : "");
  assert.ok(run.spawns[0].command.startsWith(path.join(run.root, ".project/tools/ccusage", VERSION)));
  fs.appendFileSync(run.spawns[0].command, "tampered");
  await failsWith(runCcusage("codex", run.root, run.deps, run.receipt), "hash-mismatch");
  assert.equal(run.spawns.length, 1, "no second spawn");
  const bare = await installed(t, () => okResult("{}"));
  fs.rmSync(path.join(bare.root, ".project/tools"), { recursive: true });
  await failsWith(runCcusage("claude", bare.root, bare.deps, bare.receipt), "not-installed");
  assert.equal(bare.spawns.length, 0);
});

test("stdout over the cap, a timeout and a non-zero exit are fixed errors with no partial parse", async (t) => {
  const timeout = 60_000;
  const big = await installed(t, () => okResult("x".repeat(MAX_OUTPUT_BYTES + 1)));
  await failsWith(runCcusage("claude", big.root, big.deps, big.receipt), "output-too-large");
  assert.equal(big.spawns[0].options.maxBufferBytes, MAX_OUTPUT_BYTES);
  assert.equal(big.spawns[0].options.timeoutMs, timeout);
  const multibyte = await installed(t, () => okResult("é".repeat(MAX_OUTPUT_BYTES / 2 + 1)));
  await failsWith(runCcusage("claude", multibyte.root, multibyte.deps, multibyte.receipt), "output-too-large");
  const killed = await installed(t, () => okResult("", { errorCode: "ENOBUFS", status: null, signal: "SIGKILL" }));
  await failsWith(runCcusage("claude", killed.root, killed.deps, killed.receipt), "output-too-large");
  const slow = await installed(t, () => okResult("", { errorCode: "ETIMEDOUT", status: null, signal: "SIGKILL" }));
  await failsWith(runCcusage("claude", slow.root, slow.deps, slow.receipt), "timed-out");
  const exit = await installed(t, () => ({ status: 1, signal: null, stdout: "{}", stderr: "" }));
  await failsWith(runCcusage("claude", exit.root, exit.deps, exit.receipt), "run-failed");
  const signalled = await installed(t, () => ({ status: null, signal: "SIGSEGV", stdout: "{}", stderr: "" }));
  await failsWith(runCcusage("claude", signalled.root, signalled.deps, signalled.receipt), "run-failed");
  const spawnError = await installed(t, () => { throw new Error("ENOENT /Users/secret/path"); });
  await assert.rejects(runCcusage("claude", spawnError.root, spawnError.deps, spawnError.receipt), (error: Error & { code?: string }) => error.code === "run-failed" && !error.message.includes("secret"));
  const exact = await installed(t, () => okResult("x".repeat(100)));
  assert.equal((await runCcusage("claude", exact.root, exact.deps, { ...exact.receipt, maxBytes: 100 })).length, 100);
  await failsWith(runCcusage("claude", exact.root, exact.deps, { ...exact.receipt, maxBytes: 99 }), "output-too-large");
});

test("stderr is never copied into the result, an error, or the CLI output", async (t) => {
  const leak = "SECRET-STDERR /Users/someone/.claude/projects";
  const good = await installed(t, () => okResult(fixtureText("opencode"), { stderr: leak }));
  const text = await runCcusage("opencode", good.root, good.deps, good.receipt);
  assert.ok(!text.includes("SECRET-STDERR"));
  const bad = await installed(t, () => ({ status: 2, signal: null, stdout: "", stderr: leak }));
  await assert.rejects(runCcusage("claude", bad.root, bad.deps, bad.receipt), (error: Error) => !error.message.includes("SECRET") && !JSON.stringify(error).includes("SECRET"));
  const cli = await installed(t, () => ({ status: 2, signal: null, stdout: "", stderr: leak }));
  const out: string[] = [], err: string[] = [];
  const deps: RuntimeDeps = { ...cli.deps, io: { ...base.io, stdout: { write: (x) => { out.push(x); }, isTTY: false }, stderr: { write: (x) => { err.push(x); }, isTTY: false } } };
  assert.equal(await main(["run", "claude"], deps, cli.receipt), 1);
  assert.deepEqual(err, [`${MESSAGES["run-failed"]}\n`]);
  assert.deepEqual(out, []);
});

test("run CLI prints normalized JSON, and usage errors exit 2", async (t) => {
  const run = await installed(t, () => okResult(fixtureText("opencode")));
  const out: string[] = [], err: string[] = [];
  const deps: RuntimeDeps = { ...run.deps, io: { ...base.io, stdout: { write: (x) => { out.push(x); }, isTTY: false }, stderr: { write: (x) => { err.push(x); }, isTTY: false } } };
  assert.equal(await main(["run", "opencode", "--since", "20260101"], deps, run.receipt), 0);
  const printed = JSON.parse(out.join(""));
  assert.equal(printed.vendor, "opencode");
  assert.equal(printed.rows.length, 3);
  assert.deepEqual(run.spawns[0].args.slice(6), ["--since", "20260101"]);
  for (const argv of [["run"], ["run", "cursor"], ["run", "claude", "--since"], ["run", "claude", "--jq", "x"], ["run", "claude", "--since", "1", "--since", "2"]]) {
    err.length = 0;
    assert.equal(await main(argv, deps, run.receipt), 2, argv.join(" "));
    assert.deepEqual(err, [`${MESSAGES.usage}\n`]);
  }
  assert.equal(await main(["run", "claude", "--since", "nope"], deps, run.receipt), 1);
});

test("claude fixture parses with expected numbers; the project label comes from the encoded root and the path is never kept", () => {
  assert.equal(encodeClaudeProjectPath("/synthetic/home/project.alpha"), "-synthetic-home-project-alpha");
  assert.equal(encodeClaudeProjectPath("/Users/me/.orca/my_app"), "-Users-me--orca-my-app");
  const text = fixtureText("claude");
  const result = parseCcusage("claude", text, { projectRoot: "/synthetic/home/project-alpha" });
  assert.equal(result.dropped, 0);
  assert.deepEqual(result.rows.map((row) => row.project), ["this", "this", "other"]);
  const [first] = result.rows;
  assert.equal(first.sessionId, "11111111-1111-4111-8111-111111111111");
  assert.deepEqual(first.tokens, { input: 6243, output: 1586132, cacheCreation: 10030897, cacheRead: 564762551, total: 576385823 });
  assert.equal(first.cost, 168.63957219999972);
  assert.equal(first.firstActivity, "2026-09-25T00:41:08.312Z");
  assert.deepEqual(first.models.map((model) => model.name), ["claude-sonnet-5", "claude-opus-5-5", "claude-haiku-4-5-20251001"]);
  assert.equal(first.models[0].cost, 136.3183601999999);
  assert.equal(first.models[0].tokens.output, 1377498);
  for (const root of [undefined, "/other/place"]) {
    assert.ok(parseCcusage("claude", text, { projectRoot: root }).rows.every((row) => row.project === "other"));
  }
  for (const parsed of [result, parseCcusage("claude", text)]) {
    const json = JSON.stringify(parsed);
    assert.ok(!json.includes("synthetic-home") && !json.includes("projectPath") && !json.includes("project-alpha"));
  }
});

test("codex fixture: rollout ids, per-model Unreported, session cost, fallback pricing, no project", () => {
  const result = parseCcusage("codex", fixtureText("codex"), { projectRoot: "/x" });
  assert.equal(result.dropped, 0);
  assert.equal(result.rows.length, 3);
  const [first, second] = result.rows;
  assert.equal(first.sessionId, "2026/10/18/rollout-2026-10-18T00-00-00-01990000-0000-7000-8000-000000000000");
  assert.equal(first.project, "all");
  assert.equal(first.cost, 18.5012546);
  assert.equal(first.pricing, "fallback");
  assert.equal(second.pricing, undefined);
  assert.deepEqual(first.tokens, { input: 1659560, output: 403340, cacheCreation: 0, cacheRead: 75701120, reasoning: 195843, total: 77764020 });
  assert.equal(first.firstActivity, undefined);
  assert.equal(first.lastActivity, "2026-10-19T02:28:24.269Z");
  assert.deepEqual(first.models.map((model) => [model.name, model.cost]), [["gpt-6.1-sol", "Unreported"]]);
  assert.equal(first.models[0].tokens.reasoning, 195843);
  assert.deepEqual(second.models.map((model) => model.name), ["gpt-6-astra", "gpt-6-sol"]);
  assert.ok(second.models.every((model) => model.cost === "Unreported"));
  assert.ok(!JSON.stringify(result).includes("sessionFile") && !JSON.stringify(result).includes(".jsonl"));
});

test("opencode fixture: a free unpriced model is Unpriced, never 0; priced rows keep their cost", () => {
  const result = parseCcusage("opencode", fixtureText("opencode"));
  assert.equal(result.dropped, 0);
  const [free, mixed, priced] = result.rows;
  assert.equal(free.sessionId, "ses_synthetic0AbCdEfGhIjKlMn");
  assert.equal(free.project, "all");
  assert.equal(free.cost, "Unpriced");
  assert.deepEqual(free.models.map((model) => [model.name, model.cost]), [["space-bunny-free", "Unpriced"]]);
  assert.deepEqual(free.tokens, { input: 47030, output: 3988, cacheCreation: 0, cacheRead: 404819, total: 466262 });
  assert.equal(free.firstActivity, undefined);
  assert.equal(free.lastActivity, undefined);
  assert.equal(mixed.cost, 9.824542000000001);
  assert.deepEqual(mixed.models.map((model) => model.cost), [6.716670000000002, 3.1078720000000004]);
  assert.equal(priced.cost, 35.439003600000014);
  // Listed in totals.unpricedModels with cost 0 -> Unpriced even without the per-model flag.
  const doc = JSON.parse(fixtureText("opencode"));
  delete doc.sessions[0].modelBreakdowns[0].missingPricing;
  assert.equal(parseCcusage("opencode", JSON.stringify(doc)).rows[0].models[0].cost, "Unpriced");
  doc.totals.unpricedModels = [];
  assert.equal(parseCcusage("opencode", JSON.stringify(doc)).rows[0].models[0].cost, 0, "only a model ccusage itself reports as unpriced is Unpriced");
});

test("missing tokens or cost are Unreported or Unpriced, never 0", () => {
  const doc = { sessions: [{ sessionId: "ses_a1", modelBreakdowns: [{ modelName: "m" }] }, { sessionId: "ses_a2", inputTokens: 0, totalCost: 0 }], totals: {} };
  const [sparse, zero] = parseCcusage("opencode", JSON.stringify(doc)).rows;
  assert.deepEqual(sparse.tokens, { input: "Unreported", output: "Unreported", cacheCreation: "Unreported", cacheRead: "Unreported", total: "Unreported" });
  assert.equal(sparse.cost, "Unreported");
  assert.deepEqual(sparse.models, [{ name: "m", cost: "Unpriced", tokens: sparse.tokens }]);
  assert.equal(zero.tokens.input, 0, "a reported 0 stays 0");
  assert.equal(zero.cost, 0);
  const codex = parseCcusage("codex", JSON.stringify({ sessions: [{ sessionId: "2026/01/02/rollout-a", models: { m: {} } }] })).rows[0];
  assert.equal(codex.cost, "Unreported");
  assert.equal(codex.tokens.reasoning, "Unreported");
  assert.equal(codex.models[0].tokens.reasoning, "Unreported");
});

test("ids are allow-listed per vendor; bad ids, shapes and numbers drop the row and are counted", () => {
  const claudeId = "11111111-1111-4111-8111-111111111111";
  const sessions = (ids: unknown[], extra: object = {}) => JSON.stringify({ sessions: ids.map((sessionId) => ({ sessionId, inputTokens: 1, ...extra })) });
  const claude = parseCcusage("claude", sessions([claudeId, "not-a-uuid", "../../etc/passwd", claudeId + "x", 7, null, "", claudeId.toUpperCase()]));
  assert.deepEqual(claude.rows.map((row) => row.sessionId), [claudeId, claudeId.toUpperCase()]);
  assert.equal(claude.dropped, 6);
  const open = parseCcusage("opencode", sessions(["ses_ok1", "ses_", "ses_a-b", "ses_" + "a".repeat(65), "ses_" + "a".repeat(64), "SES_x", "ses_ok1\n"]));
  assert.deepEqual(open.rows.map((row) => row.sessionId), ["ses_ok1", "ses_" + "a".repeat(64)]);
  assert.equal(open.dropped, 5);
  const codex = parseCcusage("codex", sessions(["2026/10/18/rollout-a-B-9", "2026/10/18/rollout-", "2026/10/18/rollout-a/../b", "x2026/10/18/rollout-a", "26/10/18/rollout-a", "2026/10/18/rollout-" + "a".repeat(97), "2026/10/18/rollout-a\n"]));
  assert.deepEqual(codex.rows.map((row) => row.sessionId), ["2026/10/18/rollout-a-B-9"]);
  assert.equal(codex.dropped, 6);
  // A Claude id is not valid for OpenCode and vice versa.
  assert.equal(parseCcusage("opencode", sessions([claudeId])).rows.length, 0);
  // Negative, string, and non-finite numbers reject the row.
  const numbers = JSON.stringify({ sessions: [
    { sessionId: "ses_n1", inputTokens: -1 }, { sessionId: "ses_n2", outputTokens: "5" }, { sessionId: "ses_n3", totalCost: -0.5 },
    { sessionId: "ses_n4", inputTokens: "HUGE" }, { sessionId: "ses_n5", modelBreakdowns: [{ modelName: "m", cost: -1 }] }, { sessionId: "ses_n6", modelBreakdowns: "x" },
    "text", null, [], { sessionId: "ses_ok", inputTokens: 5 },
  ] }).replace('"HUGE"', "1e999");
  const parsed = parseCcusage("opencode", numbers);
  assert.deepEqual(parsed.rows.map((row) => row.sessionId), ["ses_ok"]);
  assert.equal(parsed.dropped, 9);
});

test("model names and timestamps are allow-listed; bad ones get a fixed label or are omitted", () => {
  const doc = { sessions: [{
    sessionId: "ses_m1", firstActivity: "yesterday <script>", lastActivity: "2026-01-02T03:04:05Z",
    modelBreakdowns: [{ modelName: "ok/model:1.5_x-y", cost: 1 }, { modelName: "bad name\n<b>", cost: 1 }, { modelName: "x".repeat(81), cost: 1 }, { modelName: 5, cost: 1 }, { cost: 1 }],
  }] };
  const [row] = parseCcusage("opencode", JSON.stringify(doc)).rows;
  assert.deepEqual(row.models.map((model) => model.name), ["ok/model:1.5_x-y", OTHER_MODEL, OTHER_MODEL, OTHER_MODEL, OTHER_MODEL]);
  assert.equal(row.firstActivity, undefined);
  assert.equal(row.lastActivity, "2026-01-02T03:04:05Z");
  const codex = parseCcusage("codex", JSON.stringify({ sessions: [{ sessionId: "2026/01/02/rollout-a", models: { "evil\nname": {}, "gpt-ok": {} } }] })).rows[0];
  assert.deepEqual(codex.models.map((model) => model.name), [OTHER_MODEL, "gpt-ok"]);
});

test("malformed or oversized documents are fixed errors; the size check runs before parsing", () => {
  for (const text of ["", "not json", "[]", "null", "{}", '{"sessions":{}}', "7"]) {
    assert.throws(() => parseCcusage("claude", text), (error: Error & { code?: string }) => error.code === "parse-invalid", text);
  }
  assert.throws(() => parseCcusage("claude", " ".repeat(MAX_OUTPUT_BYTES + 1)), (error: Error & { code?: string }) => error.code === "output-too-large");
  assert.throws(() => parseCcusage("claude", "é".repeat(MAX_OUTPUT_BYTES / 2 + 1)), (error: Error & { code?: string }) => error.code === "output-too-large");
  assert.throws(() => parseCcusage("claude", '{"sessions":[]}', { maxBytes: 5 }), (error: Error & { code?: string }) => error.code === "output-too-large");
  assert.throws(() => parseCcusage("cursor" as never, "{}"), (error: Error & { code?: string }) => error.code === "vendor-invalid");
  assert.deepEqual(parseCcusage("claude", '{"sessions":[]}'), { vendor: "claude", rows: [], dropped: 0 });
  const prototype = parseCcusage("codex", '{"sessions":[{"sessionId":"2026/01/02/rollout-a","models":{"__proto__":{"inputTokens":1}}}]}').rows[0];
  assert.equal(prototype.models[0].name, "__proto__");
  assert.equal(({} as { inputTokens?: number }).inputTokens, undefined, "no prototype pollution");
});

test("parsing is linear: tens of thousands of sessions, and hostile long ids, finish fast", () => {
  const make = (count: number, id: (index: number) => string): string => JSON.stringify({ sessions: Array.from({ length: count }, (_, index) => ({ sessionId: id(index), inputTokens: index, outputTokens: 1, totalCost: 0.5 })) });
  const big = make(20_000, (index) => `ses_${index}`);
  const start = performance.now();
  const parsed = parseCcusage("opencode", big, { maxBytes: 64 * 1024 * 1024 });
  const elapsed = performance.now() - start;
  assert.equal(parsed.rows.length, 20_000);
  assert.ok(elapsed < 2000, `20k sessions took ${elapsed} ms`);
  const hostile = make(2_000, () => `2026/01/02/rollout-${"a-".repeat(60)}!`);
  const begin = performance.now();
  const dropped = parseCcusage("codex", hostile, { maxBytes: 64 * 1024 * 1024 });
  assert.equal(dropped.dropped, 2_000);
  assert.ok(performance.now() - begin < 2000);
});

// ---------------------------------------------------------------------------------------------------------------
// S5: report (join + tokens.toon + Archify explainer draft). The real binary never runs: `run` returns fixtures.

const SID = { a: "11111111-1111-4111-8111-111111111111", b: "22222222-2222-4222-8222-222222222222", c: "33333333-3333-4333-8333-333333333333" };
const span = (vendor: "claude" | "opencode", sessionId: string, pitch: string, start = "2026-12-09T10:00:00.000Z"): LedgerSpan =>
  ({ schema: 1, vendor, sessionId, pitch, phase: "build", scope: "S1", start, end: start });
const claudeFor = (root: string): string => fixtureText("claude").replaceAll("-synthetic-home-project-alpha", encodeClaudeProjectPath(root));

async function reportProject(t: TestContext, options: { fail?: Vendor; archify?: boolean } = {}) {
  const ctx = await installed(t, () => ({ status: 0, signal: null, stdout: "", stderr: "" }));
  const out: string[] = [], err: string[] = [];
  const deps: RuntimeDeps = { ...ctx.deps, io: { ...ctx.deps.io, stdout: { write: (text) => { out.push(text); }, isTTY: false }, stderr: { write: (text) => { err.push(text); }, isTTY: false } } };
  if (options.archify) {
    fs.mkdirSync(path.join(ctx.root, path.dirname(ARCHIFY_BIN)), { recursive: true });
    fs.writeFileSync(path.join(ctx.root, ARCHIFY_BIN), "// stub, never run\n");
  }
  const calls: string[] = [];
  const reportIo: ReportIo = {
    runOptions: ctx.receipt,
    now: () => "2026-12-09T12:00:00.000Z",
    run: async (vendor) => {
      calls.push(vendor);
      if (vendor === options.fail) throw new TokenToolError("timed-out");
      return vendor === "claude" ? claudeFor(ctx.root) : fixtureText(vendor);
    },
  };
  return { ...ctx, deps, out, err, calls, reportIo };
}

test("report join: exact (vendor, session id) only; several pitches are named together; other projects are left out", () => {
  const claude = parseCcusage("claude", fixtureText("claude"), { projectRoot: "/synthetic/home/project-alpha" });
  const opencode = parseCcusage("opencode", fixtureText("opencode"));
  const spans = [
    span("claude", SID.a, "12-ccusage-token-tracking"), span("claude", SID.a, "11-state-multi-page"),
    span("opencode", SID.b, "99-wrong-vendor"), // same id under another vendor never matches a Claude row
    span("opencode", "ses_synthetic1AbCdEfGhIjKlMn", "12-ccusage-token-tracking"),
  ];
  const report = buildReport([{ vendor: "claude", ...claude }, { vendor: "opencode", ...opencode }], spans, { generatedAt: "2026-12-09T12:00:00.000Z", ccusage: "20.1.3" });
  const claudeSummary = report.vendors.find((v) => v.vendor === "claude")!;
  assert.equal(claudeSummary.sessions, 2);
  assert.equal(claudeSummary.otherProjects, 1);
  assert.equal(claudeSummary.attributed, 1);
  // audit: other-project rows stay out of the tokens, cost, groups and models, not only the session count.
  const local = claude.rows.filter((r) => r.project !== "other");
  assert.ok(local.length < claude.rows.length);
  assert.equal(claudeSummary.tokens, local.reduce((n, r) => n + (typeof r.tokens.total === "number" ? r.tokens.total : 0), 0));
  assert.equal(report.groups.filter((g) => g.vendor === "claude").reduce((n, g) => n + g.sessions, 0), 2);
  assert.equal(report.groups.filter((g) => g.vendor === "claude").reduce((n, g) => n + g.tokens, 0), claudeSummary.tokens);
  assert.equal(report.models.filter((m) => m.vendor === "claude").reduce((n, m) => n + m.tokens, 0), claudeSummary.tokens);
  const groups = report.groups.map((g) => `${g.group}/${g.vendor}/${g.sessions}`);
  assert.ok(groups.includes("11-state-multi-page + 12-ccusage-token-tracking/claude/1"));
  assert.ok(groups.includes("(unattributed)/claude/1"));
  assert.ok(groups.includes("12-ccusage-token-tracking/opencode/1"));
  assert.ok(!groups.some((g) => g.startsWith("99-wrong-vendor")));
  // Unattributed rows keep their evidence window; OpenCode has no time field.
  assert.match(report.groups.find((g) => g.group === "(unattributed)" && g.vendor === "claude")!.window, /^\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2}$/);
  assert.equal(report.groups.find((g) => g.vendor === "opencode" && g.group === "(unattributed)")!.window, "not reported");
  assert.equal(report.ledger.first, "2026-12-09T10:00:00.000Z");
  // Unattributed groups sort last.
  assert.equal(report.groups.at(-1)!.group, "(unattributed)");
});

test("report units: Unpriced and Unreported are counted apart and never added as 0; Cursor is not tracked", () => {
  const opencode = parseCcusage("opencode", fixtureText("opencode"));
  const report = buildReport([{ vendor: "opencode", ...opencode }, { vendor: "codex", error: "timed-out" }], [], { generatedAt: "x", ccusage: "20.1.3" });
  const oc = report.vendors.find((v) => v.vendor === "opencode")!;
  assert.equal(oc.unpriced, 1);
  assert.equal(report.vendors.find((v) => v.vendor === "codex")!.status, "failed");
  const { draft } = buildExplainer(report);
  const text = JSON.stringify(draft);
  assert.match(text, /1 Unpriced/);
  assert.match(text, /run failed: timed-out/);
  assert.match(text, /Failed runs: Codex\. Their totals are missing, not zero\./);
  assert.match(text, /"label":"Cursor".*not tracked/);
  assert.match(text, /all projects on this machine/);
  assert.equal(formatTokens(4_370_000_000), "4.37B");
});

test("report writes tokens.toon, the explainer draft, chart data and receipts; without Archify a Markdown preview", async (t) => {
  const ctx = await reportProject(t);
  appendLedgerRow(span("claude", SID.a, "12-ccusage-token-tracking", new Date().toISOString()), ctx.root, ctx.deps);
  const code = await reportCommand([], ctx.deps, ctx.reportIo);
  assert.equal(code, 0, ctx.err.join(""));
  assert.deepEqual(ctx.calls, ["claude", "codex", "opencode"]);
  const data = readData(ctx.root, DATA_FILE, ctx.deps);
  assert.equal(data.status, "parsed");
  const report = (data as { value: TokenReport }).value;
  assert.equal(report.vendors.find((v) => v.vendor === "claude")!.attributed, 1);
  const reports = path.join(ctx.root, REPORT_DIRECTORY);
  for (const name of [EXPLAINER_DRAFT, CHART_DATA, MARKDOWN_PREVIEW]) {
    const text = fs.readFileSync(path.join(reports, name));
    assert.equal(fs.readFileSync(path.join(reports, `${name}.written-sha256`)).trim(), base.crypto.sha256Hex(text));
    // Built from parsed numbers and allow-listed labels only: no project path, synthetic or real.
    assert.ok(!text.includes(ctx.root) && !text.includes("synthetic-home") && !text.includes(encodeClaudeProjectPath(ctx.root)), name);
  }
  assert.match(ctx.out.join(""), /Archify is not installed; \.project\/reports\/tokens\.md is the preview/);
});

test("report with Archify present prints validate/deliver for explainer only and writes no Markdown preview", async (t) => {
  const ctx = await reportProject(t, { archify: true });
  assert.equal(await reportCommand([], ctx.deps, ctx.reportIo), 0, ctx.err.join(""));
  const printed = ctx.out.join("");
  assert.match(printed, /ARCHIFY_UPDATE_CHECK_DISABLED=1 node \S+archify\.mjs validate explainer \.project\/reports\/tokens\.explainer\.json --json/);
  assert.match(printed, /deliver explainer \.project\/reports\/tokens\.explainer\.json \.project\/reports\/tokens\.html --json/);
  assert.ok(!fs.existsSync(path.join(ctx.root, REPORT_DIRECTORY, MARKDOWN_PREVIEW)));
});

test("a failed vendor run is reported as failed, never as zero, and the rest still report", async (t) => {
  const ctx = await reportProject(t, { fail: "codex" });
  assert.equal(await reportCommand([], ctx.deps, ctx.reportIo), 0, ctx.err.join(""));
  assert.match(ctx.out.join(""), /codex: run failed \(timed-out\)/);
  const report = (readData(ctx.root, DATA_FILE, ctx.deps) as { value: TokenReport }).value;
  assert.equal(report.vendors.find((v) => v.vendor === "codex")!.status, "failed");
  assert.equal(report.vendors.find((v) => v.vendor === "opencode")!.status, "ok");
});

test("report never overwrites a draft it did not write; its own draft or a delivered one is replaced", async (t) => {
  const ctx = await reportProject(t);
  const reports = path.join(ctx.root, REPORT_DIRECTORY);
  fs.mkdirSync(reports, { recursive: true });
  fs.writeFileSync(path.join(reports, EXPLAINER_DRAFT), "someone else's draft\n");
  assert.equal(await reportCommand([], ctx.deps, ctx.reportIo), 1);
  assert.match(ctx.err.join(""), /report-not-owned: \.project\/reports\/tokens\.explainer\.json/);
  assert.equal(fs.readFileSync(path.join(reports, EXPLAINER_DRAFT)), "someone else's draft\n");
  fs.rmSync(path.join(reports, EXPLAINER_DRAFT));
  assert.equal(await reportCommand([], ctx.deps, ctx.reportIo), 0);
  assert.equal(await reportCommand([], ctx.deps, ctx.reportIo), 0, "its own record proves ownership");
  // A draft Archify delivered (receipt names its sha256) is also ours, even without the marker.
  const draft = fs.readFileSync(path.join(reports, EXPLAINER_DRAFT));
  fs.rmSync(path.join(reports, `${EXPLAINER_DRAFT}.written-sha256`));
  fs.writeFileSync(path.join(reports, DELIVERY_RECEIPT), JSON.stringify({ specification: { sha256: base.crypto.sha256Hex(draft) } }));
  assert.equal(await reportCommand([], ctx.deps, ctx.reportIo), 0, ctx.err.join(""));
});

test("report refuses a symlinked reports folder and an unverified install", { skip: process.platform === "win32" }, async (t) => {
  const ctx = await reportProject(t);
  const elsewhere = project(t);
  fs.mkdirSync(path.join(ctx.root, ".project"), { recursive: true });
  fs.symlinkSync(elsewhere, path.join(ctx.root, REPORT_DIRECTORY));
  assert.equal(await reportCommand([], ctx.deps, ctx.reportIo), 1);
  assert.deepEqual(fs.readdirSync(elsewhere), []);
  const bare = project(t);
  const { deps } = spyDeps(bare);
  assert.equal(await reportCommand([], deps, { runOptions: ctx.receipt, run: async () => { throw new Error("must not run"); } }), 1);
  assert.equal(await reportCommand(["extra"], deps), 2);
});

// Runs only where Archify is installed (git-ignored instance data): the draft must pass the real validator.
const archifyBin = path.join(path.dirname(new URL(import.meta.url).pathname), "../..", ARCHIFY_BIN);
if (!fs.existsSync(archifyBin)) console.log("skip: Archify not installed; the real validate case did not run");
test("the token explainer draft passes `archify validate` (skipped when Archify is not installed)", { skip: !fs.existsSync(archifyBin) }, async (t) => {
  const ctx = await reportProject(t);
  appendLedgerRow(span("claude", SID.a, "12-ccusage-token-tracking", new Date().toISOString()), ctx.root, ctx.deps);
  assert.equal(await reportCommand([], ctx.deps, ctx.reportIo), 0, ctx.err.join(""));
  const result = await base.child.run("node", [archifyBin, "validate", "explainer", path.join(ctx.root, REPORT_DIRECTORY, EXPLAINER_DRAFT), "--json"],
    { env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: "1" }, encoding: "utf8" });
  assert.equal(result.status, 0, String(result.stdout).slice(0, 800));
});

test("audit: install refuses a destination it cannot inspect, not only a link", async (t) => {
  const root = project(t);
  const { deps } = spyDeps(root);
  const denied: RuntimeDeps = { ...deps, fs: { ...deps.fs, lstatSync: ((target: string) => {
    if (target.endsWith(".project")) throw Object.assign(new Error("denied"), { code: "EACCES" });
    return deps.fs.lstatSync(target);
  }) as typeof deps.fs.lstatSync } };
  await refusesWith(installTool(root, denied, io(await packages())), "unsafe-destination");
  assert.equal(fs.existsSync(path.join(root, ".project/tools")), false);
});

test("audit: the page names unreadable rows, other folders and a vendor whose ledger ids never matched", () => {
  const claude = parseCcusage("claude", fixtureText("claude"), { projectRoot: "/synthetic/home/project-alpha" });
  const opencode = parseCcusage("opencode", fixtureText("opencode"));
  const meta = { generatedAt: "2026-12-09T12:00:00.000Z", ccusage: "20.1.3" };
  const results = [{ vendor: "claude" as const, ...claude, dropped: 2 }, { vendor: "opencode" as const, ...opencode }];
  // OpenCode ids in the ledger that ccusage never reports: attribution is broken, and the page must say so.
  const broken = buildReport(results, [span("opencode", "ses_neverSeenByCcusage1", "12-ccusage-token-tracking")], meta);
  const gaps = coverageGaps(broken).join("\n");
  assert.match(gaps, /Claude: 2 row\(s\) were unreadable/);
  assert.match(gaps, /Claude: 1 session\(s\) from other folders/);
  assert.match(gaps, /OpenCode: the ledger names 1 session\(s\) but none matched/);
  assert.match(gaps, /Claude: no ledger entry yet/);
  assert.equal(broken.vendors.find((v) => v.vendor === "opencode")!.ledgerSessions, 1);
  // With no ledger at all the message is "no entry yet", never "not working".
  assert.match(coverageGaps(buildReport(results, [], meta)).join("\n"), /OpenCode: no ledger entry yet/);
  // Both renderings carry the gaps and the per-vendor attribution count.
  assert.match(buildMarkdown(broken), /OpenCode: the ledger names 1 session/);
  assert.match(buildMarkdown(broken), /\| OpenCode \| [^|]+ \| \d+ \(0 tied to a pitch\) \|/);
  assert.match(JSON.stringify(buildExplainer(broken).draft), /none matched a ccusage session id/);
});
