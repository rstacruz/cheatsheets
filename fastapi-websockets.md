---
title: How to use WebSockets in FastAPI
link_title: FastAPI WebSockets
subtitle: Real-time client connections
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Declare a route with `@app.websocket("/ws")`, then call `await websocket.accept()`; `receive_text()` and `send_text()` exchange messages.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: WebSockets tutorial
    url: https://fastapi.tiangolo.com/advanced/websockets/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## WebSockets
<!-- {: .-snippets} -->

### Accept a connection
<!-- {: .-snippet} -->

```python
from fastapi import WebSocket

@app.websocket("/ws")
async def ws(websocket: WebSocket):
    await websocket.accept()
```
<!-- {: data-highlight="websocket.accept"} -->

**Opens the socket.** The handshake completes when the route accepts. See [WebSockets](https://fastapi.tiangolo.com/advanced/websockets/).

### Exchange messages
<!-- {: .-snippet} -->

```python
text = await websocket.receive_text()
await websocket.send_text(text.upper())
```
<!-- {: data-highlight="receive_text; send_text"} -->

**Reads and writes text.** Binary messages use `receive_bytes` and `send_bytes`. See [WebSockets](https://fastapi.tiangolo.com/advanced/websockets/).

### Handle disconnects
<!-- {: .-snippet} -->

```python
from fastapi import WebSocketDisconnect

try:
    await websocket.receive_text()
except WebSocketDisconnect:
    return
```
<!-- {: data-highlight="except WebSocketDisconnect"} -->

**Handles client disconnects.** The exception fires when the peer leaves; stop the handler without closing the socket. See [WebSockets](https://fastapi.tiangolo.com/advanced/websockets/).
