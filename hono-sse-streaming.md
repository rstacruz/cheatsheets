---
title: How to stream server-sent events with Hono
link_title: Hono SSE streaming
subtitle: Event streams in routes
logo: { set: icon-park-outline, name: chart-line }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Use `streamSSE(c, async (stream) => ...)` in a Hono route, then send events with `stream.writeSSE()`.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23."
links:
  - title: Streaming helper
    url: https://hono.dev/docs/helpers/streaming
  - title: Hono cheatsheet
    url: /hono
---

## Server-sent events
<!-- {: .-snippets} -->

### Send one event
<!-- {: .-snippet} -->

```ts
import { streamSSE } from 'hono/streaming'

app.get('/events', (c) =>
  streamSSE(c, async (stream) => {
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

**Writes an SSE frame.** The helper sets the event stream headers. See [streamSSE()](https://hono.dev/docs/helpers/streaming#streamsse).

### Send a loop of events
<!-- {: .-snippet} -->

```ts
app.get('/events', (c) =>
  streamSSE(c, async (stream) => {
    let id = 0
    while (!stream.aborted) {
      await stream.writeSSE({
        data: `Tick ${id++}`,
      })
      await stream.sleep(1000)
    }
  })
)
```
<!-- {: data-highlight="stream.sleep(1000)"} -->

**Pauses between sends.** `sleep()` waits without blocking the runtime. See [streamSSE()](https://hono.dev/docs/helpers/streaming#streamsse).

### Clean up on disconnect
<!-- {: .-snippet} -->

```ts
app.get('/events', (c) =>
  streamSSE(c, async (stream) => {
    stream.onAbort(() => {
      console.log('client left')
    })
    await stream.writeSSE({ data: 'hello' })
  })
)
```
<!-- {: data-highlight="onAbort("} -->

**Handles client disconnect.** Use the callback to stop timers or release resources. See [Error Handling](https://hono.dev/docs/helpers/streaming#error-handling).

### Stream plain text
<!-- {: .-snippet} -->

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

**Writes chunked text.** `writeln()` appends a newline; `write()` does not. See [streamText()](https://hono.dev/docs/helpers/streaming#streamtext).
