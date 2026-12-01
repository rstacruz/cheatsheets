---
title: How to get an enum's string value in TypeScript
link_title: TypeScript enum to string
subtitle: Enum names and values
logo: { set: icon-park-outline, name: link }
category: Build tools
layout: snippet
parent: /typescript
description: 'Use `Color.Red` for a string enum value, or `Status[Status.Active]` to get a numeric enum member name.'
last_verified_with: "TypeScript 7.0.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Enums
    url: https://www.typescriptlang.org/docs/handbook/enums.html
  - title: TypeScript cheatsheet
    url: /typescript
---

## Enum values
<!-- {: .-snippets} -->

### Read a string value
<!-- {: .-snippet} -->

```ts
enum Color {
  Red = 'red',
  Blue = 'blue',
}

const red: string = Color.Red
console.log(red)
```
<!-- {: data-highlight="Color.Red"} -->

#### Output

```text
red
```

**Uses the member value.** String enum members are already strings, so no conversion is needed. See [String enums](https://www.typescriptlang.org/docs/handbook/enums.html#string-enums).

### Get a numeric name
<!-- {: .-snippet} -->

```ts
enum Status { Active, Paused }

console.log(Status[Status.Active])
console.log(Status[1])
```
<!-- {: data-highlight="Status[Status.Active]; Status[1]"} -->

#### Output

```text
Active
Paused
```

**Reads the reverse mapping.** Numeric enums store a value-to-name mapping, so `Status[1]` is `'Paused'`. See [Reverse mappings](https://www.typescriptlang.org/docs/handbook/enums.html#reverse-mappings).

### Type the names
<!-- {: .-snippet} -->

```ts
enum Status { Active, Paused }

type StatusName = keyof typeof Status

const statusName: StatusName = 'Paused'
console.log(statusName)
```
<!-- {: data-highlight="keyof typeof Status"} -->

#### Output

```text
Paused
```

**Derives a name union.** `keyof typeof Status` is `'Active' | 'Paused'`. See [keyof](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html).

### Prefer a const object
<!-- {: .-snippet} -->

```ts
const Flags = {
  On: 'on',
  Off: 'off',
} as const

type Flag = typeof Flags[keyof typeof Flags]
const flag: Flag = 'on'
console.log(flag)
```
<!-- {: data-highlight="as const"} -->

#### Output

```text
on
```

**Keeps literal values.** `as const` gives the same string union without emitting an enum object. See [Const assertions](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions).
