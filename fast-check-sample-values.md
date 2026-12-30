---
title: How to generate sample values with fast-check
link_title: Sample values with fast-check
subtitle: Sample arbitraries and fake data
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Call `await fc.sample(fc.integer({ min: 1, max: 6 }), { numRuns: 5 })` to get generated values for fixtures or debugging."
created_at: 2026-12-30
updated: 2026-12-30
last_verified_with: "fast-check 5.0.1."
links:
  - title: sample()
    url: https://fast-check.dev/docs/api/functions/sample/
  - title: Fake data
    url: https://fast-check.dev/docs/reference/arbitraries/fake-data/
---

## Sampling
<!-- {: .-snippets} -->

### Sample an arbitrary
<!-- {: .-snippet} -->

```js
const values = await fc.sample(
  fc.integer({ min: 1, max: 6 }),
  { numRuns: 5, seed: 42 }
)
// [ 6, 5, 5, 2, 5 ]
```
<!-- {: data-highlight="fc.sample("} -->

**Returns generated values.** `sample` is async in v5 and accepts the same seed and count options. See [sample()](https://fast-check.dev/docs/api/functions/sample/).

### Sample fake data
<!-- {: .-snippet} -->

```js
const users = await fc.sample(
  fc.record({
    id: fc.uuid(),
    email: fc.emailAddress()
  }),
  { numRuns: 3 }
)
```
<!-- {: data-highlight="fc.uuid(; fc.emailAddress("} -->

**Builds realistic fixtures.** Combine format-aware arbitraries with `fc.record` for one-off test data. See [Fake data](https://fast-check.dev/docs/reference/arbitraries/fake-data/).

### Sample a property
<!-- {: .-snippet} -->

```js
const tuples = await fc.sample(
  fc.property(fc.integer(), (n) => n >= 0),
  { numRuns: 3, noPredicateExecution: true }
)
```
<!-- {: data-highlight="noPredicateExecution"} -->

**Samples without running checks.** Sampling a property returns argument tuples; this flag skips the predicate and keeps rejected inputs. See [sample()](https://fast-check.dev/docs/api/functions/sample/).
