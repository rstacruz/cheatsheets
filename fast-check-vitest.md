---
title: How to test properties with fast-check in Vitest
link_title: fast-check with Vitest
subtitle: Property tests in Vitest
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Import `test` and `fc` from `@fast-check/vitest` and call `test.prop([fc.integer()])` to run a property as a Vitest test."
created_at: 2026-12-30
updated: 2026-12-30
last_verified_with: "fast-check 5.0.1, @fast-check/vitest 0.6.2, Vitest 5.1.2."
links:
  - title: Vitest integration
    url: https://fast-check.dev/docs/get-started/setting-up-your-test-environment/property-based-testing-with-vitest/
  - title: "@fast-check/vitest on npm"
    url: https://www.npmjs.com/package/@fast-check/vitest
---

## Property tests
<!-- {: .-snippets} -->

### Pass inputs as a tuple
<!-- {: .-snippet} -->

```js
import { test, fc } from '@fast-check/vitest'
import { expect } from 'vitest'

test.prop([fc.integer(), fc.integer()])(
  'adds commutatively',
  (a, b) => {
    expect(a + b).toBe(b + a)
  }
)
```
<!-- {: data-highlight="test.prop("} -->

**Runs a property test.** The array passes positional arguments to the callback. See [Vitest integration](https://fast-check.dev/docs/get-started/setting-up-your-test-environment/property-based-testing-with-vitest/).

### Pass named inputs
<!-- {: .-snippet} -->

```js
test.prop({
  a: fc.integer(),
  b: fc.integer()
})('adds', ({ a, b }) => {
  expect(a + b).toBe(b + a)
})
```
<!-- {: data-highlight="test.prop({"} -->

**Names each generated input.** Record keys become properties on the callback argument. See [Vitest integration](https://fast-check.dev/docs/get-started/setting-up-your-test-environment/property-based-testing-with-vitest/).

### Generate one random value
<!-- {: .-snippet} -->

```js
test('rolls one die', ({ g }) => {
  const n = g(fc.integer, {
    min: 1,
    max: 6
  })
  expect(n).toBeGreaterThanOrEqual(1)
  expect(n).toBeLessThanOrEqual(6)
})
```
<!-- {: data-highlight="g(fc.integer"} -->

**Generates one deterministic value.** `g` takes a builder such as `fc.integer`, not a built arbitrary. See [One-time random mode](https://fast-check.dev/docs/get-started/setting-up-your-test-environment/property-based-testing-with-vitest/#one-time-random-mode).
