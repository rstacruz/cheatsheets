---
title: How to validate a React form with Zod
link_title: Validate a React form
category: JavaScript libraries
subtitle: Form validation integration
layout: snippet
parent: /zod
description: "Use `resolver: zodResolver(Profile)` to wire a Zod schema into React Hook Form and map issues to field errors."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: React Hook Form + Zod
    url: https://react-hook-form.com/integrations/zod
  - title: Zod cheatsheet
    url: /zod
---

## Validate a form
<!-- {: .-snippets} -->

### Wire up the resolver
<!-- {: .-snippet} -->

#### Schema

```ts
const Profile = z.object({
  email: z.email(),
  age: z.coerce.number()
})
```

#### Form

```tsx
const form = useForm({
  resolver: zodResolver(Profile)
})
```
<!-- {: data-highlight="zodResolver("} -->

**Uses the schema as resolver.** Issues become `formState.errors` on matching fields. See [React Hook Form + Zod](https://react-hook-form.com/integrations/zod).

### Show field errors
<!-- {: .-snippet} -->

```tsx
function EmailField() {
  const form = useForm({
    resolver: zodResolver(
      z.object({ email: z.email() })
    )
  })
  const { errors } = form.formState

  return <span>{errors.email?.message}</span>
}
```
<!-- {: data-highlight="form.formState"} -->

**Reads mapped messages.** `errors` mirrors the schema's field paths. See [useForm](https://react-hook-form.com/docs/useform).

### Type the form values
<!-- {: .-snippet} -->

```ts
type Input = z.input<typeof Profile>
type Output = z.output<typeof Profile>

const form = useForm<Input, unknown, Output>({
  resolver: zodResolver(Profile)
})
```
<!-- {: data-highlight="useForm<Input, unknown, Output>"} -->

**Separates form and parsed types.** `z.input` is `unknown` for coerced fields; `z.output` narrows them to numbers. See [React Hook Form + Zod](https://react-hook-form.com/integrations/zod).
