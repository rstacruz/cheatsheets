---
title: How to type a value that can be None in Python
link_title: Optional values
subtitle: Annotate and narrow None
category: Python
layout: snippet
parent: /python-typing
description: 'Type it as `int | None`, then narrow with `x is None` or `assert x is not None` before using it.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: Optional
    url: https://docs.python.org/3/library/typing.html#typing.Optional
  - title: Python typing cheatsheet
    url: /python-typing
---

## Handling None
<!-- {: .-snippets} -->

### Check for None
<!-- {: .-snippet} -->

```py
def double(x: int | None) -> int:
    if x is None:
        return 0
    return x * 2

print(double(None), double(3))
```
<!-- {: data-highlight="int | None"} -->

**Narrows after the check.** `x` is `int` once the `None` branch returns. See [Optional](https://docs.python.org/3/library/typing.html#typing.Optional).

### Assert not None
<!-- {: .-snippet} -->

```py
def upper(x: str | None) -> str:
    assert x is not None
    return x.upper()

print(upper("hi"))
```
<!-- {: data-highlight="assert x is not None"} -->

**Raises on None.** Use this only when `None` signals a bug. See [assert](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement).

### Older syntax
<!-- {: .-snippet} -->

```py
from typing import Optional

name: Optional[str] = None
```
<!-- {: data-highlight="Optional[str]"} -->

**Matches Python 3.9.** `Optional[T]` is the older spelling of `T | None`. See [Optional](https://docs.python.org/3/library/typing.html#typing.Optional).
