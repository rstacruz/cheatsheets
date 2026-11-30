---
title: How to assert thrown errors in Vitest
link_title: Vitest assert throws
subtitle: Match sync and async errors
logo: { src: /assets/logos/vitest.svg }
category: JavaScript testing
layout: snippet
parent: /vitest-expect
description: "Call `expect(() => parse('')).toThrow()` to match any thrown error; wrap the call in a function so Vitest can catch it."
last_verified_with: "Vitest 5.1.2."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: toThrow
    url: https://vitest.dev/api/expect#tothrow
  - title: Promise modifiers
    url: https://vitest.dev/api/expect#rejects
---

## Thrown errors
<!-- {: .-snippets} -->

### Any error
<!-- {: .-snippet} -->

```js
expect(() => parse('')).toThrow()
```
<!-- {: data-highlight="toThrow()"} -->

**Matches any thrown error.** Wrap the call in a function so Vitest can catch it. See [toThrow](https://vitest.dev/api/expect#tothrow).

### By message
<!-- {: .-snippet} -->

```js
expect(() => parse('')).toThrow('empty')
expect(() => parse('')).toThrow(/^empty input$/)
```
<!-- {: data-highlight="'empty'; /^empty input$/"} -->

**Checks the error message.** A string matches a substring; a regex tests the pattern. See [toThrow](https://vitest.dev/api/expect#tothrow).

### Error class
<!-- {: .-snippet} -->

```js
expect(() => parse('')).toThrow(ParseError)
```
<!-- {: data-highlight="ParseError"} -->

**Checks the error class.** Classes use `instanceof`; objects and other values use deep equality. See [toThrow](https://vitest.dev/api/expect#tothrow).

### Async rejection
<!-- {: .-snippet} -->

```js
await expect(load(0)).rejects.toThrow('missing')
```
<!-- {: data-highlight=".rejects"} -->

**Unwraps a rejected promise.** The assertion fails if the promise resolves. See [rejects](https://vitest.dev/api/expect#rejects).

### No error
<!-- {: .-snippet} -->

```js
expect(() => parse('ok')).not.toThrow()
```
<!-- {: data-highlight=".not"} -->

**Asserts nothing is thrown.** Negation works with every matcher. See [not](https://vitest.dev/api/expect#not).
