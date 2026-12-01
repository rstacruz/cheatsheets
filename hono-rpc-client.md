---
title: How to call a Hono API with the RPC client
link_title: Hono RPC client
subtitle: Typed client calls
logo: { set: icon-park-outline, name: link }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Use `hc<AppType>(url)` with a Hono server route type to get a typed client for its endpoints and responses.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23."
links:
  - title: RPC
    url: https://hono.dev/docs/guides/rpc
  - title: Hono cheatsheet
    url: /hono
---

## RPC client
<!-- {: .-snippets} -->

### Export the server type
<!-- {: .-snippet} -->

```ts
const routes = app
  .post('/posts',
    zValidator('json',
      z.object({ body: z.string() })),
    (c) => c.json({ ok: true }, 201)
  )
  .get('/posts/:id',
    zValidator('query',
      z.object({ full: z.string() })),
    (c) => c.json({
      id: c.req.param('id'),
      full: c.req.valid('query').full,
    })
  )

export type AppType = typeof routes
```
<!-- {: data-highlight="export type AppType"} -->

**Exports the chain.** Exporting a separate intermediate variable loses the input types. See [RPC server](https://hono.dev/docs/guides/rpc#server).

### Call an endpoint
<!-- {: .-snippet} -->

```ts
import { hc } from 'hono/client'
import type { AppType } from './server'

const client = hc<AppType>(
  'http://localhost:8787'
)

const res = await client.posts.$post({
  json: { body: 'Hello' },
})
```
<!-- {: data-highlight="hc<AppType>("} -->

**Maps paths to methods.** `res` behaves like a `fetch` `Response`. See [RPC client](https://hono.dev/docs/guides/rpc#client).

### Pass path and query values
<!-- {: .-snippet} -->

```ts
const res = await client.posts[':id'].$get({
  param: { id: '42' },
  query: { full: 'true' },
})
```
<!-- {: data-highlight="param: { id: '42' }"} -->

**Builds the URL.** Path params and query values are passed as strings. See [RPC client](https://hono.dev/docs/guides/rpc#client).

### Read a typed status
<!-- {: .-snippet} -->

```ts
if (res.status === 201) {
  const data = await res.json() // { ok: true }
}
```
<!-- {: data-highlight="res.status === 201"} -->

**Narrows the response.** Literal codes in `c.json()` become client variants. See [Status code](https://hono.dev/docs/guides/rpc#status-code).
