---
id: a-static-json-import-prints-the-file-before-any-handler-runs
type: issue
created: 2026-11-29
updated: 2026-11-29
tags: [security, error-messages, esm, testing]
related: [untrusted-text-reaches-the-terminal-through-error-messages, guard-tests-can-fail-for-the-wrong-reason]
source: fix-doctor-fix-follows-template-links
severity: high
confidence: medium
resolved: true
---

# Issue: a static JSON import prints the file before any handler runs

## Symptoms
A broken or linked `skill-defaults.json` or `skill-vendors.json` crashed every importing script with a parser message quoting the file, even
after every `JSON.parse` call in the doctor had been given a fixed message.

## Root Cause
`import data from "x.json" with { type: "json" }` parses while the module graph loads, before any `try` or `main` exists.

## Solution
Read the file in a function with a bare `catch` that throws fixed text. `await import()` in a `try` also hides the text but adds top-level
await, which breaks `require()` consumers. `node:url` is not allowed outside runtime adapters, so the path is decoded from `new URL(...)`.
A test that copies a module's dependencies by reading its `import` lines must also follow `new URL("...json", ...)`.

## Prevention
When hardening error output, search for static data imports as well as parse calls, and test by breaking the files **of the copy the tool is
run from**. Removing only the visible parse sites leaves import-time parsing in place.
