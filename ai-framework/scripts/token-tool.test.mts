import assert from "node:assert/strict";
import test from "node:test";

import { createTestDeps } from "./runtime/test-helpers.mts";
import { MESSAGES, installTool, main, parsePin, readTar, readVerifiedReceipt } from "./token-tool.mts";

import type { RuntimeDeps } from "./runtime/types.mts";
import type { TestContext } from "node:test";
import type { TokenToolIo } from "./token-tool.mts";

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
