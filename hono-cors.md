---
title: How to configure CORS in Hono
link_title: Hono CORS
subtitle: Allowed origins
logo: { set: icon-park-outline, name: lock }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Register `cors({ origin: "https://example.com" })` with `app.use()` before routes to allow a Hono API origin.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23."
links:
  - title: CORS middleware
    url: https://hono.dev/docs/middleware/builtin/cors
  - title: Hono cheatsheet
    url: /hono
---

## CORS
<!-- {: .-snippets} -->

### Allow one origin
<!-- {: .-snippet} -->

```ts
import { cors } from 'hono/cors'

app.use('/api/*', cors({
  origin: 'https://example.com',
}))
```
<!-- {: data-highlight="cors("} -->

**Sets allow-origin.** Register middleware before the routes it covers. See [CORS middleware](https://hono.dev/docs/middleware/builtin/cors#usage).

### Allow several origins
<!-- {: .-snippet} -->

```ts
app.use('/api/*', cors({
  origin: [
    'https://example.com',
    'https://example.org',
  ],
}))
```
<!-- {: data-highlight="origin: ["} -->

**Echoes matching origins.** Anything else gets no CORS header. See [CORS middleware](https://hono.dev/docs/middleware/builtin/cors#usage).

### Allow credentials
<!-- {: .-snippet} -->

```ts
app.use('/api/*', cors({
  origin: 'https://example.com',
  credentials: true,
}))
```
<!-- {: data-highlight="credentials: true"} -->

**Sends cookies cross-origin.** Avoid `origin: '*'` when credentials are enabled. See [Options](https://hono.dev/docs/middleware/builtin/cors#options).

### Check a preflight
<!-- {: .-snippet} -->

#### Configuration

```ts
app.use('/api/*', cors({
  origin: 'https://example.com',
  allowMethods: ['GET', 'POST'],
  credentials: true,
}))
```
<!-- {: data-highlight="allowMethods: ['GET', 'POST']"} -->

#### Output

```text
204
access-control-allow-credentials: true
access-control-allow-methods: GET,POST
access-control-allow-origin: https://example.com
vary: Origin
```
<!-- {: data-highlight="204"} -->

**Answers OPTIONS automatically.** The headers come from the `cors()` options. See [CORS middleware](https://hono.dev/docs/middleware/builtin/cors#usage).
