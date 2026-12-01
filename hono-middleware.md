---
title: How to use middleware in Hono
link_title: Hono middleware
subtitle: Code around handlers
logo: { set: icon-park-outline, name: filter }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Call `await next()` in `app.use()` middleware to run the next Hono handler, or return a Response to stop the chain.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23."
links:
  - title: Middleware
    url: https://hono.dev/docs/guides/middleware
  - title: Hono cheatsheet
    url: /hono
---

## Middleware
<!-- {: .-snippets} -->

### Run code around a handler
<!-- {: .-snippet} -->

```ts
app.use(async (c, next) => {
  console.log('one>')
  await next()
  console.log('<one')
})
```
<!-- {: data-highlight="await next()"} -->

**Wraps the handler.** Code after `next()` runs once the response is ready. See [Definition of Middleware](https://hono.dev/docs/guides/middleware#definition-of-middleware).

### Guard a path
<!-- {: .-snippet} -->

```ts
app.use('/admin/*', async (c, next) => {
  if (!c.req.header('x-token')) {
    return c.text('Unauthorized', 401)
  }
  await next()
})
```
<!-- {: data-highlight="app.use('/admin/*'"} -->

**Stops the chain early.** A returned `Response` skips the handler below. See [Middleware](https://hono.dev/docs/guides/middleware).

### Share typed values
<!-- {: .-snippet} -->

```ts
import { createMiddleware } from 'hono/factory'

type Env = { Variables: { user: string } }

const auth = createMiddleware<Env>(
  async (c, next) => {
    c.set(
      'user',
      c.req.header('x-user') ?? 'anon'
    )
    await next()
  }
)

const app = new Hono<Env>()

app.use(auth)
app.get('/me', (c) => c.text(c.var.user))
```
<!-- {: data-highlight="createMiddleware<Env>"} -->

**Types `c.var`.** Downstream handlers read the values set by the middleware. See [Factory](https://hono.dev/docs/helpers/factory#createmiddleware).

### Check the order
<!-- {: .-snippet} -->

#### Trace

```ts
app.use(async (c, next) => {
  console.log('one>')
  await next()
  console.log('<one')
})

app.use(async (c, next) => {
  console.log('two>')
  await next()
  console.log('<two')
})

app.get('/', (c) => {
  console.log('handler')
  return c.text('ok')
})
```
<!-- {: data-highlight="console.log('handler')"} -->

#### Output

```text
one> two> handler <two <one
```

**Runs in registration order.** The first middleware wraps every later one. See [Execution order](https://hono.dev/docs/guides/middleware#execution-order).
