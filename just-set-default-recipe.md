---
title: How to set a default recipe in a justfile
link_title: Set a just default recipe
subtitle: Default recipe
description: 'Mark a recipe `[default]` so bare `just` runs it, or set `default-list` to list recipes instead of running one.'
logo: { src: /assets/logos/just.svg, mono: true }
category: Build tools
layout: snippet
parent: /just
last_verified_with: "just 1.59.0."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: The default recipe
    url: https://just.systems/man/en/the-default-recipe.html
---

## Choosing the default recipe
<!-- {: .-snippets} -->

### Run the first recipe
<!-- {: .-snippet} -->

```just
test:
    @echo testing
```

```bash
# first recipe runs
just
```

**Runs the first recipe.** With no arguments `just` runs the first recipe in the file. See [the default recipe](https://just.systems/man/en/the-default-recipe.html).

### Mark a recipe with `[default]`
<!-- {: .-snippet} -->

```just
test:
    @echo testing

[default]
default:
    @just --list
```
<!-- {: data-highlight="[default]"} -->

**Marks the entry point.** The `[default]` attribute picks the recipe bare `just` runs, wherever it sits. See [the default recipe](https://just.systems/man/en/the-default-recipe.html).

### List recipes instead of running one
<!-- {: .-snippet} -->

```just
set default-list := true

build:
    @echo building

test:
    @echo testing
```

```bash
# no arguments
just
```

#### Output

```text
Available recipes:
    build
    test
```

**Lists without running.** `default-list` makes bare `just` print the recipe list and exit. See [listing recipes](https://just.systems/man/en/listing-available-recipes.html).
