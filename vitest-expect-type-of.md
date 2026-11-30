---
title: How to test types in Vitest
link_title: Vitest type tests
subtitle: Assert compile-time types
logo: { src: /assets/logos/vitest.svg }
category: JavaScript testing
layout: snippet
parent: /vitest-expect
description: "Use `expectTypeOf(add(1, 2)).toEqualTypeOf<number>()` in a `*.test-d.ts` file to assert an exact compile-time type."
last_verified_with: "Vitest 5.1.2."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Type testing
    url: https://vitest.dev/guide/testing-types
  - title: expectTypeOf
    url: https://vitest.dev/api/expect-typeof
---

## Type assertions
<!-- {: .-snippets} -->

### Exact type
<!-- {: .-snippet} -->

```ts
expectTypeOf(add(1, 2)).toEqualTypeOf<number>()
```
<!-- {: data-highlight="toEqualTypeOf"} -->

**Compares exact types.** Put type tests in `*.test-d.ts` files. See [toEqualTypeOf](https://vitest.dev/api/expect-typeof#toequaltypeof).

### Assignable type
<!-- {: .-snippet} -->

```ts
expectTypeOf(user).toExtend<{ id: number }>()
```
<!-- {: data-highlight="toExtend"} -->

**Allows extra properties.** `toExtend` checks assignability. See [toExtend](https://vitest.dev/api/expect-typeof#toextend).

### Primitive types
<!-- {: .-snippet} -->

```ts
expectTypeOf('Ada').toBeString()
expectTypeOf(1).toBeNumber()
```
<!-- {: data-highlight="toBeString; toBeNumber"} -->

**Checks primitive types.** These assertions fail at compile time. See [toBeString](https://vitest.dev/api/expect-typeof#tobestring).

### Expected type error
<!-- {: .-snippet} -->

```ts
// @ts-expect-error name is a string
assertType(mount({ name: 42 }))
```
<!-- {: data-highlight="@ts-expect-error"} -->

**Expects a compiler error.** Run with `vitest --typecheck`. See [Type testing](https://vitest.dev/guide/testing-types).

### Runtime typeof
<!-- {: .-snippet} -->

```js
expect('Ada').toBeTypeOf('string')
```
<!-- {: data-highlight="toBeTypeOf("} -->

**Checks runtime `typeof`.** Note that `null` reports `'object'`. See [toBeTypeOf](https://vitest.dev/api/expect#tobetypeof).
