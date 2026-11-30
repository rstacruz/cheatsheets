---
title: How to safely parse input with Zod
link_title: Safely parse with Zod
category: JavaScript libraries
subtitle: Result-based validation
layout: snippet
parent: /zod
description: "Use `User.safeParse({ age: 'x' })` to validate without throwing, returning `{ success, data }` or `{ success, error }` instead."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: Basics
    url: https://zod.dev/basics
  - title: Error formatting
    url: https://zod.dev/error-formatting
  - title: Zod cheatsheet
    url: /zod
---

## Parse safely
<!-- {: .-snippets} -->

### Return a result
<!-- {: .-snippet} -->

```ts
const User = z.object({ age: z.number() })

const result = User.safeParse({ age: 'x' })

result.success
// false
```
<!-- {: data-highlight="safeParse("} -->

**Avoids thrown errors.** `safeParse()` returns `{ success, data }` or `{ success, error }`. See [Basics](https://zod.dev/basics).

### Read formatted issues
<!-- {: .-snippet} -->

```ts
const Age = z.number({
  error: 'Age must be a number'
})

const result = Age.safeParse('x')

if (!result.success) {
  console.log(z.prettifyError(result.error))
}
// ✖ Age must be a number
```
<!-- {: data-highlight="z.prettifyError"} -->

**Formats issues for display.** `z.prettifyError()` prints each message with its path. See [Formatting errors](https://zod.dev/error-formatting).
