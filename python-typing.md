---
title: Python typing
subtitle: Type hints and static checking
logo: { set: icon-park-outline, name: source-code }
category: Python
parent: /python
tier: t2
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Python 3.14.10, mypy 2.4.1, pyright 1.1.414."
fragments:
  - "x: int"
  - "-> str"
  - "list[int]"
  - "dict[str, int]"
  - "str | None"
  - "Optional[int]"
  - "TypedDict"
  - "NamedTuple"
  - "Protocol"
  - "TypeVar"
  - "Callable"
  - "@overload"
  - "Literal"
  - "Self"
  - "TypeGuard"
  - "get_args"
  - "cast(str, raw)"
  - "mypy --strict"
keywords:
  - Type hints
  - Type annotations
  - mypy
  - pyright
intro: |
  Python type hints for annotations, generics, protocols and static checks.
links:
  - title: typing documentation
    url: https://docs.python.org/3/library/typing.html
  - title: mypy documentation
    url: https://mypy.readthedocs.io/
  - title: Pyright documentation
    url: https://microsoft.github.io/pyright/
---

## Annotations

### Annotate a function

```py
x: int = 1
name: str = "Ada"
count: int = 3

def greet(who: str = name) -> str:
    return f"Hi {who}"

def done() -> None:
    pass

done()
print(greet(), count, x)
```
<!-- {: data-highlight="-> str; -> None"} -->

See: [Function annotations](https://docs.python.org/3/tutorial/controlflow.html#function-annotations)

### Optional and unions

```py
from typing import Optional

def double(x: int | None) -> int:
    if x is None:
        return 0
    return x * 2

x: int = 1
maybe: str | None = "hi"
assert maybe is not None

# legacy
legacy: Optional[int] = 1
```
<!-- {: data-highlight="int | None; Optional[int]"} -->

See: [Optional](https://docs.python.org/3/library/typing.html#typing.Optional)

### Run a checker

#### Mypy

```bash
mypy app.py
mypy --strict src/
mypy -p package
python -m mypy app.py
```
<!-- {: data-highlight="mypy"} -->

#### Pyright

```bash
pyright app.py
pyright --warnings
```
<!-- {: data-highlight="pyright"} -->

Both commands fail when they find errors.

See: [mypy command line](https://mypy.readthedocs.io/en/stable/command_line.html)

## Structures

### Built-in generics

```py
from collections.abc import Iterable, Mapping, Sequence

nums: list[int] = [1, 2, 3]
scores: dict[str, int] = {"a": 1}
names: set[str] = {"a"}
pair: tuple[int, str] = (1, "a")
rest: tuple[int, ...] = (1, 2)

def first(xs: Sequence[int]) -> int:
    return xs[0]

def walk(data: Mapping[str, int]) -> Iterable[int]:
    return data.values()

print(first(nums), list(walk(scores)), names, pair, rest)
```
<!-- {: data-highlight="list[int]; dict[str, int]; tuple[int, ...]"} -->

These types accept any matching container, not just `list` or `dict`.

See: [Generic aliases](https://peps.python.org/pep-0585/)

### TypedDict

```py
from typing import NotRequired, TypedDict

class User(TypedDict):
    name: str
    age: int
    email: NotRequired[str]

u: User = {"name": "Ada", "age": 36}
v: User = {"name": "Bob", "age": 30, "email": "b@x.io"}
print(u["name"], v.get("email"))
```
<!-- {: data-highlight="User(TypedDict); NotRequired["} -->

Use a dataclass when entries need methods or must be distinct objects.

See: [TypedDict](https://docs.python.org/3/library/typing.html#typing.TypedDict)

### Typed tuples

```py
from typing import NamedTuple

point: tuple[int, int] = (1, 2)
label: tuple[str, int] = ("a", 1)
rest: tuple[int, ...] = (1, 2, 3)

class Pair(NamedTuple):
    left: int
    right: str

print(point, label, rest, Pair(1, "x").right)
```
<!-- {: data-highlight="(NamedTuple)"} -->

A `NamedTuple` gives each position a name; a plain tuple does not.

See: [NamedTuple](https://docs.python.org/3/library/typing.html#typing.NamedTuple)

### Data classes

```py
from dataclasses import dataclass, field
from typing import ClassVar

@dataclass(frozen=True)
class Config:
    name: str
    tags: list[str] = field(default_factory=list[str])
    kind: ClassVar[str] = "app"

c = Config("demo")
print(c.name, c.tags, Config.kind)
```
<!-- {: data-highlight="@dataclass; default_factory; ClassVar["} -->

`ClassVar` is shared by every instance; `field` gives each one a fresh list.

See: [dataclasses](https://docs.python.org/3/library/dataclasses.html)

### Protocols

```py
from typing import Protocol, runtime_checkable

@runtime_checkable
class Named(Protocol):
    name: str

def show(x: Named) -> str:
    return x.name

def check(value: object) -> bool:
    return isinstance(value, Named)

class User:
    name = "Ada"

print(show(User()), check(User()))
```
<!-- {: data-highlight="@runtime_checkable; (Protocol)"} -->

`Named` is a checklist: any object with a `name: str` fits, even without inheriting. `@runtime_checkable` adds a runtime `isinstance` check, but only for names, not their types.

See: [Protocol](https://docs.python.org/3/library/typing.html#typing.Protocol)

## Generics

### Type variables

```py
from typing import TypeVar

T = TypeVar("T")
B = TypeVar("B", bound=int)
N = TypeVar("N", int, float)

def first(xs: list[T]) -> T:
    return xs[0]

def keep(x: B) -> B:
    return x

def same(x: N) -> N:
    return x

print(first([1, 2]), keep(2), same(1.5))
```
<!-- {: data-highlight='TypeVar("T"); bound=int'} -->

`T` is a placeholder: the type you pass in is the type you get back. A bound allows subclasses; constraints list the exact choices.

See: [TypeVar](https://docs.python.org/3/library/typing.html#typing.TypeVar)

### Generic classes

```py
from typing import Generic, TypeVar

T = TypeVar("T")

class Box(Generic[T]):
    def __init__(self, value: T) -> None:
        self.value = value

    def get(self) -> T:
        return self.value

ints: Box[int] = Box(1)
text: Box[str] = Box("a")
print(ints.get(), text.get())
```
<!-- {: data-highlight="Generic[T]"} -->

`Box[int]` holds ints; `Box[str]` holds strings. The checker tracks which is which.

See: [Generic](https://docs.python.org/3/library/typing.html#typing.Generic)

### Callbacks

```py
from collections.abc import Callable

def apply(fn: Callable[[int], str], x: int) -> str:
    return fn(x)

def compare(fn: Callable[[int, str], bool]) -> bool:
    return fn(1, "x")

def run(fn: Callable[..., str]) -> str:
    return fn()

print(apply(str, 3), compare(lambda n, s: n > 0))
print(run(lambda: "ok"))
```
<!-- {: data-highlight="Callable[[int], str]"} -->

The last item in `[...]` is the return type; the rest are parameters.

See: [Callable](https://docs.python.org/3/library/typing.html#typing.Callable)

### ParamSpec decorators

```py
from collections.abc import Callable
from typing import ParamSpec, TypeVar

P = ParamSpec("P")
R = TypeVar("R")

def log(fn: Callable[P, R]) -> Callable[P, R]:
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        print("call", fn.__name__)
        return fn(*args, **kwargs)
    return wrapper

@log
def add(x: int, y: int) -> int:
    return x + y

print(add(1, 2))
```
<!-- {: data-highlight='ParamSpec("P"); P.args; P.kwargs'} -->

`P` captures every parameter; `R` captures only the return type.

See: [ParamSpec](https://docs.python.org/3/library/typing.html#typing.ParamSpec)

### Overloads

```py
from typing import Literal, overload

@overload
def parse(s: str, *, json: Literal[True]) -> dict[str, str]: ...
@overload
def parse(s: str, *, json: Literal[False] = False) -> str: ...
def parse(s: str, *, json: bool = False) -> dict[str, str] | str:
    return {"a": "b"} if json else s

print(parse("a"), parse("{}", json=True))
```
<!-- {: data-highlight="@overload"} -->

Each `@overload` line describes one allowed call; the final function handles them all.

See: [overload](https://docs.python.org/3/library/typing.html#typing.overload)

## Precision

### Literal values

```py
from typing import Final, Literal

ROOT: Final[str] = "/tmp"
mode: Literal["r", "w"] = "r"

def open_it(path: str, mode: Literal["r", "w"] = "r") -> str:
    return path + mode

def go(cmd: Literal["up", "down"]) -> int:
    return 1 if cmd == "up" else -1

print(ROOT, open_it("x"), go("up"), mode)
```
<!-- {: data-highlight='Literal["r", "w"]; Final['} -->

`Literal` limits values to the listed strings; `Final` prevents reassignment.

See: [Literal](https://docs.python.org/3/library/typing.html#typing.Literal)

### Annotated metadata

```py
from typing import Annotated

Age = Annotated[int, "years"]
where: Annotated[str, "path"] = "/tmp"

def birthday(age: Age) -> Age:
    return age + 1

def label(tag: Annotated[str, "title"]) -> str:
    return tag.upper()

print(birthday(36), label("ada"), where)
```
<!-- {: data-highlight="Annotated[int"} -->

Tools like FastAPI read the metadata; mypy and pyright ignore it.

See: [Annotated](https://docs.python.org/3/library/typing.html#typing.Annotated)

### Self

```py
from typing import Self

class Builder:
    def __init__(self) -> None:
        self.parts: list[str] = []

    def add(self, part: str) -> Self:
        self.parts.append(part)
        return self

    def __enter__(self) -> Self:
        return self

    def __exit__(self, *args: object) -> None:
        pass

print(Builder().add("x").parts)
```
<!-- {: data-highlight="-> Self"} -->

`Self` means "this exact class", including subclasses, so chains stay typed.

See: [Self](https://docs.python.org/3/library/typing.html#typing.Self)

### Type guards

```py
from typing import TypeGuard

def is_strings(xs: list[object]) -> TypeGuard[list[str]]:
    return all(isinstance(x, str) for x in xs)

def join(xs: list[object]) -> str:
    if is_strings(xs):
        return " ".join(xs)
    return ""

print(join(["a", "b"]))
```
<!-- {: data-highlight="TypeGuard[list[str]]"} -->

A type guard is a function whose `True` result narrows the checked value.

See: [TypeGuard](https://docs.python.org/3/library/typing.html#typing.TypeGuard)

## Runtime

### Deferred annotations

```py
from annotationlib import Format, get_annotations

class Node:
    def next(self) -> Node | None:
        return None

ref: Node | None = None

def echo(x: "int") -> int:
    return x

print(Node().next(), ref, echo(1))
# None None 1

print(get_annotations(Node.next, format=Format.STRING))
# {'return': 'Node | None'}
```
<!-- {: data-highlight="get_annotations("} -->

Python 3.14 defers hints without a future import.

See: [annotationlib](https://docs.python.org/3/library/annotationlib.html)

### Inspect hints

```py
from typing import get_args, get_origin, get_type_hints

def scale(x: int) -> float:
    return float(x)

print(get_type_hints(scale))
# {'x': <class 'int'>, 'return': <class 'float'>}

print(get_origin(list[int]))
# <class 'list'>

print(get_args(dict[str, int]))
# (<class 'str'>, <class 'int'>)

print(get_args(int | None))
# (<class 'int'>, <class 'NoneType'>)
```
<!-- {: data-highlight="get_type_hints(; get_origin(; get_args("} -->

These helpers read hints at runtime: `get_origin` strips the outer type, `get_args` lists its parts.

See: [get_type_hints](https://docs.python.org/3/library/typing.html#typing.get_type_hints)

### isinstance limits

```py
def check(x: object) -> bool:
    return isinstance(x, list)

def exact(x: object) -> bool:
    return type(x) is list

def generic(x: object) -> bool:
    return isinstance(x, list[int])  # type: ignore[misc]

xs = [1, 2]
print(check(xs), exact(xs))
# True True

try:
    generic(xs)
except TypeError as e:
    print(type(e).__name__)
# TypeError
```
<!-- {: data-highlight="isinstance"} -->

`isinstance` cannot check item types; `type(x) is list` checks the exact class.

See: [isinstance](https://docs.python.org/3/library/functions.html#isinstance)

### Cast and ignores

```py
from typing import cast

raw: object = "42"
other: object = 7
text = cast(str, raw)
num = cast(int, other)
bad: int = "x"  # type: ignore[assignment]

print(text.upper(), num + 1, bad)
# 42 8 x
```
<!-- {: data-highlight='cast(; type: ignore'} -->

mypy and pyright trust `cast` without checking that it is true.

See: [cast](https://docs.python.org/3/library/typing.html#typing.cast)

## Configure

### Strict mypy

```toml
[tool.mypy]
strict = true
files = ["src", "tests"]
python_version = "3.14"
warn_unreachable = true

[[tool.mypy.overrides]]
module = "tests.*"
disallow_untyped_defs = false
```
<!-- {: data-highlight="strict = true"} -->

This override turns one strict check off for test files.

See: [mypy config file](https://mypy.readthedocs.io/en/stable/config_file.html)

### Pyright

```json
{
  "include": ["src"],
  "exclude": ["tests"],
  "typeCheckingMode": "strict",
  "pythonVersion": "3.14",
  "reportMissingTypeStubs": false
}
```
<!-- {: data-highlight='"typeCheckingMode": "strict"'} -->

`standard` is the default; `strict` enables the full diagnostic set.

See: [Pyright configuration](https://microsoft.github.io/pyright/#/configuration)

### Type-only imports

```py
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from collections.abc import Iterable

def consume(xs: "Iterable[int]") -> int:
    return sum(xs)

print(consume([1, 2]))
# 3
```
<!-- {: data-highlight="if TYPE_CHECKING:"} -->

`TYPE_CHECKING` is false at runtime, so the import is skipped there and cycles stay out of execution.

See: [TYPE_CHECKING](https://docs.python.org/3/library/typing.html#typing.TYPE_CHECKING)
