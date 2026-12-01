---
title: How to handle a file upload in Flask
link_title: Flask file upload
subtitle: Saving uploaded files safely
logo: { set: icon-park-outline, name: upload }
category: Python
layout: snippet
parent: /flask
description: "Handle a Flask file upload with `request.files['avatar']` and `secure_filename(file.filename)` before saving it."
last_verified_with: "Flask 3.1.3."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: File uploads
    url: https://flask.palletsprojects.com/en/stable/patterns/fileuploads/
  - title: Flask cheatsheet
    url: /flask
---

## Uploads
<!-- {: .-snippets} -->

### Save an upload
<!-- {: .-snippet} -->

```python
from flask import request
from werkzeug.utils import secure_filename

@app.post("/avatar")
def avatar():
    file = request.files["avatar"]
    name = secure_filename(file.filename)
    file.save(f"uploads/{name}")
    return {"saved": name}
```
<!-- {: data-highlight="secure_filename("} -->

#### Output

```text
{"saved":"My_Photo.png"}
```

**Sanitizes the name.** `secure_filename()` strips directories and unsafe characters. See [File uploads](https://flask.palletsprojects.com/en/stable/patterns/fileuploads/).

### Cap upload size
<!-- {: .-snippet} -->

```python
app.config["MAX_CONTENT_LENGTH"] = (
    4 * 1024 * 1024
)
```
<!-- {: data-highlight="MAX_CONTENT_LENGTH"} -->

**Rejects large bodies.** Flask returns 413 before the view reads an oversized file. See [Configuration](https://flask.palletsprojects.com/en/stable/config/#MAX_CONTENT_LENGTH).

### Allow missing files
<!-- {: .-snippet} -->

```python
file = request.files.get("avatar")
if file is None:
    return {"error": "missing file"}, 400
```
<!-- {: data-highlight="request.files.get("} -->

**Avoids a KeyError.** `.get()` returns `None` when the field is absent. See [request.files](https://flask.palletsprojects.com/en/stable/api/#flask.Request.files).
