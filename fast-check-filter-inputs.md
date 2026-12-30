---
title: How to filter generated values in fast-check
link_title: Filter fast-check inputs
subtitle: Skip invalid generated inputs
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Call `fc.pre(condition)` inside the predicate or `.filter(fn)` on an arbitrary to skip invalid values; prefer built-in constraints when they fit."
created_at: 2026-12-30
updated: 2026-12-30
last_verified_with: "fast-check 5.0.1."
links:
  - title: Properties
    url: https://fast-check.dev/docs/reference/properties/
  - title: .filter
    url: https://fast-check.dev/docs/reference/arbitraries/combiners/any/#filter
---

## Filtering
<!-- {: .-snippets} -->

### Guard with fc.pre
<!-- {: .-snippet} -->

```js
const prop = fc.property(
  fc.string(),
  fc.nat({ max: 6 }),
  (s, n) => {
    fc.pre(s.length >= n)
    return s.slice(0, n).length === n
  }
)

await fc.assert(prop)
```
<!-- {: data-highlight="fc.pre("} -->

**Discards invalid cases.** Inputs failing `fc.pre` are skipped, not failed; keep preconditions rare so runs stay cheap. See [Properties](https://fast-check.dev/docs/reference/properties/).

### Filter an arbitrary
<!-- {: .-snippet} -->

```js
const even = fc.integer().filter(
  (n) => n % 2 === 0
)

await fc.assert(
  fc.property(even, (n) => n % 2 === 0)
)
```
<!-- {: data-highlight=".filter("} -->

**Filters at the generator.** A filtered arbitrary composes anywhere you pass arbitraries, not only inside one predicate. See [.filter](https://fast-check.dev/docs/reference/arbitraries/combiners/any/#filter).

### Prefer built-in constraints
<!-- {: .-snippet} -->

```js
const text = fc.string({ minLength: 2 })
const items = fc.array(fc.nat(), {
  minLength: 1,
  maxLength: 5
})
```
<!-- {: data-highlight="minLength:; maxLength:"} -->

**Avoids rejected values.** `minLength` and `maxLength` generate valid inputs directly and shrink faster than filters. See [Array](https://fast-check.dev/docs/reference/arbitraries/composites/array/).
