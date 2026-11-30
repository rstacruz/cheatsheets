---
title: How to accept a JSON body in FastAPI
link_title: FastAPI request body
subtitle: Pydantic request models
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Declare a Pydantic `BaseModel` parameter on a route so FastAPI parses and validates the JSON request body.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: Request body tutorial
    url: https://fastapi.tiangolo.com/tutorial/body/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## Request body
<!-- {: .-snippets} -->

### Accept a model
<!-- {: .-snippet} -->

```python
from pydantic import BaseModel

class Item(BaseModel):
    name: str
    price: float

@app.post("/items")
def create(item: Item):
    return item
```
<!-- {: data-highlight="item: Item"} -->

**Parses the JSON body.** Missing or wrong-typed fields return a 422 response. See [Request body](https://fastapi.tiangolo.com/tutorial/body/).

### Constrain fields
<!-- {: .-snippet} -->

```python
from pydantic import Field

class Item(BaseModel):
    name: str = Field(min_length=1)
    price: float = Field(gt=0)
```
<!-- {: data-highlight="Field(gt=0)"} -->

**Validates each field.** The error `loc` points at the rejected body key. See [Body fields](https://fastapi.tiangolo.com/tutorial/body-fields/).

### Embed a single value
<!-- {: .-snippet} -->

```python
from typing import Annotated
from fastapi import Body

@app.post("/items")
def create(
    name: Annotated[str, Body(embed=True)],
):
    return {"name": name}
```
<!-- {: data-highlight="Body(embed=True)"} -->

**Wraps a scalar in JSON.** The client sends `{"name": "Widget"}`. See [Body with multiple parameters](https://fastapi.tiangolo.com/tutorial/body-multiple-params/#embed-a-single-body-parameter).
