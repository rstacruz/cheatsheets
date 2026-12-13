---
title: How to set a default recipe in a justfile
link_title: Set a just default recipe
subtitle: Default recipe
description: 'Run `just` with no arguments to run the first recipe, or name a recipe `default` to choose it explicitly.'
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

### Name a recipe `default`
<!-- {: .-snippet} -->

```just
default:
    @just --list
```
<!-- {: data-highlight="default:"} -->

**Names the entry point.** A `default` recipe runs instead of the first one, wherever it sits. See [the default recipe](https://just.systems/man/en/the-default-recipe.html).

### List recipes instead of running one
<!-- {: .-snippet} -->

```bash
just --list
```

#### Output

```text
Available recipes:
    build
    test
```

**Lists without running.** A `default` that lists recipes makes bare `just` a menu. See [listing recipes](https://just.systems/man/en/listing-available-recipes.html).
