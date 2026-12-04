---
title: How to annotate a callback in Python
link_title: Callback types
subtitle: Type functions passed as values
category: Python
layout: snippet
parent: /python-typing
description: 'Type callbacks as `Callable[[int], str]`, or use `ParamSpec` to forward a wrapped function signature.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: Callable
    url: https://docs.python.org/3/library/collections.abc.html#collections.abc.Callable
  - title: Python typing cheatsheet
    url: /python-typing
---

## Callback hints
<!-- {: .-snippets} -->

### Simple callback
<!-- {: .-snippet} -->

```py
from collections.abc import Callable

def run(fn: Callable[[int], str], x: int) -> str:
    return fn(x)

print(run(str, 3))
```
<!-- {: data-highlight="Callable[[int], str]"} -->

**Names arguments and result.** `[int]` lists the parameters; `str` is the return type. See [Callable](https://docs.python.org/3/library/collections.abc.html#collections.abc.Callable).

### Decorator signature
<!-- {: .-snippet} -->

```py
from collections.abc import Callable
from typing import ParamSpec, TypeVar

P = ParamSpec("P")
R = TypeVar("R")

def log(fn: Callable[P, R]) -> Callable[P, R]:
    def w(
        *args: P.args, **kwargs: P.kwargs
    ) -> R:
        return fn(*args, **kwargs)
    return w
```
<!-- {: data-highlight="P.args; P.kwargs"} -->

**Keeps the whole signature.** `P` holds every parameter and `R` the result, so decorated functions keep their types. See [ParamSpec](https://docs.python.org/3/library/typing.html#typing.ParamSpec).
