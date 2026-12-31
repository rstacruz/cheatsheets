---
title: How to write a generic function in Python
link_title: Generic functions
subtitle: Keep the argument type
category: Python
layout: snippet
parent: /python-typing
description: 'Declare a `TypeVar` and reuse it in parameters and returns so the checker preserves the input type.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: TypeVar
    url: https://docs.python.org/3/library/typing.html#typing.TypeVar
  - title: Python typing cheatsheet
    url: /python-typing
---

## Generic functions
<!-- {: .-snippets} -->

### Preserve the type
<!-- {: .-snippet} -->

```py
from typing import TypeVar

T = TypeVar("T")

def first(xs: list[T]) -> T:
    return xs[0]

n = first([1, 2])
s = first(["a"])
```
<!-- {: data-highlight="TypeVar("} -->

**Returns the input type.** `T` is a placeholder: `n` is `int` and `s` is `str`. See [TypeVar](https://docs.python.org/3/library/typing.html#typing.TypeVar).

### Constrain the choices
<!-- {: .-snippet} -->

```py
from typing import TypeVar

N = TypeVar("N", int, float)

def twice(x: N) -> N:
    return x + x

print(twice(2), twice(1.5))
```
<!-- {: data-highlight="int, float"} -->

**Limits the types.** Only `int` or `float` can substitute for `N`. See [TypeVar](https://docs.python.org/3/library/typing.html#typing.TypeVar).
