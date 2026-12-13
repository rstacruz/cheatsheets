---
title: How to pass arguments to a just recipe
link_title: Pass arguments to a just recipe
subtitle: Recipe arguments
description: 'Pass arguments after the recipe name: `just build release` fills `target`; defaults and `*args` make values optional.'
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

## Passing arguments to a recipe
<!-- {: .-snippets} -->

### Pass a required argument
<!-- {: .-snippet} -->

```just
build target:
    @echo "building {{ target }}"
```

```bash
# fill target
just build release
```

**Fills the parameter.** Values after the recipe name fill parameters left to right. See [recipe parameters](https://just.systems/man/en/recipe-parameters.html).

### Use a default when omitted
<!-- {: .-snippet} -->

```just
build target="debug":
    @echo "building {{ target }}"
```
<!-- {: data-highlight='target="debug"'} -->

```bash
# try both forms
just build          # target="debug"
just build release
```

**Falls back to default.** An omitted trailing argument uses its default value. See [recipe parameters](https://just.systems/man/en/recipe-parameters.html).

### Accept any number of arguments
<!-- {: .-snippet} -->

```just
test *args:
    @echo {{ args }}
```
<!-- {: data-highlight="*args"} -->

```bash
# pass a list
just test unit integration
```

**Collects the rest.** `*args` takes zero or more values; `+args` requires at least one. See [recipe parameters](https://just.systems/man/en/recipe-parameters.html).
