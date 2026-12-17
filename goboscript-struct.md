---
title: How to group values with structs and enums in Goboscript
link_title: Group values with structs
subtitle: Structs and enums
logo: { src: /assets/logos/goboscript.svg }
category: C-like
layout: snippet
parent: /goboscript
description: "Define `struct Point { x, y }`, create `Point p = Point { x: 1, y: 2 }`, and read fields with `p.x` or `points[1].y`."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_with: "goboscript 3.3.0 (6b93056)."
links:
  - title: Structs
    url: https://aspiz.uk/goboscript/docs/language/structs.html
  - title: Enums
    url: https://aspiz.uk/goboscript/docs/language/enums.html
---

## Structs and enums
<!-- {: .-snippets} -->

### Define a struct
<!-- {: .-snippet} -->

```goboscript
struct Point {
    x,
    y
}

onflag {
    Point p = Point { x: 10, y: 20 };
    say p.x;
}
```
<!-- {: data-highlight="struct"} -->

**Declares a struct type.** Fields become separate Scratch variables; `p.x` reads one field. See [Structs](https://aspiz.uk/goboscript/docs/language/structs.html).

### Store structs in a list
<!-- {: .-snippet} -->

```goboscript
struct Point { x, y }

list Point points = [1, 2, 3, 4];

onflag {
    say points[1].x;
    say points[2].y;
}
```
<!-- {: data-highlight="list Point points"} -->

**Builds a struct-typed list.** Pairs of numbers fill each point, so `points[1].x` is 1 and `points[2].y` is 4. See [Lists](https://aspiz.uk/goboscript/docs/language/lists.html).

### Use enum values
<!-- {: .-snippet} -->

```goboscript
enum Direction {
    North,
    East,
    South,
    West
}

onflag {
    dir = Direction.East;
    say dir;
}
```
<!-- {: data-highlight="Direction.East"} -->

**Assigns constant values.** Variants start at 0 unless given explicit values such as `North = "N"`. See [Enums](https://aspiz.uk/goboscript/docs/language/enums.html).
