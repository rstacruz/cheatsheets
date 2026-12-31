---
title: How to write custom Vitest matchers
link_title: Vitest custom matchers
subtitle: Extend expect with reusable assertions
logo: { src: /assets/logos/vitest.svg }
category: JavaScript testing
layout: snippet
parent: /vitest
description: "Use `expect.extend` to register a matcher that returns `pass` and a `message` function for a reusable Vitest assertion."
last_verified_with: "Vitest 5.1.2, Node 26.15.1."
created_at: 2026-11-29
updated: 2026-12-05
last_verified_at: 2027-01-01
links:
  - title: Extending matchers
    url: https://vitest.dev/guide/extending-matchers
  - title: expect.extend
    url: https://vitest.dev/api/expect#expect-extend
---

## Custom matchers
<!-- {: .-snippets} -->

### Register a matcher
<!-- {: .-snippet} -->

```js
expect.extend({
  toBeWithin(received, min, max) {
    return {
      pass: received >= min && received <= max,
      message: () => `${received} out of range`,
    }
  },
})
```
<!-- {: data-highlight="expect.extend"} -->

**Adds a reusable matcher.** Return `pass` and a `message` function. See [Extending matchers](https://vitest.dev/guide/extending-matchers).

### Use the matcher
<!-- {: .-snippet} -->

```js
expect(5).toBeWithin(1, 10)
expect(11).not.toBeWithin(1, 10)
```
<!-- {: data-highlight="toBeWithin("} -->

**Works with negation.** Vitest reverses `pass` for `not`. See [Extending matchers](https://vitest.dev/guide/extending-matchers).

### Type the matcher
<!-- {: .-snippet} -->

```ts
import 'vitest'

declare module 'vitest' {
  interface Matchers<R, T> {
    toBeWithin: (min: number, max: number) => R
  }
}
```
<!-- {: data-highlight="Matchers<R, T>"} -->

**Adds TypeScript types.** Put the declaration in `vitest.d.ts`. See [Extending matchers](https://vitest.dev/guide/extending-matchers).

### Await an async matcher
<!-- {: .-snippet} -->

```js
expect.extend({
  async toBeLoaded(received) {
    return {
      pass: await received.isLoaded(),
      message: () => 'not loaded',
    }
  },
})

await expect(page).toBeLoaded()
```
<!-- {: data-highlight="async toBeLoaded"} -->

**Supports async checks.** Declare `Promise<void>` in TypeScript. See [Extending matchers](https://vitest.dev/guide/extending-matchers).
