---
title: How to assert promises in Vitest
link_title: Vitest promise assertions
subtitle: Unwrap resolved and rejected values
logo: { src: /assets/logos/vitest.svg }
category: JavaScript testing
layout: snippet
parent: /vitest-expect
description: "`await expect(load(1)).resolves.toEqual({ id: 1 })` checks a fulfilled promise's resolved value in Vitest."
last_verified_with: "Vitest 5.1.2."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: resolves and rejects
    url: https://vitest.dev/api/expect#resolves
  - title: Async assertions
    url: https://vitest.dev/guide/learn/async
---

## Promise assertions
<!-- {: .-snippets} -->

### Fulfilled value
<!-- {: .-snippet} -->

```js
await expect(load(1)).resolves.toEqual({ id: 1 })
```
<!-- {: data-highlight=".resolves"} -->

**Checks the resolved value.** Await every `resolves` assertion. See [resolves](https://vitest.dev/api/expect#resolves).

### Rejection reason
<!-- {: .-snippet} -->

```js
await expect(load(0)).rejects.toThrow('missing')
```
<!-- {: data-highlight=".rejects"} -->

**Checks why the promise failed.** It fails when the promise resolves. See [rejects](https://vitest.dev/api/expect#rejects).

### Non-error reason
<!-- {: .-snippet} -->

```js
await expect(Promise.reject('offline'))
  .rejects.toBe('offline')
```
<!-- {: data-highlight="Promise.reject"} -->

**Unwraps any rejected value.** `rejects` is not limited to errors. See [rejects](https://vitest.dev/api/expect#rejects).

### Negated modifier
<!-- {: .-snippet} -->

```js
await expect(load(1)).resolves.not.toBe(null)
```
<!-- {: data-highlight="resolves.not"} -->

**Negates the unwrapped value.** Put `not` after the modifier. See [not](https://vitest.dev/api/expect#not).
