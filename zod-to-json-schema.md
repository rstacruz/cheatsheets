---
title: How to convert a Zod schema to JSON Schema
link_title: Zod to JSON Schema
category: JavaScript libraries
subtitle: Schema conversion reference
layout: snippet
parent: /zod
description: "Use `z.toJSONSchema(User)` to convert a Zod object into JSON Schema draft 2020-12 without an external package."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: JSON Schema
    url: https://zod.dev/json-schema
  - title: Zod cheatsheet
    url: /zod
---

## Convert a schema
<!-- {: .-snippets} -->

### Convert an object
<!-- {: .-snippet} -->

```ts
const User = z.object({
  name: z.string(),
  age: z.number().optional()
})

const json = z.toJSONSchema(User)
```
<!-- {: data-highlight="z.toJSONSchema"} -->

**Uses built-in conversion.** Zod 4 emits draft 2020-12 without `zod-to-json-schema`. See [JSON Schema](https://zod.dev/json-schema).

### Include metadata
<!-- {: .-snippet} -->

```ts
const Email = z.email().meta({
  title: 'Email address',
  description: 'Used for login'
})

z.toJSONSchema(Email)
```
<!-- {: data-highlight=".meta("} -->

**Adds titles and descriptions.** `.meta()` data is copied into the generated schema. See [Metadata](https://zod.dev/metadata).
