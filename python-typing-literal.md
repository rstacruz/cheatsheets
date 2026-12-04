---
title: How to restrict a value to a few options
link_title: Literal values
subtitle: Allow exact values only
category: Python
layout: snippet
parent: /python-typing
description: 'Type the parameter as `Literal["r", "w"]` so callers can only pass those exact string values.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1."
links:
  - title: Literal
    url: https://docs.python.org/3/library/typing.html#typing.Literal
  - title: Python typing cheatsheet
    url: /python-typing
---

## Fixed choices
<!-- {: .-snippets} -->

### Allowed values
<!-- {: .-snippet} -->

```py
from typing import Literal

def open_it(mode: Literal["r", "w"]) -> str:
    return mode

print(open_it("r"))
```
<!-- {: data-highlight='Literal["r", "w"]'} -->

**Accepts only those strings.** `open_it("a")` is a check-time error. See [Literal](https://docs.python.org/3/library/typing.html#typing.Literal).

### Tagged unions
<!-- {: .-snippet} -->

```py
from typing import Literal

class Circle:
    kind: Literal["circle"] = "circle"

class Square:
    kind: Literal["square"] = "square"

Shape = Circle | Square

def label(shape: Shape) -> str:
    if shape.kind == "circle":
        return "round"
    return shape.kind

print(label(Circle()), label(Square()))
```
<!-- {: data-highlight='Literal["circle"]'} -->

**Tags each shape.** Union checks narrow on `kind`. See [Literal](https://docs.python.org/3/library/typing.html#typing.Literal).
