---
title: How to validate query parameters in FastAPI
link_title: FastAPI query parameters
subtitle: Typed query strings
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Use `q: str | None = None` to make a FastAPI query parameter optional; add `Query(max_length=10)` to validate its length.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: Query parameters tutorial
    url: https://fastapi.tiangolo.com/tutorial/query-params/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## Query parameters
<!-- {: .-snippets} -->

### Read a query value
<!-- {: .-snippet} -->

```python
@app.get("/search")
def search(q: str | None = None):
    return {"q": q}
```
<!-- {: data-highlight="q: str | None"} -->

**Makes the parameter optional.** The default is used when `q` is absent. See [Query parameters](https://fastapi.tiangolo.com/tutorial/query-params/).

### Add constraints
<!-- {: .-snippet} -->

```python
from typing import Annotated
from fastapi import Query

@app.get("/search")
def search(
    q: Annotated[str, Query(max_length=10)],
):
    return {"q": q}
```
<!-- {: data-highlight="Query(max_length=10)"} -->

**Validates before the route runs.** Longer values return a 422 response. See [Query parameter validation](https://fastapi.tiangolo.com/tutorial/query-params-str-validations/).

### Rename a parameter
<!-- {: .-snippet} -->

```python
@app.get("/search")
def search(
    term: Annotated[str, Query(alias="q")],
):
    return {"term": term}
```
<!-- {: data-highlight='alias="q"'} -->

**Maps a different URL name.** The client sends `q`, the function receives `term`. See [Query parameter aliases](https://fastapi.tiangolo.com/tutorial/query-params-str-validations/#alias-parameters).
