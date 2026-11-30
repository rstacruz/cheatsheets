---
title: How to poll assertions in Vitest
link_title: Vitest poll assertions
subtitle: Retry until values settle
logo: { src: /assets/logos/vitest.svg }
category: JavaScript testing
layout: snippet
parent: /vitest-expect
description: "`await expect.poll(() => queue.size()).toBe(0)` retries the assertion until the matcher passes; the callback can be async."
last_verified_with: "Vitest 5.1.2."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: expect.poll
    url: https://vitest.dev/api/expect#poll
  - title: Waiting for async conditions
    url: https://vitest.dev/guide/recipes/wait-for
---

## Polling
<!-- {: .-snippets} -->

### Retry an assertion
<!-- {: .-snippet} -->

```js
await expect.poll(() => queue.size()).toBe(0)
```
<!-- {: data-highlight="expect.poll("} -->

**Retries until the matcher passes.** Always await the result. See [expect.poll](https://vitest.dev/api/expect#poll).

### Set timing
<!-- {: .-snippet} -->

```js
await expect.poll(() => status(), {
  interval: 100,
  timeout: 2000,
}).toBe('done')
```
<!-- {: data-highlight="interval; timeout"} -->

**Controls retry timing.** `timeout` covers the callback and matcher. See [expect.poll](https://vitest.dev/api/expect#poll).

### Label a failure
<!-- {: .-snippet} -->

```js
await expect.poll(() => ready(), {
  message: 'server ready',
}).toBe(true)
```
<!-- {: data-highlight="message: 'server ready'"} -->

**Adds failure context.** The message prefixes the assertion error. See [expect.poll](https://vitest.dev/api/expect#poll).

### Await async callbacks
<!-- {: .-snippet} -->

```js
await expect.poll(async () => count()).toBe(2)
```
<!-- {: data-highlight="async () =>"} -->

**Awaits promise-returning callbacks.** Errors inside the callback retry too. See [expect.poll](https://vitest.dev/api/expect#poll).

### Avoid unsupported matchers
<!-- {: .-snippet} -->

```js
const value = await vi.waitFor(
  () => getFlakyValue()
)
expect(value).toMatchSnapshot()
```
<!-- {: data-highlight="vi.waitFor"} -->

**Retries the value instead.** `poll` cannot use snapshots, `toThrow`, `resolves`, or `rejects`. See [vi.waitFor](https://vitest.dev/api/vi#vi-waitfor).
