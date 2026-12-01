---
title: How to test Hono apps without a server
link_title: Hono testing
subtitle: In-process requests
logo: { set: icon-park-outline, name: check-correct }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Use `await app.request("/path")` in tests to send a request to a Hono app and get a standard Response, with no port.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23."
links:
  - title: Testing
    url: https://hono.dev/docs/guides/testing
  - title: Hono cheatsheet
    url: /hono
---

## Testing
<!-- {: .-snippets} -->

### Assert a GET response
<!-- {: .-snippet} -->

```ts
test('GET /hello', async () => {
  const res = await app.request('/hello')
  expect(await res.text()).toBe('Hello Hono!')
})
```
<!-- {: data-highlight="app.request('/hello')"} -->

**Calls the app directly.** `app.request()` accepts a path, URL, or `Request`. See [Testing](https://hono.dev/docs/guides/testing#request-and-response).

### POST a JSON payload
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

**Sets the content type.** A `json` validator sees `{}` without this header. See [Testing](https://hono.dev/docs/guides/testing#request-and-response).

### Mock bindings
<!-- {: .-snippet} -->

```ts
const res = await app.request('/who', {}, {
  NAME: 'Hono',
})
```
<!-- {: data-highlight="NAME: 'Hono'"} -->

**Passes `c.env`.** The third argument stands in for runtime bindings. See [Testing](https://hono.dev/docs/guides/testing#env).

### Test with Vitest
<!-- {: .-snippet} -->

```sh
npm install -D vitest
npx vitest run
```

**Runs in-process.** Cloudflare Workers users can add `@cloudflare/vitest-plugin`. See [Testing](https://hono.dev/docs/guides/testing).
