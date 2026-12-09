---
id: zsh-does-not-split-a-command-held-in-a-variable
type: issue
created: 2026-12-08
updated: 2026-12-08
tags: [shell, verification, false-failure]
related: [a-failed-stage-of-any-type-is-not-positive-proof]
source: 07-archify-local-library
severity: low
resolved: true
---

# Issue: zsh does not split a command held in a variable

## Summary
A verification loop `for c in "graphify.mts --check" ...; do node ai-framework/scripts/$c; done` failed three validators twice.
zsh does not word-split unquoted parameters, so Node was asked to load a file named `graphify.mts --check` (MODULE_NOT_FOUND).

## Symptoms
Exit 1 with a `requireStack: []` stack trace; the same commands run one by one exit 0.

## Fix
Run each validator as its own command, or use an array (`cmd=(graphify.mts --check); node "ai-framework/scripts/${cmd[@]}"`).

## Prevention
Read the error before reporting a validator failure: a module-not-found trace is a harness error, not the check's verdict.
