import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { isUserConfigFile, APPLY_FIX_LINES, JOURNAL_PATH, ledgerRecordFor, writeJournalHeld, LEDGER_PATH, SYNC_NEXT_STEP, applyExitCode, MAX_LEDGER_BYTES, MAX_LEDGER_RECORDS, SYNC_FIX_LINES, applySync, buildSyncPlan, writeLedgerHeld, isLedgerRecords, ledgerRecordsFor, readLedger, renderSyncApply, renderSyncPlan, serializeLedger, writeLedger } from "./mcp-sync.mts";
import type { LedgerRecord, RecoverReport, SyncApplyReport, SyncPlan, SyncRow } from "./mcp-sync.mts";
import { main } from "./mcp.mts";
import { readVendorEntries } from "./mcp-vendors.mts";
import { holdConfigLock, oexLock } from "./runtime/config.mts";
import { captureIo, createTestDeps, spawnSync, tempFixture, toonFixtureText, urlPath } from "./runtime/test-helpers.mts";
import type { RunResult, RuntimeDeps } from "./runtime/types.mts";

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
  for (const args of [["--apply"], ["--vendor", "codex"], [`--${MARKER}`], ["--confirm-user-scope"], ["--confirm-count", "1"], ["--apply", "--plan", "x", "--confirm-count", "-1"]]) {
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

// ---- sync --apply (adoption) ----

/** sha256 of every file under `root`, so a refused apply can be shown to have written nothing. */
function snapshotTree(root: string): Record<string, string> {
  const result: Record<string, string> = {};
  const walk = (dir: string): void => {
    for (const entry of fs.readdirEntriesSync(dir)) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else result[file] = base.crypto.sha256Hex(fs.readBytesSync(file));
    }
  };
  walk(root);
  return result;
}

const applyRun = (fixture: SyncFixture, digest: string | null, env?: Record<string, string>): { code: number; report: SyncApplyReport; out: string } => {
  const result = fixture.run(["--apply", "--plan", digest ?? fixture.plan(env).digest!, "--json"], env);
  return { code: result.code, report: JSON.parse(result.out) as SyncApplyReport, out: result.out };
};
const toonOf = (fixture: SyncFixture): string => fs.readFileSync(path.join(fixture.project, "ai-workflow.toon"));

test("sync --apply needs the previewed plan: a missing, wrong or stale --plan is refused and writes nothing", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: ["codex"] }, { id: "kept", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ docs: { command: "a" }, kept: { command: "b" } }),
  });
  const preview = fixture.plan().digest!;
  let before = snapshotTree(fixture.root);
  for (const args of [["--apply"], ["--plan", preview], ["--apply", "--plan"], ["--apply", "--json"]]) {
    const result = fixture.run(args);
    assert.deepEqual([result.code, result.out], [2, ""], args.join(" "));
    assert.match(result.err, /sync --apply --plan <digest>/);
  }
  const wrong = applyRun(fixture, "sha256:0000000000000000");
  assert.equal(wrong.code, 2);
  assert.deepEqual(wrong.report.refusal, { code: "digest-mismatch", detail: null });
  assert.deepEqual([wrong.report.adopted, wrong.report.owned, wrong.report.toon, wrong.report.ledger], [[], [], "not-written", "not-written"]);
  assert.deepEqual(snapshotTree(fixture.root), before);
  // The toon edited after the preview: the recomputed digest differs, so the old plan is refused.
  fs.writeFileSync(path.join(fixture.project, "ai-workflow.toon"), syncToon([{ id: "docs", vendors: ["codex"] }, { id: "kept", vendors: ["claude-code"], transport: "http" }]));
  before = snapshotTree(fixture.root);
  const stale = fixture.run(["--apply", "--plan", preview]);
  assert.equal(stale.code, 2);
  assert.equal(stale.out, `sync --apply refused (digest-mismatch): ${APPLY_FIX_LINES["digest-mismatch"]}\nai-workflow.toon: not-written; ${LEDGER_PATH}: not-written\n`);
  assert.deepEqual(snapshotTree(fixture.root), before);
  // A refused plan is refused with its own code, whatever digest is given.
  fs.writeFileSync(path.join(fixture.project, "ai-workflow.toon"), toonFixtureText());
  assert.deepEqual(applyRun(fixture, preview).report.refusal, { code: "no-mcp-section", detail: null });
});

test("sync --apply adopts into the listed server's vendors, owns listed entries, and records this run's targets", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: ["codex"], transport: "http", scope: "project" }, { id: "kept", vendors: ["claude-code"] }, { id: "search", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ docs: { url: "https://x" }, kept: { command: "b" } }),
  });
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), JSON.stringify({ projects: { [fixture.project]: { mcpServers: { search: { command: "s" } } } } }));
  const hash = (config: string, server: string): string => fixture.hashOf("claude-code", config, server);
  const toonBefore = toonOf(fixture);
  const started = Date.now();
  const { code, report, out } = applyRun(fixture, null);
  assert.equal(code, 0);
  assert.equal(report.status, "applied");
  assert.deepEqual(report.adopted, [row("adopt", "docs", "claude-code", "project", "project:.mcp.json")]);
  assert.deepEqual(report.owned, [row("own", "kept", "claude-code", "project", "project:.mcp.json"), row("own", "search", "claude-code", "local", "local:~/.claude.json")]);
  assert.deepEqual([report.toon, report.ledger], ["written", "written"]);
  // Only the vendors line of the adopted server changes; transport, scope and every other byte stay.
  assert.equal(toonOf(fixture), toonBefore.replace("vendors[1]: codex", "vendors[2]: claude-code,codex"));
  const ledger = readLedger(fixture.project, fixture.deps());
  assert.equal(ledger.status, "read");
  const records = ledger.status === "read" ? ledger.records : [];
  const at = records[0]?.adoptedAt ?? "";
  assert.ok(Date.parse(at) >= started - 1000 && Date.parse(at) <= Date.now(), at);
  assert.deepEqual(records, [
    owned("docs", hash("project:.mcp.json", "docs"), { adoptedAt: at }),
    owned("kept", hash("project:.mcp.json", "kept"), { adoptedAt: at }),
    owned("search", hash("local:~/.claude.json", "search"), { adoptedAt: at, scope: "local", config: "local:~/.claude.json", home: fixture.home, projectKey: fixture.project }),
  ]);
  for (const secret of [fixture.home, ...records.map((record) => record.hash), "https://x"]) assert.ok(!out.includes(secret));
  // The next preview finds every applied target unchanged; nothing is left to apply.
  assert.deepEqual(fixture.plan().rows.filter((item) => item.vendor === "claude-code").map((item) => item.group), ["unchanged", "unchanged", "unchanged"]);
  const again = applyRun(fixture, null);
  assert.deepEqual([again.code, again.report.toon, again.report.ledger, again.report.adopted, again.report.owned], [0, "unchanged", "unchanged", [], []]);
  // Unchanged rows are not reported; only the codex row this step does not handle is.
  assert.deepEqual(again.report.notApplied, [{ ...row("missing", "docs", "codex", "project", null), reason: "not-in-this-step" }]);
  assert.match(fixture.run(["--apply", "--plan", fixture.plan().digest!]).out, /^MCP sync applied plan sha256:[0-9a-f]{16}\.$/m);
});

test("sync --apply leaves missing, changed, skipped, unlisted, all-vendor and conflicting rows alone", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([
      { id: "edited", vendors: ["claude-code"] }, { id: "lost", vendors: ["claude-code"] }, { id: "wide", vendors: "all" },
    ]),
    // `stray` has no structure that names a transport.
    "project/.mcp.json": servers({ edited: { command: "d" }, stray: { env: {} } }),
    "codex/config.toml": "[mcp_servers.wide]\ncommand = \"w\"\n",
  });
  // A machine-wide Codex config: Codex is in the ledger but not discovered in the project.
  const env = { CODEX_HOME: path.join(fixture.root, "codex") };
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), servers({ mine: { command: "m" } }));
  const ledger = [
    owned("edited", "f".repeat(64)), owned("lost", "e".repeat(64)),
    // Another home's record for the same target as the live `mine` (the ledger has one record per target).
    owned("mine", "d".repeat(64), { scope: "user", config: "user:~/.claude.json", home: "/another/home" }),
    // A codex record puts codex in the scan; codex is not discovered, so `wide` (vendors: all) is not wanted there.
    { server: "old", vendor: "codex", scope: "user", config: "user:$CODEX_HOME/config.toml", home: "/another/home", hash: HASH, adoptedAt: AT } as LedgerRecord,
  ];
  fixture.ledger(ledger);
  const before = snapshotTree(fixture.root);
  const { code, report } = applyRun(fixture, null, env);
  assert.equal(code, 0);
  assert.deepEqual([report.adopted, report.owned, report.toon, report.ledger], [[], [], "unchanged", "unchanged"]);
  assert.deepEqual(report.notApplied.map((item) => [item.group, item.server, item.vendor, item.reason]), [
    // Unlisted, with a known transport, but its target is taken: neither recorded nor added to the toon.
    ["adopt", "mine", "claude-code", "ledger-conflict"],
    ["adopt", "stray", "claude-code", "transport-unknown"],
    ["adopt", "wide", "codex", "vendors-all"],
    ["missing", "lost", "claude-code", "not-in-this-step"],
    ["missing", "wide", "claude-code", "not-in-this-step"],
    ["changed", "edited", "claude-code", "not-in-this-step"],
    ["skipped-other-home", "mine", "claude-code", "not-in-this-step"],
    ["skipped-other-home", "old", "codex", "not-in-this-step"],
  ]);
  assert.deepEqual(snapshotTree(fixture.root), before);
});

test("sync --apply under a held toon lock, or with records the ledger would refuse, writes nothing", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: ["codex"] }, { id: "tool", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ docs: { command: "a" } }),
    "codex\u0001home/config.toml": "[mcp_servers.tool]\ncommand = \"t\"\n",
  });
  const lockFile = path.join(fixture.project, "ai-workflow.toon.lock");
  fs.writeFileSync(lockFile, "");
  let before = snapshotTree(fixture.root);
  const busy = applyRun(fixture, null);
  assert.deepEqual([busy.code, busy.report.refusal, busy.report.digest], [2, { code: "lock-busy", detail: null }, null]);
  assert.deepEqual(snapshotTree(fixture.root), before);
  fs.rmSync(lockFile);
  // A home with a control character cannot be recorded: refused before the toon is written.
  const env = { CODEX_HOME: path.join(fixture.root, "codex\u0001home") };
  before = snapshotTree(fixture.root);
  const invalid = applyRun(fixture, null, env);
  assert.deepEqual([invalid.code, invalid.report.refusal, invalid.report.toon], [2, { code: "invalid-records", detail: null }, "not-written"]);
  assert.deepEqual(snapshotTree(fixture.root), before);
});

test("sync --apply writes the toon before the ledger: a failed ledger write leaves the server for the next preview to own", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: ["codex"] }]),
    "project/.mcp.json": servers({ docs: { command: "a" } }),
  });
  const roots = { project: fixture.project, home: fixture.home };
  const deps = fixture.deps();
  const failing: RuntimeDeps = { ...deps, fs: { ...deps.fs, openSync: (file, flags, mode) => String(file).includes("managed.json") ? fail("EIO") : deps.fs.openSync(file, flags, mode) } };
  const report = applySync(roots, fixture.plan().digest!, failing);
  assert.deepEqual([report.status, report.refusal, report.toon, report.ledger], ["refused", { code: "ledger-write-failed", detail: "write-failed" }, "written", "not-written"]);
  assert.match(toonOf(fixture), /vendors\[2\]: claude-code,codex/);
  assert.ok(!fs.existsSync(path.join(fixture.project, LEDGER_PATH)));
  assert.ok(!fs.existsSync(path.join(fixture.project, "ai-workflow.toon.lock")));
  assert.deepEqual(fixture.plan().rows.filter((item) => item.vendor === "claude-code"), [row("own", "docs", "claude-code", "project", "project:.mcp.json")]);
  const healed = applySync(roots, fixture.plan().digest!, deps);
  assert.deepEqual([healed.status, healed.toon, healed.ledger, healed.owned.length], ["applied", "unchanged", "written", 1]);
});

test("the held ledger writer needs a held toon lock and keeps it held", (t) => {
  const dir = project(t);
  const toonLock = path.join(dir, "ai-workflow.toon.lock");
  for (const forged of [{ base: dir, release: () => {} }, oexLock(path.join(dir, "ai-workflow.toon"), base)]) {
    assert.deepEqual(writeLedgerHeld(forged as Parameters<typeof writeLedgerHeld>[0], valid, base), { status: "refused", code: "lock-not-held" });
    assert.ok(!fs.existsSync(mcpDir(dir)));
    fs.rmSync(toonLock, { force: true });
  }
  const lock = holdConfigLock(dir, base);
  assert.ok(!("status" in lock));
  if ("status" in lock) return;
  assert.deepEqual(writeLedgerHeld(lock, [projectRecord, projectRecord], base), { status: "refused", code: "invalid-records" });
  assert.deepEqual(writeLedgerHeld(lock, valid, base), { status: "written" });
  assert.ok(fs.existsSync(toonLock));
  lock.release();
  assert.ok(!fs.existsSync(toonLock));
  assert.deepEqual(readLedger(dir, base), { status: "read", records: valid });
});

test("sync --apply stops when the toon writer refuses: no ledger is written after a refused toon write", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "docs", vendors: ["codex"] }]).replace("        vendors[1]: codex", "        # hand note\n        vendors[1]: codex"),
    "project/.mcp.json": servers({ docs: { command: "a" } }),
  });
  const before = snapshotTree(fixture.root);
  const { code, report } = applyRun(fixture, null);
  assert.deepEqual([code, report.refusal, report.toon, report.ledger], [2, { code: "toon-write-failed", detail: "CONFIG-MCP-WRITE-BLOCK-NONCANONICAL" }, "not-written", "not-written"]);
  assert.deepEqual(snapshotTree(fixture.root), before);
});

test("sync --apply adds a new server with the transport its entries agree on, source adopted and a shared scope", (t) => {
  const SECRET = "APPLY-SECRET-VALUE";
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "zeta", vendors: ["cursor"] }]),
    "project/.mcp.json": servers({
      fresh: { type: "http", url: `https://${SECRET}.example` }, split: { command: SECRET }, clash: { command: SECRET }, blank: { env: { K: SECRET } },
    }),
    "project/.codex/config.toml": `[mcp_servers.fresh]\nurl = "https://${SECRET}.example"\n[mcp_servers.clash]\nurl = "https://${SECRET}.example"\n`,
  });
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), servers({ split: { type: "stdio", command: SECRET }, taken: { command: SECRET } }));
  // `taken` has a transport but its target is recorded under another home: it must not reach the toon either.
  fixture.ledger([owned("taken", HASH, { scope: "user", config: "user:~/.claude.json", home: "/another/home" })]);
  const { code, report, out } = applyRun(fixture, null);
  assert.equal(code, 0);
  assert.deepEqual(report.adopted.map((item) => [item.server, item.vendor, item.scope]), [
    ["fresh", "claude-code", "project"], ["split", "claude-code", "project"], ["split", "claude-code", "user"], ["fresh", "codex", "project"],
  ]);
  assert.deepEqual(report.notApplied.map((item) => [item.server, item.vendor, item.reason]), [
    ["blank", "claude-code", "transport-unknown"], ["clash", "claude-code", "transport-unknown"], ["taken", "claude-code", "ledger-conflict"], ["clash", "codex", "transport-unknown"],
    ["zeta", "cursor", "not-in-this-step"], ["taken", "claude-code", "not-in-this-step"],
  ]);
  // Transports never reach the report: the toon line is the only place they appear.
  const text = fixture.run(["--apply", "--plan", fixture.plan().digest!]).out;
  for (const printed of [out, text]) assert.ok(!/stdio|http|sse|transport"|APPLY-SECRET/.test(printed.replace(/transport-unknown/g, "")), printed);
  const toon = toonOf(fixture);
  assert.ok(toon.includes([
    "      fresh:", "        transport: http", "        vendors[2]: claude-code,codex", "        scope: project", "        source: adopted",
    "      split:", "        transport: stdio", "        vendors[1]: claude-code", "        source: adopted",
  ].join("\n")), toon);
  assert.ok(!toon.includes("clash:") && !toon.includes("blank:") && !toon.includes("taken:"));
  const ledger = readLedger(fixture.project, fixture.deps());
  assert.equal(ledger.status === "read" && ledger.records.length, 5);
  assert.deepEqual(fixture.plan().rows.filter((item) => item.server === "fresh" || item.server === "split").map((item) => item.group), ["unchanged", "unchanged", "unchanged", "unchanged"]);
});

// ---- sync --apply (removal) ----

type RemovalChild = (args: string[]) => Partial<RunResult> | void;
/** Deps whose PATH holds stub `claude` and `codex` and whose child runner is injected: no real CLI ever runs. */
function removalDeps(fixture: SyncFixture, child: RemovalChild = () => {}, env: Record<string, string> = {}): { deps: RuntimeDeps; calls: string[][] } {
  const bin = path.join(fixture.root, "bin");
  fs.mkdirSync(bin, { recursive: true });
  for (const command of ["claude", "codex"]) { fs.writeFileSync(path.join(bin, command), "stub\n"); fs.chmodSync(path.join(bin, command), 0o755); }
  const calls: string[][] = [];
  const deps = fixture.deps({ PATH: bin, ...env });
  const runSync = (_file: string, args: string[]): RunResult => { calls.push(args); return { status: 0, signal: null, stdout: "", stderr: "", ...(child(args) ?? {}) }; };
  return { calls, deps: { ...deps, child: { ...deps.child, runSync } } };
}
/** Drops `server` from a JSON config's `mcpServers`, as a vendor CLI would. */
const dropJson = (file: string, server: string): void => {
  const value = JSON.parse(fs.readFileSync(file)) as { mcpServers: Record<string, unknown> };
  delete value.mcpServers[server];
  fs.writeFileSync(file, JSON.stringify(value));
};
const removeRun = (fixture: SyncFixture, deps: RuntimeDeps, args: string[]): { code: number; out: string; err: string } => {
  const captured = captureIo(deps);
  const plan = buildSyncPlan({ project: fixture.project, home: fixture.home }, deps).digest!;
  const code = main(["sync", "--root", fixture.project, "--apply", "--plan", plan, ...args], captured);
  return { code, out: captured.out.join(""), err: captured.err.join("") };
};
const ledgerOf = (fixture: SyncFixture): string[] => {
  const ledger = readLedger(fixture.project, fixture.deps());
  return ledger.status === "read" ? ledger.records.map((record) => `${record.vendor}/${record.scope}/${record.server}`).sort() : [ledger.status];
};
const journalOf = (fixture: SyncFixture): { mode: number; value: { schemaVersion: number; pending: Array<Record<string, unknown>> } } => {
  const file = path.join(fixture.project, JOURNAL_PATH);
  return { mode: fs.lstatSync(file).mode & 0o777, value: JSON.parse(fs.readFileSync(file)) };
};

test("sync --apply removes only remove rows still at their recorded fingerprint; changed, skipped and blocked rows stay", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "kept", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ drop: { command: "d" }, kept: { command: "k" }, edited: { command: "e" } }),
    "project/.cursor/mcp.json": servers({ cur: { command: "c" } }),
    "project/opencode.json": "{ not json",
  });
  const mcp = path.join(fixture.project, ".mcp.json");
  const cursor = path.join(fixture.project, ".cursor/mcp.json");
  const claudeHash = (server: string): string => fixture.hashOf("claude-code", "project:.mcp.json", server);
  fixture.ledger([
    owned("drop", claudeHash("drop")), owned("kept", claudeHash("kept")), owned("edited", "f".repeat(64)),
    owned("cur", fixture.hashOf("cursor", "project:.cursor/mcp.json", "cur"), { vendor: "cursor", config: "project:.cursor/mcp.json" }),
    owned("far", HASH, { scope: "user", config: "user:~/.claude.json", home: "/another/home" }),
    owned("blk", HASH, { vendor: "opencode", config: "project:opencode.json" }),
  ]);
  const opencodeBefore = fs.readFileSync(path.join(fixture.project, "opencode.json"));
  // Removing `drop` also edits `cur` meanwhile: its live fingerprint no longer matches, so it is reported changed and left alone.
  const { deps, calls } = removalDeps(fixture, () => { dropJson(mcp, "drop"); fs.writeFileSync(cursor, servers({ cur: { command: "edited" } })); });
  const report = applySync({ project: fixture.project, home: fixture.home }, buildSyncPlan({ project: fixture.project, home: fixture.home }, deps).digest!, deps);
  assert.equal(report.status, "applied");
  assert.deepEqual(report.removals.map((item) => [item.server, item.vendor, item.outcome, item.code]), [["drop", "claude-code", "removed", null], ["cur", "cursor", "changed", null]]);
  assert.deepEqual(calls, [["mcp", "remove", "drop", "-s", "project"]]);
  assert.deepEqual(Object.keys(JSON.parse(fs.readFileSync(mcp)).mcpServers), ["kept", "edited"]);
  assert.equal(fs.readFileSync(cursor), servers({ cur: { command: "edited" } }));
  assert.equal(fs.readFileSync(path.join(fixture.project, "opencode.json")), opencodeBefore);
  assert.deepEqual(ledgerOf(fixture), ["claude-code/project/edited", "claude-code/project/kept", "claude-code/user/far", "cursor/project/cur", "opencode/project/blk"]);
  assert.deepEqual(report.notApplied.map((item) => [item.group, item.server, item.vendor]), [["changed", "edited", "claude-code"], ["blocked", null, "opencode"], ["skipped-other-home", "far", "claude-code"]]);
  assert.deepEqual([report.ledger, report.journal, report.nextStep, applyExitCode(report)], ["written", "written", SYNC_NEXT_STEP, 1]);
  assert.deepEqual(journalOf(fixture), { mode: 0o600, value: { schemaVersion: 1, pending: [] } });
});

test("user, local and every Codex removal needs --confirm-user-scope, refused before any write", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "keep", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ keep: { command: "k" }, also: { command: "a" } }),
    "project/.codex/config.toml": "[mcp_servers.cp]\ncommand = \"c\"\n",
  });
  const claudeJson = path.join(fixture.home, ".claude.json");
  fs.writeFileSync(claudeJson, JSON.stringify({ mcpServers: { u1: { command: "u" } }, projects: { [fixture.project]: { mcpServers: { loc: { command: "l" } } } } }));
  const keeps = [owned("keep", fixture.hashOf("claude-code", "project:.mcp.json", "keep")), owned("also", "f".repeat(64))];
  const variants: LedgerRecord[] = [
    owned("cp", fixture.hashOf("codex", "project:.codex/config.toml", "cp"), { vendor: "codex", config: "project:.codex/config.toml" }),
    owned("loc", fixture.hashOf("claude-code", "local:~/.claude.json", "loc"), { scope: "local", config: "local:~/.claude.json", home: fixture.home, projectKey: fixture.project }),
    owned("u1", fixture.hashOf("claude-code", "user:~/.claude.json", "u1"), { scope: "user", config: "user:~/.claude.json", home: fixture.home }),
  ];
  for (const record of variants) {
    fixture.ledger([...keeps, record]);
    const { deps, calls } = removalDeps(fixture);
    const before = snapshotTree(fixture.root);
    for (const args of [[], ["--confirm-count", "1"]]) {
      const refused = removeRun(fixture, deps, args);
      assert.equal(refused.code, 2, record.server);
      assert.match(refused.out, /^sync --apply refused \(user-scope-unconfirmed\): .*--confirm-user-scope$/m);
      assert.deepEqual([calls, snapshotTree(fixture.root)], [[], before], record.server);
    }
  }
  // Confirmed, the user-scope removal goes through Claude's own CLI with its scope.
  const { deps, calls } = removalDeps(fixture, () => dropJson(claudeJson, "u1"));
  const done = removeRun(fixture, deps, ["--confirm-user-scope"]);
  assert.deepEqual([done.code, calls], [0, [["mcp", "remove", "u1", "-s", "user"]]]);
  assert.match(done.out, /^removed: u1 {2}claude-code {2}user:~\/\.claude\.json$/m);
});

test("removing more than half of the owned targets needs the exact --confirm-count", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "keep", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ keep: { command: "k" }, p1: { command: "1" }, p2: { command: "2" }, p3: { command: "3" } }),
  });
  const mcp = path.join(fixture.project, ".mcp.json");
  const records = ["keep", "p1", "p2", "p3"].map((server) => owned(server, fixture.hashOf("claude-code", "project:.mcp.json", server)));
  // Two of four is exactly half: no count needed.
  fs.writeFileSync(mcp, servers({ keep: { command: "k" }, p1: { command: "1" }, p2: { command: "2" } }));
  fixture.ledger([...records.slice(0, 3), owned("far", HASH, { scope: "user", config: "user:~/.claude.json", home: "/another/home" })]);
  const half = removalDeps(fixture, (args) => dropJson(mcp, args[2]));
  assert.equal(removeRun(fixture, half.deps, []).code, 0);
  assert.deepEqual(half.calls.map((args) => args[2]), ["p1", "p2"]);
  fs.writeFileSync(mcp, servers({ keep: { command: "k" }, p1: { command: "1" }, p2: { command: "2" }, p3: { command: "3" } }));
  fixture.ledger(records);
  const { deps, calls } = removalDeps(fixture, (args) => dropJson(mcp, args[2]));
  const before = snapshotTree(fixture.root);
  for (const args of [[], ["--confirm-count", "2"], ["--confirm-count", "4"]]) {
    const refused = removeRun(fixture, deps, [...args, "--json"]);
    assert.equal(refused.code, 2);
    assert.deepEqual((JSON.parse(refused.out) as SyncApplyReport).refusal, { code: "count-unconfirmed", detail: "3" });
    assert.deepEqual([calls, snapshotTree(fixture.root)], [[], before]);
  }
  const done = removeRun(fixture, deps, ["--confirm-count", "3"]);
  assert.equal(done.code, 0);
  assert.deepEqual(ledgerOf(fixture), ["claude-code/project/keep"]);
  assert.match(done.out, /^next: run node ai-framework\/scripts\/mcp\.mts check$/m);
  // One of four (the others another home's records) needs no count either.
  const far = (server: string): LedgerRecord => owned(server, HASH, { scope: "user", config: "user:~/.claude.json", home: "/another/home" });
  fs.writeFileSync(mcp, servers({ keep: { command: "k" }, p1: { command: "1" } }));
  fixture.ledger([records[0], records[1], far("far1"), far("far2")]);
  const one = removalDeps(fixture, (args) => dropJson(mcp, args[2]));
  assert.deepEqual([removeRun(fixture, one.deps, []).code, one.calls], [0, [["mcp", "remove", "p1", "-s", "project"]]]);
});

test("each removal is journaled (0600, intent only) before it runs and cleared once settled; unknown keeps journal and ledger", (t) => {
  const SECRET = "JOURNAL-SECRET-VALUE";
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "keep", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ keep: { command: "k" }, gone: { command: "g", env: { TOKEN: SECRET } } }),
  });
  const mcp = path.join(fixture.project, ".mcp.json");
  const records = ["keep", "gone"].map((server) => owned(server, fixture.hashOf("claude-code", "project:.mcp.json", server)));
  fixture.ledger(records);
  const seen: string[] = [];
  // Still present after the CLI: journal cleared, ledger kept, exit 1, no next step.
  const stays = removalDeps(fixture, () => { seen.push(fs.readFileSync(path.join(fixture.project, JOURNAL_PATH))); });
  const kept = removeRun(fixture, stays.deps, ["--confirm-count", "1"]);
  assert.equal(kept.code, 1);
  assert.match(kept.out, /^not removed \(still-present\): gone /m);
  assert.doesNotMatch(kept.out, /next: run/);
  assert.deepEqual(JSON.parse(seen[0]), { schemaVersion: 1, pending: [{ server: "gone", vendor: "claude-code", scope: "project", config: "project:.mcp.json", home: null, hash: records[1].hash }] });
  assert.ok(!seen[0].includes(SECRET));
  assert.deepEqual(journalOf(fixture), { mode: 0o600, value: { schemaVersion: 1, pending: [] } });
  assert.deepEqual(ledgerOf(fixture), ["claude-code/project/gone", "claude-code/project/keep"]);
  // A timed-out CLI that did remove the entry: unknown, so the journal and the ledger both keep the target.
  const timeout = removalDeps(fixture, () => { dropJson(mcp, "gone"); return { status: null, signal: "SIGKILL", errorCode: "ETIMEDOUT" }; });
  const unknown = removeRun(fixture, timeout.deps, ["--confirm-count", "1"]);
  assert.equal(unknown.code, 1);
  assert.match(unknown.out, /^not removed \(unknown\): gone .*\(run-timeout\)$/m);
  assert.deepEqual(journalOf(fixture).value.pending.map((entry) => entry.server), ["gone"]);
  assert.deepEqual(ledgerOf(fixture), ["claude-code/project/gone", "claude-code/project/keep"]);
  // The next run settles it from the reread (already absent): record dropped, journal cleared.
  const settled = removeRun(fixture, removalDeps(fixture).deps, ["--confirm-count", "1"]);
  assert.equal(settled.code, 0);
  assert.deepEqual([journalOf(fixture).value.pending, ledgerOf(fixture)], [[], ["claude-code/project/keep"]]);
});

test("an unreadable journal, or a failed journal write, stops before the vendor config is touched", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "keep", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ keep: { command: "k" }, gone: { command: "g" } }),
  });
  fixture.ledger(["keep", "gone"].map((server) => owned(server, fixture.hashOf("claude-code", "project:.mcp.json", server))));
  const journal = path.join(fixture.project, JOURNAL_PATH);
  const { deps, calls } = removalDeps(fixture);
  for (const [text, mode] of [['{"schemaVersion":1,"pending":[]}\n', 0o644], ['{"schemaVersion":1,"pending":[{"server":"gone"}]}\n', 0o600]] as const) {
    fs.writeFileSync(journal, text);
    fs.chmodSync(journal, mode);
    const before = snapshotTree(fixture.root);
    const refused = removeRun(fixture, deps, ["--confirm-count", "1", "--json"]);
    assert.deepEqual([refused.code, (JSON.parse(refused.out) as SyncApplyReport).refusal], [2, { code: "journal-unreadable", detail: null }]);
    assert.deepEqual([calls, snapshotTree(fixture.root)], [[], before]);
  }
  fs.rmSync(journal);
  const failing: RuntimeDeps = { ...deps, fs: { ...deps.fs, openSync: (file, flags, mode) => String(file).includes("journal.json") ? fail("EIO") : deps.fs.openSync(file, flags, mode) } };
  const report = applySync({ project: fixture.project, home: fixture.home }, fixture.plan().digest!, failing, { confirmCount: 1 });
  assert.deepEqual([report.refusal, report.removals, calls], [{ code: "journal-write-failed", detail: "write-failed" }, [], []]);
  assert.deepEqual(ledgerOf(fixture), ["claude-code/project/gone", "claude-code/project/keep"]);
  // Removed, but the ledger write fails: the target stays journaled for recovery, never silently dropped.
  const mcp = path.join(fixture.project, ".mcp.json");
  const removing = removalDeps(fixture, () => dropJson(mcp, "gone")).deps;
  const noLedger: RuntimeDeps = { ...removing, fs: { ...removing.fs, openSync: (file, flags, mode) => String(file).includes("managed.json") && flags === "wx" ? fail("EIO") : removing.fs.openSync(file, flags, mode) } };
  const lost = applySync({ project: fixture.project, home: fixture.home }, fixture.plan().digest!, noLedger, { confirmCount: 1 });
  assert.deepEqual([lost.refusal, lost.removals.map((item) => item.outcome), lost.nextStep], [{ code: "ledger-write-failed", detail: "write-failed" }, ["removed"], null]);
  assert.deepEqual([journalOf(fixture).value.pending.map((entry) => entry.server), ledgerOf(fixture)], [["gone"], ["claude-code/project/gone", "claude-code/project/keep"]]);
});

test("sync --apply removal output is a projection: no fingerprint, home, entry value or CLI text", (t) => {
  const SECRET = "REMOVAL-SECRET-VALUE";
  const fixture = syncFixture(t, { "project/ai-workflow.toon": syncToon([]) });
  const claudeJson = path.join(fixture.home, ".claude.json");
  fs.writeFileSync(claudeJson, servers({ u1: { command: "u", env: { TOKEN: SECRET } }, u2: { command: "v", env: { TOKEN: SECRET } } }));
  const hashes = ["u1", "u2"].map((server) => fixture.hashOf("claude-code", "user:~/.claude.json", server));
  fixture.ledger(["u1", "u2"].map((server, index) => owned(server, hashes[index], { scope: "user", config: "user:~/.claude.json", home: fixture.home })));
  const { deps } = removalDeps(fixture, (args) => { if (args[2] === "u1") dropJson(claudeJson, "u1"); return { stdout: `Removed ${SECRET}`, stderr: `${fixture.home} ${SECRET}` }; });
  const flags = ["--confirm-user-scope", "--confirm-count", "2"];
  const text = removeRun(fixture, deps, flags);
  fs.writeFileSync(claudeJson, servers({ u2: { command: "v", env: { TOKEN: SECRET } } }));
  const json = removeRun(fixture, deps, [...flags.slice(0, 2), "1", "--json"]);
  for (const out of [text.out, json.out, text.err, json.err]) {
    for (const hidden of [SECRET, fixture.home, ...hashes, "Removed", "stub"]) assert.ok(!out.includes(hidden), `${hidden} in ${out}`);
  }
  assert.match(text.out, /^removed: u1 {2}claude-code {2}user:~\/\.claude\.json$/m);
  assert.deepEqual(Object.keys((JSON.parse(json.out) as SyncApplyReport).removals[0]).sort(), ["code", "config", "group", "outcome", "scope", "server", "shared", "vendor"]);
});

// ---- recover ----

const recoverRun = (fixture: SyncFixture, args: string[] = [], deps: RuntimeDeps = fixture.deps()): { code: number; out: string; report: RecoverReport } => {
  const captured = captureIo(deps);
  const code = main(["recover", "--root", fixture.project, "--json", ...args], captured);
  return { code, out: captured.out.join(""), report: JSON.parse(captured.out.join("")) as RecoverReport };
};
const putJournal = (fixture: SyncFixture, pending: LedgerRecord[], mode = 0o600): void => {
  const file = path.join(fixture.project, JOURNAL_PATH);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ schemaVersion: 1, pending: pending.map(({ adoptedAt: _at, ...entry }) => entry) }));
  fs.chmodSync(file, mode);
};

test("recover with no journal or an empty one has nothing to do and writes nothing", (t) => {
  const fixture = syncFixture(t, { "project/ai-workflow.toon": syncToon([]) });
  let before = snapshotTree(fixture.root);
  assert.deepEqual([recoverRun(fixture).code, recoverRun(fixture).report.status, snapshotTree(fixture.root)], [0, "nothing", before]);
  putJournal(fixture, []);
  before = snapshotTree(fixture.root);
  const empty = recoverRun(fixture);
  assert.deepEqual([empty.code, empty.report.status, snapshotTree(fixture.root)], [0, "nothing", before]);
  const captured = captureIo(fixture.deps());
  assert.equal(main(["recover", "--root", fixture.project], captured), 0);
  assert.equal(captured.out.join(""), "recover: no pending removals.\n");
  for (const args of [["--apply"], ["--plan", "x"], ["--confirm-user-scope"]]) assert.equal(main(["recover", "--root", fixture.project, ...args], captureIo(fixture.deps())), 2);
});

test("recover settles each pending target by rereading: gone, kept at its fingerprint, or changed and left journaled", (t) => {
  const SECRET = "RECOVER-SECRET-VALUE";
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([]),
    "project/.mcp.json": servers({ kept: { command: "k", env: { T: SECRET } }, edited: { command: "e" } }),
    "project/opencode.json": "{ not json",
  });
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), JSON.stringify({ mcpServers: { u1: { command: "u" } }, projects: { [fixture.project]: { mcpServers: { loc: { command: "l" } } } } }));
  const keptHash = fixture.hashOf("claude-code", "project:.mcp.json", "kept");
  const records = [
    owned("gone", HASH), owned("kept", keptHash), owned("edited", "f".repeat(64)),
    owned("far", fixture.hashOf("claude-code", "user:~/.claude.json", "u1"), { server: "far", scope: "user", config: "user:~/.claude.json", home: "/another/home" }),
    owned("blk", HASH, { vendor: "opencode", config: "project:opencode.json" }),
    // Recorded under another Claude project key: the same fingerprint here is not this target.
    owned("loc", fixture.hashOf("claude-code", "local:~/.claude.json", "loc"), { scope: "local", config: "local:~/.claude.json", home: fixture.home, projectKey: "/elsewhere" }),
    owned("other", HASH),
  ];
  fixture.ledger(records);
  putJournal(fixture, records.slice(0, 6));
  // The fixture's child runner throws: recover never runs a vendor CLI.
  const { code, out, report } = recoverRun(fixture);
  assert.equal(code, 1);
  assert.deepEqual(report.rows.map((row) => [row.server, row.outcome]), [["gone", "removed"], ["kept", "kept"], ["edited", "changed"], ["far", "changed"], ["blk", "changed"], ["loc", "changed"]]);
  assert.deepEqual([report.status, report.ledger, report.journal], ["recovered", "written", "written"]);
  assert.deepEqual(ledgerOf(fixture), ["claude-code/local/loc", "claude-code/project/edited", "claude-code/project/kept", "claude-code/project/other", "claude-code/user/far", "opencode/project/blk"]);
  assert.deepEqual([journalOf(fixture).mode, journalOf(fixture).value.pending.map((entry) => entry.server)], [0o600, ["edited", "far", "blk", "loc"]]);
  for (const hidden of [SECRET, fixture.home, keptHash, HASH, "/another/home"]) assert.ok(!out.includes(hidden), hidden);
  const text = captureIo(fixture.deps());
  assert.equal(main(["recover", "--root", fixture.project], text), 1);
  assert.match(text.out.join(""), /^changed: edited {2}claude-code {2}project:\.mcp\.json \(shared, tracked file\)$/m);
  // Settled once the owner fixes the entries: nothing is removed from the ledger that is still present.
  putJournal(fixture, [records[1]]);
  const settled = recoverRun(fixture);
  assert.deepEqual([settled.code, settled.report.rows.map((row) => row.outcome), settled.report.ledger, journalOf(fixture).value.pending], [0, ["kept"], "unchanged", []]);
});

test("an unreadable journal or ledger blocks recover and changes nothing", (t) => {
  const fixture = syncFixture(t, { "project/ai-workflow.toon": syncToon([]) });
  fixture.ledger([owned("gone", HASH)]);
  for (const [journalMode, ledgerMode, code] of [[0o644, 0o600, "journal-unreadable"], [0o600, 0o644, "ledger-not-private"]] as const) {
    putJournal(fixture, [owned("gone", HASH)], journalMode);
    fs.chmodSync(path.join(fixture.project, LEDGER_PATH), ledgerMode);
    const before = snapshotTree(fixture.root);
    const blocked = recoverRun(fixture);
    assert.deepEqual([blocked.code, blocked.report.status, blocked.report.code, blocked.report.rows], [2, "blocked", code, []]);
    assert.deepEqual(snapshotTree(fixture.root), before);
  }
  fs.chmodSync(path.join(fixture.project, LEDGER_PATH), 0o600);
  // A failed ledger write leaves the journal entry for the next recover.
  const deps = fixture.deps();
  const failing: RuntimeDeps = { ...deps, fs: { ...deps.fs, openSync: (file, flags, mode) => String(file).includes("managed.json") && flags === "wx" ? fail("EIO") : deps.fs.openSync(file, flags, mode) } };
  const failed = recoverRun(fixture, [], failing);
  assert.deepEqual([failed.code, failed.report.code, journalOf(fixture).value.pending.length, ledgerOf(fixture)], [2, "ledger-write-failed", 1, ["claude-code/project/gone"]]);
  // A refused final journal write blocks with a journal code; the kept target stays pending.
  fs.writeFileSync(path.join(fixture.project, ".mcp.json"), servers({ gone: { command: "g" } }));
  const live = fixture.hashOf("claude-code", "project:.mcp.json", "gone");
  fixture.ledger([owned("gone", live)]);
  putJournal(fixture, [owned("gone", "f".repeat(64))]);
  const noJournal: RuntimeDeps = { ...deps, fs: { ...deps.fs, openSync: (file, flags, mode) => String(file).includes("journal.json") && flags === "wx" ? fail("EIO") : deps.fs.openSync(file, flags, mode) } };
  const unjournaled = recoverRun(fixture, [], noJournal);
  assert.deepEqual([unjournaled.code, unjournaled.report.status, unjournaled.report.code, journalOf(fixture).value.pending.length], [2, "blocked", "journal-write-failed", 1]);
  fs.writeFileSync(path.join(fixture.project, "ai-workflow.toon.lock"), "");
  assert.deepEqual([recoverRun(fixture).code, recoverRun(fixture).report.code], [2, "lock-busy"]);
});

// ---- A2b audit fixes ----

test("a project-scope config that is the user config itself (project opened at the home) needs --confirm-user-scope", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "keep", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ keep: { command: "k" } }),
    "project/.cursor/mcp.json": servers({ cur: { command: "c" } }),
  });
  const atHome = { HOME: fixture.project };
  fixture.ledger([
    owned("keep", fixture.hashOf("claude-code", "project:.mcp.json", "keep")),
    owned("cur", fixture.hashOf("cursor", "project:.cursor/mcp.json", "cur"), { vendor: "cursor", config: "project:.cursor/mcp.json" }),
  ]);
  const home = removalDeps(fixture, () => {}, atHome).deps;
  const homeRoots = { project: fixture.project, home: fixture.project };
  const before = snapshotTree(fixture.root);
  assert.deepEqual(applySync(homeRoots, buildSyncPlan(homeRoots, home).digest!, home).refusal, { code: "user-scope-unconfirmed", detail: null });
  assert.deepEqual(snapshotTree(fixture.root), before);
  // The same Cursor project file under a separate home is project scope: no confirmation needed.
  const { deps } = removalDeps(fixture);
  const roots = { project: fixture.project, home: fixture.home };
  const report = applySync(roots, buildSyncPlan(roots, deps).digest!, deps);
  assert.deepEqual([report.status, report.removals.map((row) => [row.server, row.outcome])], ["applied", [["cur", "removed"]]]);
});

test("a remove row maps only to its own ledger record; a local record of another Claude project key is not matched", () => {
  const local = owned("search", HASH, { scope: "local", config: "local:~/.claude.json", home: "/home/u", projectKey: "/work/p" });
  const rowOf = (record: LedgerRecord): SyncRow => row("remove", record.server, record.vendor, record.scope, record.config);
  assert.equal(ledgerRecordFor(rowOf(local), [local], "/work/p"), local);
  assert.equal(ledgerRecordFor(rowOf(local), [local], "/work/other"), undefined);
  assert.equal(ledgerRecordFor(rowOf(owned("docs", HASH)), [local], "/work/p"), undefined);
  assert.equal(ledgerRecordFor(rowOf(projectRecord), [projectRecord], null), projectRecord);
});

test("a throw from one removal is unknown (kept journaled and owned) and the next removal still runs", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "keep", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ keep: { command: "k" } }),
    "project/.cursor/mcp.json": servers({ cur: { command: "c" } }),
    "project/opencode.json": JSON.stringify({ mcp: { op: { type: "local", command: ["o"] } } }),
  });
  fixture.ledger([
    owned("keep", fixture.hashOf("claude-code", "project:.mcp.json", "keep")),
    owned("cur", fixture.hashOf("cursor", "project:.cursor/mcp.json", "cur"), { vendor: "cursor", config: "project:.cursor/mcp.json" }),
    owned("op", fixture.hashOf("opencode", "project:opencode.json", "op"), { vendor: "opencode", config: "project:opencode.json" }),
  ]);
  const { deps } = removalDeps(fixture);
  const journal = path.join(fixture.project, JOURNAL_PATH);
  let thrown = false;
  // Throws once, inside the Cursor removal (the journal already lists `cur`, the config still has it).
  const randomUUID = (): string => {
    if (!thrown && fs.existsSync(journal) && fs.readFileSync(journal).includes('"cur"')) { thrown = true; fail("EIO"); }
    return deps.crypto.randomUUID();
  };
  const throwing: RuntimeDeps = { ...deps, crypto: { ...deps.crypto, randomUUID } };
  const roots = { project: fixture.project, home: fixture.home };
  const report = applySync(roots, fixture.plan().digest!, throwing, { confirmCount: 2 });
  assert.deepEqual([report.status, report.removals.map((item) => [item.server, item.outcome])], ["applied", [["cur", "unknown"], ["op", "removed"]]]);
  assert.deepEqual([journalOf(fixture).value.pending.map((entry) => entry.server), ledgerOf(fixture)], [["cur"], ["claude-code/project/keep", "cursor/project/cur"]]);
  assert.equal(applyExitCode(report), 1);
});

test("the held journal writer needs a held toon lock and valid, distinct entries", (t) => {
  const dir = project(t);
  const file = path.join(dir, JOURNAL_PATH);
  const entry = (({ adoptedAt: _at, ...rest }) => rest)(projectRecord);
  const forged = { base: dir, release: () => {} } as Parameters<typeof writeJournalHeld>[0];
  assert.deepEqual(writeJournalHeld(forged, [entry], base), { status: "refused", code: "lock-not-held" });
  const lock = holdConfigLock(dir, base);
  assert.ok(!("status" in lock));
  if ("status" in lock) return;
  try {
    for (const bad of [[entry, entry], [projectRecord], [{ ...entry, hash: "x" }]]) {
      assert.deepEqual(writeJournalHeld(lock, bad as typeof entry[], base), { status: "refused", code: "invalid-records" });
    }
    assert.ok(!fs.existsSync(file));
    assert.deepEqual(writeJournalHeld(lock, [entry], base), { status: "written" });
  } finally { lock.release(); }
});

test("a failed final journal clear after removals ran is journal-clear-failed; the removed target stays pending for recover", (t) => {
  const fixture = syncFixture(t, {
    "project/ai-workflow.toon": syncToon([{ id: "keep", vendors: ["claude-code"] }]),
    "project/.mcp.json": servers({ keep: { command: "k" }, gone: { command: "g" } }),
  });
  const mcp = path.join(fixture.project, ".mcp.json");
  fixture.ledger(["keep", "gone"].map((server) => owned(server, fixture.hashOf("claude-code", "project:.mcp.json", server))));
  const { deps } = removalDeps(fixture, () => dropJson(mcp, "gone"));
  let opens = 0;
  const failing: RuntimeDeps = { ...deps, fs: { ...deps.fs, openSync: (file, flags, mode) => String(file).includes("journal.json") && flags === "wx" && ++opens === 2 ? fail("EIO") : deps.fs.openSync(file, flags, mode) } };
  const report = applySync({ project: fixture.project, home: fixture.home }, fixture.plan().digest!, failing, { confirmCount: 1 });
  assert.deepEqual([report.refusal, report.removals.map((item) => item.outcome)], [{ code: "journal-clear-failed", detail: "write-failed" }, ["removed"]]);
  assert.match(renderSyncApply(report), /journal-clear-failed.*removals ran/);
  assert.deepEqual([journalOf(fixture).value.pending.map((entry) => entry.server), ledgerOf(fixture)], [["gone"], ["claude-code/project/keep"]]);
});

test("recover drops a ledger record only when it was made under the journal entry's home", (t) => {
  const fixture = syncFixture(t, { "project/ai-workflow.toon": syncToon([]) });
  fs.writeFileSync(path.join(fixture.home, ".claude.json"), servers({}));
  const user = (server: string, home: string): LedgerRecord => owned(server, HASH, { scope: "user", config: "user:~/.claude.json", home });
  // `u8` was recorded under this home and is dropped; `u9` under another home stays owned.
  fixture.ledger([user("u8", fixture.home), user("u9", "/another/home")]);
  putJournal(fixture, [user("u8", fixture.home), user("u9", fixture.home)]);
  const { code, report } = recoverRun(fixture);
  assert.deepEqual([code, report.rows.map((row) => row.outcome), report.ledger, ledgerOf(fixture), journalOf(fixture).value.pending], [0, ["removed", "removed"], "written", ["claude-code/user/u9"], []]);
});

test("isUserConfigFile: a project file is a user config by dev:ino when it exists, by its nearest existing directory when not", (t) => {
  const root = tempFixture(base, { "home/.keep": "", "elsewhere/.keep": "" });
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const home = path.join(root, "home");
  const alias = path.join(root, "alias");
  fs.symlinkSync(home, alias);
  const deps = createTestDeps({ HOME: home });
  // Opened at the home through a link, nothing created yet: `.cursor/` is missing, so the home's realpath decides.
  assert.equal(isUserConfigFile("cursor", ".cursor/mcp.json", { project: alias, home }, deps), true);
  fs.mkdirSync(path.join(home, ".cursor"));
  fs.writeFileSync(path.join(home, ".cursor/mcp.json"), "{}");
  assert.equal(isUserConfigFile("cursor", ".cursor/mcp.json", { project: alias, home }, deps), true);
  assert.equal(isUserConfigFile("cursor", ".cursor/mcp.json", { project: path.join(root, "elsewhere"), home }, deps), false);
  assert.equal(isUserConfigFile("claude-code", ".mcp.json", { project: alias, home }, deps), false, "Claude's project file is never its user file");
  assert.equal(isUserConfigFile("zed", ".cursor/mcp.json", { project: alias, home }, deps), false);
});
