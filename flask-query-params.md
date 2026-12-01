---
title: How to read query parameters in Flask
link_title: Flask query params
subtitle: Reading the URL query string
logo: { set: icon-park-outline, name: search }
category: Python
layout: snippet
parent: /flask
description: "Use `request.args.get('q', '')` to read a Flask query parameter, with a default value and optional `type=int` coercion."
last_verified_with: "Flask 3.1.3."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Request args
    url: https://flask.palletsprojects.com/en/stable/api/#flask.Request.args
  - title: Flask cheatsheet
    url: /flask
---

## Query strings
<!-- {: .-snippets} -->

### Read a parameter
<!-- {: .-snippet} -->

#### Handler

```python
from flask import request

@app.get("/search")
def search():
    q = request.args.get("q", "")
    page = request.args.get("page", 1, type=int)
    tags = request.args.getlist("tag")
    return {"q": q, "page": page, "tags": tags}
```
<!-- {: data-highlight="args.get("} -->

#### Output

```text
{"page":3,"q":"flask","tags":["a","b"]}
```

**Returns a default.** `GET /search?q=flask&page=3&tag=a&tag=b` produced this body. See [request.args](https://flask.palletsprojects.com/en/stable/api/#flask.Request.args).

### Coerce types
<!-- {: .-snippet} -->

```python
page = request.args.get("page", 1, type=int)
```
<!-- {: data-highlight="type=int"} -->

**Converts numbers.** Invalid values fall back to 1 rather than raising an error. See [request.args](https://flask.palletsprojects.com/en/stable/api/#flask.Request.args).

### Read repeated keys
<!-- {: .-snippet} -->

```python
tags = request.args.getlist("tag")
```
<!-- {: data-highlight="getlist("} -->

**Collects all values.** `.get()` returns only the first value when a key repeats. See [request.args](https://flask.palletsprojects.com/en/stable/api/#flask.Request.args).
