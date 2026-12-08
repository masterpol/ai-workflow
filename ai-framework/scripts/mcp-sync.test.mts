import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { LEDGER_PATH, MAX_LEDGER_BYTES, MAX_LEDGER_RECORDS, SYNC_FIX_LINES, buildSyncPlan, isLedgerRecords, ledgerRecordsFor, readLedger, renderSyncPlan, serializeLedger, writeLedger } from "./mcp-sync.mts";
import type { LedgerRecord, SyncPlan, SyncRow } from "./mcp-sync.mts";
import { main } from "./mcp.mts";
import { readVendorEntries } from "./mcp-vendors.mts";
import { captureIo, createTestDeps, spawnSync, tempFixture, toonFixtureText, urlPath } from "./runtime/test-helpers.mts";
import type { RuntimeDeps } from "./runtime/types.mts";

const base = createTestDeps();
const { fs, path } = base;
const MARKER = "SECRET-PARSER-MARKER";
const HASH = "a".repeat(64);
const AT = "2026-12-08T10:00:00.000Z";

const projectRecord: LedgerRecord = { server: "docs", vendor: "claude-code", scope: "project", config: "project:.mcp.json", home: null, hash: HASH, adoptedAt: AT };
const userRecord: LedgerRecord = { server: "docs", vendor: "codex", scope: "user", config: "user:$CODEX_HOME/config.toml", home: "/home/u", hash: "b".repeat(64), adoptedAt: AT };
const localRecord: LedgerRecord = { server: "search", vendor: "claude-code", scope: "local", config: "local:~/.claude.json", home: "/home/u", projectKey: "/work/p", hash: "c".repeat(64), adoptedAt: AT };
const valid = [projectRecord, userRecord, localRecord];

const ledgerText = (records: unknown, extra: Record<string, unknown> = {}): string => JSON.stringify({ schemaVersion: 1, records, ...extra });

function project(t: TestContext, files: Record<string, string> = {}): string {
  const root = tempFixture(base, files);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, "project");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

const withFs = (overrides: Partial<RuntimeDeps["fs"]>): RuntimeDeps => ({ ...base, fs: { ...base.fs, ...overrides } });
const fail = (code: string): never => { throw Object.assign(new Error(MARKER), { code }); };
const mcpDir = (dir: string): string => path.join(dir, ".project/mcp");
const ledgerFile = (dir: string): string => path.join(dir, LEDGER_PATH);
/** A ledger as the writer leaves it: private (0600). */
const putLedger = (dir: string, text: string): void => { fs.writeFileSync(ledgerFile(dir), text); fs.chmodSync(ledgerFile(dir), 0o600); };

/** One rule broken per case; every case must be rejected by the reader and by the writer. */
const BROKEN: [string, unknown][] = [
  ["extra record key", { ...projectRecord, note: "x" }],
  ["missing hash", (({ hash: _hash, ...rest }) => rest)(projectRecord)],
  ["bad server name", { ...projectRecord, server: "Docs" }],
  ["bad vendor id", { ...projectRecord, vendor: "claude_code" }],
  ["unknown scope", { ...projectRecord, scope: "global" }],
  ["label of another vendor", { ...projectRecord, config: "project:.codex/config.toml" }],
  ["label of another scope", { ...localRecord, config: "user:~/.claude.json" }],
  ["unknown label", { ...userRecord, config: "user:~/elsewhere.toml" }],
  ["vendor without adapter", { ...projectRecord, vendor: "zed" }],
  ["vendor named like a prototype key", { ...projectRecord, vendor: "constructor" }],
  ["project scope with a home", { ...projectRecord, home: "/home/u" }],
  ["user scope without a home", { ...userRecord, home: null }],
  ["relative home", { ...userRecord, home: "home/u" }],
  ["home with a control character", { ...userRecord, home: "/home/u\n" }],
  ["home too long", { ...userRecord, home: `/${"h".repeat(4096)}` }],
  ["projectKey outside local scope", { ...userRecord, projectKey: "/work/p" }],
  ["local scope without projectKey", (({ projectKey: _key, ...rest }) => rest)(localRecord)],
  ["relative projectKey", { ...localRecord, projectKey: "work/p" }],
  ["uppercase hash", { ...projectRecord, hash: "A".repeat(64) }],
  ["short hash", { ...projectRecord, hash: "a".repeat(63) }],
  ["non-UTC adoptedAt", { ...projectRecord, adoptedAt: "2026-12-08T10:00:00+01:00" }],
  ["impossible adoptedAt", { ...projectRecord, adoptedAt: "2026-13-08T10:00:00Z" }],
  ["record not an object", "docs"],
];

test("every schema rule rejects the ledger with the fixed invalid code, and the writer refuses the same records", (t) => {
  const dir = project(t);
  for (const [name, record] of BROKEN) {
    fs.mkdirSync(mcpDir(dir), { recursive: true });
    putLedger(dir, ledgerText([projectRecord, record]));
    assert.deepEqual(readLedger(dir, base), { status: "unreadable", code: "invalid" }, name);
    fs.rmSync(ledgerFile(dir));
    assert.deepEqual(writeLedger(dir, [record as LedgerRecord], base), { status: "refused", code: "invalid-records" }, name);
    assert.ok(!fs.existsSync(ledgerFile(dir)), name);
  }
  // The valid baseline itself passes, so each case above fails only for its own rule.
  putLedger(dir, ledgerText(valid));
  assert.equal(readLedger(dir, base).status, "read");
});

test("the ledger's own shape is strict: version, top-level keys, record list and duplicate targets", (t) => {
  const dir = project(t);
  fs.mkdirSync(mcpDir(dir), { recursive: true });
  const cases: [string, string][] = [
    ["schema version 2", JSON.stringify({ schemaVersion: 2, records: valid })],
    ["extra top-level key", ledgerText(valid, { owner: "me" })],
    ["records not a list", ledgerText({})],
    ["not an object", "[]"],
    ["duplicate target", ledgerText([projectRecord, { ...projectRecord, hash: "d".repeat(64) }])],
    ["duplicate local target", ledgerText([localRecord, { ...localRecord, home: "/home/other" }])],
  ];
  for (const [name, text] of cases) {
    putLedger(dir, text);
    assert.deepEqual(readLedger(dir, base), { status: "unreadable", code: "invalid" }, name);
  }
  // Same server and target except the project key: two local entries, both valid.
  putLedger(dir, ledgerText([localRecord, { ...localRecord, projectKey: "/work/q" }]));
  assert.equal(readLedger(dir, base).status, "read");
  assert.deepEqual(writeLedger(dir, [projectRecord, projectRecord], base), { status: "refused", code: "invalid-records" });
});

test("at most 64 x 4 x 5 records are accepted", () => {
  const many = (count: number): LedgerRecord[] => Array.from({ length: count }, (_, index) => ({ ...projectRecord, server: `s${index}` }));
  assert.equal(MAX_LEDGER_RECORDS, 1280);
  assert.equal(isLedgerRecords(many(MAX_LEDGER_RECORDS), base), true);
  assert.equal(isLedgerRecords(many(MAX_LEDGER_RECORDS + 1), base), false);
});

test("absent, refused, unparseable, invalid and oversize ledgers read apart, with fixed codes only", (t) => {
  const dir = project(t);
  assert.deepEqual(readLedger(dir, base), { status: "absent", records: [] });
  fs.mkdirSync(mcpDir(dir), { recursive: true });
  putLedger(dir, `{"schemaVersion":1,"records":[${MARKER}`);
  const unparseable = readLedger(dir, base);
  assert.deepEqual(unparseable, { status: "unreadable", code: "unparseable" });
  assert.ok(!JSON.stringify(unparseable).includes(MARKER));
  putLedger(dir, ledgerText(valid).padEnd(MAX_LEDGER_BYTES + 1, " "));
  assert.deepEqual(readLedger(dir, base), { status: "unreadable", code: "oversize" });
  fs.rmSync(ledgerFile(dir));
  fs.writeFileSync(path.join(dir, "real.json"), ledgerText(valid));
  fs.symlinkSync(path.join(dir, "real.json"), ledgerFile(dir));
  assert.deepEqual(readLedger(dir, base), { status: "unreadable", code: "symlink" });
});

test("an unreadable ledger blocks every vendor; a readable one filters by vendor", () => {
  assert.equal(ledgerRecordsFor({ status: "unreadable", code: "invalid" }, "codex"), "blocked");
  assert.equal(ledgerRecordsFor({ status: "unreadable", code: "symlink" }, "claude-code"), "blocked");
  assert.deepEqual(ledgerRecordsFor({ status: "absent", records: [] }, "codex"), []);
  assert.deepEqual(ledgerRecordsFor({ status: "read", records: valid }, "claude-code"), [projectRecord, localRecord]);
});

test("a round trip returns the records sorted, and the text does not depend on input order", (t) => {
  const dir = project(t);
  assert.deepEqual(writeLedger(dir, [localRecord, userRecord, projectRecord], base), { status: "written" });
  const read = readLedger(dir, base);
  assert.equal(read.status, "read");
  // `valid` is already in target order: server, then vendor, scope, config and project key.
  assert.deepEqual(read.status === "read" && read.records, valid);
  assert.equal(fs.readFileSync(ledgerFile(dir)), serializeLedger([...valid].reverse()));
  assert.equal(serializeLedger(valid), serializeLedger([userRecord, localRecord, projectRecord]));
  assert.deepEqual(writeLedger(dir, [], base), { status: "written" });
  assert.deepEqual(readLedger(dir, base), { status: "read", records: [] });
});

test("the writer never replaces a foreign or corrupt file", (t) => {
  for (const text of ["hello", "{}", ledgerText([{ ...projectRecord, hash: "x" }]), `${ledgerText(valid)}`.padEnd(MAX_LEDGER_BYTES + 1, " ")]) {
    const dir = project(t, {});
    fs.mkdirSync(mcpDir(dir), { recursive: true });
    putLedger(dir, text);
    assert.deepEqual(writeLedger(dir, valid, base), { status: "refused", code: "foreign" });
    assert.equal(fs.readFileSync(ledgerFile(dir)), text);
    assert.deepEqual(fs.readdirSync(mcpDir(dir)), ["managed.json"]);
  }
  // A valid previous ledger is replaced.
  const dir = project(t);
  assert.deepEqual(writeLedger(dir, [projectRecord], base), { status: "written" });
  assert.deepEqual(writeLedger(dir, valid, base), { status: "written" });
  assert.equal(readLedger(dir, base).status, "read");
});

test("the ledger is written 0600, also over a looser previous file and under a strict umask", (t) => {
  const dir = project(t);
  assert.deepEqual(writeLedger(dir, valid, base), { status: "written" });
  assert.equal(fs.statSync(ledgerFile(dir)).mode & 0o777, 0o600);
  fs.chmodSync(ledgerFile(dir), 0o644);
  assert.deepEqual(writeLedger(dir, [projectRecord], base), { status: "written" });
  assert.equal(fs.statSync(ledgerFile(dir)).mode & 0o777, 0o600);
  // An open that drops the owner's write bit (as a strict umask would) still ends at exactly 0600.
  const strict = withFs({ openSync: (file, flags, mode) => base.fs.openSync(file, flags, typeof mode === "number" ? mode & 0o400 : mode) });
  assert.deepEqual(writeLedger(dir, valid, strict), { status: "written" });
  assert.equal(fs.statSync(ledgerFile(dir)).mode & 0o777, 0o600);
});

test("a held config lock refuses the write and leaves the lock alone; the writer releases its own lock", (t) => {
  const dir = project(t);
  const lock = path.join(dir, "ai-workflow.toon.lock");
  fs.writeFileSync(lock, "");
  assert.deepEqual(writeLedger(dir, valid, base), { status: "refused", code: "lock-busy" });
  assert.ok(fs.existsSync(lock));
  assert.ok(!fs.existsSync(mcpDir(dir)));
  fs.rmSync(lock);
  assert.deepEqual(writeLedger(dir, valid, base), { status: "written" });
  assert.ok(!fs.existsSync(lock));
  putLedger(dir, "foreign");
  assert.deepEqual(writeLedger(dir, valid, base), { status: "refused", code: "foreign" });
  assert.ok(!fs.existsSync(lock));
  const broken = withFs({ writeFileSync: (file, data, options) => file === lock ? fail("EACCES") : base.fs.writeFileSync(file, data, options) });
  assert.deepEqual(writeLedger(dir, valid, broken), { status: "refused", code: "lock-failed" });
});

test("a failed write leaves no temp file, the previous ledger and no lock", (t) => {
  const dir = project(t);
  assert.deepEqual(writeLedger(dir, [projectRecord], base), { status: "written" });
  const previous = fs.readFileSync(ledgerFile(dir));
  const cases: [string, RuntimeDeps][] = [
    ["write", withFs({ writeFileSync: (file, data, options) => typeof file === "number" ? fail("EIO") : base.fs.writeFileSync(file, data, options) })],
    ["fsync", withFs({ fsyncSync: () => fail("EIO") })],
    ["rename", withFs({ renameSync: () => fail("EIO") })],
  ];
  for (const [name, deps] of cases) {
    assert.deepEqual(writeLedger(dir, valid, deps), { status: "refused", code: "write-failed" }, name);
    assert.deepEqual(fs.readdirSync(mcpDir(dir)), ["managed.json"], name);
    assert.equal(fs.readFileSync(ledgerFile(dir)), previous, name);
    assert.ok(!fs.existsSync(path.join(dir, "ai-workflow.toon.lock")), name);
  }
});

test("git ignores .project/mcp/managed.json in this repository", (t) => {
  const repo = path.resolve(path.dirname(urlPath(import.meta.url)), "../..");
  const result = spawnSync("git", ["check-ignore", "-q", LEDGER_PATH], { cwd: repo });
  if ((result.error as { code?: string } | undefined)?.code === "ENOENT") return t.skip("git is not installed");
  if (spawnSync("git", ["rev-parse", "--is-inside-work-tree"], { cwd: repo }).status !== 0) return t.skip("not a Git checkout (a review copy)");
  assert.equal(result.status, 0);
});

// ---- sync preview ----

interface ToonServer { id: string; vendors: string[] | "all"; scope?: string; transport?: string; source?: string }
const syncToon = (servers: ToonServer[]): string => toonFixtureText().replace("doctor:", [
  "  mcp:", "    servers:",
  ...servers.flatMap(({ id, vendors, scope, transport, source }) => [
    `      ${id}:`, `        transport: ${transport ?? "stdio"}`,
    vendors === "all" ? "        vendors: all" : `        vendors[${vendors.length}]: ${vendors.join(",")}`,
    ...(scope ? [`        scope: ${scope}`] : []),
    ...(source ? [`        source: ${source}`] : []),
  ]),
  "doctor:",
].join("\n"));
const servers = (map: Record<string, unknown>): string => JSON.stringify({ mcpServers: map });

interface SyncFixture {
  project: string;
  home: string;
  root: string;
  deps: (env?: Record<string, string>) => RuntimeDeps;
  plan: (env?: Record<string, string>) => SyncPlan;
  run: (args: string[], env?: Record<string, string>) => { code: number; out: string; err: string };
  hashOf: (vendor: string, config: string, server: string, env?: Record<string, string>) => string;
  ledger: (records: LedgerRecord[]) => void;
}

/** A project (claude-code detected through CLAUDE.md) and a temp home; HOME is always the temp one. */
function syncFixture(t: TestContext, files: Record<string, string>): SyncFixture {
  const root = tempFixture(base, { "project/CLAUDE.md": "x", ...files });
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const projectDir = path.join(root, "project");
  const home = path.join(root, "home");
  fs.mkdirSync(home, { recursive: true });
  const refuse = (): never => { throw new Error("sync must not spawn a child process"); };
  const deps = (env: Record<string, string> = {}): RuntimeDeps => ({ ...createTestDeps({ HOME: home, ...env }), child: { run: refuse, runSync: refuse, runBytesSync: refuse } });
  const roots = { project: projectDir, home };
  return {
    project: projectDir, home, root, deps,
    plan: (env) => buildSyncPlan(roots, deps(env)),
    run: (args, env) => {
      const captured = captureIo(deps(env));
      const code = main(["sync", "--root", projectDir, ...args], captured);
      return { code, out: captured.out.join(""), err: captured.err.join("") };
    },
    hashOf: (vendor, config, server, env) => {
      const reading = readVendorEntries(vendor, roots, deps(env)).find((item) => item.config === config);
      assert.ok(reading?.status === "read" && reading.entries.has(server), `${vendor} ${config} ${server}`);
      return reading.status === "read" ? reading.entries.get(server)! : "";
    },
    ledger: (records) => {
      fs.mkdirSync(path.join(projectDir, ".project/mcp"), { recursive: true });
      fs.writeFileSync(path.join(projectDir, LEDGER_PATH), serializeLedger(records));
      fs.chmodSync(path.join(projectDir, LEDGER_PATH), 0o600);
    },
  };
}

const owned = (server: string, hash: string, fields: Partial<LedgerRecord> = {}): LedgerRecord =>
  ({ server, vendor: "claude-code", scope: "project", config: "project:.mcp.json", home: null, hash, adoptedAt: AT, ...fields });
const row = (group: SyncRow["group"], server: string | null, vendor: string, scope: SyncRow["scope"], config: string | null, code: string | null = null): SyncRow =>
  ({ group, server, vendor, scope, config, shared: scope === "project" && config !== null, code });

test("sync refuses without a toon, with an invalid toon, without an MCP section and with unresolved vendors", (t) => {
  const fixture = syncFixture(t, {});
  const toon = path.join(fixture.project, "ai-workflow.toon");
  const cases: [string | null, string, string | null][] = [
    [null, "toon-missing", null],
    [`${toonFixtureText()}\nnot toon: ${MARKER}\n`, "toon-invalid", "PARSER-UNRECOGNIZED"],
    [toonFixtureText({ schemaVersion: 2 }), "toon-invalid", "CONFIG-SCHEMA-VERSION-UNKNOWN"],
    [toonFixtureText(), "no-mcp-section", null],
  ];
  for (const [text, code, configCode] of cases) {
    if (text === null) fs.rmSync(toon, { force: true });
    else fs.writeFileSync(toon, text);
    const json = fixture.run(["--json"]);
    assert.equal(json.code, 2, code);
    assert.deepEqual(JSON.parse(json.out), { schemaVersion: 1, status: "refused", refusal: { code, configCode }, digest: null, rows: [], invalidNameCount: 0, unsupportedVendors: [] }, code);
    const text2 = fixture.run([]);
    assert.equal(text2.code, 2);
    assert.equal(text2.out, `sync refused (${code}${configCode ? ` ${configCode}` : ""}): ${SYNC_FIX_LINES[code as keyof typeof SYNC_FIX_LINES]}\n`);
    assert.ok(!(json.out + text2.out + json.err).includes(MARKER), code);
  }
  fs.writeFileSync(toon, syncToon([{ id: "docs", vendors: ["claude-code"] }]));
  fs.mkdirSync(path.join(fixture.project, ".project/skills"), { recursive: true });
  fs.writeFileSync(path.join(fixture.project, ".project/skills/vendors.json"), `{ ${MARKER}`);
  const unresolved = fixture.run(["--json"]);
  assert.equal(unresolved.code, 2);
  assert.deepEqual(JSON.parse(unresolved.out).refusal, { code: "vendors-unresolved", configCode: null });
  assert.ok(!unresolved.out.includes(MARKER));
});

test("sync puts each target in exactly one group: adopt, own, remove, missing, changed, unchanged", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([
      { id: "docs", vendors: ["claude-code"] }, { id: "search", vendors: ["claude-code"], scope: "user" }, { id: "kept", vendors: ["claude-code"] },
      { id: "edited", vendors: ["claude-code"] }, { id: "lost", vendors: ["claude-code"] }, { id: "notes", vendors: ["codex"] },
    ]),
    "project/.mcp.json": servers({ docs: { command: "a" }, stray: { command: "b" }, dropped: { command: "c" }, edited: { command: "d" }, kept: { command: "e" } }),
  });
  const hash = (server: string) => fixture.hashOf("claude-code", "project:.mcp.json", server);
  fixture.ledger([
    owned("dropped", hash("dropped")), owned("edited", "f".repeat(64)), owned("kept", hash("kept")),
    owned("lost", "e".repeat(64)), owned("gone", "d".repeat(64)),
  ]);
  const plan = fixture.plan();
  assert.equal(plan.status, "planned");
  assert.deepEqual(plan.rows, [
    row("adopt", "stray", "claude-code", "project", "project:.mcp.json"),
    row("own", "docs", "claude-code", "project", "project:.mcp.json"),
    row("remove", "dropped", "claude-code", "project", "project:.mcp.json"),
    // Owned but already gone, and no longer listed: nothing is left to delete, only the record.
    row("remove", "gone", "claude-code", "project", "project:.mcp.json"),
    // Owned, gone, still listed: missing at its recorded target; ownership stays.
    row("missing", "lost", "claude-code", "project", "project:.mcp.json"),
    // Listed and in no config: the toon's scope is shown, no file.
    row("missing", "search", "claude-code", "user", null),
    row("missing", "notes", "codex", null, null),
    row("changed", "edited", "claude-code", "project", "project:.mcp.json"),
    row("unchanged", "kept", "claude-code", "project", "project:.mcp.json"),
  ]);
  assert.equal(fixture.run([]).code, 1);
});

test("sync exits 0 when every row is unchanged or skipped, and says so for an empty plan", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "kept", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ kept: { command: "e" } }),
  });
  fixture.ledger([owned("kept", fixture.hashOf("claude-code", "project:.mcp.json", "kept")), owned("away", HASH, { scope: "user", config: "user:~/.claude.json", home: "/other/home" })]);
  const result = fixture.run(["--json"]);
  assert.equal(result.code, 0);
  assert.deepEqual((JSON.parse(result.out) as SyncPlan).rows.map((item) => item.group), ["skipped-other-home", "unchanged"]);
  fixture.ledger([]);
  fs.writeFileSync(path.join(fixture.project, "ai-workflow.toon"), syncToon([]));
  fs.rmSync(path.join(fixture.project, ".mcp.json"));
  const empty = fixture.run([]);
  assert.equal(empty.code, 0);
  assert.match(empty.out, /No MCP servers in the toon, the vendor configs or the ledger\./);
});

test("an unreadable vendor config blocks only that vendor, with blocked rows only", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: ["claude-code", "codex"] }]),
    "project/.mcp.json": `{ ${MARKER}`,
    "project/.codex/config.toml": '[mcp_servers.stray]\ncommand = "x"\n',
  });
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), servers({ dropped: { command: "c" }, other: {} }));
  // The ledger owns a user entry the toon no longer lists: with the project config unreadable it is never a removal.
  fixture.ledger([owned("dropped", fixture.hashOf("claude-code", "user:~/.claude.json", "dropped"), { scope: "user", config: "user:~/.claude.json", home: fixture.home })]);
  const plan = fixture.plan();
  assert.deepEqual(plan.rows.filter((item) => item.vendor === "claude-code"), [row("blocked", null, "claude-code", "project", "project:.mcp.json", "unparseable")]);
  assert.deepEqual(plan.rows.filter((item) => item.vendor === "codex").map((item) => item.group), ["adopt", "missing"]);
  assert.ok(!renderSyncPlan(plan).includes(MARKER));
});

test("an unreadable ledger blocks every vendor and plans nothing else (R1)", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: ["claude-code", "codex"] }]),
    "project/.mcp.json": servers({ stray: {} }),
    [`project/${LEDGER_PATH}`]: { content: `{ ${MARKER}`, mode: 0o600 },
  });
  const plan = fixture.plan();
  assert.deepEqual(plan.rows, [
    row("blocked", null, "claude-code", null, LEDGER_PATH, "unparseable"),
    row("blocked", null, "codex", null, LEDGER_PATH, "unparseable"),
  ]);
  const result = fixture.run([]);
  assert.equal(result.code, 1);
  assert.ok(!result.out.includes(MARKER));
});

test("a ledger record for another home, relocation or project key is skipped, never removed", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([]),
    "codex-a/config.toml": '[mcp_servers.tool]\ncommand = "x"\n',
  });
  const env = { CODEX_HOME: path.join(fixture.root, "codex-a") };
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), JSON.stringify({ mcpServers: { mine: {} }, projects: { [fixture.project]: { mcpServers: { local: {} } } } }));
  const toolHash = fixture.hashOf("codex", "user:$CODEX_HOME/config.toml", "tool", env);
  const mineHash = fixture.hashOf("claude-code", "user:~/.claude.json", "mine");
  const localHash = fixture.hashOf("claude-code", "local:~/.claude.json", "local");
  fixture.ledger([
    // Same label, another directory in CODEX_HOME.
    { server: "tool", vendor: "codex", scope: "user", config: "user:$CODEX_HOME/config.toml", home: path.join(fixture.root, "codex-b"), hash: toolHash, adoptedAt: AT },
    // Recorded without CODEX_HOME: this run resolves the relocated label instead.
    { server: "tool", vendor: "codex", scope: "user", config: "user:~/.codex/config.toml", home: fixture.home, hash: toolHash, adoptedAt: AT },
    owned("mine", mineHash, { scope: "user", config: "user:~/.claude.json", home: "/another/home" }),
    owned("local", localHash, { scope: "local", config: "local:~/.claude.json", home: fixture.home, projectKey: "/another/project" }),
  ]);
  const plan = fixture.plan(env);
  assert.deepEqual(plan.rows, [
    // The live entries are not owned under this run's home: offered for adoption, never removed.
    row("adopt", "local", "claude-code", "local", "local:~/.claude.json"),
    row("adopt", "mine", "claude-code", "user", "user:~/.claude.json"),
    row("adopt", "tool", "codex", "user", "user:$CODEX_HOME/config.toml"),
    row("skipped-other-home", "local", "claude-code", "local", "local:~/.claude.json"),
    row("skipped-other-home", "mine", "claude-code", "user", "user:~/.claude.json"),
    row("skipped-other-home", "tool", "codex", "user", "user:$CODEX_HOME/config.toml"),
    row("skipped-other-home", "tool", "codex", "user", "user:~/.codex/config.toml"),
  ]);
  // Under the recorded home, the same record is the target again, and the toon lacks it: remove.
  fixture.ledger([owned("mine", mineHash, { scope: "user", config: "user:~/.claude.json", home: fixture.home })]);
  assert.deepEqual(fixture.plan(env).rows.filter((item) => item.server === "mine"), [row("remove", "mine", "claude-code", "user", "user:~/.claude.json")]);
});

test("project-scope rows are marked shared and the text says the files are tracked", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([]),
    "project/.mcp.json": servers({ team: {} }),
    "project/.codex/config.toml": "[mcp_servers.team]\n",
    "project/opencode.json": JSON.stringify({ mcp: { servers: { team: {} } } }),
    "project/.opencode/README": "detected",
    "project/.cursor/mcp.json": servers({ team: {} }),
  });
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), servers({ solo: {} }));
  const plan = fixture.plan();
  const shared = plan.rows.filter((item) => item.shared).map((item) => item.config);
  assert.deepEqual(shared, ["project:.mcp.json", "project:.codex/config.toml", "project:.cursor/mcp.json", "project:opencode.json"]);
  assert.deepEqual(plan.rows.filter((item) => !item.shared).map((item) => item.config), ["user:~/.claude.json"]);
  const text = renderSyncPlan(plan);
  assert.match(text, /^adopt: team {2}claude-code {2}project:\.mcp\.json \(shared, tracked file\)$/m);
  assert.match(text, /^adopt: solo {2}claude-code {2}user:~\/\.claude\.json$/m);
  assert.match(text, /^Shared rows name project files tracked in Git/m);
});

test("the plan digest is stable for the same inputs and changes with the toon, a vendor entry or the ledger", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "kept", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ kept: { env: { K: "1" } }, stray: { env: { K: "1" } } }),
  });
  fixture.ledger([owned("kept", fixture.hashOf("claude-code", "project:.mcp.json", "kept"))]);
  const first = fixture.plan();
  assert.match(first.digest ?? "", /^sha256:[0-9a-f]{16}$/);
  assert.equal(fixture.plan().digest, first.digest);
  assert.match(renderSyncPlan(first), new RegExp(`plan ${first.digest}\\.`));
  const digestAfter = (change: () => void, undo: () => void): string | null => { change(); const digest = fixture.plan().digest; undo(); return digest; };
  const write = (file: string, text: string) => () => fs.writeFileSync(path.join(fixture.project, file), text);
  const toon = fs.readFileSync(path.join(fixture.project, "ai-workflow.toon"));
  const config = fs.readFileSync(path.join(fixture.project, ".mcp.json"));
  const ledger = fs.readFileSync(path.join(fixture.project, LEDGER_PATH));
  // A value change in an adopt row's entry keeps every row the same: only its hash moves the digest.
  const valueChange = () => fs.writeFileSync(path.join(fixture.project, ".mcp.json"), servers({ kept: { env: { K: "1" } }, stray: { env: { K: "2" } } }));
  valueChange();
  assert.deepEqual(fixture.plan().rows, first.rows);
  write(".mcp.json", config)();
  const changes: [string, () => void, () => void][] = [
    ["toon", write("ai-workflow.toon", syncToon([{ id: "kept", vendors: ["claude-code"], scope: "project" }])), write("ai-workflow.toon", toon)],
    ["vendor entry", valueChange, write(".mcp.json", config)],
    ["ledger hash", () => fixture.ledger([owned("kept", HASH)]), write(LEDGER_PATH, ledger)],
  ];
  for (const [name, change, undo] of changes) assert.notEqual(digestAfter(change, undo), first.digest, name);
  assert.equal(fixture.plan().digest, first.digest);
  // A recorded hash that differs from the live one in another way keeps the rows (changed) and still moves the digest.
  fixture.ledger([owned("kept", HASH)]);
  const changed = fixture.plan();
  fixture.ledger([owned("kept", "b".repeat(64))]);
  assert.deepEqual(fixture.plan().rows, changed.rows);
  assert.notEqual(fixture.plan().digest, changed.digest);
});

test("the digest also moves with toon fields, ignored names, unsupported vendors and the home, even when every row stays the same", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "kept", vendors: ["claude-code", "codex"] }]),
    "project/.mcp.json": servers({ kept: {} }),
  });
  const first = fixture.plan();
  const toon = fs.readFileSync(path.join(fixture.project, "ai-workflow.toon"));
  const config = fs.readFileSync(path.join(fixture.project, ".mcp.json"));
  const write = (file: string, text: string): void => fs.writeFileSync(path.join(fixture.project, file), text);
  const variants: [string, () => void][] = [
    ["transport", () => write("ai-workflow.toon", syncToon([{ id: "kept", vendors: ["claude-code", "codex"], transport: "http" }]))],
    ["source", () => write("ai-workflow.toon", syncToon([{ id: "kept", vendors: ["claude-code", "codex"], source: "adopted" }]))],
    ["vendor order", () => write("ai-workflow.toon", syncToon([{ id: "kept", vendors: ["codex", "claude-code"] }]))],
    ["unsupported vendor", () => write("ai-workflow.toon", syncToon([{ id: "kept", vendors: ["claude-code", "codex", "zed"] }]))],
    ["ignored name", () => write(".mcp.json", servers({ kept: {}, "Bad Name": {} }))],
  ];
  for (const [name, change] of variants) {
    change();
    const plan = fixture.plan();
    write("ai-workflow.toon", toon.toString());
    write(".mcp.json", config.toString());
    assert.deepEqual(plan.rows, first.rows, `${name}: rows stay the same`);
    assert.notEqual(plan.digest, first.digest, name);
  }
  // The same user config under two homes plans the same rows but must not share a digest (A2b applies by digest).
  const other = path.join(fixture.root, "other-home");
  fs.mkdirSync(other);
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), servers({ solo: {} }));
  fs.writeFileSync(path.join(other, ".claude.json"), servers({ solo: {} }));
  const here = buildSyncPlan({ project: fixture.project, home: fixture.home }, fixture.deps());
  const there = buildSyncPlan({ project: fixture.project, home: other }, fixture.deps({ HOME: other }));
  assert.deepEqual(there.rows, here.rows);
  assert.notEqual(there.digest, here.digest);
});

test("a ledger with group or other permission bits is not trusted: a committed ledger blocks every vendor", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "kept", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ kept: {} }),
  });
  fixture.ledger([owned("kept", fixture.hashOf("claude-code", "project:.mcp.json", "kept"))]);
  assert.equal(readLedger(fixture.project, fixture.deps()).status, "read");
  for (const mode of [0o644, 0o640, 0o604, 0o660]) {
    fs.chmodSync(path.join(fixture.project, LEDGER_PATH), mode);
    assert.deepEqual(readLedger(fixture.project, fixture.deps()), { status: "unreadable", code: "not-private" }, mode.toString(8));
    const plan = fixture.plan();
    assert.ok(plan.rows.length > 0 && plan.rows.every((item) => item.group === "blocked" && item.code === "not-private"), mode.toString(8));
  }
});

test("the --json schema is pinned and carries no hash, home or value", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "kept", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ kept: {}, stray: {} }),
  });
  fixture.ledger([owned("kept", fixture.hashOf("claude-code", "project:.mcp.json", "kept"))]);
  const result = fixture.run(["--json"]);
  assert.equal(result.code, 1);
  const plan = JSON.parse(result.out) as Record<string, unknown>;
  assert.deepEqual(Object.keys(plan), ["schemaVersion", "status", "refusal", "digest", "rows", "invalidNameCount", "unsupportedVendors"]);
  for (const item of plan.rows as Record<string, unknown>[]) assert.deepEqual(Object.keys(item), ["group", "server", "vendor", "scope", "config", "shared", "code"]);
  for (const hash of [fixture.hashOf("claude-code", "project:.mcp.json", "kept"), fixture.hashOf("claude-code", "project:.mcp.json", "stray")]) {
    assert.ok(!result.out.includes(hash.slice(0, 16)));
  }
  assert.ok(!result.out.includes(fixture.home) && !result.out.includes(fixture.project));
});

test("vendor discovery feeds servers listed for all vendors; vendors without an adapter are only named", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: "all" }, { id: "solo", vendors: ["zed"] }]),
    "project/.codex/config.toml": "[mcp_servers.docs]\n",
  });
  const plan = fixture.plan();
  assert.deepEqual(plan.rows, [row("own", "docs", "codex", "project", "project:.codex/config.toml"), row("missing", "docs", "claude-code", null, null)]);
  assert.deepEqual(plan.unsupportedVendors, ["zed"]);
  assert.match(renderSyncPlan(plan), /^no MCP adapter: zed$/m);
});

test("the preview writes nothing: every file keeps its bytes and no file appears", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "kept", vendors: ["claude-code", "codex"] }]),
    "project/.mcp.json": servers({ kept: {}, stray: {} }),
    "project/.codex/config.toml": "[mcp_servers.stray]\n",
  });
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), servers({ solo: {} }));
  fixture.ledger([owned("kept", fixture.hashOf("claude-code", "project:.mcp.json", "kept")), owned("gone", HASH)]);
  const snapshot = (): Record<string, string> => {
    const result: Record<string, string> = {};
    const walk = (dir: string): void => {
      for (const entry of fs.readdirEntriesSync(dir)) {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(file);
        else result[file] = base.crypto.sha256Hex(fs.readBytesSync(file));
      }
    };
    walk(fixture.root);
    return result;
  };
  const before = snapshot();
  assert.equal(fixture.run([]).code, 1);
  assert.equal(fixture.run(["--json"]).code, 1);
  assert.deepEqual(snapshot(), before);
});

test("secret values in vendor entries and hostile server names never reach text or --json", (t) => {
  const SECRET = "SYNC-SECRET-VALUE";
  const entry = { command: "npx", args: ["-y", SECRET], env: { TOKEN: SECRET }, headers: { Authorization: `Bearer ${SECRET}` }, url: `https://${SECRET}.example` };
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: ["claude-code", "codex", "opencode"] }]),
    "project/.mcp.json": servers({ docs: entry, [`bad\u001b[31m${SECRET}`]: entry, Upper: entry }),
    "project/.codex/config.toml": `[mcp_servers.docs]\ncommand = "${SECRET}"\nurl = "https://${SECRET}.example"\n[mcp_servers.docs.env]\nTOKEN = "${SECRET}"\n`,
    "project/opencode.json": JSON.stringify({ mcp: { servers: { docs: { ...entry, command: [SECRET] } } } }),
  });
  for (const args of [[], ["--json"]]) {
    const result = fixture.run(args);
    assert.ok(!(result.out + result.err).includes(SECRET), args.join(" "));
    assert.ok(!result.out.includes("\u001b") && !result.out.includes("Upper"), args.join(" "));
  }
  const plan = fixture.plan();
  assert.equal(plan.invalidNameCount, 2);
  assert.match(renderSyncPlan(plan), /^invalid-name: 2 server name\(s\) not shown$/m);
});

test("the text render allow-lists names again, whatever plan it is given", () => {
  const plan: SyncPlan = {
    schemaVersion: 1, status: "planned", refusal: null, digest: "sha256:0000000000000000", invalidNameCount: 0, unsupportedVendors: [`x\u001b${MARKER}`],
    rows: [{ group: "adopt", server: `bad\u001b[31m${MARKER}`, vendor: `Vendor${MARKER}`, scope: "user", config: "user:~/.claude.json", shared: false, code: null }],
  };
  const text = renderSyncPlan(plan);
  assert.ok(!text.includes(MARKER) && !text.includes("\u001b"));
  assert.match(text, /^adopt: invalid-name {2}invalid-name {2}user:~\/\.claude\.json$/m);
});

test("sync takes only --json and --root: --apply and unknown flags are usage errors with exit 2", (t) => {
  const fixture = syncFixture(t, { "project/ai-workflow.toon": syncToon([]) });
  for (const args of [["--apply"], ["--vendor", "codex"], [`--${MARKER}`]]) {
    const result = fixture.run(args);
    assert.equal(result.code, 2, args.join(" "));
    assert.equal(result.out, "");
    assert.match(result.err, /^Usage:/);
    assert.ok(!result.err.includes(MARKER));
  }
  assert.match(fixture.run(["--apply"]).err, /mcp\.mts sync \[--json\] \[--root/);
  // A failure is exit 2 too (never read as "actions pending"), with a fixed code and no plan.
  const failed = fixture.run(["--root", path.join(fixture.root, "missing")]);
  assert.deepEqual([failed.code, failed.out, failed.err], [2, "", "mcp: sync failed (ENOENT)\n"]);
});
