---
title: How to pass arguments to a dependency in just
link_title: Pass arguments to a dependency
subtitle: Dependency arguments
description: 'Wrap a dependency in parentheses with its values, as in `build target: (_build target)`, to forward a parameter to it.'
logo: { src: /assets/logos/just.svg, mono: true }
category: Build tools
layout: snippet
parent: /just
last_verified_with: "just 1.59.0."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Recipe parameters
    url: https://just.systems/man/en/recipe-parameters.html
---

## Passing arguments to a dependency
<!-- {: .-snippets} -->

### Forward a parameter
<!-- {: .-snippet} -->

```just
build target: (_build target)
    @echo done

_build version:
    @echo "building {{ version }}"
```
<!-- {: data-highlight="(_build target)"} -->

**Forwards the value.** Parentheses give the dependency values in the caller's scope. See [recipe parameters](https://just.systems/man/en/recipe-parameters.html).

### Pass a fixed value
<!-- {: .-snippet} -->

```just
default: (build "main")
    @echo after

build target:
    @echo "building {{ target }}"
```
<!-- {: data-highlight='(build "main")'} -->

**Passes a literal.** Quoted strings and variables both work as dependency arguments. See [recipe parameters](https://just.systems/man/en/recipe-parameters.html).

### Run without values
<!-- {: .-snippet} -->

```just
test: build
    @echo testing

build target="debug":
    @echo "building {{ target }}"
```

```bash
# defaults apply
just test
```

**Passes nothing.** A bare dependency name runs with its parameter defaults. See [recipe parameters](https://just.systems/man/en/recipe-parameters.html).
