---
title: How to use if/else in Jinja
link_title: Jinja if else
subtitle: Branch inside templates
logo: { set: icon-park-outline, name: branch }
category: Python
layout: snippet
parent: /jinja
description: "Wrap a condition in `{% if score >= 90 %}A{% else %}B{% endif %}` to render one of two values based on a test."
last_verified_with: "Jinja 3.1.6."
created_at: 2026-11-28
updated: 2026-11-28
links:
  - title: If
    url: https://jinja.palletsprojects.com/en/stable/templates/#if
  - title: Tests
    url: https://jinja.palletsprojects.com/en/stable/templates/#tests
---

## Conditions
<!-- {: .-snippets} -->

### Use if and else
<!-- {: .-snippet} -->

```jinja2
{% set score = 95 %}

{% if score >= 90 %}A{% else %}B{% endif %}
```
<!-- {: data-highlight='{% if score >= 90 %}; {% else %}'} -->

#### Output

```text
A
```

**Renders one branch.** It chooses `A` or `B`. See [If](https://jinja.palletsprojects.com/en/stable/templates/#if).

### Add an elif branch
<!-- {: .-snippet} -->

```jinja2
{% set score = 75 %}

{% if score >= 90 %}A
{%- elif score >= 70 %}B
{%- else %}C
{% endif %}
```
<!-- {: data-highlight="elif"} -->

#### Output

```text
B
```

**Chains fallback checks.** `elif` follows the first `if`. See [Control structures](https://jinja.palletsprojects.com/en/stable/templates/#list-of-control-structures).

### Write an inline conditional
<!-- {: .-snippet} -->

```jinja2
{% set age = 15 %}

{{ "adult" if age >= 18 else "minor" }}
```
<!-- {: data-highlight="if age >= 18 else"} -->

#### Output

```text
minor
```

**Chooses inline.** No block tags are needed. See [Expressions](https://jinja.palletsprojects.com/en/stable/templates/#expressions).

### Combine conditions
<!-- {: .-snippet} -->

```jinja2
{% set v = [1, 2, 3] %}

{% if 2 in v and 3 in v %}both{% endif %}
```
<!-- {: data-highlight="and; in"} -->

#### Output

```text
both
```

**Combines conditions.** Use `and`, `or`, and `not`. See [Expressions](https://jinja.palletsprojects.com/en/stable/templates/#expressions).

### Branch on a defined name
<!-- {: .-snippet} -->

```jinja2
{% if foo is defined -%}
{{ foo }}
{%- else -%}
anonymous
{%- endif %}
```
<!-- {: data-highlight="if foo is defined; else"} -->

#### Output

```text
anonymous
```

**Branches on defined.** A missing name takes `else`. See [Tests](https://jinja.palletsprojects.com/en/stable/templates/#tests).
