---
title: How to serve static files in Flask
link_title: Flask static files
subtitle: Serving files from a directory
logo: { set: icon-park-outline, name: folder }
category: Python
layout: snippet
parent: /flask
description: "Serve files from a custom folder in Flask with `send_from_directory('reports', name)` under a `<path:name>` route."
last_verified_with: "Flask 3.1.3."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Static files
    url: https://flask.palletsprojects.com/en/stable/quickstart/#static-files
  - title: Flask cheatsheet
    url: /flask
---

## Static files
<!-- {: .-snippets} -->

### Default static folder
<!-- {: .-snippet} -->

```python
url_for("static", filename="style.css")
```
<!-- {: data-highlight='url_for("static"'} -->

#### Output

```text
/static/style.css
```

**Uses the static endpoint.** Flask serves `static/` at `/static` by default. See [Static files](https://flask.palletsprojects.com/en/stable/quickstart/#static-files).

### Serve another folder
<!-- {: .-snippet} -->

```python
from flask import send_from_directory

@app.get("/reports/<path:name>")
def report(name):
    return send_from_directory("reports", name)
```
<!-- {: data-highlight="send_from_directory("} -->

#### Output

```text
200
quarter one
```

**Serves nested paths.** `GET /reports/2026/q1.txt` returned this body; `send_from_directory()` resolves the name safely. See [send_from_directory](https://flask.palletsprojects.com/en/stable/api/#flask.send_from_directory).

### Force a download
<!-- {: .-snippet} -->

```python
return send_from_directory(
    "reports", "report.txt", as_attachment=True
)
```
<!-- {: data-highlight="as_attachment=True"} -->

**Sets a download header.** `as_attachment` adds `Content-Disposition: attachment`. See [send_from_directory](https://flask.palletsprojects.com/en/stable/api/#flask.send_from_directory).
