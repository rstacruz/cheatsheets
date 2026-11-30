---
title: How to infer a TypeScript type from a Zod schema
link_title: Infer a Zod type
category: JavaScript libraries
subtitle: Type inference from schemas
layout: snippet
parent: /zod
description: "Use `type UserType = z.infer<typeof User>` to derive the parsed TypeScript type from a Zod schema after transforms and defaults."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: Type inference
    url: https://zod.dev/basics
  - title: Zod cheatsheet
    url: /zod
---

## Infer types
<!-- {: .-snippets} -->

### Infer the output type
<!-- {: .-snippet} -->

```ts
const User = z.object({
  name: z.string(),
  age: z.number()
})

type UserType = z.infer<typeof User>
```
<!-- {: data-highlight="z.infer"} -->

**Reads the parsed type.** `z.infer` returns the output type after transforms and defaults. See [Type inference](https://zod.dev/basics).

### Get the input type
<!-- {: .-snippet} -->

```ts
const Form = z.object({
  age: z.coerce.number()
})

type Input = z.input<typeof Form>
// { age: unknown }

type Output = z.output<typeof Form>
// { age: number }
```
<!-- {: data-highlight="z.input; z.output"} -->

**Separates input and output.** `z.input` is the unparsed value; `z.output` is what `parse()` returns. See [Type inference](https://zod.dev/basics).
