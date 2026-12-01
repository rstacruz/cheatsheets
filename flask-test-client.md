---
title: How to test Flask routes with the test client
link_title: Flask test client
subtitle: In-process request testing
logo: { set: icon-park-outline, name: test-tube }
category: Python
layout: snippet
parent: /flask
description: 'Call `app.test_client()` to test Flask routes in-process; use `client.post("/hello", json={"name": "Ada"})` for JSON requests.'
last_verified_with: "Flask 3.1.3."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Testing Flask applications
    url: https://flask.palletsprojects.com/en/stable/testing/
  - title: Flask cheatsheet
    url: /flask
---

## Test client
<!-- {: .-snippets} -->

### Make a request
<!-- {: .-snippet} -->

```python
client = app.test_client()

response = client.get("/")
```
<!-- {: data-highlight="test_client("} -->

#### Output

```text
Hello, World!
```

**Runs in-process.** No server is started and `response.data` holds the body. See [Testing](https://flask.palletsprojects.com/en/stable/testing/).

### Post JSON
<!-- {: .-snippet} -->

```python
response = client.post(
    "/hello", json={"name": "Ada"}
)
```
<!-- {: data-highlight="json="} -->

#### Output

```text
{"hello":"Ada"}
```

**Serializes the body.** `json=` sets the content type and encodes the dict. See [FlaskClient](https://flask.palletsprojects.com/en/stable/api/#flask.testing.FlaskClient).

### Follow redirects
<!-- {: .-snippet} -->

```python
response = client.get(
    "/old", follow_redirects=True
)
```
<!-- {: data-highlight="follow_redirects=True"} -->

#### Output

```text
200 /profile/Ada
```

**Follows the chain.** The final `response.request.path` is the redirect target. See [FlaskClient](https://flask.palletsprojects.com/en/stable/api/#flask.testing.FlaskClient).

### Fixture for pytest
<!-- {: .-snippet} -->

```python
@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as client:
        yield client
```
<!-- {: data-highlight="@pytest.fixture"} -->

**Keeps context active.** `TESTING` propagates errors; the `with` block preserves the request context for assertions. See [Keeping the request context](https://flask.palletsprojects.com/en/stable/testing/#tests-that-depend-on-an-active-context).
