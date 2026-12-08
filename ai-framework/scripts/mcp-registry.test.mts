import assert from "node:assert/strict";
import test from "node:test";

import {
  EXACT_VERSION, NPM_VERSION, cleanText, isDeniedEnvName, getServer, projectPackage, projectRemote, projectServer,
  renderFind, renderInspect, searchQuery, searchServers,
} from "./mcp-registry.mts";
import type { PackageForm, RemoteForm } from "./mcp-registry.mts";
import { createTestDeps, scriptedHttpsGet } from "./runtime/test-helpers.mts";
import type { HttpsGetResult, RuntimeDeps } from "./runtime/types.mts";

const base = createTestDeps();
const SEARCH = "https://registry.modelcontextprotocol.io/v0.1/servers?search=";
const official = (status = "active", isLatest = true) => ({ "io.modelcontextprotocol.registry/official": { status, isLatest, publishedAt: "2026-11-02T10:00:00Z" } });

/** Shaped like a recorded `/v0.1` record (2026-12-08): one npm package with env vars, one streamable-http remote with a header. */
export const RECORDED = {
  server: {
    $schema: "https://static.modelcontextprotocol.io/schemas/2025-10-17/server.schema.json",
    name: "io.github.example/weather",
    title: "Weather",
    description: "Forecasts and alerts for any city.",
    version: "1.2.0",
    repository: { url: "https://github.com/example/weather-mcp", source: "github" },
    packages: [
      {
        registryType: "npm", registryBaseUrl: "https://registry.npmjs.org", identifier: "@example/weather-mcp", version: "1.2.0",
        transport: { type: "stdio" },
        environmentVariables: [
          { name: "WEATHER_API_KEY", description: "API key", isRequired: true, isSecret: true, format: "string" },
          { name: "WEATHER_UNITS", isRequired: false, isSecret: false, default: "metric" },
        ],
      },
      { registryType: "oci", identifier: "ghcr.io/example/weather", version: "1.2.0", transport: { type: "stdio" } },
    ],
    remotes: [{ type: "streamable-http", url: "https://weather.example.com/mcp", headers: [{ name: "Authorization", isRequired: true, isSecret: true, value: "Bearer {token}" }] }],
  },
  _meta: official(),
};

const ok = (body: unknown, status = 200): HttpsGetResult => ({ ok: true, status, contentType: "application/json", text: JSON.stringify(body) });
const withNet = (script: Record<string, HttpsGetResult> | HttpsGetResult[]) => {
  const net = scriptedHttpsGet(script);
  const deps: RuntimeDeps = { ...base, net: { ...base.net, httpsGet: net.httpsGet } };
  return { deps, calls: net.calls };
};
const record = (server: Record<string, unknown>, meta: unknown = official()) => ({ server: { ...RECORDED.server, ...server }, _meta: meta });

test("the recorded record projects to allow-listed fields only", () => {
  const entry = projectServer(RECORDED);
  assert.deepEqual(entry, {
    name: "io.github.example/weather", version: "1.2.0", title: "Weather", description: "Forecasts and alerts for any city.",
    status: "active", isLatest: true,
    forms: [
      {
        kind: "npm", identifier: "@example/weather-mcp", version: "1.2.0", transport: "stdio", installable: true, reason: null, dropped: 0,
        env: [{ name: "WEATHER_API_KEY", required: true, secret: true, default: null }, { name: "WEATHER_UNITS", required: false, secret: false, default: "metric" }],
      },
      { kind: "oci", identifier: "ghcr.io/example/weather", version: "1.2.0", transport: "stdio", installable: false, reason: "kind-unsupported", env: [], dropped: 0 },
      { kind: "remote", transport: "http", url: "https://weather.example.com/mcp", installable: true, reason: null, headers: [{ name: "Authorization", required: true, secret: true, bearer: true }], dropped: 0 },
    ],
  });
  const text = renderInspect(entry!);
  assert.match(text, /^io\.github\.example\/weather 1\.2\.0 {2}active {2}latest\n/);
  assert.match(text, /npm @example\/weather-mcp 1\.2\.0 \(stdio\) {3}installable/);
  assert.match(text, /oci ghcr\.io\/example\/weather 1\.2\.0 \(stdio\) {3}not installable \(kind-unsupported\)/);
  assert.match(text, /needs: WEATHER_API_KEY \(secret, required\)/);
  assert.ok(!text.includes("Bearer") && !text.includes("$schema") && !text.includes("github.com/example"));
});

test("the record is dropped only for a bad name or a deleted status; other bad fields are nulled", () => {
  for (const name of ["noslash", "a/b/c", "x".repeat(199) + "/y", "io.github.x/foo; rm -rf", "io.github.x/\u202eevil", "__proto__", "ab"]) {
    assert.equal(projectServer(record({ name })), null, name);
  }
  assert.equal(projectServer(record({}, official("deleted"))), null);
  assert.equal(projectServer({ server: "x" }), null);
  const odd = projectServer(record({ version: "^1.2.0", title: 7 }, official("deprecated", false)))!;
  assert.equal(odd.version, null);
  assert.equal(odd.title, null);
  assert.equal(odd.status, "deprecated");
  assert.equal(odd.isLatest, false);
  const unknown = projectServer(record({}, {}))!;
  assert.equal(unknown.status, "unknown");
  assert.match(renderInspect(unknown), /status-unknown/);
});

test("text is cleaned of controls, bidi and lone surrogates and capped at 100 code points", () => {
  assert.equal(cleanText("a\u0000b\u001b[31mc\u202ed\u2066e\u200bf\ufeffg\ud800h\nline"), "a b [31mc d e f gh line");
  assert.equal(cleanText("\ud83d\ude00".repeat(300))!.length, 200);
  assert.equal(Array.from(cleanText("x".repeat(10_000))!).length, 100);
  assert.equal(cleanText("   \u0007 "), null);
  assert.equal(cleanText({}), null);
});

test("prototype keys are ignored and never reach the projection", () => {
  const hostile = JSON.parse(`{"server":{"name":"io.github.x/y","__proto__":{"title":"polluted"},"constructor":{"x":1},
    "packages":[{"__proto__":{"registryType":"npm"},"identifier":"left","version":"1.0.0","transport":{"type":"stdio"}}]},
    "_meta":{"__proto__":{"io.modelcontextprotocol.registry/official":{"status":"active"}}}}`) as unknown;
  const entry = projectServer(hostile)!;
  assert.equal(entry.title, null);
  assert.equal(entry.status, "unknown");
  assert.equal(entry.forms[0].kind, "unknown");
  assert.equal(entry.forms[0].installable, false);
  assert.equal(({} as Record<string, unknown>).title, undefined);
  assert.equal(projectServer(JSON.parse(`{"__proto__":{"server":{"name":"io.github.x/y"}}}`) as unknown), null);
});

const pkg = (fields: Record<string, unknown>): PackageForm =>
  projectPackage({ registryType: "npm", identifier: "good-pkg", version: "1.0.0", transport: { type: "stdio" }, ...fields });

test("package forms: identifier, version, kind, transport and argument grammars", () => {
  assert.equal(pkg({}).installable, true);
  assert.equal(pkg({ registryType: "pypi", identifier: "mcp-server.fetch_x" }).installable, true);
  for (const identifier of ["foo; rm -rf /", "$(id)", "Foo", "../x", "-flag", "@scope/", "a b", "x".repeat(215)]) {
    assert.deepEqual([pkg({ identifier }).identifier, pkg({ identifier }).reason], [null, "identifier-invalid"], identifier);
  }
  assert.equal(pkg({ registryType: "pypi", identifier: "bad name" }).reason, "identifier-invalid");
  for (const version of ["^1.0.0", "~1.0.0", ">=1.0.0", "1.x", "1.0.x", "*", "latest", "1.0.0 || 2.0.0", "1", "", "1.0.0-", 1]) {
    assert.equal(pkg({ version }).reason, "version-invalid", String(version));
  }
  for (const version of ["1.0", "1.2.3-beta.1", "2.0.0+build.5", "1.0.0rc1", "1.0.post2", "0.1.0.dev3"]) assert.ok(EXACT_VERSION.test(version), version);
  assert.deepEqual([pkg({ registryType: "maven" }).kind, pkg({ registryType: "maven" }).identifier, pkg({ registryType: "maven" }).reason], ["unknown", null, "kind-unsupported"]);
  for (const registryType of ["oci", "nuget", "cargo", "mcpb"]) assert.equal(pkg({ registryType }).reason, "kind-unsupported");
  assert.equal(pkg({ registryType: "oci", identifier: "img; rm -rf" }).identifier, null);
  assert.deepEqual([pkg({ transport: { type: "streamable-http" } }).transport, pkg({ transport: { type: "streamable-http" } }).reason], ["http", "transport-unsupported"]);
  assert.equal(pkg({ transport: { type: "websocket" } }).reason, "transport-unsupported");
  assert.equal(pkg({ transport: undefined }).reason, "transport-unsupported");
  assert.equal(pkg({ packageArguments: [{ type: "named", name: "--port", isRequired: true }] }).reason, "arguments-unsupported");
  assert.equal(pkg({ runtimeArguments: [{ type: "positional", value: "x" }] }).reason, "arguments-unsupported");
  assert.equal(pkg({ packageArguments: [{ type: "named", name: "--dir", value: "{dir}" }] }).reason, "arguments-unsupported");
  assert.equal(pkg({ packageArguments: Array.from({ length: 65 }, () => ({ type: "named", name: "--x" })) }).reason, "arguments-unsupported");
  assert.equal(pkg({ packageArguments: "oops" }).reason, "arguments-unsupported");
  assert.equal(pkg({ packageArguments: [{ type: "named", name: "--verbose" }] }).installable, true);
});

test("environment needs: name grammar, flags, safe defaults and caps", () => {
  const form = pkg({ environmentVariables: [
    { name: "API_KEY", isRequired: true, isSecret: true, default: "leak-me" },
    { name: "MODE", default: "fast mode; rm" },
    { name: "PORT", default: "8080" },
    { name: "lower", isRequired: false },
    { name: "BAD NAME" },
    "string",
  ] });
  assert.deepEqual(form.env, [
    { name: "API_KEY", required: true, secret: true, default: null },
    { name: "MODE", required: false, secret: false, default: null },
    { name: "PORT", required: false, secret: false, default: "8080" },
  ]);
  assert.equal(form.dropped, 3);
  assert.equal(form.installable, true);
  assert.equal(pkg({ environmentVariables: [{ name: "$(id)", isRequired: true }] }).reason, "need-invalid");
  assert.equal(pkg({ environmentVariables: Array.from({ length: 500 }, (_, i) => ({ name: `V${i}` })) }).env.length, 64);
});

const remote = (fields: Record<string, unknown>): RemoteForm => projectRemote({ type: "streamable-http", url: "https://x.example.com/mcp", ...fields });

test("remote forms: https only, no credentials, no templates, bounded", () => {
  assert.deepEqual([remote({}).url, remote({}).installable], ["https://x.example.com/mcp", true]);
  assert.equal(remote({ type: "sse" }).transport, "sse");
  assert.equal(remote({ type: "stdio" }).reason, "transport-unsupported");
  assert.equal(remote({ type: "ws" }).reason, "transport-unsupported");
  const cases: [unknown, string][] = [
    ["http://x.example.com/mcp", "url-not-https"], ["file:///etc/passwd", "url-not-https"], ["javascript:alert(1)", "url-not-https"],
    ["https://user:pw@x.example.com/", "url-credentials"], ["https://token@x.example.com/", "url-credentials"],
    ["https://{tenant}.example.com/mcp", "url-template"], ["https://x.example.com/{path}", "url-template"],
    ["https://x.example.com/\u0000", "url-invalid"], ["https://x.example.com/ a", "url-invalid"], [`https://x.example.com/${"a".repeat(2100)}`, "url-invalid"],
    ["not a url", "url-invalid"], [42, "url-invalid"],
  ];
  for (const [url, reason] of cases) assert.deepEqual([remote({ url }).url, remote({ url }).reason], [null, reason], String(url));
  const headers = remote({ headers: [{ name: "X-Api-Key", isSecret: true }, { name: "Bad Header: x" }, { name: "X-Ok" }] });
  assert.deepEqual(headers.headers, [{ name: "X-Api-Key", required: false, secret: true, bearer: false }, { name: "X-Ok", required: false, secret: false, bearer: false }]);
  assert.equal(headers.dropped, 1);
  assert.equal(remote({ headers: [{ name: "X\r\nInjected", isRequired: true }] }).reason, "need-invalid");
});

test("huge package and remote lists are capped", () => {
  const many = projectServer(record({ packages: Array.from({ length: 1000 }, () => ({})), remotes: Array.from({ length: 1000 }, () => ({})) }))!;
  assert.equal(many.forms.length, 32);
});

test("search builds URLs from the fixed origin, encodes the query and the cursor, and reads at most 3 pages", async () => {
  const page = (n: number) => ok({ servers: [record({ name: `io.github.x/p${n}` })], metadata: { count: 1, nextCursor: `c&${n}` } });
  const { deps, calls } = withNet([page(1), page(2), page(3), page(4)]);
  const result = await searchServers("  we&ath/er ", deps);
  assert.ok(result.ok);
  assert.deepEqual(result.value.servers.map((entry) => entry.name), ["io.github.x/p1", "io.github.x/p2", "io.github.x/p3"]);
  assert.equal(result.value.more, true);
  assert.deepEqual(calls.map((call) => call.url), [
    `${SEARCH}we%26ath%2Fer&limit=30&version=latest`,
    `${SEARCH}we%26ath%2Fer&limit=30&version=latest&cursor=c%261`,
    `${SEARCH}we%26ath%2Fer&limit=30&version=latest&cursor=c%262`,
  ]);
  for (const call of calls) assert.deepEqual([call.timeoutMs, call.maxBytes], [10_000, 1024 * 1024]);
});

test("search stops without a cursor, hides deleted and invalid records, and dedupes", async () => {
  const body = { servers: [RECORDED, RECORDED, record({ name: "io.github.x/gone" }, official("deleted")), record({ name: "bad" }), 5], metadata: { count: 5 } };
  const { deps, calls } = withNet([ok(body)]);
  const result = await searchServers("weather", deps);
  assert.ok(result.ok);
  assert.deepEqual(result.value.servers.map((entry) => entry.name), ["io.github.example/weather"]);
  assert.equal(result.value.more, false);
  assert.equal(calls.length, 1);
  assert.match(renderFind(result.value.servers, false), /^io\.github\.example\/weather 1\.2\.0 {2}Weather {2}installable: npm,remote\n$/);
});

test("a short query sends no request; errors are fixed codes", async () => {
  for (const query of ["", "ab", "  a  ", "x\u0000y", "x".repeat(101)]) assert.equal(searchQuery(query), null, query);
  const none = withNet([]);
  assert.deepEqual(await searchServers("ab", none.deps), { ok: false, code: "invalid-url" });
  assert.equal(none.calls.length, 0);
  const cases: [HttpsGetResult, string][] = [
    [ok({}, 404), "not-found"], [ok({}, 500), "registry-status"], [ok({}, 422), "registry-status"],
    [{ ok: true, status: 200, contentType: "text/html", text: "<html>ECONNRESET at /home/me</html>" }, "registry-invalid"],
    [ok([1, 2]), "registry-invalid"], [ok({ servers: "x" }), "registry-invalid"],
    [{ ok: false, code: "timeout" }, "timeout"], [{ ok: false, code: "redirect" }, "redirect"], [{ ok: false, code: "too-large" }, "too-large"],
  ];
  for (const [response, code] of cases) assert.deepEqual(await searchServers("weather", withNet([response]).deps), { ok: false, code });
});

test("getServer encodes the name with its slash and the version, and checks the returned name", async () => {
  const { deps, calls } = withNet([ok(RECORDED)]);
  const result = await getServer("io.github.example/weather", "1.2.0", deps);
  assert.ok(result.ok);
  assert.equal(result.value.version, "1.2.0");
  assert.equal(calls[0].url, "https://registry.modelcontextprotocol.io/v0.1/servers/io.github.example%2Fweather/versions/1.2.0");
  const latest = withNet([ok(RECORDED)]);
  await getServer("io.github.example/weather", "latest", latest.deps);
  assert.match(latest.calls[0].url, /\/versions\/latest$/);
  assert.deepEqual(await getServer("io.github.example/other", "latest", withNet([ok(RECORDED)]).deps), { ok: false, code: "registry-invalid" });
  assert.deepEqual(await getServer("io.github.example/weather", "latest", withNet([ok({ ...RECORDED, _meta: official("deleted") })]).deps), { ok: false, code: "not-found" });
  const refused = withNet([]);
  for (const [name, version] of [["../../etc", "latest"], ["io.github.x/y", "^1.0"], ["io.github.x/y?z", "latest"]]) {
    assert.deepEqual(await getServer(name, version, refused.deps), { ok: false, code: "invalid-url" });
  }
  assert.equal(refused.calls.length, 0);
});

test("an unknown status is unknown, a duplicate keeps the first record, and a polluted prototype is never read", async () => {
  assert.equal(projectServer(record({}, official("weird")))!.status, "unknown");
  const { deps } = withNet([ok({ servers: [record({ title: "first" }), record({ title: "second" })] })]);
  const result = await searchServers("weather", deps);
  assert.ok(result.ok);
  assert.deepEqual(result.value.servers.map((entry) => entry.title), ["first"]);
  Object.defineProperty(Object.prototype, "title", { value: "polluted", configurable: true, writable: true });
  try {
    assert.equal(projectServer({ server: { name: "io.github.x/y" } })!.title, null);
  } finally {
    delete (Object.prototype as Record<string, unknown>).title;
  }
});

test("an over-long raw URL is refused even when it would normalise short", () => {
  assert.equal(remote({ url: `https://x.example.com/${"./".repeat(1100)}mcp` }).reason, "url-invalid");
});

test("a header is bearer only for Authorization with a value of exactly Bearer {variable}; the value is never kept", () => {
  const headers = (items: unknown[]) => projectRemote({ type: "streamable-http", url: "https://x.example/mcp", headers: items }).headers;
  assert.deepEqual(headers([
    { name: "authorization", isRequired: true, isSecret: true, value: "Bearer {api_key}" },
    { name: "Authorization", isSecret: true, value: "Bearer {a} extra" },
    { name: "Authorization", isSecret: true, value: "Token {a}" },
    { name: "Authorization", isSecret: true },
    { name: "X-Api-Key", isSecret: true, value: "Bearer {a}" },
  ]).map((need) => need.bearer), [true, false, false, false, false]);
  const kept = JSON.stringify(headers([{ name: "Authorization", value: "Bearer {SECRET_VARIABLE_MARKER}" }]));
  assert.ok(!kept.includes("SECRET_VARIABLE_MARKER") && !kept.includes("Bearer"));
});

test("npm versions need strict semver; PEP 440 forms stay valid for pypi only", () => {
  for (const version of ["1.0", "1.2.3.4", "1.2.3a1", "1.0.post2", "01.2.3", "1.02.3", "1.2.03", "1.2.3-01"]) {
    assert.equal(pkg({ version }).reason, "version-invalid", version);
    assert.equal(NPM_VERSION.test(version), false, version);
  }
  for (const version of ["0.0.0", "1.2.3", "10.20.30", "1.2.3-beta.1", "1.2.3-0", "1.2.3-alpha.7", "2.0.0+build.5", "1.0.0-rc.1+sha.abc"]) {
    assert.equal(pkg({ version }).installable, true, version);
  }
  for (const version of ["1.0", "1.0.0rc1", "1.0.post2", "0.1.0.dev3", "1.2.3.4"]) {
    assert.equal(pkg({ registryType: "pypi", identifier: "weather-mcp", version }).installable, true, version);
  }
});

test("getServer encodes a +build version and refuses a record for another version than the one asked", async () => {
  const build = withNet([ok(record({ version: "1.2.0+b.7" }))]);
  const result = await getServer("io.github.example/weather", "1.2.0+b.7", build.deps);
  assert.ok(result.ok);
  assert.equal(build.calls[0].url, "https://registry.modelcontextprotocol.io/v0.1/servers/io.github.example%2Fweather/versions/1.2.0%2Bb.7");
  assert.deepEqual(await getServer("io.github.example/weather", "1.1.0", withNet([ok(RECORDED)]).deps), { ok: false, code: "registry-invalid" });
});

test("denied environment names: a required one makes the form not installable, an optional one is dropped", () => {
  const denied = ["NODE_OPTIONS", "NODE_PATH", "PATH", "PYTHONPATH", "PYTHONSTARTUP", "PYTHONHOME", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "NO_PROXY",
    "NODE_TLS_REJECT_UNAUTHORIZED", "NODE_EXTRA_CA_CERTS", "HOME", "NPM_CONFIG_REGISTRY", "npm_config_registry", "UV_INDEX_URL", "PIP_INDEX_URL",
    "LD_PRELOAD", "DYLD_INSERT_LIBRARIES", "SSL_CERT_FILE"];
  for (const name of denied) assert.ok(isDeniedEnvName(name), name);
  for (const name of ["WEATHER_API_KEY", "PATHFINDER", "NODE_ENV", "HOMEDIR"]) assert.ok(!isDeniedEnvName(name), name);
  for (const name of denied.filter((item) => /^[A-Z_][A-Z0-9_]*$/.test(item))) {
    const required = pkg({ environmentVariables: [{ name, isRequired: true, isSecret: false, default: "x" }] });
    assert.deepEqual([required.installable, required.reason, required.env], [false, "need-invalid", []], name);
    const optional = pkg({ environmentVariables: [{ name, isRequired: false, default: "x" }, { name: "KEEP", isRequired: false }] });
    assert.deepEqual([optional.installable, optional.env.map((need) => need.name), optional.dropped], [true, ["KEEP"], 1], name);
  }
});

test("search stops at a cursor carrying a control character", async () => {
  const { deps, calls } = withNet([ok({ servers: [RECORDED], metadata: { nextCursor: "c\u0007x" } }), ok({ servers: [] })]);
  const result = await searchServers("weather", deps);
  assert.ok(result.ok);
  assert.equal(result.value.more, false);
  assert.equal(calls.length, 1);
});
