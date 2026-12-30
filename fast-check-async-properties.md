---
title: How to test async code with fast-check
link_title: Async fast-check properties
subtitle: Async predicates and assertions
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Mark the predicate `async` inside `fc.property` and always `await fc.assert()`; fast-check 5 runs async predicates with the same property API."
created_at: 2026-12-30
updated: 2026-12-30
last_verified_with: "fast-check 5.0.1."
links:
  - title: Properties
    url: https://fast-check.dev/docs/reference/properties/
  - title: Time limits
    url: https://fast-check.dev/docs/reference/configuration/plugins/time-limits/
---

## Async properties
<!-- {: .-snippets} -->

### Await inside the predicate
<!-- {: .-snippet} -->

```js
await fc.assert(
  fc.property(fc.string(), async (s) => {
    const id = await save(s)
    const found = await load(id)
    expect(found).toBe(s)
  })
)
```
<!-- {: data-highlight="async"} -->

**Supports async predicates.** Return a promise or use `await`; `fc.property` runs both sync and async bodies. See [Properties](https://fast-check.dev/docs/reference/properties/).

### Always await fc.assert
<!-- {: .-snippet} -->

```js
import { test } from 'vitest'
import * as fc from 'fast-check'

test('checks a property', async () => {
  await fc.assert(
    fc.property(fc.nat(), (n) => n >= 0)
  )
})
```
<!-- {: data-highlight="fc.assert("} -->

**Assert always returns a promise.** An unawaited call can let a property failure escape the test. See [assert()](https://fast-check.dev/docs/api/functions/assert/).

### Cap slow async runs
<!-- {: .-snippet} -->

```js
await fc.assert(property, {
  plugins: [fc.timeout(5_000)]
})
```
<!-- {: data-highlight="fc.timeout("} -->

**Caps slow predicate runs.** `fc.timeout` marks slow sync and async predicates as failed. See [Time limits](https://fast-check.dev/docs/reference/configuration/plugins/time-limits/).
