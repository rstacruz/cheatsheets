---
title: How to generate objects with fast-check
link_title: Generate objects with fast-check
subtitle: Records, optional keys, dictionaries
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Build structured inputs with `fc.record({ id: fc.uuid(), name: fc.string() })`; pass `requiredKeys` to make some fields optional."
created_at: 2026-12-30
updated: 2026-12-31
last_verified_with: "fast-check 5.0.1."
links:
  - title: record()
    url: https://fast-check.dev/docs/api/functions/record/
  - title: Object arbitraries
    url: https://fast-check.dev/docs/reference/arbitraries/composites/object/
---

## Objects
<!-- {: .-snippets} -->

### Record fixed fields
<!-- {: .-snippet} -->

```js
const user = fc.record({
  id: fc.uuid(),
  email: fc.emailAddress(),
  name: fc.string({ minLength: 1 }),
  tags: fc.array(fc.string())
})
```
<!-- {: data-highlight="fc.record({"} -->

**Builds a typed object.** Every key in the model is required unless you mark it optional. See [record()](https://fast-check.dev/docs/api/functions/record/).

### Make fields optional
<!-- {: .-snippet} -->

```js
const user = fc.record(
  { id: fc.uuid(), nickname: fc.string() },
  { requiredKeys: ['id'] }
)
```
<!-- {: data-highlight="requiredKeys"} -->

**Lists the always-present keys.** Other keys may be omitted. Pass `noNullPrototype: true` for a normal `Object.prototype`. See [record()](https://fast-check.dev/docs/api/functions/record/).

### Generate a dictionary
<!-- {: .-snippet} -->

```js
const stock = fc.dictionary(
  fc.constantFrom('eu', 'us', 'apac'),
  fc.nat({ max: 500 }),
  { maxKeys: 3 }
)
```
<!-- {: data-highlight="fc.dictionary("} -->

**Generates key-value maps.** `maxKeys` caps the object size; keys can be strings, numbers, or symbols. See [dictionary()](https://fast-check.dev/docs/api/functions/dictionary/).

### Derive dependent fields
<!-- {: .-snippet} -->

```js
const priceRange = fc.nat({ max: 500 }).chain(
  (max) =>
    fc.record({
      min: fc.integer({ min: 0, max }),
      max: fc.constant(max)
    })
)
```
<!-- {: data-highlight=".chain("} -->

**Derives a field from another.** `chain` reads the earlier value and builds the next arbitrary from it. See [Combiners](https://fast-check.dev/docs/reference/arbitraries/combiners/any/#chain).
