---
title: How to type a function with several signatures
link_title: Overloaded functions
subtitle: Match return types to arguments
category: Python
layout: snippet
parent: /python-typing
description: 'Stack `@overload` stubs above one implementation so each argument shape gets its own return type.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: overload
    url: https://docs.python.org/3/library/typing.html#typing.overload
  - title: Python typing cheatsheet
    url: /python-typing
---

## Overloads
<!-- {: .-snippets} -->

### Two signatures
<!-- {: .-snippet} -->

```py
from typing import Literal, overload

@overload
def get(k: Literal["n"]) -> int: ...
@overload
def get(k: Literal["s"]) -> str: ...
def get(k: str) -> int | str:
    return 1 if k == "n" else "x"

n: int = get("n")
s: str = get("s")
```
<!-- {: data-highlight="@overload"} -->

**Picks by literal.** The checker infers `int` for `get("n")` and `str` for `get("s")`. See [overload](https://docs.python.org/3/library/typing.html#typing.overload).

### Implementation rule
<!-- {: .-snippet} -->

```py
from typing import overload

@overload
def parse(x: int) -> int: ...
@overload
def parse(x: str) -> str: ...
def parse(x: int | str) -> int | str:
    return x
```
<!-- {: data-highlight="int | str"} -->

**Covers every stub.** The last signature accepts all the argument types above. See [overload](https://docs.python.org/3/library/typing.html#typing.overload).
