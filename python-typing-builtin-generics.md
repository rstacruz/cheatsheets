---
title: How to annotate a list or dict in Python
link_title: Annotate collections
subtitle: Name the item types
category: Python
layout: snippet
parent: /python-typing
description: 'Use `list[int]`, `dict[str, int]`, `set[str]` and `tuple[int, str]` instead of bare `list` or `dict`.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: Generic aliases
    url: https://peps.python.org/pep-0585/
  - title: Python typing cheatsheet
    url: /python-typing
---

## Collection hints
<!-- {: .-snippets} -->

### Built-in collections
<!-- {: .-snippet} -->

```py
nums: list[int] = [1, 2]
scores: dict[str, int] = {"a": 1}
tags: set[str] = {"x"}
pair: tuple[int, str] = (1, "x")
rest: tuple[int, ...] = (1, 2)
```
<!-- {: data-highlight="list[int]; dict[str, int]"} -->

**Names the item types.** The checker now rejects `nums.append("x")`. See [Generic aliases](https://peps.python.org/pep-0585/).

### Abstract collections
<!-- {: .-snippet} -->

```py
from collections.abc import Iterable, Sequence

def total(xs: Iterable[int]) -> int:
    return sum(xs)

def first(xs: Sequence[str]) -> str:
    return xs[0]
```
<!-- {: data-highlight="Iterable[int]; Sequence[str]"} -->

**Accepts more inputs.** These hints allow tuples and other containers. See [collections.abc](https://docs.python.org/3/library/collections.abc.html).
