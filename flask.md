---
title: Flask
subtitle: Python web framework
logo: { set: simple-icons, name: flask }
category: Python
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
last_verified_with: "Flask 3.1.3, Werkzeug 3.1.9."
tier: t2
fragments:
  - "Flask(__name__)"
  - "flask --app app"
  - "@app.get("
  - "@app.route("
  - "<int:user_id>"
  - "url_for("
  - "request.args"
  - "get_json("
  - "request.files"
  - "jsonify("
  - "make_response("
  - "Blueprint("
  - "url_prefix="
  - "render_template("
  - "abort(403)"
  - "@app.errorhand"
  - "test_client("
  - "db.session.add"
  - "--workers 4"
keywords: [Flask, Python, WSGI, Jinja, Blueprint, jsonify, Flask-SQLAlchemy, REST API]
intro: |
  Flask is a lightweight Python web framework for building routes, templates, and JSON APIs.
links:
  - title: Flask documentation
    url: https://flask.palletsprojects.com/en/stable/
  - title: Quickstart
    url: https://flask.palletsprojects.com/en/stable/quickstart/
  - title: GitHub repository
    url: https://github.com/pallets/flask
---

## Get started

### Hello world
<!-- {: .-prime} -->

```python
from flask import Flask

app = Flask(__name__)

@app.get("/")
def index():
    return "Hello, World!"
```
<!-- {: data-highlight="Flask(__name__)"} -->

`@app.get()` registers a GET route; returned strings become HTML responses.

See: [Quickstart](https://flask.palletsprojects.com/en/stable/quickstart/)

### Install and run

```sh
# install
pip install flask
```

```sh
# run with reload and debugger
flask --app app run --debug
```

The `--app` flag points at the module holding `app`; debug mode reloads on changes.

See: [Command line interface](https://flask.palletsprojects.com/en/stable/cli/)

### App factory

```python
import os

def create_app():
    app = Flask(__name__)
    app.config["SECRET_KEY"] = os.environ["SECRET_KEY"]
    return app
```
<!-- {: data-highlight="create_app()"} -->

Build the app in a function so tests and workers configure it independently.

See: [Application factories](https://flask.palletsprojects.com/en/stable/patterns/appfactories/)

### Configuration

```python
app.config.from_prefixed_env()  # FLASK_SECRET_KEY -> SECRET_KEY
```
<!-- {: data-highlight="from_prefixed_env()"} -->

Read `FLASK_` environment variables into config automatically.

See: [Configuration](https://flask.palletsprojects.com/en/stable/config/)

## Routing
<!-- {: .-three-column} -->

### Route decorators

```python
@app.route("/users")
def list_users(): ...

@app.get("/health")
def health(): ...
```
<!-- {: data-highlight="@app.route("} -->

`route()` accepts a methods list; `get()` and `post()` are shortcuts for common verbs.

See: [Routing](https://flask.palletsprojects.com/en/stable/quickstart/#routing)

### Variable rules

```python
@app.get("/users/<int:user_id>")
def get_user(user_id):
    return {"id": user_id}
```
<!-- {: data-highlight="<int:user_id>"} -->

Converters include `string`, `int`, `float`, `uuid`, and `path`; a failed match returns 404.

See: [Variable rules](https://flask.palletsprojects.com/en/stable/quickstart/#variable-rules)

### HTTP methods

```python
methods = ["GET", "POST"]

@app.route("/posts", methods=methods)
def posts(): ...
```
<!-- {: data-highlight="methods=methods"} -->

One view can handle several verbs; branch on `request.method` to tell them apart.

See: [HTTP methods](https://flask.palletsprojects.com/en/stable/quickstart/#http-methods)

### URL building

```python
from flask import url_for

url_for("get_user", user_id=7)
# "/users/7"

url_for("search", q="flask", page=2)
# "/search?q=flask&page=2"
```
<!-- {: data-highlight="url_for("} -->

Unmatched variables become query parameters; `_external=True` builds absolute URLs.

See: [URL building](https://flask.palletsprojects.com/en/stable/quickstart/#url-building)

### Static files

```python
from flask import send_from_directory

REPORTS = "reports"

@app.get("/reports/<path:p>")
def report(p):
    return send_from_directory(REPORTS, p)
```
<!-- {: data-highlight="send_from_directory("} -->

Files in `static/` are served at `/static`; serve other folders with a `path` converter.

See: [Static files](https://flask.palletsprojects.com/en/stable/quickstart/#static-files)

## Request data
<!-- {: .-three-column} -->

### JSON body

```python
from flask import request

data = request.get_json(silent=True) or {}
name = data.get("name", "guest")
```
<!-- {: data-highlight="get_json(silent=True)"} -->

`silent=True` returns `None` for invalid JSON or the wrong content type.

See: [Request data](https://flask.palletsprojects.com/en/stable/quickstart/#accessing-request-data)

### Query string

```python
q = request.args.get("q", "")
page = request.args.get("page", 1,
                        type=int)
tags = request.args.getlist("tag")
```
<!-- {: data-highlight="args.get("} -->

The `type` argument coerces values; repeated keys need `getlist()`.

See: [request.args](https://flask.palletsprojects.com/en/stable/api/#flask.Request.args)

### Form fields

```python
name = request.form.get("name", "")
remember = "remember" in request.form
```
<!-- {: data-highlight="request.form.get("} -->

Form parsing works for urlencoded and multipart bodies.

See: [request.form](https://flask.palletsprojects.com/en/stable/api/#flask.Request.form)

### File uploads

```python
from werkzeug.utils import secure_filename

file = request.files["avatar"]
filename = secure_filename(file.filename)
```
<!-- {: data-highlight="secure_filename("} -->

Set `MAX_CONTENT_LENGTH` to cap uploads; oversized requests return 413.

See: [File uploads](https://flask.palletsprojects.com/en/stable/patterns/fileuploads/)

### Read headers and cookies

```python
auth = request.headers["Authorization"]
theme = request.cookies.get("theme")
```
<!-- {: data-highlight="request.headers[; request.cookies.get("} -->

Header indexing raises `KeyError`; `.get()` returns `None` when a cookie is absent.

See: [Request](https://flask.palletsprojects.com/en/stable/api/#flask.Request)

## Responses
<!-- {: .-three-column} -->

### JSON responses

```python
from flask import jsonify

return jsonify({"id": 7}), 201
```
<!-- {: data-highlight="jsonify("} -->

`jsonify()` sets the JSON content type; a tuple supplies the status code.

See: [Response](https://flask.palletsprojects.com/en/stable/quickstart/#about-responses)

### Status codes

```python
from flask import make_response

response = make_response("created", 201)
response.status_code = 202
```
<!-- {: data-highlight="status_code"} -->

Set codes in the return tuple or change them on a `Response` object.

See: [make_response](https://flask.palletsprojects.com/en/stable/api/#flask.make_response)

### Redirects

```python
from flask import redirect, url_for

return redirect(url_for("index"))
```
<!-- {: data-highlight="redirect("} -->

Build the target with `url_for()` instead of hard-coding paths.

See: [redirect](https://flask.palletsprojects.com/en/stable/api/#flask.redirect)

### Set headers and cookies

```python
response = make_response("ok")
response.headers["X-Trace"] = "abc"
response.set_cookie("theme", "dark")
```
<!-- {: data-highlight="response.headers[; set_cookie("} -->

Cookies last for the browser session unless `max_age` is set.

See: [Response.set_cookie](https://flask.palletsprojects.com/en/stable/api/#flask.Response.set_cookie)

### Templates

```python
from flask import render_template

return render_template(
    "hello.html", name=name
)
```
<!-- {: data-highlight="render_template("} -->

Templates live in `templates/` and use Jinja syntax; values are escaped by default.

See: [Templating](https://flask.palletsprojects.com/en/stable/templating/)

## Blueprints

### Register a blueprint

```python
from flask import Blueprint

api = Blueprint("api", __name__)

@api.get("/users")
def users(): ...

app.register_blueprint(api, url_prefix="/api")
```
<!-- {: data-highlight="register_blueprint("} -->

`url_prefix` applies to every route in the blueprint.

See: [Blueprints](https://flask.palletsprojects.com/en/stable/blueprints/)

### Blueprint URLs

```python
url_for("api.users")
# "/api/users"
```
<!-- {: data-highlight="api.users"} -->

Prefix endpoint names with the blueprint name when building URLs.

See: [Blueprints](https://flask.palletsprojects.com/en/stable/blueprints/#building-urls)

### Blueprint errors

```python
@api.errorhandler(404)
def api_not_found(error):
    return jsonify({"error": "No such API route"}), 404
```
<!-- {: data-highlight="@api.errorhandler("} -->

Blueprint handlers run for errors raised inside that blueprint's views.

See: [Error handling](https://flask.palletsprojects.com/en/stable/errorhandling/)

## Errors
<!-- {: .-three-column} -->

### Custom handlers

```python
@app.errorhandler(404)
def not_found(error):
    return jsonify(error="Not found"), 404
```
<!-- {: data-highlight="@app.errorhandler("} -->

Handle status codes or exception classes and return a body plus code.

See: [Handling application errors](https://flask.palletsprojects.com/en/stable/errorhandling/)

### Abort a request

```python
from flask import abort

abort(403)
```
<!-- {: data-highlight="abort("} -->

`abort()` raises an HTTP exception that a matching handler can catch.

See: [abort](https://flask.palletsprojects.com/en/stable/api/#flask.abort)

### HTTP exceptions

```python
from werkzeug.exceptions import (
    HTTPException
)

@app.errorhandler(HTTPException)
def http_error(error):
    body = {"error": error.name}
    return jsonify(body), error.code
```
<!-- {: data-highlight="HTTPException"} -->

A catch-all keeps the original status code and leaves unrelated exceptions alone.

See: [HTTPException](https://werkzeug.palletsprojects.com/en/stable/exceptions/)

## Request hooks

### Before and after

```python
from flask import g

@app.before_request
def before():
    g.start = "tick"

@app.after_request
def after(response):
    response.headers["X-Start"] = g.start
    return response
```
<!-- {: data-highlight="@app.before_request; @app.after_request"} -->

`g` stores request-scoped data; `after_request` modifies every response.

See: [before_request](https://flask.palletsprojects.com/en/stable/api/#flask.Flask.before_request)

### Teardown

```python
@app.teardown_appcontext
def cleanup(error):
    db.session.remove()
```
<!-- {: data-highlight="@app.teardown_appcontext"} -->

Teardown runs when the app context exits, including after errors.

See: [teardown_appcontext](https://flask.palletsprojects.com/en/stable/api/#flask.Flask.teardown_appcontext)

## Database

### Configure SQLAlchemy

```python
from flask_sqlalchemy import SQLAlchemy

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///app.db"
db = SQLAlchemy(app)
```
<!-- {: data-highlight="SQLAlchemy(app)"} -->

Flask-SQLAlchemy 3 binds an ORM to the Flask app's configuration.

See: [Flask-SQLAlchemy quickstart](https://flask-sqlalchemy.palletsprojects.com/en/stable/quickstart/)

### Define a model

```python
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True)

    def to_dict(self):
        return {"id": self.id, "username": self.username}
```
<!-- {: data-highlight="db.Model"} -->

Models declare columns with `db.Column` and serialize in the view.

See: [Defining models](https://flask-sqlalchemy.palletsprojects.com/en/stable/quickstart/#define-models)

### Query and mutate

```python
db.session.add(User(username="Ada"))
db.session.commit()

user = db.session.get(User, 1)
users = db.session.query(User).all()
```
<!-- {: data-highlight="db.session.add; db.session.commit; db.session.get; db.session.query"} -->

Prefer `db.session.get()` for primary keys and `db.get_or_404()` in views.

See: [Querying records](https://flask-sqlalchemy.palletsprojects.com/en/stable/quickstart/#query-the-data)

### App context

```python
with app.app_context():
    db.create_all()
```
<!-- {: data-highlight="app.app_context()"} -->

Database work outside a request needs an application context.

See: [Application context](https://flask.palletsprojects.com/en/stable/appcontext/)

## Testing

### Test client

```python
client = app.test_client()

response = client.get("/users/42")
response.status_code  # 200
```
<!-- {: data-highlight="test_client("} -->

Requests run in-process without starting a server.

See: [Testing](https://flask.palletsprojects.com/en/stable/testing/)

### Pytest fixture

```python
import pytest

@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as client:
        yield client
```
<!-- {: data-highlight="@pytest.fixture"} -->

Set `TESTING` before creating the client so errors are propagated.

See: [Testing](https://flask.palletsprojects.com/en/stable/testing/#tests-that-depend-on-an-active-context)

### Post JSON

```python
response = client.post("/hello", json={"name": "Ada"})
response.get_json()  # {"hello": "Ada"}
```
<!-- {: data-highlight="json="} -->

The `json=` argument sets the content type and serializes the body.

See: [FlaskClient](https://flask.palletsprojects.com/en/stable/api/#flask.testing.FlaskClient)

## Deployment

### Run with Gunicorn

```sh
gunicorn "app:create_app()" --workers 4 --bind 0.0.0.0:8000
```
<!-- {: data-highlight="gunicorn"} -->

The built-in server is for development; point a WSGI server at the app factory.

See: [Deploying to production](https://flask.palletsprojects.com/en/stable/deploying/)

### Session cookie flags

```python
app.config["SESSION_COOKIE_SECURE"] = True
app.config["SESSION_COOKIE_HTTPONLY"] = True
```
<!-- {: data-highlight="SESSION_COOKIE_SECURE; SESSION_COOKIE_HTTPONLY"} -->

`SECURE` sends cookies only over HTTPS; `HTTPONLY` blocks JavaScript access.

See: [Configuration](https://flask.palletsprojects.com/en/stable/config/)
