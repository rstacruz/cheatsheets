---
title: How to type a method that returns self
link_title: Return Self
subtitle: Keep the subclass type
category: Python
layout: snippet
parent: /python-typing
description: 'Annotate fluent methods and `__enter__` with `Self` so the checker keeps the concrete subclass type.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: Self
    url: https://docs.python.org/3/library/typing.html#typing.Self
  - title: Python typing cheatsheet
    url: /python-typing
---

## Returning self
<!-- {: .-snippets} -->

### Fluent methods
<!-- {: .-snippet} -->

```py
from typing import Self

class Builder:
    def __init__(self) -> None:
        self.parts: list[str] = []

    def add(self, part: str) -> Self:
        self.parts.append(part)
        return self

class CountBuilder(Builder):
    def count(self, n: int) -> Self:
        return self.add(str(n))

print(CountBuilder().add("a").count(1).parts)
```
<!-- {: data-highlight="-> Self"} -->

**Follows subclasses.** Chained calls keep `CountBuilder`. See [Self](https://docs.python.org/3/library/typing.html#typing.Self).

### Context manager
<!-- {: .-snippet} -->

```py
from typing import Self

class Session:
    def __enter__(self) -> Self:
        return self

    def __exit__(self, *args: object) -> None:
        pass

with Session() as s:
    print(type(s).__name__)
```
<!-- {: data-highlight="__enter__"} -->

**Types the `as` target.** `s` has the class type inside the `with` block. See [Self](https://docs.python.org/3/library/typing.html#typing.Self).
