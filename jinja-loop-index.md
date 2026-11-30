---
title: How to use the Jinja loop variable
link_title: Jinja loop index
subtitle: Index rows in loops
logo: { set: icon-park-outline, name: list-numbers }
category: Python
layout: snippet
parent: /jinja
description: "Print `loop.index` inside a for loop to number rows from one; use `loop.index0` when you need zero-based array indexes."
last_verified_with: "Jinja 3.1.6."
created_at: 2026-11-28
updated: 2026-11-28
links:
  - title: For
    url: https://jinja.palletsprojects.com/en/stable/templates/#for
  - title: Loop controls
    url: https://jinja.palletsprojects.com/en/stable/templates/#loop-controls
---

## Loop variables
<!-- {: .-snippets} -->

### Number each row
<!-- {: .-snippet} -->

```jinja2
{% for n in range(3) -%}
{{ loop.index }}. item {{ n }}
{% endfor %}
```
<!-- {: data-highlight="loop.index"} -->

#### Output

```text
1. item 0
2. item 1
3. item 2
```

**Counts from one.** Iterations are numbered in turn. See [loop.index](https://jinja.palletsprojects.com/en/stable/templates/#for).

### Start from zero
<!-- {: .-snippet} -->

```jinja2
{% for n in range(3) -%}
{{ loop.index0 }}: item {{ n }}
{% endfor %}
```
<!-- {: data-highlight="loop.index0"} -->

#### Output

```text
0: item 0
1: item 1
2: item 2
```

**Counts from zero.** Use it for array indexes. See [loop.index0](https://jinja.palletsprojects.com/en/stable/templates/#for).

### Mark first and last
<!-- {: .-snippet} -->

```jinja2
{% for n in range(2) -%}
{{ n }}: {{ loop.first }} / {{ loop.last }}
{% endfor %}
```
<!-- {: data-highlight="loop.first; loop.last"} -->

#### Output

```text
0: True / False
1: False / True
```

**Marks the ends.** Reports the first and last iterations. See [loop.first](https://jinja.palletsprojects.com/en/stable/templates/#for).

### Count from the end
<!-- {: .-snippet} -->

```jinja2
{% for n in range(3) -%}
{{ n }}: {{ loop.revindex }} of {{ loop.length }}
{% endfor %}
```
<!-- {: data-highlight="loop.revindex; loop.length"} -->

#### Output

```text
0: 3 of 3
1: 2 of 3
2: 1 of 3
```

**Counts backwards.** `revindex` counts down from `length`. See [loop.revindex](https://jinja.palletsprojects.com/en/stable/templates/#for).

### Reach the outer loop
<!-- {: .-snippet} -->

```jinja2
{% for row in [["a", "b"], ["c"]] -%}
{% set outer = loop -%}
{% for cell in row -%}
{{ outer.index }}.{{ loop.index }}: {{ cell }}
{% endfor -%}
{% endfor %}
```
<!-- {: data-highlight="outer.index"} -->

#### Output

```text
1.1: a
1.2: b
2.1: c
```

**Saves the outer loop.** Nested rows can read its index. See [Loop variable](https://jinja.palletsprojects.com/en/stable/templates/#for).
