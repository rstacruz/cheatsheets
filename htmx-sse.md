---
title: How to stream HTML with htmx SSE
link_title: Stream HTML with SSE
category: JavaScript libraries
subtitle: Server-sent events
layout: snippet
parent: /htmx
description: "Load `<script src=\"/js/ext/hx-sse.js\">` after htmx to register the SSE extension."
last_verified_with: "htmx 4.0.2."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: hx-sse extension
    url: https://four.htmx.org/extensions/hx-sse/
  - title: htmx cheatsheet
    url: /htmx
---

## Stream with SSE
<!-- {: .-snippets} -->

### Load the extension
<!-- {: .-snippet} -->

```html
<script src="/js/htmx.min.js"></script>
<script src="/js/ext/hx-sse.js"></script>
```
<!-- {: data-highlight="hx-sse.js"} -->

**Registers hx-sse.** Load it after htmx. See [installing hx-sse](https://four.htmx.org/extensions/hx-sse/#installing).

### Connect a stream
<!-- {: .-snippet} -->

```html
<div hx-sse:connect="/events"
     hx-swap="append"></div>
```
<!-- {: data-highlight="hx-sse:connect"} -->

**Swaps each message in.** The server returns `text/event-stream` with HTML in `data:`. See [update an element](https://four.htmx.org/extensions/hx-sse/#update-an-element).

### Stop on a named event
<!-- {: .-snippet} -->

```html
<div hx-sse:connect="/progress"
     hx-sse:close="done">
```
<!-- {: data-highlight="hx-sse:close"} -->

**Closes on a matching event.** The server sends `event: done`. See [hx-sse:close](https://four.htmx.org/extensions/hx-sse/#hx-sseclose).
