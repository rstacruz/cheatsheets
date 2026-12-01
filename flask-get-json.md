---
title: How to read JSON in a Flask request
link_title: Flask read JSON
subtitle: Parsing request bodies
logo: { set: icon-park-outline, name: code }
category: Python
layout: snippet
parent: /flask
description: 'Use `request.get_json(silent=True)` to read a Flask JSON body; it returns None for invalid bodies instead of raising.'
last_verified_with: "Flask 3.1.3."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Request data
    url: https://flask.palletsprojects.com/en/stable/quickstart/#accessing-request-data
  - title: Flask cheatsheet
    url: /flask
---

## JSON bodies
<!-- {: .-snippets} -->

### Read the body
<!-- {: .-snippet} -->

#### Handler

```python
from flask import request

@app.post("/hello")
def hello():
    data = request.get_json(silent=True) or {}
    return {"hello": data.get("name", "guest")}
```
<!-- {: data-highlight="get_json(silent=True)"} -->

#### Output

```text
{"hello":"Ada"}
```

**Parses quietly.** `silent=True` returns `None` for bad JSON, so `or {}` keeps `.get()` safe. See [Request data](https://flask.palletsprojects.com/en/stable/quickstart/#accessing-request-data).

### Reject a wrong type
<!-- {: .-snippet} -->

```python
from flask import abort

if not request.is_json:
    abort(415)
```
<!-- {: data-highlight="abort(415)"} -->

**Checks the media type.** Strict `get_json()` raises 400 for invalid JSON; check `is_json` first. See [Request data](https://flask.palletsprojects.com/en/stable/quickstart/#accessing-request-data).

### Return JSON
<!-- {: .-snippet} -->

```python
from flask import jsonify

return jsonify(data), 201
```
<!-- {: data-highlight="jsonify("} -->

**Sets JSON headers.** `jsonify()` serializes the value and marks the response as JSON. See [Making responses](https://flask.palletsprojects.com/en/stable/quickstart/#about-responses).
