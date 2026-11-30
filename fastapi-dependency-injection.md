---
title: How to use dependency injection in FastAPI
link_title: FastAPI dependency injection
subtitle: Reusable route inputs
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Use `Depends(get_db)` to inject a function result into a route; `yield` a resource to clean it up after the response.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: Dependencies tutorial
    url: https://fastapi.tiangolo.com/tutorial/dependencies/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## Dependency injection
<!-- {: .-snippets} -->

### Inject a function result
<!-- {: .-snippet} -->

```python
from typing import Annotated
from fastapi import Depends

def get_db():
    return "sqlite://"

@app.get("/db")
def db(url: Annotated[str, Depends(get_db)]):
    return {"url": url}
```
<!-- {: data-highlight="Depends(get_db)"} -->

**Runs once per request.** FastAPI calls the dependency and passes its return value. See [Dependencies](https://fastapi.tiangolo.com/tutorial/dependencies/).

### Clean up with yield
<!-- {: .-snippet} -->

```python
def get_db():
    db = connect()
    try:
        yield db
    finally:
        db.close()
```
<!-- {: data-highlight="yield db"} -->

**Cleans up after the response.** Code after `yield` runs even when the route raises. See [Dependencies with yield](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/).

### Override in tests
<!-- {: .-snippet} -->

```python
app.dependency_overrides[get_db] = (
    lambda: "sqlite://test"
)
```
<!-- {: data-highlight="dependency_overrides"} -->

**Swaps the provider.** Overrides apply while set; clear them after each test. See [Override dependencies](https://fastapi.tiangolo.com/tutorial/testing/#overriding-dependencies).
