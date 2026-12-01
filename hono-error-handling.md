---
title: How to handle errors in Hono
link_title: Hono error handling
subtitle: Exceptions and 404s
logo: { set: icon-park-outline, name: alarm }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Throw `new HTTPException(401, { message: "Unauthorized" })` and return `err.getResponse()` from `app.onError()` in Hono.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23."
links:
  - title: HTTPException
    url: https://hono.dev/docs/api/exception
  - title: Hono cheatsheet
    url: /hono
---

## Error handling
<!-- {: .-snippets} -->

### Throw an HTTP exception
<!-- {: .-snippet} -->

```ts
import {
  HTTPException,
} from 'hono/http-exception'

app.get('/private', () => {
  throw new HTTPException(401, {
    message: 'Unauthorized',
  })
})
```
<!-- {: data-highlight="new HTTPException("} -->

**Sets status and message.** `GET /private` returns `401 Unauthorized`. See [HTTPException](https://hono.dev/docs/api/exception#throwing-httpexceptions).

### Handle all errors
<!-- {: .-snippet} -->

```ts
app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return err.getResponse()
  }
  return c.text('Internal Server Error', 500)
})
```
<!-- {: data-highlight="err.getResponse()"} -->

**Converts errors to responses.** A route-level `onError` takes priority over the app one. See [Handling HTTPExceptions](https://hono.dev/docs/api/exception#handling-httpexceptions).

### Return a custom response
<!-- {: .-snippet} -->

```ts
throw new HTTPException(401, {
  res: new Response('Nope', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic' },
  }),
})
```
<!-- {: data-highlight="res: new Response("} -->

**Keeps custom headers.** The constructor's status still wins over the response's status. See [Custom Response](https://hono.dev/docs/api/exception#custom-response).

### Customise 404s
<!-- {: .-snippet} -->

```ts
app.notFound((c) => c.text('Custom 404', 404))
```
<!-- {: data-highlight="app.notFound("} -->

**Replaces the default.** A matching catch-all route takes precedence. See [Not Found](https://hono.dev/docs/api/hono#not-found).
