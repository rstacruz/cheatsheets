---
title: Hono
subtitle: Web framework on web standards
logo: { set: simple-icons, name: hono }
category: JavaScript frameworks
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
last_verified_with: "Hono 4.13.23, Zod 4.6.7."
tier: t2
fragments:
  - "new Hono()"
  - "app.get('"
  - "app.use('"
  - "c.req.param("
  - "c.req.json("
  - "c.json({"
  - "await next()"
  - "c.set('"
  - "validator('"
  - "zValidator("
  - "c.req.valid("
  - "HTTPException"
  - "export type"
  - "hc<AppType>"
  - "streamSSE("
  - "writeSSE({"
  - "cors({"
  - "setCookie("
  - "app.request("
keywords: [Hono, Cloudflare Workers, RPC, middleware, zValidator, SSE]
intro: |
  Hono is a small web framework built on Web Standards that runs on Cloudflare Workers, Bun, Deno, and Node.js.
links:
  - title: Hono documentation
    url: https://hono.dev/docs/
  - title: GitHub repository
    url: https://github.com/honojs/hono
---

## Get started
<!-- {: .-three-column} -->

### Hello world

<!-- {: .-prime} -->

```ts
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => c.text('Hello Hono!'))

export default app
```
<!-- {: data-highlight="new Hono()"} -->

The default export is the fetch handler on Workers and Bun.

See: [Getting started](https://hono.dev/docs/getting-started/bun)

### Install and run

```sh
npm create hono@latest my-app
cd my-app
npm install
npm run dev
```
<!-- {: data-highlight="npm create hono@latest"} -->

The starter asks which runtime to target.

See: [Getting started](https://hono.dev/docs/getting-started/nodejs)

### Runtime entry points

#### Node.js

```ts
import { serve } from '@hono/node-server'

serve(app)
```
<!-- {: data-highlight="serve(app)"} -->

#### Workers and Bun

```ts
export default app
```

Node.js needs an adapter because it has no native fetch server.

See: [Node.js](https://hono.dev/docs/getting-started/nodejs)

### Test without a server

```ts
const res = await app.request('/')

await res.text() // 'Hello Hono!'
```
<!-- {: data-highlight="app.request("} -->

`app.request()` returns a standard `Response`; no port is opened.

See: [Testing](https://hono.dev/docs/guides/testing)

## Routing
<!-- {: .-three-column} -->

### HTTP methods

```ts
app.get('/users', (c) => c.text('GET'))
app.post('/users', (c) => c.text('POST'))
app.put('/users/:id', (c) =>
  c.text('PUT'))
app.delete('/users/:id', (c) =>
  c.text('DELETE'))

app.all('/ping', (c) => c.text('pong'))
```

`all()` handles every method; `on()` takes a method list.

See: [Routing](https://hono.dev/docs/api/routing)

### Path parameters

```ts
app.get('/users/:id', (c) => {
  const id = c.req.param('id')
  return c.text(`User ${id}`)
})
```
<!-- {: data-highlight="c.req.param("} -->

`GET /users/42` returns `User 42`. Call `param()` without a name for all parameters.

See: [Path parameter](https://hono.dev/docs/api/routing#path-parameter)

### Patterns

```ts
app.get('/post/:date{[0-9]+}', (c) =>
  c.json(c.req.param()))

app.get('/files/:name{.+\\.png}', (c) =>
  c.text(c.req.param('name')))
```
<!-- {: data-highlight=":date{[0-9]+}; :name{.+\\.png}"} -->

Patterns constrain a segment with a regular expression.

See: [Regexp](https://hono.dev/docs/api/routing#regexp)

### Optional and wildcard

```ts
app.get('/api/animal/:type?', (c) =>
  c.text('Animal!'))

app.get('/static/*', (c) =>
  c.text(c.req.path))
```
<!-- {: data-highlight=":type?; '/static/*'"} -->

The optional parameter matches with or without a segment.

See: [Optional parameter](https://hono.dev/docs/api/routing#optional-parameter)

### Group routes

```ts
const book = new Hono()
book.get('/', (c) => c.text('List'))
book.get('/:id', (c) =>
  c.text(c.req.param('id')))

const app = new Hono()
app.route('/book', book)
```
<!-- {: data-highlight="app.route("} -->

`basePath('/api')` prefixes every route on an instance instead.

See: [Grouping](https://hono.dev/docs/api/routing#grouping)

### Order and fallback

```ts
app.get('/book/a', (c) => c.text('a'))
app.get('/book/:slug', (c) =>
  c.text('common'))
app.get('*', (c) =>
  c.text('fallback', 404))
```
<!-- {: data-highlight="app.get('*'"} -->

Handlers run in registration order, not by specificity. Put the fallback last.

See: [Routing priority](https://hono.dev/docs/api/routing#routing-priority)

## Requests and responses
<!-- {: .-three-column} -->

### Response helpers

```ts
app.get('/api', (c) =>
  c.json({ ok: true }))
app.get('/hi', (c) => c.text('Hello'))
app.get('/page', (c) =>
  c.html('<h1>Hi</h1>'))
```
<!-- {: data-highlight="c.json(; c.text(; c.html("} -->

Each helper sets the matching `Content-Type`.

See: [Context](https://hono.dev/docs/api/context)

### Status and headers

```ts
app.post('/posts', (c) => {
  c.header('X-Message', 'hi')
  return c.json({ created: true }, 201)
})
```
<!-- {: data-highlight="c.header(; 201"} -->

The default status is `200`; `c.body()` returns a raw response body.

See: [Context](https://hono.dev/docs/api/context#header)

### Read the request

```ts
app.post('/echo', async (c) => {
  const body = await c.req.json()
  const q = c.req.query('q')
  return c.json({ body, q })
})
```
<!-- {: data-highlight="c.req.json("} -->

Also available: `text()`, `formData()`, `header()`, and `parseBody()`.

See: [HonoRequest](https://hono.dev/docs/api/request)

### Redirect

```ts
app.get('/old', (c) => c.redirect('/new'))
```
<!-- {: data-highlight="c.redirect("} -->

The default status is `302`; pass a second argument to change it.

See: [Context](https://hono.dev/docs/api/context#redirect)

### Not found

```ts
app.notFound((c) =>
  c.text('Custom 404', 404))
```
<!-- {: data-highlight="app.notFound("} -->

Only the top-level app calls this handler, and a matching catch-all route wins first.

See: [Not Found](https://hono.dev/docs/api/hono#not-found)

## Middleware

### Execution order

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
<!-- {: data-highlight="await next()"} -->

#### Output

```text
one> two> handler <two <one
```

Code after `next()` runs on the way back out. Returning a `Response` stops the chain.

See: [Middleware](https://hono.dev/docs/guides/middleware#execution-order)

### Guard a path

```ts
app.use('/admin/*', async (c, next) => {
  if (!c.req.header('x-token')) {
    return c.text('Unauthorized', 401)
  }
  await next()
})
```
<!-- {: data-highlight="app.use('/admin/*'"} -->

Register middleware before the routes it protects.

See: [Middleware](https://hono.dev/docs/guides/middleware)

### Reusable middleware

```ts
import { createMiddleware } from 'hono/factory'

const auth = createMiddleware<{
  Variables: { user: string }
}>(async (c, next) => {
  c.set('user', c.req.header('x-user') ?? 'anon')
  await next()
})

const app = new Hono<{
  Variables: { user: string }
}>()

app.use(auth)
app.get('/me', (c) => c.text(c.var.user))
```
<!-- {: data-highlight="createMiddleware<{"} -->

`Variables` makes `c.var` typed in downstream handlers.

See: [Factory](https://hono.dev/docs/helpers/factory)

### Built-in middleware

| Import | Adds |
| --- | --- |
| `hono/logger` | Request logging |
| `hono/cors` | CORS headers |
| `hono/basic-auth` | HTTP Basic auth |
| `hono/etag` | ETag headers |
| `hono/compress` | Response compression |
| `hono/secure-headers` | Security headers |

Register them with `app.use()`, globally or on a path.

See: [Middleware](https://hono.dev/docs/guides/middleware#built-in-middleware)

## Validation

### Built-in validator

```ts
import { validator } from 'hono/validator'

app.post('/posts', validator('form', (value, c) => {
  const body = value['body']
  if (typeof body !== 'string') {
    return c.text('Invalid!', 400)
  }
  return { body }
}), (c) => {
  const { body } = c.req.valid('form')
  return c.json({ body }, 201)
})
```
<!-- {: data-highlight="validator('form'"} -->

Targets are `json`, `form`, `query`, `param`, `header`, and `cookie`. A `json` or `form` body needs a matching `Content-Type` header.

See: [Validation](https://hono.dev/docs/guides/validation)

### Zod validator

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

Invalid input returns `400` before the handler runs; the default body is a JSON `ZodError`.

See: [Zod Validator](https://hono.dev/docs/guides/validation#zod-validator-middleware)

### Lowercase header keys

```ts
validator('header', (value, c) => {
  const key = value['idempotency-key']
  return key ? { key } : c.text('Missing key', 400)
})
```
<!-- {: data-highlight="validator('header'"} -->

Header names are lowercased by `validator('header')`.

See: [Validation](https://hono.dev/docs/guides/validation#manual-validator)

## Errors

### Handle exceptions

```ts
import { HTTPException } from 'hono/http-exception'

app.get('/private', () => {
  throw new HTTPException(401, { message: 'Sign in' })
})

app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return err.getResponse()
  }
  return c.text('Internal Server Error', 500)
})
```
<!-- {: data-highlight="HTTPException("} -->

The thrown status and message become the response; `GET /private` returns `401 Unauthorized`.

See: [HTTPException](https://hono.dev/docs/api/exception)

### Custom error response

```ts
throw new HTTPException(401, {
  res: new Response('Nope', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic' },
  }),
})
```
<!-- {: data-highlight="res: new Response("} -->

Use `res` when the error needs headers or a non-text body.

See: [Custom Response](https://hono.dev/docs/api/exception#custom-response)

## RPC

### Export the app type

```ts
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

const route = app.post('/posts',
  zValidator('json', z.object({ body: z.string() })),
  (c) => c.json({ ok: true }, 201)
)

export type AppType = typeof route
```
<!-- {: data-highlight="export type AppType"} -->

Export the chained call itself, not a variable assigned on a separate line.

See: [RPC](https://hono.dev/docs/guides/rpc)

### Typed client

```ts
import { hc } from 'hono/client'
import type { AppType } from './server'

const client = hc<AppType>('http://localhost:8787')

const res = await client.posts.$post({
  json: { body: 'Hello' },
})
```
<!-- {: data-highlight="hc<AppType>"} -->

Paths become properties (`client.posts[':id']`) and methods become `$get`, `$post`, and so on.

See: [RPC client](https://hono.dev/docs/guides/rpc#client)

### Status-aware responses

```ts
if (res.status === 201) {
  const data = await res.json() // { ok: true }
}
```
<!-- {: data-highlight="res.status === 201"} -->

Literal status codes in `c.json()` become response variants on the client. `c.notFound()` does not.

See: [Status code](https://hono.dev/docs/guides/rpc#status-code)

## Streaming

### Stream text

```ts
import { streamText } from 'hono/streaming'

app.get('/stream', (c) =>
  streamText(c, async (stream) => {
    await stream.writeln('Hello')
    await stream.write('Hono!')
  })
)
```
<!-- {: data-highlight="streamText("} -->

#### Output

```text
Hello
Hono!
```

`writeln()` adds a newline; `write()` does not.

See: [Streaming helper](https://hono.dev/docs/helpers/streaming)

### Server-sent events

```ts
import { streamSSE } from 'hono/streaming'

app.get('/events', (c) =>
  streamSSE(c, async (stream) => {
    stream.onAbort(() => console.log('client left'))
    await stream.writeSSE({
      data: 'tick',
      event: 'update',
      id: '1',
    })
  })
)
```
<!-- {: data-highlight="writeSSE("} -->

#### Output

```text
event: update
data: tick
id: 1
```

Use `stream.sleep(ms)` between events in a loop.

See: [Streaming helper](https://hono.dev/docs/helpers/streaming#streamsse)

## Common helpers
<!-- {: .-three-column} -->

### CORS

```ts
import { cors } from 'hono/cors'

app.use('/api/*', cors({
  origin: 'https://example.com',
  credentials: true,
}))
```
<!-- {: data-highlight="cors("} -->

Register CORS before routes. A preflight for the allowed origin returns `204`.

See: [CORS middleware](https://hono.dev/docs/middleware/builtin/cors)

### Cookies

```ts
import {
  getCookie,
  setCookie,
} from 'hono/cookie'

setCookie(c, 'theme', 'dark', {
  path: '/',
})

// On a later request with that cookie:
getCookie(c, 'theme') // 'dark'
```
<!-- {: data-highlight="setCookie("} -->

Signed cookies use `setSignedCookie()` and `getSignedCookie()` with a secret.

See: [Cookie helper](https://hono.dev/docs/helpers/cookie)

### Static files

```ts
import {
  serveStatic,
} from '@hono/node-server/serve-static'

app.use('/static/*',
  serveStatic({ root: './' }))
```
<!-- {: data-highlight="serveStatic("} -->

On Node.js, `root` resolves from the process working directory.

See: [Serve static files](https://hono.dev/docs/getting-started/nodejs#serve-static-files)

### Basic auth

```ts
import {
  basicAuth,
} from 'hono/basic-auth'

app.use('/admin/*', basicAuth({
  username: 'admin',
  password: 'secret',
}))
```
<!-- {: data-highlight="basicAuth("} -->

Scope auth to a path to avoid challenging every request.

See: [Basic Auth](https://hono.dev/docs/middleware/builtin/basic-auth)

## Testing

### Assert a response

```ts
test('GET /hello', async () => {
  const res = await app.request('/hello')
  expect(await res.text()).toBe('Hello Hono!')
})
```
<!-- {: data-highlight="expect(await res.text())"} -->

`app.request()` accepts a path, a full URL, or a `Request` object.

See: [Testing](https://hono.dev/docs/guides/testing#request-and-response)

### POST a payload

```ts
const res = await app.request('/posts', {
  method: 'POST',
  body: JSON.stringify({ body: 'Hello' }),
  headers: { 'Content-Type': 'application/json' },
})
```
<!-- {: data-highlight="'Content-Type': 'application/json'"} -->

Without the content type, a `json` validator sees an empty object.

See: [Validation](https://hono.dev/docs/guides/validation#manual-validator)

### Mock bindings

```ts
app.get('/who', (c) => c.text(c.env.NAME))

const res = await app.request('/who', {}, {
  NAME: 'Hono',
})
```
<!-- {: data-highlight="NAME: 'Hono'"} -->

The third argument to `app.request()` becomes `c.env`.

See: [Testing](https://hono.dev/docs/guides/testing#env)
