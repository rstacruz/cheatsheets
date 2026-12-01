---
title: How to use readonly arrays in TypeScript
link_title: TypeScript readonly arrays
subtitle: Immutable array types
logo: { set: icon-park-outline, name: lock }
category: Build tools
layout: snippet
parent: /typescript
description: 'Declare `const ids: readonly number[] = [1, 2]` to block mutation; copy with `[...ids]` before pushing or sorting.'
last_verified_with: "TypeScript 7.0.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Utility types
    url: https://www.typescriptlang.org/docs/handbook/utility-types.html
  - title: TypeScript cheatsheet
    url: /typescript
---

## Readonly arrays
<!-- {: .-snippets} -->

### Declare a readonly array
<!-- {: .-snippet} -->

```ts
const ids: readonly number[] = [1, 2]

console.log(ids.includes(2))
```
<!-- {: data-highlight="readonly number[]"} -->

#### Output

```text
true
```

**Blocks writes.** `push` is a type error (TS2339), while `includes` still works. See [The ReadonlyArray type](https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type).

### Accept both array kinds
<!-- {: .-snippet} -->

```ts
function sum(xs: readonly number[]): number {
  return xs.reduce((a, b) => a + b, 0)
}

console.log(sum([1, 2]))
```
<!-- {: data-highlight="xs: readonly number[]"} -->

#### Output

```text
3
```

**Accepts mutable callers.** `number[]` is assignable to `readonly number[]`, but not the reverse (TS4104). See [The ReadonlyArray type](https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type).

### Copy before mutating
<!-- {: .-snippet} -->

```ts
const ids: readonly number[] = [1, 2]

const editable = [...ids]
editable.push(3)
console.log(editable.sort((a, b) => b - a))
```
<!-- {: data-highlight="[...ids]; push; .sort("} -->

#### Output

```text
[ 3, 2, 1 ]
```

**Copies before sorting.** The spread makes a mutable array; the original stays untouched. See [Arrays](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays).

### Use a readonly tuple
<!-- {: .-snippet} -->

```ts
const pair = [1, 'x'] as const
console.log(pair)
```
<!-- {: data-highlight="as const"} -->

#### Output

```text
[ 1, 'x' ]
```

**Freezes positions too.** The result is `readonly [1, 'x']`, not `readonly (string | number)[]`. See [Const assertions](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions).
