---
title: How to test Django views with the test client
link_title: Django test client
subtitle: In-process request testing
logo: { set: icon-park-outline, name: test-tube }
category: Python
layout: snippet
parent: /django
description: 'Call `Client().get("/shop/")` to test a view in-process, then assert `response.status_code` and the rendered body.'
last_verified_with: "Django 6.1.4."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: The test client
    url: https://docs.djangoproject.com/en/6.1/topics/testing/tools/#the-test-client
  - title: Django cheatsheet
    url: /django
---

## Test client
<!-- {: .-snippets} -->

### Make a GET request
<!-- {: .-snippet} -->

```python
from django.test import Client

client = Client()

response = client.get("/shop/")

response.status_code
# 200

response.content
# b'Product list'
```
<!-- {: data-highlight="Client()"} -->

**Runs in-process.** No server is started; `response.content` holds the rendered bytes. See [The test client](https://docs.djangoproject.com/en/6.1/topics/testing/tools/#the-test-client).

### Post form data
<!-- {: .-snippet} -->

```python
response = client.post(
    "/shop/products/", {"name": "Ada"}
)

response.status_code
# 200

response.content
# b'Created Ada'
```
<!-- {: data-highlight="client.post("} -->

**Encodes the body.** A dict is sent as `multipart/form-data`; pass `json={...}` for a JSON body. See [The test client](https://docs.djangoproject.com/en/6.1/topics/testing/tools/#the-test-client).

### Follow redirects
<!-- {: .-snippet} -->

```python
response = client.get(
    "/protected/", follow=True
)

response.status_code
# 200

response.redirect_chain[0][1]
# 302
```
<!-- {: data-highlight="follow=True"} -->

**Follows the chain.** Assertions then see the final page, and `redirect_chain` records each hop. See [The test client](https://docs.djangoproject.com/en/6.1/topics/testing/tools/#the-test-client).
