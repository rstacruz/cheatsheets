---
title: FastAPI
subtitle: Python framework for typed APIs
logo: { set: simple-icons, name: fastapi }
category: Python
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
last_verified_with: "FastAPI 0.165.0, Pydantic 2.14.4."
tier: t2
fragments:
  - "FastAPI()"
  - "@app.get("
  - "APIRouter("
  - "item_id: int"
  - "q: str | None"
  - "BaseModel"
  - "Field(gt=0)"
  - "Depends("
  - "yield db"
  - "response_model"
  - "status_code=201"
  - "HTTPException"
  - "BackgroundTasks"
  - "CORSMiddleware"
  - "lifespan"
  - "TestClient"
  - "dependency_over"
  - "app.mount("
  - "UploadFile"
keywords: [FastAPI, Python, Pydantic, dependency injection, REST API]
intro: |
  FastAPI builds JSON APIs from Python type hints, with automatic validation, dependency injection, and OpenAPI docs.
links:
  - title: FastAPI documentation
    url: https://fastapi.tiangolo.com/
  - title: Tutorial
    url: https://fastapi.tiangolo.com/tutorial/
  - title: GitHub repository
    url: https://github.com/fastapi/fastapi
---

## Get started
<!-- {: .-three-column} -->

### Create an app
```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def hello():
    return {"message": "Hello FastAPI"}
```
<!-- {: data-highlight="FastAPI()"} -->

Returned objects are serialized to JSON.

See: [First steps](https://fastapi.tiangolo.com/tutorial/first-steps/)

### Run locally

```sh
# install
pip install "fastapi[standard]"
```

```sh
# run
fastapi dev main.py
```

The dev server reloads on file changes.

See: [First steps](https://fastapi.tiangolo.com/tutorial/first-steps/)

### Interactive docs

```text
/docs          Swagger UI
/redoc         ReDoc
/openapi.json  OpenAPI schema
```

Generated from the app's routes and type hints.

See: [First steps](https://fastapi.tiangolo.com/tutorial/first-steps/)

## Routing
<!-- {: .-three-column} -->

### Path parameters
```python
@app.get("/items/{item_id}")
def read(item_id: int):
    return {"item_id": item_id}
```
<!-- {: data-highlight="item_id: int"} -->

Annotations convert and validate path values.

See: [Path parameters](https://fastapi.tiangolo.com/tutorial/path-params/)

### Query parameters
```python
@app.get("/search")
def search(
    q: str | None = None,
    limit: int = 10,
):
    return {"q": q, "limit": limit}
```
<!-- {: data-highlight="q: str | None"} -->

A default value makes the parameter optional.

See: [Query parameters](https://fastapi.tiangolo.com/tutorial/query-params/)

### HTTP methods
```python
@app.post("/items", status_code=201)
@app.put("/items/{item_id}")
def save(): ...

@app.delete("/items/{item_id}")
def remove(item_id: int): ...
```
<!-- {: data-highlight="@app.post; @app.put; @app.delete"} -->

Stack decorators to register one handler for several methods.

See: [First steps](https://fastapi.tiangolo.com/tutorial/first-steps/)

### Routers
```python
from fastapi import APIRouter

router = APIRouter(prefix="/items")

@router.get("/")
def list_items(): ...

app.include_router(router)
```
<!-- {: data-highlight="include_router"} -->

Group routes in modules, then include the router in the app.

See: [Bigger applications](https://fastapi.tiangolo.com/tutorial/bigger-applications/)

## Request data

### JSON body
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

Pydantic parses the body and rejects missing fields.

See: [Request body](https://fastapi.tiangolo.com/tutorial/body/)

### Field constraints
```python
from pydantic import BaseModel, Field

class Item(BaseModel):
    name: str = Field(min_length=1)
    price: float = Field(gt=0)
```
<!-- {: data-highlight="Field(gt=0)"} -->

Invalid values return 422 with the failing field in `detail`.

See: [Body fields](https://fastapi.tiangolo.com/tutorial/body-fields/)

### Form fields
```python
from fastapi import Form

@app.post("/login")
def login(username: str = Form(), password: str = Form()):
    return {"user": username}
```
<!-- {: data-highlight="Form()"} -->

Form parsing needs `python-multipart` installed.

See: [Form data](https://fastapi.tiangolo.com/tutorial/request-forms/)

### File uploads
```python
from fastapi import UploadFile

@app.post("/upload")
async def upload(file: UploadFile):
    data = await file.read()
    return {"name": file.filename, "size": len(data)}
```
<!-- {: data-highlight="file: UploadFile"} -->

Use `File()` when mixing uploads with other form fields.

See: [Request files](https://fastapi.tiangolo.com/tutorial/request-files/)

## Responses

### Response model
```python
from pydantic import BaseModel

class ItemOut(BaseModel):
    name: str
    note: str | None = None

@app.get("/items/{item_id}", response_model=ItemOut)
def read(item_id: int): ...
```
<!-- {: data-highlight="response_model"} -->

Filters the output to declared fields and documents the schema.

See: [Response model](https://fastapi.tiangolo.com/tutorial/response-model/)

### Omit None fields
```python
@app.get(
    "/out",
    response_model=ItemOut,
    response_model_exclude_none=True,
)
def out(): ...
```
<!-- {: data-highlight="response_model_exclude_none"} -->

Drops fields whose value is `None` from the response.

See: [Response model](https://fastapi.tiangolo.com/tutorial/response-model/)

### Status codes
```python
@app.post("/items", status_code=201)
def create(item: Item):
    return item
```
<!-- {: data-highlight="status_code=201"} -->

Set the default response code on the route decorator.

See: [Response status code](https://fastapi.tiangolo.com/tutorial/response-status-code/)

### HTTP errors
```python
from fastapi import HTTPException

@app.get("/items/{item_id}")
def read(item_id: int):
    if item_id == 0:
        raise HTTPException(404, "Item not found")
    return {"item_id": item_id}
```
<!-- {: data-highlight="HTTPException("} -->

The exception becomes a JSON response with a `detail` field.

See: [Handling errors](https://fastapi.tiangolo.com/tutorial/handling-errors/)

### Validation errors
```python
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

@app.exception_handler(RequestValidationError)
async def invalid(request, exc):
    return JSONResponse(status_code=422,
                        content={"error": exc.errors()[0]["msg"]})
```
<!-- {: data-highlight="exception_handler"} -->

Replace the default 422 body with your API's error format.

See: [Handling errors](https://fastapi.tiangolo.com/tutorial/handling-errors/)

## Dependencies

### Inject a dependency
```python
from typing import Annotated
from fastapi import Depends

def get_db():
    return {"url": "sqlite://"}

@app.get("/db")
def db(db: Annotated[dict, Depends(get_db)]):
    return db
```
<!-- {: data-highlight="Depends(get_db)"} -->

FastAPI calls the function per request and passes its result.

See: [Dependencies](https://fastapi.tiangolo.com/tutorial/dependencies/)

### Yield a resource
```python
def get_db():
    db = connect()
    try:
        yield db
    finally:
        db.close()
```
<!-- {: data-highlight="yield db"} -->

Code after `yield` runs after the response is sent.

See: [Dependencies with yield](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/)

## Lifecycle and tasks

### Lifespan
```python
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.ready = True
    yield
    app.state.ready = False

app = FastAPI(lifespan=lifespan)
```
<!-- {: data-highlight="lifespan=lifespan"} -->

Code around `yield` runs at startup and shutdown.

See: [Lifespan events](https://fastapi.tiangolo.com/advanced/events/)

### Background tasks
```python
from fastapi import BackgroundTasks

@app.post("/jobs")
def queue(tasks: BackgroundTasks):
    tasks.add_task(send_email, "a@b.co")
    return {"queued": True}
```
<!-- {: data-highlight="add_task"} -->

The response is sent before the task finishes.

See: [Background tasks](https://fastapi.tiangolo.com/tutorial/background-tasks/)

## Middleware and static files
<!-- {: .-three-column} -->

### CORS
```python
from fastapi.middleware.cors import (
    CORSMiddleware,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://example.com"],
    allow_methods=["GET"],
)
```
<!-- {: data-highlight="add_middleware"} -->

Browsers preflight non-simple cross-origin requests before the real call.

See: [CORS](https://fastapi.tiangolo.com/tutorial/cors/)

### Custom middleware

![Middleware registered first sits innermost, so the request crosses add_header, then CORSMiddleware, before the route handler, and the response unwinds back out.](/assets/illustrations/fastapi-middleware.svg "Registered first sits innermost; the response unwinds outward.")
<!-- {: .-figure } -->

```python
@app.middleware("http")
async def add_header(request, call_next):
    response = await call_next(request)
    response.headers["X-App"] = "fastapi"
    return response
```
<!-- {: data-highlight="@app.middleware"} -->

Middleware wraps every request; registration order matters.

See: [Middleware](https://fastapi.tiangolo.com/advanced/middleware/)

### Static files
```python
from fastapi.staticfiles import (
    StaticFiles,
)

app.mount(
    "/static",
    StaticFiles(directory="static"),
    name="static",
)
```
<!-- {: data-highlight="StaticFiles("} -->

Mounted apps are left out of the OpenAPI schema.

See: [Static files](https://fastapi.tiangolo.com/tutorial/static-files/)

## Testing

### TestClient

#### Send a request

```python
from fastapi.testclient import TestClient

with TestClient(app) as client:
    response = client.get("/")
```
<!-- {: data-highlight="TestClient("} -->

#### Inspect the response

```python
response.status_code  # 200

response.json()
# {"message": "Hello FastAPI"}
```

The context manager runs lifespan startup and shutdown.

See: [Testing](https://fastapi.tiangolo.com/tutorial/testing/)

### Override dependencies
```python
app.dependency_overrides[get_db] = lambda: {"url": "test"}

with TestClient(app) as client:
    assert client.get("/db").json() == {"url": "test"}

app.dependency_overrides.clear()
```
<!-- {: data-highlight="dependency_overrides"} -->

Swap external services without changing route code.

See: [Override dependencies](https://fastapi.tiangolo.com/advanced/testing-dependencies/)
