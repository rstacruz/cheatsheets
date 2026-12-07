---
title: How to type duck-typed objects in Python
link_title: Protocol types
subtitle: Type by required members
category: Python
layout: snippet
parent: /python-typing
description: 'Define a `Protocol` listing the attributes you need; any class with those members satisfies it without inheritance.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: Protocol
    url: https://docs.python.org/3/library/typing.html#typing.Protocol
  - title: Python typing cheatsheet
    url: /python-typing
---

## Structural typing
<!-- {: .-snippets} -->

### Define a protocol
<!-- {: .-snippet} -->

```py
from typing import Protocol

class Named(Protocol):
    name: str

def show(x: Named) -> str:
    return x.name
```
<!-- {: data-highlight="(Protocol)"} -->

**Checks the shape.** A protocol is a checklist: any class with `name` works, with no inheritance. See [Protocol](https://docs.python.org/3/library/typing.html#typing.Protocol).

### Check at runtime
<!-- {: .-snippet} -->

```py
from typing import Protocol, runtime_checkable

@runtime_checkable
class Named(Protocol):
    name: str

class User:
    name = "Ada"

def check(value: object) -> bool:
    return isinstance(value, Named)
```
<!-- {: data-highlight="@runtime_checkable"} -->

**Checks attributes only.** `isinstance` sees `name`, not its annotation. See [runtime_checkable](https://docs.python.org/3/library/typing.html#typing.runtime_checkable).
