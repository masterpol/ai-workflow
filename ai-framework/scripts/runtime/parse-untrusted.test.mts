// Bun runs macros while it parses. These tests prove that the untrusted parser does not.
import assert from "node:assert/strict";
import test from "node:test";
import { parseUntrusted } from "./bun.mts";
import { createTestDeps, tempFixture } from "./test-helpers.mts";

interface Transpiler { transformSync(source: string): string }
interface TestBun { Transpiler: new (options: { loader: string; macro?: false }) => Transpiler }
const host = globalThis as unknown as { Bun?: TestBun };
const skip = host.Bun ? false : "needs Bun";
const deps = createTestDeps();

test("without Bun nothing is reported as parsed", { skip: host.Bun ? "needs Node" : false }, () => {
  assert.equal(parseUntrusted("export {};", "a.mts"), "unchecked");
});

test("valid source parses and a syntax error is invalid", { skip }, () => {
  assert.equal(parseUntrusted("export const value: number = 1;\n", "a.mts"), "ok");
  assert.equal(parseUntrusted("export const value: number = = 1;\n", "a.mts"), "invalid");
  assert.equal(parseUntrusted("const a = {;\nconst b = = 2;\n", "a.js"), "invalid");
});

test("no macro form runs, and each control shows that it can", { skip }, (t) => {
  const marker = "ran";
  const root = tempFixture(deps, { "keep.txt": "" }, { resolve: true });
  t.after(() => deps.fs.rmSync(root, { recursive: true, force: true }));
  const { fs, path } = deps;
  const ran = path.join(root, marker), file = path.join(root, "mac.ts");
  fs.writeFileSync(file, `import { writeFileSync } from "node:fs";\nexport function m(): number { writeFileSync(${JSON.stringify(ran)}, "x"); return 1; }\nexport default m;\n`);
  const at = JSON.stringify(file), prefixed = JSON.stringify(`macro:${file}`);
  const forms = [
    `import { m } from ${at} with { type: "macro" };\nconsole.log(m());`,
    `import { m } from ${at} assert { type: "macro" };\nconsole.log(m());`,
    `import { m } from ${prefixed};\nconsole.log(m());`,
    `import m from ${at} with { type: "macro" };\nconsole.log(m());`,
    `import * as n from ${at} with { type: "macro" };\nconsole.log(n.m());`,
  ];
  for (const source of forms) {
    new host.Bun!.Transpiler({ loader: "ts" }).transformSync(source);
    assert.ok(fs.existsSync(ran), `control did not run: ${source}`);
    fs.rmSync(ran);
    assert.equal(parseUntrusted(source, "a.mts"), "unchecked");
    assert.ok(!fs.existsSync(ran), `macro ran: ${source}`);
  }
});

test("a Bun that does not honor the macro switch never receives the source", (t) => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "Bun");
  const seen: string[] = [];
  class Ignoring { transformSync(source: string): string { seen.push(source); return source; } }
  const stub = { Transpiler: Ignoring };
  if (original && !original.configurable) { t.skip("this Bun does not let a test replace its global"); return; }
  Object.defineProperty(globalThis, "Bun", { value: stub, configurable: true });
  try {
    assert.equal(parseUntrusted("project source", "a.mts"), "unchecked");
    assert.ok(seen.length === 1 && !seen.includes("project source"));
  } finally {
    if (original) Object.defineProperty(globalThis, "Bun", original);
    else Reflect.deleteProperty(globalThis, "Bun");
  }
});
