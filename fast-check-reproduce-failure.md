---
title: How to reproduce a fast-check failure
link_title: Reproduce fast-check failure
subtitle: Replay a failed property
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Copy `seed` and `path` from the failure report into `fc.assert(property, { seed, path })` to replay the exact counterexample."
created_at: 2026-12-30
updated: 2026-12-30
last_verified_with: "fast-check 5.0.1."
links:
  - title: Read test reports
    url: https://fast-check.dev/docs/get-started/quick-start/read-test-reports/
  - title: Parameters
    url: https://fast-check.dev/docs/api/interfaces/Parameters/
---

## Replay
<!-- {: .-snippets} -->

### Replay the counterexample
<!-- {: .-snippet} -->

```js
await fc.assert(property, {
  seed: 42,
  path: '1:1:1:4:5:2:5:3'
})
```
<!-- {: data-highlight="seed; path"} -->

**Runs the shrunk case.** `seed` rebuilds the random sequence; `path` jumps straight to the counterexample. See [Read test reports](https://fast-check.dev/docs/get-started/quick-start/read-test-reports/#how-to-re-run).

### Stop before shrinking
<!-- {: .-snippet} -->

```js
await fc.assert(property, {
  seed: 42,
  endOnFailure: true
})
```
<!-- {: data-highlight="endOnFailure"} -->

**Skips the shrink pass.** Reproduces the first failing input quickly; remove `endOnFailure` to shrink again. See [Parameters](https://fast-check.dev/docs/api/interfaces/Parameters/).

### Print the execution tree
<!-- {: .-snippet} -->

```js
await fc.assert(property, {
  seed: 42,
  verbose: 2
})
```
<!-- {: data-highlight="verbose"} -->

**Prints run and shrink steps.** Verbosity `2` prints the execution tree; `1` lists failures during shrinking. See [Verbosity](https://fast-check.dev/docs/extending/custom-reports/#verbosity).
