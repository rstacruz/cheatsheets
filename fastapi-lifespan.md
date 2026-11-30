---
title: How to run startup and shutdown in FastAPI
link_title: FastAPI lifespan events
subtitle: Startup and shutdown hooks
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Pass a `lifespan` context manager to `FastAPI()` to open resources at startup and close them at shutdown.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: Lifespan events
    url: https://fastapi.tiangolo.com/advanced/events/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## Lifespan
<!-- {: .-snippets} -->

### Define the lifespan
<!-- {: .-snippet} -->

```python
from fastapi import FastAPI

from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.db = connect()
    yield
    app.state.db.close()
```
<!-- {: data-highlight="lifespan(app: FastAPI)"} -->

**Wraps the app's lifetime.** Code before `yield` runs at startup; code after it runs at shutdown. See [Lifespan events](https://fastapi.tiangolo.com/advanced/events/).

### Attach it to the app
<!-- {: .-snippet} -->

```python
app = FastAPI(lifespan=lifespan)
```
<!-- {: data-highlight="lifespan=lifespan"} -->

**Registers the handler.** FastAPI waits for startup before serving requests. See [Lifespan events](https://fastapi.tiangolo.com/advanced/events/).

### Read state in a route
<!-- {: .-snippet} -->

```python
from fastapi import Request

@app.get("/health")
def health(request: Request):
    db = request.app.state.db
    return {"ready": db is not None}
```
<!-- {: data-highlight="app.state.db"} -->

**Shares startup resources.** Values stored on `app.state` live for the process. See [Lifespan events](https://fastapi.tiangolo.com/advanced/events/).
