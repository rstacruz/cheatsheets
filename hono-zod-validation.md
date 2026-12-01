---
title: How to validate requests in Hono with Zod
link_title: Hono Zod validation
subtitle: Validate request input
logo: { set: icon-park-outline, name: shield }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Use `zValidator("json", schema)` before a Hono handler, then read parsed input with `c.req.valid("json")`.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23, Zod 4.6.7."
links:
  - title: Validation
    url: https://hono.dev/docs/guides/validation
  - title: Hono cheatsheet
    url: /hono
---

## Validation
<!-- {: .-snippets} -->

### Validate a JSON body
<!-- {: .-snippet} -->

```ts
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

app.post('/posts', zValidator('json',
  z.object({ body: z.string().min(2) })
), (c) => {
  const { body } = c.req.valid('json')
  return c.json({ body }, 201)
})
```
<!-- {: data-highlight="zValidator("} -->

**Parses before the handler.** Invalid input returns `400` with a JSON `ZodError`. See [Zod Validator](https://hono.dev/docs/guides/validation#zod-validator-middleware).

### Validate a query string
<!-- {: .-snippet} -->

```ts
app.get('/search', zValidator('query',
  z.object({ q: z.string() })
), (c) => {
  const { q } = c.req.valid('query')
  return c.json({ q })
})
```
<!-- {: data-highlight="c.req.valid('query')"} -->

**Targets the query string.** Use `form`, `param`, `header`, or `cookie` for other parts. See [Validation](https://hono.dev/docs/guides/validation#manual-validator).

### Customise the error
<!-- {: .-snippet} -->

```ts
zValidator('json', schema, (result, c) => {
  if (!result.success) {
    return c.json({ error: 'Bad input' }, 422)
  }
})
```
<!-- {: data-highlight="result.success"} -->

**Overrides the default.** A third argument replaces the built-in `400` response. See [Zod Validator](https://github.com/honojs/middleware/tree/main/packages/zod-validator).

### Set the content type in tests
<!-- {: .-snippet} -->

```ts
const res = await app.request('/posts', {
  method: 'POST',
  body: JSON.stringify({ body: 'Hello' }),
  headers: {
    'Content-Type': 'application/json',
  },
})
```
<!-- {: data-highlight="'Content-Type': 'application/json'"} -->

**Parses the body.** Without this header a `json` validator sees `{}`. See [Validation](https://hono.dev/docs/guides/validation#manual-validator).
