---
title: How to shape a response in FastAPI
link_title: FastAPI response model
subtitle: Pydantic response models
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Set `response_model=ItemOut` on a route to filter and document the JSON response with a Pydantic model.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: Response model tutorial
    url: https://fastapi.tiangolo.com/tutorial/response-model/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## Response model
<!-- {: .-snippets} -->

### Declare the output
<!-- {: .-snippet} -->

```python
class ItemOut(BaseModel):
    name: str
    note: str | None = None

@app.get("/items/{item_id}",
         response_model=ItemOut)
def read(item_id: int): ...
```
<!-- {: data-highlight="response_model"} -->

**Filters the returned object.** Extra keys are dropped before serialization. See [Response model](https://fastapi.tiangolo.com/tutorial/response-model/).

### Exclude None values
<!-- {: .-snippet} -->

```python
@app.get("/items/{item_id}",
         response_model=ItemOut,
         response_model_exclude_none=True)
def read(item_id: int): ...
```
<!-- {: data-highlight="response_model_exclude_none"} -->

**Omits unset fields.** Fields whose value is `None` leave the response. See [Exclude unset fields](https://fastapi.tiangolo.com/tutorial/response-model/#use-the-response_model_exclude_unset-parameter).

### Exclude a field
<!-- {: .-snippet} -->

```python
@app.get("/items/{item_id}",
         response_model=ItemOut,
         response_model_exclude={"note"})
def read(item_id: int): ...
```
<!-- {: data-highlight="response_model_exclude"} -->

**Hides named fields.** The exclusion applies to this route only. See [Response model](https://fastapi.tiangolo.com/tutorial/response-model/).
