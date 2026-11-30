---
title: How to model variants with a Zod discriminated union
link_title: Zod discriminated union
category: JavaScript libraries
subtitle: Tagged variant schemas
layout: snippet
parent: /zod
description: "Use `z.object({ status: z.literal('ok'), data: z.string() })` as a tagged variant; pass it and an error variant to `z.discriminatedUnion`."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: Unions
    url: https://zod.dev/api
  - title: Zod cheatsheet
    url: /zod
---

## Model variants
<!-- {: .-snippets} -->

### Define variants
<!-- {: .-snippet} -->

```ts
const Result = z.discriminatedUnion('status', [
  z.object({
    status: z.literal('ok'),
    data: z.string()
  }),
  z.object({
    status: z.literal('error'),
    message: z.string()
  })
])
```
<!-- {: data-highlight="z.discriminatedUnion"} -->

**Tags each variant.** Each member needs a literal or a set of literals as its discriminator. See [Discriminated unions](https://zod.dev/api).

### Parse and narrow
<!-- {: .-snippet} -->

```ts
const value = Result.parse({
  status: 'ok',
  data: 'saved'
})

if (value.status === 'ok') {
  console.log(value.data)
}
```
<!-- {: data-highlight="value.status"} -->

**Narrows on the tag.** TypeScript knows `data` exists inside the `ok` branch. See [Type inference](https://zod.dev/basics).
