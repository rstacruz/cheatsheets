---
title: How to use WebSockets with htmx
link_title: Send WebSocket messages
category: JavaScript libraries
subtitle: Two-way messaging
layout: snippet
parent: /htmx
description: "Load `<script src=\"/js/ext/hx-ws.js\">` after htmx to register the WebSocket extension."
last_verified_with: "htmx 4.0.2."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: hx-ws extension
    url: https://four.htmx.org/extensions/hx-ws/
  - title: htmx cheatsheet
    url: /htmx
---

## Use WebSockets
<!-- {: .-snippets} -->

### Load the extension
<!-- {: .-snippet} -->

```html
<script src="/js/htmx.min.js"></script>
<script src="/js/ext/hx-ws.js"></script>
```
<!-- {: data-highlight="hx-ws.js"} -->

**Registers hx-ws.** Load it after htmx. See [installing hx-ws](https://four.htmx.org/extensions/hx-ws/#installing).

### Append messages
<!-- {: .-snippet} -->

```html
<div hx-ws:connect="/chat" hx-target="#messages"
     hx-swap="append">
  <div id="messages"></div>
</div>
```
<!-- {: data-highlight="hx-ws:connect"} -->

**Opens a socket on load.** Server messages are HTML fragments. See [hx-ws:connect](https://four.htmx.org/extensions/hx-ws/#hx-wsconnect).

### Send form values
<!-- {: .-snippet} -->

```html
<div hx-ws:connect="/chat">
  <form hx-ws:send>
    <input name="message">
    <button>Send</button>
  </form>
</div>
```
<!-- {: data-highlight="hx-ws:send"} -->

**Sends a JSON message.** No request is made for the submit. See [hx-ws:send](https://four.htmx.org/extensions/hx-ws/#hx-wssend).
