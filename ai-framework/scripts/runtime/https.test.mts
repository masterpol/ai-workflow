// Contract of net.httpsGet against a local HTTPS server with a throwaway certificate (no external network).
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { adapterHttps, adapterNet, createTestDeps, makeHttpsGet, scriptedHttpsGet, urlPath } from "./test-helpers.mts";
import type { HttpsGetResult } from "./types.mts";

const deps = createTestDeps({});
const underBun = Boolean(process.versions.bun);
const hasOpenssl = deps.child.runSync("openssl", ["version"], { timeoutMs: 5000 }).status === 0;
const skip = hasOpenssl ? false : "openssl is not installed";
let base = "", cert = "", dir = "";
const seen: Array<Record<string, string | string[] | undefined>> = [];
let holdClosed: Promise<void> | undefined;
let server: ReturnType<typeof adapterHttps.createServer> | undefined;

before(async () => {
  if (!hasOpenssl) return;
  dir = deps.fs.mkdtempSync(`${deps.os.tmpdir()}/https-test-`);
  const key = deps.path.join(dir, "key.pem"), crt = deps.path.join(dir, "cert.pem");
  const made = deps.child.runSync("openssl", ["req", "-x509", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:prime256v1", "-nodes",
    "-keyout", key, "-out", crt, "-days", "1", "-subj", "/CN=127.0.0.1", "-addext", "subjectAltName=IP:127.0.0.1"], { timeoutMs: 20000 });
  assert.equal(made.status, 0, made.stderr);
  cert = deps.fs.readFileSync(crt);
  server = adapterHttps.createServer({ key: deps.fs.readFileSync(key), cert }, (request, response) => {
    seen.push({ ...request.headers });
    const path = request.url ?? "";
    if (path === "/json") { response.writeHead(200, { "content-type": "application/json" }); response.end('{"a":"é"}'); }
    else if (path === "/missing") { response.writeHead(404); response.end("nope"); }
    else if (path === "/redirect") { response.writeHead(301, { location: "https://127.0.0.1/json" }); response.end(); }
    else if (path === "/big-length") { response.writeHead(200, { "content-length": "4096" }); response.flushHeaders(); } // declared size alone refuses
    else if (path === "/big-stream") { response.writeHead(200); response.write("x".repeat(80)); setTimeout(() => response.end("x".repeat(4096)), 20); }
    else if (path === "/stall") { response.writeHead(200); response.write("partial"); }
    else if (path === "/truncated") { response.writeHead(200, { "content-length": "100" }); response.write("x".repeat(10)); setTimeout(() => request.socket.destroy(), 20); }
    else if (path === "/hold-big") { holdClosed = new Promise((done) => request.socket.on("close", () => done())); response.writeHead(200); response.write("x".repeat(400)); }
    else if (path === "/bad-utf8") { response.writeHead(200); response.end(new Uint8Array([0x7b, 0xff, 0xfe, 0x7d])); }
    else { response.writeHead(500); response.end(); }
  });
  await new Promise<void>((done) => server!.listen(0, "127.0.0.1", done));
  base = `https://127.0.0.1:${(server.address() as { port: number }).port}`;
});

after(() => {
  server?.closeAllConnections();
  server?.close();
  if (dir) deps.fs.rmSync(dir, { recursive: true, force: true });
});

const get = (path: string, maxBytes = 1024, timeoutMs = 2000): Promise<HttpsGetResult> =>
  makeHttpsGet({ ca: cert })({ url: path.includes(":") ? path : `${base}${path}`, timeoutMs, maxBytes });

test("200 returns status, content type and UTF-8 text; sends only Accept and a generic User-Agent", { skip }, async () => {
  seen.length = 0;
  assert.deepEqual(await get("/json"), { ok: true, status: 200, contentType: "application/json", text: '{"a":"é"}' });
  assert.equal(seen[0]?.accept, "application/json");
  assert.equal(seen[0]?.["user-agent"], "ai-workflow-portable");
  assert.deepEqual(Object.keys(seen[0] ?? {}).filter((name) => !["accept", "user-agent", "host", "connection"].includes(name)), []);
});

test("a non-3xx error status is returned for the caller to judge", { skip }, async () => {
  assert.deepEqual(await get("/missing"), { ok: true, status: 404, contentType: null, text: "nope" });
});

test("every guard returns a fixed code with no body", { skip }, async () => {
  const closed = adapterNet.createServer();
  await new Promise<void>((done) => closed.listen(0, "127.0.0.1", done));
  const port = (closed.address() as { port: number }).port;
  await new Promise<void>((done) => closed.close(() => done()));
  const started = deps.clock.monotonicMs();
  const cases: Array<[string, Promise<HttpsGetResult>]> = [
    ["redirect", get("/redirect")],
    ["too-large", get("/big-length", 100, 1000)],
    ["too-large", get("/big-stream", 100)],
    ["timeout", get("/stall", 1024, 300)],
    ["bad-encoding", get("/bad-utf8")],
    ["network", get(`https://127.0.0.1:${port}/`)],
    ["not-https", get("http://127.0.0.1/json")],
    ["invalid-url", get("not a url")],
    ["invalid-url", get(`https://user:pass@127.0.0.1:${port}/`)],
  ];
  for (const [code, pending] of cases) assert.deepEqual(await pending, { ok: false, code }, code);
  assert.ok(deps.clock.monotonicMs() - started < 1500, "timeout settles promptly");
});

test("a body cut short by the server is a network error, never a truncated 200", { skip }, async () => {
  assert.deepEqual(await get("/truncated", 1024, 2000), { ok: false, code: "network" });
});

test("a size abort destroys the request, so the server sees the connection close", { skip }, async () => {
  holdClosed = undefined;
  assert.deepEqual(await get("/hold-big", 100, 5000), { ok: false, code: "too-large" });
  const closed = await Promise.race([holdClosed?.then(() => true), new Promise<boolean>((done) => setTimeout(() => done(false), 1000))]);
  assert.equal(closed, true);
});

test(`${underBun ? "bun" : "node"} adapter: production httpsGet uses the system trust store, so a self-signed server fails`, { skip }, async () => {
  assert.deepEqual(await deps.net.httpsGet({ url: `${base}/json`, timeoutMs: 2000, maxBytes: 1024 }), { ok: false, code: "network" });
});

const bunAvailable = !underBun && deps.child.runSync("bun", ["--version"], { timeoutMs: 5000 }).status === 0;
test("the Bun adapter satisfies the same contract", { skip: bunAvailable && hasOpenssl ? false : "bun or openssl unavailable, or already under Bun" }, () => {
  const run = deps.child.runSync("bun", ["test", urlPath(import.meta.url)], { timeoutMs: 60000 });
  assert.equal(run.status, 0, run.stdout + run.stderr);
});

test("scriptedHttpsGet answers by URL or in order and records calls", async () => {
  const byUrl = scriptedHttpsGet({ "https://x/a": { ok: true, status: 200, contentType: null, text: "a" } });
  assert.deepEqual(await byUrl.httpsGet({ url: "https://x/a", timeoutMs: 1, maxBytes: 1 }), { ok: true, status: 200, contentType: null, text: "a" });
  assert.deepEqual(await byUrl.httpsGet({ url: "https://x/b", timeoutMs: 1, maxBytes: 1 }), { ok: false, code: "network" });
  const ordered = scriptedHttpsGet([{ ok: false, code: "timeout" }]);
  assert.deepEqual(await ordered.httpsGet({ url: "u", timeoutMs: 1, maxBytes: 1 }), { ok: false, code: "timeout" });
  assert.deepEqual([byUrl.calls.map((call) => call.url), ordered.calls.length], [["https://x/a", "https://x/b"], 1]);
});
