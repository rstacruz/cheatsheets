---
title: How to build URLs with url_for in Flask
link_title: Flask url_for
subtitle: Reversing route endpoints
logo: { set: icon-park-outline, name: link }
category: Python
layout: snippet
parent: /flask
description: "Build a Flask URL from an endpoint name with `url_for('profile', username='Ada')`; extra keywords become query parameters."
last_verified_with: "Flask 3.1.3."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: URL building
    url: https://flask.palletsprojects.com/en/stable/quickstart/#url-building
  - title: Flask cheatsheet
    url: /flask
---

## URL building
<!-- {: .-snippets} -->

### Build a path
<!-- {: .-snippet} -->

```python
from flask import url_for

url_for("profile", username="Ada")
```
<!-- {: data-highlight="url_for("} -->

#### Output

```text
/profile/Ada
```

**Reverses a route.** Pass the view's name and a value for each variable rule. See [URL building](https://flask.palletsprojects.com/en/stable/quickstart/#url-building).

### Add query parameters
<!-- {: .-snippet} -->

```python
url_for("search", q="flask", page=2)
```
<!-- {: data-highlight='q="flask"; page=2'} -->

#### Output

```text
/search?q=flask&page=2
```

**Appends unknown keys.** Keywords not in the route become query parameters. See [URL building](https://flask.palletsprojects.com/en/stable/quickstart/#url-building).

### Build an absolute URL
<!-- {: .-snippet} -->

```python
url_for(
    "profile", username="Ada", _external=True
)
```
<!-- {: data-highlight="_external=True"} -->

#### Output

```text
http://localhost/profile/Ada
```

**Uses the request host.** `_external=True` includes the scheme and host. See [url_for](https://flask.palletsprojects.com/en/stable/api/#flask.url_for).

### Blueprint endpoints
<!-- {: .-snippet} -->

```python
url_for("api.users")
```
<!-- {: data-highlight="api.users"} -->

#### Output

```text
/api/users
```

**Prefixes the endpoint.** Blueprint views are named `<blueprint>.<view>`. See [Blueprints](https://flask.palletsprojects.com/en/stable/blueprints/).
