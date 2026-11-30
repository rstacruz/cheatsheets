---
title: How to listen for htmx events
link_title: Listen for htmx events
category: JavaScript libraries
subtitle: Lifecycle hooks
layout: snippet
parent: /htmx
description: "Use `'htmx:after:swap'` to run a listener after the DOM updates and log the swapped target element."
last_verified_with: "htmx 4.0.2."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: htmx events guide
    url: https://four.htmx.org/docs/htmx-events-guide/
  - title: htmx cheatsheet
    url: /htmx
---

## Listen for events
<!-- {: .-snippets} -->

### Log a swap
<!-- {: .-snippet} -->

```js
document.body.addEventListener(
  'htmx:after:swap',
  (e) => console.log(e.detail.ctx.target)
)
```
<!-- {: data-highlight="htmx:after:swap"} -->

**Runs after the DOM updates.** htmx 4 uses colon-separated event names. See [swap events](https://four.htmx.org/docs/htmx-events-guide/#swap-events).

### Set a request header
<!-- {: .-snippet} -->

```js
document.body.addEventListener(
  'htmx:config:request',
  (e) => {
    const headers = e.detail.ctx.request.headers
    headers['X-Token'] = token
  }
)
```
<!-- {: data-highlight="htmx:config:request"} -->

**Sets a request header.** `detail.ctx.request` exposes headers and body. See [the ctx object](https://four.htmx.org/docs/htmx-events-guide/#the-ctx-object).

### Handle a click inline
<!-- {: .-snippet} -->

```html
<button hx-get="/info"
        hx-on:click="console.log('clicked')">
```
<!-- {: data-highlight="hx-on:click"} -->

**Handles an event in HTML.** `hx-on:*` needs `eval()` and a permissive CSP. See [hx-on attributes](https://four.htmx.org/docs/#the-hx-on-attributes).
