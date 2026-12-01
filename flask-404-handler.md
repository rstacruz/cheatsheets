---
title: How to handle 404 errors in Flask
link_title: Flask 404 handler
subtitle: Customizing error responses
logo: { set: icon-park-outline, name: info }
category: Python
layout: snippet
parent: /flask
description: "Handle Flask 404s with `@app.errorhandler(404)` and return a custom body plus the 404 status code."
last_verified_with: "Flask 3.1.3."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Handling application errors
    url: https://flask.palletsprojects.com/en/stable/errorhandling/
  - title: Flask cheatsheet
    url: /flask
---

## Error handlers
<!-- {: .-snippets} -->

### Handle 404
<!-- {: .-snippet} -->

```python
from flask import jsonify

@app.errorhandler(404)
def not_found(error):
    return jsonify(error="Not found"), 404
```
<!-- {: data-highlight="@app.errorhandler(404)"} -->

#### Output

```text
{"error":"Not found"}
```

**Returns the status too.** A handler must send 404 explicitly to keep the response correct. See [Error handlers](https://flask.palletsprojects.com/en/stable/errorhandling/).

### Trigger a 404
<!-- {: .-snippet} -->

```python
from flask import abort

abort(404)
```
<!-- {: data-highlight="abort(404)"} -->

**Interrupts the view.** `abort()` raises an HTTP exception that dispatches to the handler. See [abort](https://flask.palletsprojects.com/en/stable/api/#flask.abort).

### Handle all HTTP errors
<!-- {: .-snippet} -->

```python
from werkzeug.exceptions import HTTPException

@app.errorhandler(HTTPException)
def http_error(error):
    return jsonify(error=error.name), error.code
```
<!-- {: data-highlight="error.code"} -->

**Keeps the original code.** This catch-all covers HTTP errors without hiding bugs. See [HTTPException](https://werkzeug.palletsprojects.com/en/stable/exceptions/).
