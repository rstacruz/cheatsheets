---
title: How to listen for htmx events
link_title: htmx events
category: JavaScript libraries
subtitle: Lifecycle hooks
layout: snippet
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

### After a swap
<!-- {: .-snippet} -->

```js
document.body.addEventListener(
  'htmx:after:swap',
  (e) => console.log(e.detail.ctx.target)
)
```
<!-- {: data-highlight="htmx:after:swap"} -->

**Runs after the DOM updates.** htmx 4 uses colon-separated event names. See [swap events](https://four.htmx.org/docs/htmx-events-guide/#swap-events).

### Before a request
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

**Changes the outgoing request.** `detail.ctx` exposes the target and swap mode. See [the ctx object](https://four.htmx.org/docs/htmx-events-guide/#the-ctx-object).

### Inline handler
<!-- {: .-snippet} -->

```html
<button hx-get="/info"
        hx-on:click="console.log('clicked')">
```
<!-- {: data-highlight="hx-on:click"} -->

**Handles an event in HTML.** `hx-on:*` needs `eval()` and a permissive CSP. See [hx-on attributes](https://four.htmx.org/docs/#the-hx-on-attributes).
