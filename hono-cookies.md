---
title: How to set and read cookies in Hono
link_title: Hono cookies
subtitle: Cookie helper
logo: { set: icon-park-outline, name: data }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Use `setCookie(c, "theme", "dark")` and `getCookie(c, "theme")` in Hono routes to write and read cookies.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23."
links:
  - title: Cookie helper
    url: https://hono.dev/docs/helpers/cookie
  - title: Hono cheatsheet
    url: /hono
---

## Cookies
<!-- {: .-snippets} -->

### Set a cookie
<!-- {: .-snippet} -->

```ts
import { setCookie } from 'hono/cookie'

setCookie(c, 'theme', 'dark', {
  path: '/',
  httpOnly: true,
})
```
<!-- {: data-highlight="setCookie("} -->

**Adds a Set-Cookie header.** The verified header is `theme=dark; Path=/; HttpOnly`. See [Cookie helper](https://hono.dev/docs/helpers/cookie#regular-cookies).

### Read a cookie
<!-- {: .-snippet} -->

```ts
import { getCookie } from 'hono/cookie'

getCookie(c, 'theme') // 'dark'
getCookie(c)          // all cookies
```
<!-- {: data-highlight="getCookie("} -->

**Parses the request header.** A missing cookie returns `undefined`. See [Cookie helper](https://hono.dev/docs/helpers/cookie#usage).

### Delete a cookie
<!-- {: .-snippet} -->

```ts
import { deleteCookie } from 'hono/cookie'

deleteCookie(c, 'theme', { path: '/' })
```
<!-- {: data-highlight="deleteCookie("} -->

**Expires the value.** Match the `path` used when the cookie was set. See [deleteCookie](https://hono.dev/docs/helpers/cookie#options).

### Use signed cookies
<!-- {: .-snippet} -->

```ts
import {
  getSignedCookie,
  setSignedCookie,
} from 'hono/cookie'

await setSignedCookie(c, 'user', 'ada', secret)
await getSignedCookie(c, secret, 'user')
```
<!-- {: data-highlight="setSignedCookie("} -->

**Verifies with WebCrypto.** A tampered value resolves to `false`. See [Signed cookies](https://hono.dev/docs/helpers/cookie#signed-cookies).
