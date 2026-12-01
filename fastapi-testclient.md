---
title: How to test FastAPI endpoints with TestClient
link_title: FastAPI TestClient
subtitle: In-process HTTP tests
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Use `TestClient(app)` to call a FastAPI app in tests and assert on the real status code and JSON response.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: Testing tutorial
    url: https://fastapi.tiangolo.com/tutorial/testing/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## Test endpoints
<!-- {: .-snippets} -->

### Send a request
<!-- {: .-snippet} -->

```python
from fastapi.testclient import TestClient

with TestClient(app) as client:
    response = client.get("/")
```
<!-- {: data-highlight="TestClient("} -->

**Runs lifespan events.** The context manager starts and stops the app. See [Testing](https://fastapi.tiangolo.com/tutorial/testing/).

### Assert the response
<!-- {: .-snippet} -->

```python
assert response.status_code == 200
assert response.json() == {
    "message": "Hello FastAPI",
}
```
<!-- {: data-highlight="response.json("} -->

**Checks real output.** `json()` decodes the body returned by the route. See [Testing](https://fastapi.tiangolo.com/tutorial/testing/).

### Post JSON
<!-- {: .-snippet} -->

```python
response = client.post(
    "/items",
    json={"name": "Widget", "price": 9.5},
)
assert response.status_code == 201
```
<!-- {: data-highlight="client.post("} -->

**Sends a request body.** The `json` argument sets the content type automatically. See [Testing](https://fastapi.tiangolo.com/tutorial/testing/).
