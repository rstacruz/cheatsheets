---
title: How to validate path parameters in FastAPI
link_title: FastAPI path parameters
subtitle: Typed URL segments
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Use `Annotated[int, Path(ge=1)]` in a route signature to convert and validate a FastAPI path parameter.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: Path parameters tutorial
    url: https://fastapi.tiangolo.com/tutorial/path-params/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## Path parameters
<!-- {: .-snippets} -->

### Read a path value
<!-- {: .-snippet} -->

```python
@app.get("/items/{item_id}")
def read(item_id: int):
    return {"item_id": item_id}
```
<!-- {: data-highlight="item_id: int"} -->

**Converts the segment.** The type annotation turns the URL text into an integer. See [Path parameters](https://fastapi.tiangolo.com/tutorial/path-params/).

### Add constraints
<!-- {: .-snippet} -->

```python
from typing import Annotated
from fastapi import Path

@app.get("/items/{item_id}")
def read(item_id: Annotated[int, Path(ge=1)]):
    return {"item_id": item_id}
```
<!-- {: data-highlight="Path(ge=1)"} -->

**Rejects invalid values.** A failing constraint returns 422 with the field location. See [Path parameters validation](https://fastapi.tiangolo.com/tutorial/path-params-numeric-validations/).

### Match slashes
<!-- {: .-snippet} -->

```python
@app.get("/files/{file_path:path}")
def read_file(file_path: str):
    return {"path": file_path}
```
<!-- {: data-highlight="{file_path:path}"} -->

**Captures nested paths.** The `path` converter keeps embedded slashes. See [Path convertor](https://fastapi.tiangolo.com/tutorial/path-params/#path-convertor).
