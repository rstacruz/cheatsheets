---
title: How to build a custom fast-check arbitrary
link_title: Custom fast-check arbitrary
subtitle: Compose, chain, or generate values
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Compose built-ins with `.map()` and `.chain()`, or use `fc.gen()` inside a property when values depend on each other."
created_at: 2026-12-30
updated: 2026-12-30
last_verified_with: "fast-check 5.0.1."
links:
  - title: Combiners
    url: https://fast-check.dev/docs/reference/arbitraries/combiners/any/
  - title: gen()
    url: https://fast-check.dev/docs/api/functions/gen/
---

## Custom arbitraries
<!-- {: .-snippets} -->

### Map values
<!-- {: .-snippet} -->

```js
const label = fc.integer({ min: 1 }).map(
  (n) => `item-${n}`,
  (s) => Number(s.replace('item-', ''))
)
```
<!-- {: data-highlight=".map("} -->

**Transforms generated values.** The second callback unmaps values so entries passed via `examples` shrink too. See [.map](https://fast-check.dev/docs/reference/arbitraries/combiners/any/#map).

### Chain dependent values
<!-- {: .-snippet} -->

```js
const range = fc.nat({ max: 10 }).chain(
  (max) =>
    fc.tuple(
      fc.integer({ min: 0, max }),
      fc.constant(max)
    )
)
```
<!-- {: data-highlight=".chain("} -->

**Builds on earlier values.** The next arbitrary can read the value just generated; shrinking is less thorough than with independent arbitraries. See [.chain](https://fast-check.dev/docs/reference/arbitraries/combiners/any/#chain).

### Generate inside a property
<!-- {: .-snippet} -->

```js
await fc.assert(
  fc.property(fc.gen(), (g) => {
    const min = g(fc.integer, {
      min: 0,
      max: 5
    })
    const max = g(fc.integer, {
      min,
      max: 10
    })
    expect(max).toBeGreaterThanOrEqual(min)
  })
)
```
<!-- {: data-highlight="fc.gen()"} -->

**Generates values inside the predicate.** `g` takes a builder such as `fc.integer` and its options; replay with the seed and a truncated path. See [gen()](https://fast-check.dev/docs/api/functions/gen/).
