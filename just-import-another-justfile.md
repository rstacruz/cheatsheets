---
title: How to import another justfile in just
link_title: Import another justfile
subtitle: Importing justfiles
description: 'Use `import` with a path to merge another justfile’s recipes into this one, so `just b` runs them directly.'
logo: { src: /assets/logos/just.svg, mono: true }
category: Build tools
layout: snippet
parent: /just
last_verified_with: "just 1.59.0."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Imports
    url: https://just.systems/man/en/imports.html
---

## Importing another justfile
<!-- {: .-snippets} -->

### Import a file
<!-- {: .-snippet} -->

#### justfile

```just
import 'foo/bar.just'

a: b
    @echo A
```
<!-- {: data-highlight="import 'foo/bar.just'"} -->

#### foo/bar.just

```just
b:
    @echo B
```

**Merges the recipes.** `b` from `foo/bar.just` becomes a top-level recipe here. See [imports](https://just.systems/man/en/imports.html).

### Run a recipe that depends on an imported one
<!-- {: .-snippet} -->

```bash
just a
```

#### Output

```text
B
A
```

**Dependencies cross files.** The imported `b` runs before `a`, exactly as if local. See [imports](https://just.systems/man/en/imports.html).

### Use a module instead
<!-- {: .-snippet} -->

```just
mod bar

a:
    @echo A
```
<!-- {: data-highlight="mod bar"} -->

```bash
# namespaced run
just bar b
```

**Namespaces instead.** Modules keep recipes under `bar`; imports flatten them. See [modules](https://just.systems/man/en/modules.html).
