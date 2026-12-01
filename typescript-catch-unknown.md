---
title: How to handle unknown errors in a catch block
link_title: TypeScript catch unknown
subtitle: Narrowing caught errors
logo: { set: icon-park-outline, name: shield }
category: Build tools
layout: snippet
parent: /typescript
description: 'Narrow a caught `unknown` with `err instanceof Error` before reading `err.message`; `String(err)` handles other values.'
last_verified_with: "TypeScript 7.0.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Narrowing
    url: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
  - title: TypeScript cheatsheet
    url: /typescript
---

## Catch variables
<!-- {: .-snippets} -->

### Narrow to Error
<!-- {: .-snippet} -->

```ts
try {
  throw new Error('boom')
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message)
  }
}
```
<!-- {: data-highlight="err instanceof Error"} -->

#### Output

```text
boom
```

**Narrows before reading.** Caught values are `unknown` under `strict`; only `any` or `unknown` may be annotated. See [instanceof narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#instanceof-narrowing).

### Check a string
<!-- {: .-snippet} -->

```ts
try {
  throw 'bad value'
} catch (err) {
  if (typeof err === 'string') {
    console.log(err.toUpperCase())
  }
}
```
<!-- {: data-highlight="typeof err === 'string'"} -->

#### Output

```text
BAD VALUE
```

**Uses a typeof guard.** Thrown strings narrow with `typeof` before calling string methods. See [typeof narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-operators-narrowing).

### Describe any value
<!-- {: .-snippet} -->

```ts
function message(err: unknown): string {
  if (err instanceof Error) return err.message
  if (typeof err === 'string') return err
  return String(err)
}

console.log(message(42))
```
<!-- {: data-highlight="String(err)"} -->

#### Output

```text
42
```

**Falls back safely.** `String` handles numbers and objects without a cast; `unknown` forbids direct property access. See [Unknown](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#unknown).

### Log without narrowing
<!-- {: .-snippet} -->

```ts
try {
  throw { code: 42 }
} catch (err) {
  console.error('request failed', err)
}
```
<!-- {: data-highlight="console.error("} -->

#### Output

```text
request failed { code: 42 }
```

**Passes the value through.** `console` accepts `unknown`, so logging needs no narrowing. See [useUnknownInCatchVariables](https://www.typescriptlang.org/tsconfig#useUnknownInCatchVariables).
