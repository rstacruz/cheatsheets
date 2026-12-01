---
title: How to type a generic arrow function
link_title: TypeScript generic arrow
subtitle: Generic function expressions
logo: { set: icon-park-outline, name: data }
category: Build tools
layout: snippet
parent: /typescript
description: 'Write `const identity = <T>(value: T): T => value`; in `.tsx`, add a trailing comma after the type parameter.'
last_verified_with: "TypeScript 7.0.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Generics
    url: https://www.typescriptlang.org/docs/handbook/2/generics.html
  - title: TypeScript cheatsheet
    url: /typescript
---

## Generic arrows
<!-- {: .-snippets} -->

### Declare a generic arrow
<!-- {: .-snippet} -->

```ts
const identity = <T>(value: T): T => value

console.log(identity(7))
```
<!-- {: data-highlight="<T>("} -->

#### Output

```text
7
```

**Infers the argument type.** The type parameter goes before the arrow's parameter list. See [Generic functions](https://www.typescriptlang.org/docs/handbook/2/generics.html#hello-world-of-generics).

### Constrain the type
<!-- {: .-snippet} -->

```ts
const lengthOf = <T extends { length: number }>(
  value: T
): number => value.length

console.log(lengthOf(['a', 'b']))
```
<!-- {: data-highlight="<T extends { length: number }>"} -->

#### Output

```text
2
```

**Requires a shape.** The constraint keeps `T` while allowing only values with `length`. See [Generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints).

### Return a promise
<!-- {: .-snippet} -->

```ts
const fetchJson = async <T>(
  url: string
): Promise<T> => (await fetch(url)).json()
```
<!-- {: data-highlight="async <T>("} -->

**Types the resolved value.** Put `<T>` after `async`; the promise resolves to `T`. See [Generic functions](https://www.typescriptlang.org/docs/handbook/2/generics.html#hello-world-of-generics).

### Use it in .tsx
<!-- {: .-snippet} -->

```ts
const identity = <T,>(value: T): T => value

console.log(identity('hi'))
```
<!-- {: data-highlight="<T,>"} -->

#### Output

```text
hi
```

**Disambiguates in .tsx.** Without the comma, TypeScript parses `<T>` as JSX (TS17008). See [JSX](https://www.typescriptlang.org/docs/handbook/jsx.html).
