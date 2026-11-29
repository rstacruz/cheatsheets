---
title: htmx
seo_title: htmx cheatsheet — requests, triggers, swaps and events
description: "htmx attributes for issuing requests, choosing triggers, swapping HTML, sending form values, loading extensions and handling events."
subtitle: HTML-driven interactions
logo: { set: icon-park-outline, name: thunderbolt }
category: JavaScript libraries
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-11-30
last_verified_with: "htmx 4.0.2."
tier: t2
fragments:
  - "hx-get=\"/msg\""
  - "hx-post=\"/msg\""
  - "hx-put=\"/item\""
  - "hx-delete=\"/id\""
  - "hx-trigger="
  - "keyup changed"
  - "delay:500ms"
  - "every 2s"
  - "hx-target="
  - "closest form"
  - "hx-swap=\"append\""
  - "outerHTML"
  - "hx-include="
  - "hx-vals="
  - "htmx:after:swap"
  - "hx-sse:connect"
keywords:
  - htmx attributes
  - htmx examples
  - htmx cheat sheet
  - hx-include
intro: |
  htmx sends requests from HTML attributes and swaps returned fragments into the page, so everyday UI updates need little JavaScript.
links:
  - title: htmx documentation
    url: https://four.htmx.org/docs/
  - title: Attribute reference
    url: https://four.htmx.org/reference/attributes/
  - title: HTML cheatsheet
    url: /html
  - title: JavaScript cheatsheet
    url: /javascript
---

## Requests

### GET and POST

```html
<button hx-get="/messages" hx-target="#list">Refresh</button>
<button hx-post="/messages" hx-target="#list">Send</button>
<div id="list"></div>
```
<!-- {: data-highlight="hx-get; hx-post"} -->

Buttons trigger on `click`; responses are HTML fragments, not JSON.

See: [hx-get](https://four.htmx.org/reference/attributes/hx-get), [hx-post](https://four.htmx.org/reference/attributes/hx-post)

### PUT, PATCH and DELETE

```html
<button hx-put="/item/1" hx-target="#result">Update</button>
<button hx-patch="/item/1" hx-target="#result">Patch</button>
<button hx-delete="/item/1" hx-target="#result">Delete</button>
```
<!-- {: data-highlight="hx-put; hx-patch; hx-delete"} -->

See: [hx-put](https://four.htmx.org/reference/attributes/hx-put), [hx-patch](https://four.htmx.org/reference/attributes/hx-patch), [hx-delete](https://four.htmx.org/reference/attributes/hx-delete)

### Form-style requests

```html
<button hx-action="/info" hx-method="GET">
  Get info
</button>
```
<!-- {: data-highlight="hx-action; hx-method"} -->

htmx 4 accepts `hx-action` and `hx-method` as form-style aliases.

See: [hx-action](https://four.htmx.org/reference/attributes/hx-action), [hx-method](https://four.htmx.org/reference/attributes/hx-method)

## Triggers

### Natural events

```html
<input name="email" hx-post="/check">
<select name="plan" hx-get="/price"></select>
<form hx-post="/signup"><button>Sign up</button></form>
```

Inputs and selects trigger on `change`, forms on `submit`, others on `click`.

See: [Triggering requests](https://four.htmx.org/docs/#triggering-requests)

### Delayed search

```html
<input name="q"
       hx-get="/search"
       hx-trigger="keyup changed delay:500ms"
       hx-target="#results">
```
<!-- {: data-highlight="hx-trigger; delay:500ms"} -->

`changed` skips unchanged values; `delay` restarts on every keystroke.

See: [Trigger modifiers](https://four.htmx.org/docs/#trigger-modifiers)

### Poll and load

```html
<div hx-get="/news" hx-trigger="every 2s"></div>
<div hx-get="/status" hx-trigger="load"></div>
```
<!-- {: data-highlight="every 2s; load"} -->

`load` fires once when the element is first processed by htmx.

See: [Special events](https://four.htmx.org/docs/#special-events)

### Filters and modifiers

```html
<button hx-get="/details" hx-trigger="click[ctrlKey]">
<button hx-get="/info" hx-trigger="mouseenter once">
<div hx-get="/shortcut" hx-trigger="keyup from:document">
```
<!-- {: data-highlight="click[ctrlKey]; once; from:document"} -->

Filters are JavaScript expressions; modifiers include `throttle`, `target` and `halt`.

See: [Trigger filters](https://four.htmx.org/docs/#trigger-filters)

## Targets and swaps

### Target element

```html
<button hx-get="/info" hx-target="#result">Info</button>
<output id="result"></output>
```
<!-- {: data-highlight="hx-target"} -->

Without `hx-target`, the response swaps into the requesting element.

See: [Targeting elements](https://four.htmx.org/docs/#targeting-elements)

### Extended selectors

```html
<div class="card">
  <button hx-get="/info" hx-target="closest .card">Info</button>
  <output></output>
</div>
<button hx-get="/next" hx-target="next">Next</button>
<output></output>
```
<!-- {: data-highlight="closest .card; next"} -->

Also available: `find`, `previous`, `this`, `body` and plain CSS selectors.

See: [hx-target](https://four.htmx.org/reference/attributes/hx-target), [Targeting with extended selectors](https://four.htmx.org/docs/#targeting-with-extended-selectors)

### Swap modes

| Swap | Result |
| --- | --- |
| `innerHTML` | Inside target (default) |
| `outerHTML` | Replaces the target |
| `outerSync` | Morphs attributes, replaces children |
| --- | --- |
| `before` | Before the target |
| `prepend` | Before target's first child |
| `append` | After target's last child |
| `after` | After the target |
| `delete` | Removes the target |
| --- | --- |
| `none` | Keeps the target untouched |

Morph modes `innerMorph` and `outerMorph` preserve existing DOM nodes.

See: [hx-swap](https://four.htmx.org/reference/attributes/hx-swap), [Configuring swaps](https://four.htmx.org/docs/#configuring-swaps)

### Append and replace

```html
<button hx-get="/more" hx-target="#list" hx-swap="append">
<button hx-get="/row/1" hx-swap="outerHTML">
<div id="list"></div>
```
<!-- {: data-highlight="append; outerHTML"} -->

Add options after the mode, eg `hx-swap="innerHTML swap:200ms"`.

See: [hx-swap](https://four.htmx.org/reference/attributes/hx-swap)

### Select part of a response

```html
<button hx-get="/page" hx-target="#result" hx-select="#main">
```
<!-- {: data-highlight="hx-select"} -->

Useful when the server can only render a full page.

See: [Selecting response content](https://four.htmx.org/docs/#selecting-response-content)

## Sending values

### Form values

```html
<form hx-post="/signup">
  <input name="email" value="joe@example.com">
  <button>Sign up</button>
</form>
```

Sends `email=joe%40example.com`; a form includes all of its inputs.

See: [hx-post](https://four.htmx.org/reference/attributes/hx-post), [Input values](https://four.htmx.org/docs/#input-values)

### Include other fields

```html
<input id="extra" name="extra" value="42">
<button hx-post="/save" hx-include="#extra">Save</button>
```
<!-- {: data-highlight="hx-include"} -->

`hx-include` accepts extended selectors; the request body is `extra=42`.

See: [hx-include](https://four.htmx.org/reference/attributes/hx-include)

### Computed values

```html
<button hx-post="/save" hx-vals='{"draft":true}'>Save</button>
<button hx-get="/save" hx-vals='js:{n: 1 + 1}'>Fetch</button>
```
<!-- {: data-highlight="hx-vals; js:"} -->

The GET request carries `?n=2`; never build `js:` expressions from user input.

See: [hx-vals](https://four.htmx.org/reference/attributes/hx-vals)

## Events

### Listen for a swap

```js
document.body.addEventListener('htmx:after:swap', (e) => {
  console.log(e.detail.ctx.target)
})
```
<!-- {: data-highlight="htmx:after:swap"} -->

htmx 4 event names are colon-separated, eg `htmx:after:swap`.

See: [Events guide](https://four.htmx.org/docs/htmx-events-guide/), [Swap events](https://four.htmx.org/docs/htmx-events-guide/#swap-events)

### Request context

```js
document.body.addEventListener('htmx:config:request', (e) => {
  e.detail.ctx.request.headers['X-Token'] = token
})
```
<!-- {: data-highlight="htmx:config:request"} -->

`detail.ctx` holds the target, swap mode, request and response.

See: [The ctx object](https://four.htmx.org/docs/htmx-events-guide/#the-ctx-object), [Add a value to a request](https://four.htmx.org/docs/htmx-events-guide/#add-a-value-to-every-request)

### Inline handlers

```html
<button hx-get="/info" hx-on:click="console.log('clicked')">
```
<!-- {: data-highlight="hx-on:click"} -->

`hx-on:*` requires `eval()` and may be blocked by a strict CSP.

See: [hx-on attributes](https://four.htmx.org/docs/#the-hx-on-attributes)

### Trigger from events

```html
<button hx-get="/refresh" hx-trigger="refresh from:body">
```
<!-- {: data-highlight="from:body"} -->

Any custom event can trigger a request; `from:` listens on another element.

See: [hx-trigger](https://four.htmx.org/reference/attributes/hx-trigger)

## Extensions

### Load an extension

```html
<script src="/js/htmx.min.js"></script>
<script src="/js/ext/hx-sse.js"></script>
```
<!-- {: data-highlight="hx-sse.js"} -->

See: [Using extensions](https://four.htmx.org/docs/#using-extensions), [Extensions](https://four.htmx.org/extensions)

### Stream with SSE

```html
<div hx-sse:connect="/events" hx-swap="append"></div>
```
<!-- {: data-highlight="hx-sse:connect"} -->

Unnamed SSE `data:` messages are swapped into the element.

See: [hx-sse](https://four.htmx.org/extensions/hx-sse/)

### WebSockets

```html
<div hx-ws:connect="/chat" hx-target="#messages" hx-swap="append">
  <div id="messages"></div>
  <form hx-ws:send><input name="message"><button>Send</button></form>
</div>
```
<!-- {: data-highlight="hx-ws:connect; hx-ws:send"} -->

The form sends values over the socket instead of making a request.

See: [hx-ws](https://four.htmx.org/extensions/hx-ws/)

### Inherit from a parent

```html
<div hx-confirm:inherited="Are you sure?">
  <button hx-delete="/account">Delete</button>
</div>
```
<!-- {: data-highlight=":inherited"} -->

htmx 4 requires `:inherited` to pass attributes down to children.

See: [Attribute inheritance](https://four.htmx.org/docs/#attribute-inheritance)
