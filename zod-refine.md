---
title: How to add custom validation to a Zod schema
link_title: Custom validation in Zod
category: JavaScript libraries
subtitle: Custom validation checks
layout: snippet
parent: /zod
description: "Use `z.number().refine((n) => n % 2 === 0, { error: 'Must be even' })` to add a custom check with its own error message."
created_at: 2026-11-30
updated: 2026-11-30
keywords: [zod refine, superRefine, custom error message]
links:
  - title: Refinements
    url: https://zod.dev/api
  - title: Zod cheatsheet
    url: /zod
---

## Refine a schema
<!-- {: .-snippets} -->

### Add a custom check
<!-- {: .-snippet} -->

```ts
const Even = z.number().refine(
  (n) => n % 2 === 0,
  { error: 'Must be even' }
)

Even.safeParse(3).success
// false
```
<!-- {: data-highlight=".refine("} -->

**Checks a condition.** A failing refinement produces a custom issue. See [Refinements](https://zod.dev/api).

### Attach the error to a field
<!-- {: .-snippet} -->

```ts
const Passwords = z.object({
  password: z.string(),
  confirm: z.string()
}).refine(
  (v) => v.password === v.confirm,
  { error: 'Mismatch', path: ['confirm'] }
)
```
<!-- {: data-highlight="path: ['confirm']"} -->

**Points at one field.** `path` places the message on `confirm` instead of the object. See [Refinements](https://zod.dev/api).

### Report multiple issues
<!-- {: .-snippet} -->

```ts
const Form = z.object({
  name: z.string(),
  bio: z.string()
}).superRefine((v, ctx) => {
  if (v.name.length < 3) {
    ctx.addIssue({
      code: 'custom',
      message: 'Too short'
    })
  }
  if (!v.bio) {
    ctx.addIssue({
      code: 'custom',
      message: 'Bio required'
    })
  }
})
```
<!-- {: data-highlight="superRefine"} -->

**Adds several issues.** `ctx.addIssue()` can report more than one problem per value. See [Refinements](https://zod.dev/api).
