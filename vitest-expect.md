---
title: Vitest expect
seo_title: Vitest expect cheatsheet — matchers, polling, types
description: "Vitest expect checks equality, object subsets, thrown errors, resolved promises, asymmetric matchers, soft assertions, and custom types."
subtitle: Assertions and matchers
logo: { src: /assets/logos/vitest.svg }
category: JavaScript testing
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Vitest 5.1.2."
tier: t2
fragments:
  - "--typecheck"
  - "expect().toBe()"
  - "expect().toEqual"
  - ".not.toBe()"
  - ".resolves"
  - ".rejects"
  - "toThrow(/err/)"
  - "expect.any()"
  - "objectContaining"
  - "arrayContaining"
  - "expect.poll("
  - "interval: 100"
  - "expect.soft("
  - "expect.extend("
  - "toBeTypeOf()"
  - "expectTypeOf("
keywords:
  - vitest expect
  - vitest matchers
  - expect.any
  - expect.poll
  - custom matchers
intro: |
  [Vitest expect](https://vitest.dev/api/expect) checks values, promise results and types with Jest-compatible matchers and modifiers.
links:
  - title: expect API
    url: https://vitest.dev/api/expect
  - title: Async assertions
    url: https://vitest.dev/guide/learn/async
  - title: Extending matchers
    url: https://vitest.dev/guide/extending-matchers
  - title: Type testing
    url: https://vitest.dev/guide/testing-types
---

## Basic assertions
<!-- {: .-three-column} -->

### Equality

```js
expect(2).toBe(2)
expect({ id: 1 }).toEqual({ id: 1 })
```
<!-- {: data-highlight="toBe; toEqual"} -->

`toBe` uses `Object.is`; `toEqual` compares structure. `toStrictEqual` also compares `undefined` keys and class types.

See: [toBe](https://vitest.dev/api/expect#tobe), [toEqual](https://vitest.dev/api/expect#toequal)

### Object subsets

```js
expect(user).toMatchObject({ id: 1 })
expect(user).toHaveProperty('name', 'Ada')
```
<!-- {: data-highlight="toMatchObject; toHaveProperty"} -->

`toMatchObject` checks a subset of properties; `toHaveProperty` accepts dot paths.

See: [toMatchObject](https://vitest.dev/api/expect#tomatchobject), [toHaveProperty](https://vitest.dev/api/expect#tohaveproperty)

### Collections

```js
expect([1, 2, 3]).toContain(2)
expect(['a', 'b']).toHaveLength(2)
```
<!-- {: data-highlight="toContain; toHaveLength"} -->

`toContain` works on arrays and strings; `toContainEqual` compares object items deeply.

See: [toContain](https://vitest.dev/api/expect#tocontain), [toHaveLength](https://vitest.dev/api/expect#tohavelength)

### Value types

```js
expect('Ada').toBeTypeOf('string')
expect(null).toBeNull()
expect(0).toBeFalsy()
```
<!-- {: data-highlight="toBeTypeOf; toBeNull; toBeFalsy"} -->

`toBeTypeOf` uses `typeof`, so `null` reports `'object'`; use `toBeNull` for null.

See: [toBeTypeOf](https://vitest.dev/api/expect#tobetypeof), [toBeNull](https://vitest.dev/api/expect#tobenull)

### Negation

```js
expect(user).not.toBe(null)
expect(() => parse('ok')).not.toThrow()
```
<!-- {: data-highlight=".not"} -->

`not` flips any matcher, including asymmetric ones and custom matchers.

See: [not](https://vitest.dev/api/expect#not)

### Custom messages

```js
expect(actual, 'ids must match')
  .toEqual(expected)
```
<!-- {: data-highlight="'ids must match'"} -->

The second argument replaces the failure message when the assertion fails.

See: [expect](https://vitest.dev/api/expect)

## Errors and promises
<!-- {: .-three-column} -->

### Thrown errors

```js
expect(() => parse('')).toThrow('empty')

expect(() => parse(''))
  .toThrow(/^empty input$/)
```
<!-- {: data-highlight="toThrow("} -->

Wrap a synchronous call in a function; a string matches a substring of the message.

See: [toThrow](https://vitest.dev/api/expect#tothrow)

### Error classes

```js
expect(() => parse(''))
  .toThrow(ParseError)
```
<!-- {: data-highlight="ParseError"} -->

Passing a class checks `instanceof`; error objects and other values use deep equality.

See: [toThrow](https://vitest.dev/api/expect#tothrow)

### Resolved values

```js
await expect(load(1)).resolves
  .toEqual({ id: 1 })
```
<!-- {: data-highlight=".resolves"} -->

`resolves` unwraps a fulfilled promise; await the assertion or the test fails.

See: [resolves](https://vitest.dev/api/expect#resolves)

### Rejected values

```js
await expect(load(0)).rejects
  .toThrow('missing')
```
<!-- {: data-highlight=".rejects"} -->

`rejects` unwraps the rejection reason and fails if the promise resolves.

See: [rejects](https://vitest.dev/api/expect#rejects)

## Asymmetric matchers
<!-- {: .-three-column} -->

### Any value

#### By constructor

```js
expect({ id: 1 }).toEqual({
  id: expect.any(Number),
})
```
<!-- {: data-highlight="expect.any("} -->

#### Non-null value

```js
expect({ id: 1 }).toEqual({
  id: expect.anything(),
})
```
<!-- {: data-highlight="expect.anything("} -->

`any` checks a constructor; `anything` matches every value except `null` and `undefined`.

See: [expect.any](https://vitest.dev/api/expect#expect-any), [expect.anything](https://vitest.dev/api/expect#expect-anything)

### Objects

```js
expect(user).toEqual(
  expect.objectContaining({ id: 1 })
)
```
<!-- {: data-highlight="expect.objectContaining"} -->

`objectContaining` accepts a partial shape with extra received keys.

See: [expect.objectContaining](https://vitest.dev/api/expect#expect-objectcontaining)

### Arrays

```js
expect(tags).toEqual(
  expect.arrayContaining(['js'])
)
```
<!-- {: data-highlight="expect.arrayContaining"} -->

`arrayContaining` allows extra items; `toMatchObject` checks order and length.

See: [expect.arrayContaining](https://vitest.dev/api/expect#expect-arraycontaining)

### Strings

```js
expect(name).toEqual(
  expect.stringMatching(/^A/)
)
```
<!-- {: data-highlight="expect.stringMatching"} -->

`stringMatching` takes a regex or substring.

See: [expect.stringMatching](https://vitest.dev/api/expect#expect-stringmatching)

## Waiting, retries and soft assertions
<!-- {: .-three-column} -->

### Poll a value

```js
await expect.poll(() => queue.size())
  .toBe(0)
```
<!-- {: data-highlight="expect.poll("} -->

`poll` retries the assertion until it passes; always await the result.

See: [expect.poll](https://vitest.dev/api/expect#poll)

### Poll options

```js
await expect.poll(() => status(), {
  interval: 100,
  timeout: 2000,
  message: 'job done',
}).toBe('done')
```
<!-- {: data-highlight="interval; timeout; message"} -->

`timeout` covers the callback and matcher; the callback receives an `AbortSignal`.

See: [expect.poll](https://vitest.dev/api/expect#poll)

### Soft assertions

```js
expect.soft(1).toBe(1)
expect.soft(2).toBe(2)
```
<!-- {: data-highlight="expect.soft"} -->

`soft` records failures and keeps running; use it only inside a test function.

See: [expect.soft](https://vitest.dev/api/expect#soft)

### When polling does not fit

```js
const value = await vi.waitFor(
  () => getFlakyValue()
)
expect(value).toMatchSnapshot()
```
<!-- {: data-highlight="vi.waitFor"} -->

`poll` cannot use snapshots, `toThrow`, `resolves`, or `rejects`; retry the value first.

See: [vi.waitFor](https://vitest.dev/api/vi#vi-waitfor)

## Custom matchers and types

### Register a matcher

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

Return `pass` and a `message` function; Vitest reverses `pass` for `not`.

See: [Extending matchers](https://vitest.dev/guide/extending-matchers)

### Use the matcher

```js
expect(5).toBeWithin(1, 10)
expect(11).not.toBeWithin(1, 10)
```
<!-- {: data-highlight="toBeWithin("} -->

Custom matchers work with modifiers and asymmetric matching like built-ins.

See: [Extending matchers](https://vitest.dev/guide/extending-matchers)

### TypeScript types

```ts
import 'vitest'

declare module 'vitest' {
  interface Matchers<R> {
    toBeWithin: (min: number, max: number) => R
  }
}
```
<!-- {: data-highlight="declare module"} -->

Put the declaration in `vitest.d.ts` and include it in `tsconfig.json`.

See: [Extending matchers](https://vitest.dev/guide/extending-matchers)

### Type tests

```ts
import { expectTypeOf, test } from 'vitest'

test('returns a number', () => {
  expectTypeOf(add(1, 2)).toEqualTypeOf<number>()
})
```
<!-- {: data-highlight="expectTypeOf("} -->

Type tests live in `*.test-d.ts` files and run with `vitest --typecheck`.

See: [Type testing](https://vitest.dev/guide/testing-types)

## Also see

[Vitest cheatsheet](./vitest)
<!-- {: .-crosslink} -->

[Jest cheatsheet](./jest)
<!-- {: .-crosslink} -->
