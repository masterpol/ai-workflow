---
id: a-page-that-publishes-words-lifted-from-source-cannot-promise-no-secret-reaches-it
type: pattern
created: 2026-12-10
updated: 2026-12-10
tags: [security, secrets, redaction, reports, model-output, lexer, audit]
confidence: high
related: [allow-list-untrusted-labels-at-ingest-and-at-render, parse-untrusted-values-and-re-emit-them, a-word-boundary-secret-pattern-misses-a-glued-key, state-is-a-multi-page-report-built-only-from-evidence, a-planted-canary-makes-a-reviewer-finding-checkable]
source: 11-state-multi-page
---
# Pattern: publish a citation and a fixed label, not a word taken from the source

## Summary

A page that prints names or labels lifted from arbitrary source cannot promise that no secret reaches it. When the promise matters,
print only where the evidence is (`file:line`) and labels from a closed list.

## Why

Pitch 11 Track C let the model trace a request through the code and published the symbols it cited and the labels it wrote. Five
security cycles each closed the reported route, and cycles 3 to 5 each found another:

| Cycle | How a secret reached the page | Fix tried |
|---|---|---|
| 1 | symbols shaped like known credentials; strings and comments counted as code; a planted record or draft | known-prefix scrubbing, a lexer, the page rebuilt from the checked input |
| 2 | key, config and prose files could be cited | source-extension allow-list, secret file names |
| 3 | a PEM key in a Ruby, PHP or Perl heredoc, which the lexer reads as code | a key-shape rule, PEM files refused |
| 4 | keys with `_`, short keys, about 10% of random keys; a raw key in a label | symbol must be defined or called on its lines; labels checked too |
| 5 | heredoc prose with punctuation after the secret (`is Xk9… . Please`, `name (prod)`) looks like a call; a token inside the route path | none: parked |

- **A key's shape is not decidable.** Short keys and word-like passwords look like names, and names packed with acronyms look like keys.
- **A small lexer does not know every literal.** Each language adds forms (heredoc, `%q`, verbatim string) whose content reads as code.
- **Each tighter rule refused honest code**: `exports.x = async`, object-literal handlers, routes named `token` or `password`.

## How to apply

- At `/shape`, ask what text from the project reaches the page. If the answer is "names", decide whether a leak is acceptable; if it is
  not, design for citations and fixed labels from the start.
- When two audit cycles in a row find a new route for the same class of leak, stop patching and change the design. The third fix is not
  evidence that the class is closed.
- What did hold: a random nonce per run, one attempt with no retry, rebuilding the page from checked input instead of the draft, recording
  a refusal before anything else, and ASCII-only paths on a case-folding filesystem.
- A reviewer may call a leak "should-fix" while an earlier cycle called the same class "must-fix". Tier by class, not by label.
