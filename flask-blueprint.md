---
title: How to organize Flask routes with blueprints
link_title: Flask blueprints
subtitle: Grouping related routes
logo: { set: icon-park-outline, name: layers }
category: Python
layout: snippet
parent: /flask
description: "Organize Flask routes with `Blueprint('api', __name__)` and register it with `url_prefix='/api'`."
last_verified_with: "Flask 3.1.3."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Blueprints
    url: https://flask.palletsprojects.com/en/stable/blueprints/
  - title: Flask cheatsheet
    url: /flask
---

## Blueprints
<!-- {: .-snippets} -->

### Register a blueprint
<!-- {: .-snippet} -->

```python
from flask import abort, Blueprint

api = Blueprint("api", __name__)

@api.get("/users")
def users():
    return ["Ada", "Grace"]

app.register_blueprint(api, url_prefix="/api")
```
<!-- {: data-highlight="app.register_blueprint("} -->

#### Output

```text
["Ada","Grace"]
```

**Groups routes by prefix.** Every view on `api` is mounted under `/api`. See [Blueprints](https://flask.palletsprojects.com/en/stable/blueprints/).

### Build blueprint URLs
<!-- {: .-snippet} -->

```python
url_for("api.users")
```
<!-- {: data-highlight="api.users"} -->

#### Output

```text
/api/users
```

**Uses the qualified endpoint.** Blueprint views are named `<blueprint>.<view>`. See [Blueprints](https://flask.palletsprojects.com/en/stable/blueprints/).

### Handle blueprint errors
<!-- {: .-snippet} -->

```python
@api.errorhandler(404)
def api_404(error):
    return jsonify(
        error="No such API route"
    ), 404

@api.get("/users/<int:user_id>")
def user(user_id):
    abort(404)
```
<!-- {: data-highlight="@api.errorhandler("} -->

#### Output

```text
{"error":"No such API route"}
```

**Scopes the handler.** A 404 raised in a blueprint view produces this body. See [Error handling](https://flask.palletsprojects.com/en/stable/errorhandling/).
