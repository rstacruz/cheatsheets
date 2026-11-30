---
title: How to use asymmetric matchers in Vitest
link_title: Vitest asymmetric matchers
subtitle: Match partial values
logo: { src: /assets/logos/vitest.svg }
category: JavaScript testing
layout: snippet
parent: /vitest-expect
description: "Use `expect.any(Number)` inside `toEqual` to match values by constructor, ideal for generated IDs and timestamps."
last_verified_with: "Vitest 5.1.2."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Asymmetric matchers
    url: https://vitest.dev/api/expect#expect-any
  - title: expect API
    url: https://vitest.dev/api/expect
---

## Partial matching
<!-- {: .-snippets} -->

### Any constructor
<!-- {: .-snippet} -->

```js
expect({ id: 42 }).toEqual({
  id: expect.any(Number),
})
```
<!-- {: data-highlight="expect.any(Number)"} -->

**Matches by constructor.** Use it for generated IDs and timestamps. See [expect.any](https://vitest.dev/api/expect#expect-any).

### Any non-null value
<!-- {: .-snippet} -->

```js
expect({ id: 42 }).toEqual({
  id: expect.anything(),
})
```
<!-- {: data-highlight="expect.anything()"} -->

**Excludes null and undefined.** The property must hold a value. See [expect.anything](https://vitest.dev/api/expect#expect-anything).

### Object subset
<!-- {: .-snippet} -->

```js
expect(user).toEqual(
  expect.objectContaining({ id: 1 })
)
```
<!-- {: data-highlight="expect.objectContaining"} -->

**Matches known fields.** Extra keys on the received object are allowed. See [expect.objectContaining](https://vitest.dev/api/expect#expect-objectcontaining).

### Array subset
<!-- {: .-snippet} -->

```js
expect(tags).toEqual(
  expect.arrayContaining(['js'])
)
```
<!-- {: data-highlight="expect.arrayContaining"} -->

**Allows extra items.** `toMatchObject` checks order and length instead. See [expect.arrayContaining](https://vitest.dev/api/expect#expect-arraycontaining).

### String pattern
<!-- {: .-snippet} -->

```js
expect(name).toEqual(
  expect.stringMatching(/^A/)
)
```
<!-- {: data-highlight="expect.stringMatching"} -->

**Matches regex or substring.** Use it inside `toEqual`. See [expect.stringMatching](https://vitest.dev/api/expect#expect-stringmatching).

### Negated matcher
<!-- {: .-snippet} -->

```js
expect(tags).not.toEqual(
  expect.arrayContaining(['go'])
)
```
<!-- {: data-highlight=".not"} -->

**Inverts the comparison.** `expect.not` also wraps asymmetric matchers. See [not](https://vitest.dev/api/expect#not).
