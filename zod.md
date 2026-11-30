---
title: Zod
seo_title: Zod cheatsheet — schemas, parsing, refine, types
description: "Zod reference: primitives, parse and safeParse, refine, transform, unions, TypeScript inference, JSON Schema and Zod 4 changes."
subtitle: Schema validation for TypeScript
logo: { set: simple-icons, name: zod }
category: JavaScript libraries
tier: t2
fragments:
  - "z.object({"
  - "z.string()"
  - "z.number()"
  - ".parse(data)"
  - ".safeParse(data)"
  - ".refine(fn)"
  - ".transform(fn)"
  - "z.infer<typeof>"
  - "z.union(["
  - "z.enum(["
  - "coerce.number()"
  - "z.email()"
  - "z.toJSONSchema"
  - "z.prettifyError"
  - ".optional()"
  - ".default(1)"
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-11-30
last_verified_with: "Zod 4.6.7, Node 26.13.1."
intro: |
  [Zod](https://zod.dev/) validates unknown data and infers TypeScript types from schemas. This reference covers parsing, refinements, transforms, unions and Zod 4 changes.
links:
  - title: Zod documentation
    url: https://zod.dev/
  - title: API reference
    url: https://zod.dev/api
  - title: Migration guide
    url: https://zod.dev/v4/changelog
---

## Validate input
<!-- {: .-three-column} -->

### Parse a value

```ts
const User = z.object({
  name: z.string().min(2),
  age: z.number().int().positive()
})

User.parse({ name: 'Ada', age: 36 })
// { name: 'Ada', age: 36 }
```
<!-- {: data-highlight="User.parse"} -->

`parse()` returns typed data or throws a `ZodError` with every issue.

See: [Basics](https://zod.dev/basics)

### Check errors without throwing

```ts
const User = z.object({
  name: z.string().min(2),
  age: z.number().int().positive()
})

const result = User.safeParse({
  name: 'A',
  age: -1
})

result.success
// false

result.error?.issues[0]?.path
// ['name']
```
<!-- {: data-highlight="safeParse("} -->

A result is either `{ success: true, data }` or `{ success: false, error }`; narrow on `success` before reading either.

See: [Basics](https://zod.dev/basics)

### Show readable errors

```ts
const User = z.object({
  name: z.string().min(2),
  age: z.number().int().positive()
})

const result = User.safeParse({
  name: 'Ada',
  age: -1
})

if (!result.success) {
  console.log(
    z.prettifyError(result.error)
  )
}
// ✖ Too small: expected number to be >0
//   → at age
```
<!-- {: data-highlight="z.prettifyError"} -->

`z.treeifyError()` groups messages by field; `z.flattenError()` returns `formErrors` and `fieldErrors`.

See: [Formatting errors](https://zod.dev/error-formatting)

### Parse asynchronously

```ts
const AsyncName = z.string().refine(
  async (v) => v !== 'taken'
)

const result = await AsyncName
  .safeParseAsync('taken')

result.success
// false
```
<!-- {: data-highlight=".safeParseAsync("} -->

Use `parseAsync()` or `safeParseAsync()` when a refinement awaits.

See: [Refinements](https://zod.dev/api)

## Define schemas

### Primitives

| Schema         | Accepts                  |
| -------------- | ------------------------ |
| `z.string()`   | Text                     |
| `z.number()`   | Finite numbers           |
| `z.boolean()`  | `true` or `false`        |
| `z.bigint()`   | Big integers             |
| `z.date()`     | `Date` instances         |
| ---            | ---                      |
| `z.undefined()`| `undefined`              |
| `z.null()`     | `null`                   |
| `z.any()`      | Anything                 |
| `z.unknown()`  | Anything, typed as unknown |

Use `z.never()` for values that cannot occur.

See: [Defining schemas](https://zod.dev/api)

### Objects

```ts
const Profile = z.object({
  email: z.email(),
  age: z.number().int().optional()
})

Profile.parse({ email: 'a@b.com' })
// { email: 'a@b.com' }
```
<!-- {: data-highlight="z.object"} -->

Unknown keys are stripped by default. Use `z.strictObject()` to reject them, or `z.looseObject()` to keep them.

See: [Objects](https://zod.dev/api)

### Arrays

```ts
const Tags = z.array(z.string()).min(1)

Tags.parse(['a', 'b'])
// ['a', 'b']
```
<!-- {: data-highlight="z.array"} -->

Checks such as `.min()`, `.max()` and `.length()` constrain the list.

See: [Arrays](https://zod.dev/api)

### Enums and literals

#### A set of values

```ts
const Status = z.enum(['draft', 'published'])

Status.parse('draft')
// 'draft'
```
<!-- {: data-highlight="z.enum"} -->

#### One fixed value

```ts
const Kind = z.literal('user')

Kind.parse('user')
// 'user'
```
<!-- {: data-highlight="z.literal"} -->

`z.enum()` accepts an array of strings or an enum-like object.

See: [Enums](https://zod.dev/api)

### Optional, nullable and default

```ts
const Query = z.object({
  page: z.number().default(1),
  q: z.string().optional(),
  filter: z.string().nullable()
})

Query.parse({ filter: null })
// { page: 1, filter: null }
```
<!-- {: data-highlight=".optional(); .nullable(); .default(1)"} -->

`.optional()` accepts missing values; `.nullable()` accepts `null`; `.default()` fills in missing values.

See: [Optional and nullable](https://zod.dev/api)

## Unions and variants

### Any matching member

```ts
const Id = z.union([z.string(), z.number()])

Id.parse(42)
// 42
```
<!-- {: data-highlight="z.union("} -->

`z.union()` tries each member in order and returns the first success.

See: [Unions](https://zod.dev/api)

### Tagged variants

```ts
const Events = z.discriminatedUnion('type', [
  z.object({ type: z.literal('click'), x: z.number() }),
  z.object({ type: z.literal('view'), path: z.string() })
])

Events.parse({ type: 'click', x: 1 })
// { type: 'click', x: 1 }
```
<!-- {: data-highlight="z.discriminatedUnion"} -->

Each variant needs a literal (or a set of literals) as its discriminator, which gives narrower errors than a plain union.

See: [Discriminated unions](https://zod.dev/api)

## Refine and transform
<!-- {: .-three-column} -->

### Add a check

```ts
const Password = z.object({
  password: z.string(),
  confirm: z.string()
}).refine(
  (v) => v.password === v.confirm,
  {
    error: 'Passwords do not match',
    path: ['confirm']
  }
)
```
<!-- {: data-highlight=".refine("} -->

`path` attaches the message to a field; `abort: true` stops later checks.

See: [Refinements](https://zod.dev/api)

### Report several issues

```ts
const Account = z.object({
  name: z.string(),
  bio: z.string()
}).superRefine((v, ctx) => {
  if (v.name.length < 3) {
    ctx.addIssue({
      code: 'custom',
      message: 'Name too short'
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

Use `superRefine()` when one check can report multiple issues.

See: [Refinements](https://zod.dev/api)

### Change the output

```ts
const Count = z.string().transform(
  (v) => Number(v)
)

Count.parse('42')
// 42
```
<!-- {: data-highlight=".transform("} -->

Transforms run after validation and change the parsed output type.

See: [Transforms](https://zod.dev/api)

### Preprocess input

```ts
const LooseNumber = z.preprocess(
  (v) =>
    typeof v === 'string' ? Number(v) : v,
  z.number()
)

LooseNumber.parse('42')
// 42
```
<!-- {: data-highlight="z.preprocess("} -->

`z.pipe(first, second)` is the composable alternative to preprocess.

See: [Transforms](https://zod.dev/api)

## Infer types

### Infer an output type

```ts
const UserSchema = z.object({
  name: z.string(),
  age: z.number()
})

type User = z.infer<typeof UserSchema>
// { name: string; age: number }
```
<!-- {: data-highlight="z.infer"} -->

`z.infer` reads the schema's output type, after transforms and defaults.

See: [Type inference](https://zod.dev/basics)

### Input and output differ

```ts
const Form = z.object({
  age: z.coerce.number()
})

type FormInput = z.input<typeof Form>
// { age: unknown }

type FormOutput = z.output<typeof Form>
// { age: number }
```
<!-- {: data-highlight="z.input; z.output"} -->

Use `z.input` for values passing in and `z.output` for parsed values.

See: [Type inference](https://zod.dev/basics)

## JSON Schema

### Generate a schema

```ts
const Name = z.object({ name: z.string() })

z.toJSONSchema(Name)
// {
//   "$schema": "https://json-schema.org/draft/2020-12/schema",
//   "type": "object",
//   "properties": {
//     "name": {
//       "type": "string"
//     }
//   },
//   "required": [
//     "name"
//   ],
//   "additionalProperties": false
// }
```
<!-- {: data-highlight="z.toJSONSchema"} -->

Zod 4 generates draft 2020-12 JSON Schema without an extra package.

See: [JSON Schema](https://zod.dev/json-schema)

### Add metadata

```ts
const Email = z.email().meta({
  title: 'Email address',
  description: 'Used for login'
})
```
<!-- {: data-highlight=".meta("} -->

Metadata is included in generated JSON Schema and readable at runtime.

See: [Metadata](https://zod.dev/metadata)

## Zod 4 changes

### Use the new error parameter

```ts
z.string({ error: 'Expected text' })

z.string().min(5, { error: 'Too short' })
```
<!-- {: data-highlight="error:"} -->

`error:` replaces the deprecated `message` and the removed `required_error` and `invalid_type_error` options.

See: [Migration guide](https://zod.dev/v4/changelog)

### Top-level format helpers

```ts
z.email()
z.url()
z.uuid()
```
<!-- {: data-highlight="z.email(); z.url(); z.uuid()"} -->

Call formats directly; `z.string().email()` and friends still work but are deprecated.

See: [Migration guide](https://zod.dev/v4/changelog)

### Enums and records

| Zod 3                          | Zod 4                          |
| ------------------------------ | ------------------------------ |
| `z.nativeEnum(E)`              | `z.enum(E)`                    |
| `z.record(z.string())`         | `z.record(z.string(), z.string())` |
<!-- {: .-headers} -->

`z.record()` now takes separate key and value schemas.

See: [Migration guide](https://zod.dev/v4/changelog)

### Format issues with helpers

```ts
const Result = z.object({ email: z.email() })

const result = Result.safeParse({ email: 'bad' })

if (!result.success) {
  console.log(z.treeifyError(result.error))
}
```
<!-- {: data-highlight="z.treeifyError"} -->

`z.treeifyError()` replaces `.format()` and `.flatten()`; `error.issues` replaces `error.errors`.

See: [Formatting errors](https://zod.dev/error-formatting)

## In apps

### React Hook Form

```tsx
const Profile = z.object({
  email: z.email(),
  age: z.number().int().optional()
})

const form = useForm({
  resolver: zodResolver(Profile),
  defaultValues: { email: '', age: 18 }
})
```
<!-- {: data-highlight="zodResolver"} -->

`@hookform/resolvers/zod` maps issues onto `formState.errors`.

See: [React Hook Form + Zod](https://react-hook-form.com/integrations/zod)

### Server route

```ts
const Payload = z.object({ email: z.email() })

const result = Payload.safeParse(await request.json())

if (!result.success) {
  return Response.json(
    { errors: result.error.issues },
    { status: 400 }
  )
}
```
<!-- {: data-highlight="Payload.safeParse"} -->

Parse untrusted JSON at the boundary, before using it in a handler.

See: [Basics](https://zod.dev/basics)

## Also see

- [TypeScript cheatsheet](./typescript)
- [React.js cheatsheet](./react)
- [Infer a Zod type cheatsheet](./zod-schema-to-type)
- [Safely parse with Zod cheatsheet](./zod-safe-parse)
- [Zod discriminated union cheatsheet](./zod-discriminated-union)
- [Custom validation in Zod cheatsheet](./zod-refine)
- [Transform with Zod cheatsheet](./zod-transform)
- [Zod to JSON Schema cheatsheet](./zod-to-json-schema)
- [Validate a React form cheatsheet](./zod-react-hook-form)
