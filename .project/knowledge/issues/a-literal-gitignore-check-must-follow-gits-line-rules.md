---
id: a-literal-gitignore-check-must-follow-gits-line-rules
type: issue
created: 2026-12-08
updated: 2026-12-08
tags: [gitignore, instance-data, parsing, workflow-tooling]
related: [local-eval-data-is-gitignored, installed-skill-wrappers-ship-as-orphans, a-writer-reinspects-the-target-at-the-publish-step]
source: 07-archify-local-library
severity: medium
resolved: true
---

# Issue: a literal .gitignore check must follow Git's line rules

## Summary
The first `.gitignore` coverage check for installed skills trimmed every line, so ` .project/skills/packages/` (leading space)
and a line ending in a tab counted as coverage while Git ignored nothing. Rules derived from vendor directories could also carry
Git syntax (`!`, `#`, `[`, `*`) and be written as a negation, comment or pattern.

## Symptoms
- Doctor reported PASS and `add-skill` appended nothing, but `git check-ignore` returned 1 for the wrapper.
- A vendor directory `[dev]` produced the rule `[dev]/`, which Git reads as a character class; the rescan kept reporting it missing.

## Root cause
The matcher used `trim()`. Git strips only CR and unescaped trailing spaces; leading whitespace and tabs are part of the pattern.
Generated rules were not checked to be literal.

## Fix
Strip only CR and unescaped trailing spaces; skip comment, negation, glob and whitespace-bearing lines; refuse any generated rule
outside `^[A-Za-z0-9._-]+(/[A-Za-z0-9._-]+)*/$`. Report "a literal rule is present", never "the files are ignored", because negations
are not interpreted. Reviewers proved each case with `git -c core.excludesFile=/dev/null check-ignore`.

## Prevention
Compare an offline matcher against `git check-ignore` on a table of tricky lines before relying on it.
