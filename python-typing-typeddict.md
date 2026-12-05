---
title: How to type a dict with fixed keys in Python
link_title: TypedDict keys
subtitle: Name each key's value type
category: Python
layout: snippet
parent: /python-typing
description: 'Define a `TypedDict` with each key and value type, then mark optional keys with `NotRequired`.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: TypedDict
    url: https://docs.python.org/3/library/typing.html#typing.TypedDict
  - title: Python typing cheatsheet
    url: /python-typing
---

## Fixed-key dicts
<!-- {: .-snippets} -->

### Required keys
<!-- {: .-snippet} -->

```py
from typing import TypedDict

class User(TypedDict):
    name: str
    age: int

u: User = {"name": "Ada", "age": 36}
```
<!-- {: data-highlight="(TypedDict)"} -->

**Checks key names.** Missing or extra keys are errors at check time. See [TypedDict](https://docs.python.org/3/library/typing.html#typing.TypedDict).

### Optional keys
<!-- {: .-snippet} -->

```py
from typing import NotRequired, TypedDict

class User(TypedDict):
    name: str
    email: NotRequired[str]

u: User = {"name": "Ada"}
```
<!-- {: data-highlight="NotRequired[str]"} -->

**Skips absent keys.** `NotRequired` needs Python 3.11 or later. See [NotRequired](https://docs.python.org/3/library/typing.html#typing.NotRequired).
