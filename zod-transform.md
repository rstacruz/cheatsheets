---
title: How to transform values with Zod
link_title: Transform with Zod
category: JavaScript libraries
subtitle: Parse-time value mapping
layout: snippet
parent: /zod
description: "Use `z.string().transform((v) => Number(v))` to map validated input to a new output value after checks run."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: Transforms
    url: https://zod.dev/api
  - title: Zod cheatsheet
    url: /zod
---

## Transform values
<!-- {: .-snippets} -->

### Transform after validation
<!-- {: .-snippet} -->

```ts
const Count = z.string().transform(
  (v) => Number(v)
)

Count.parse('42')
// 42
```
<!-- {: data-highlight=".transform("} -->

**Changes the output.** Transforms run after validation and affect `z.infer`. See [Transforms](https://zod.dev/api).

### Preprocess before validation
<!-- {: .-snippet} -->

```ts
const LooseNumber = z.preprocess(
  (v) => (typeof v === 'string' ? Number(v) : v),
  z.number()
)

LooseNumber.parse('42')
// 42
```
<!-- {: data-highlight="z.preprocess("} -->

**Normalises input first.** Preprocess turns strings into numbers before checks run. See [Transforms](https://zod.dev/api).

### Pipe schemas together
<!-- {: .-snippet} -->

```ts
const Piped = z.string().pipe(z.coerce.number())

Piped.parse('42')
// 42
```
<!-- {: data-highlight=".pipe("} -->

**Chains two schemas.** `pipe()` feeds one schema's output into the next. See [Transforms](https://zod.dev/api).
