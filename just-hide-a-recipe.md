---
title: How to hide a recipe in a justfile
link_title: Hide a just recipe
subtitle: Private recipes
description: 'Mark a recipe `[private]` to keep it out of `just --list` while still running it as a dependency of others.'
logo: { src: /assets/logos/just.svg, mono: true }
category: Build tools
layout: snippet
parent: /just
last_verified_with: "just 1.59.0."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Attributes
    url: https://just.systems/man/en/attributes.html
---

## Hiding a recipe
<!-- {: .-snippets} -->

### Hide a helper recipe
<!-- {: .-snippet} -->

```just
[private]
helper:
    @echo helper

main: helper
    @echo main
```
<!-- {: data-highlight="[private]"} -->

**Helpers stay runnable.** Private recipes vanish from listings but still run as dependencies. See [attributes](https://just.systems/man/en/attributes.html).

### Check what stays listed
<!-- {: .-snippet} -->

```bash
just --list
```

#### Output

```text
Available recipes:
    main
```

**Only public recipes list.** Naming a private recipe directly still runs it. See [listing recipes](https://just.systems/man/en/listing-available-recipes.html).

### Group related recipes instead
<!-- {: .-snippet} -->

```just
[group("ci")]
ci:
    @echo ci
```
<!-- {: data-highlight="[group("} -->

```bash
# list groups
just --groups
just --group ci --list
```

**Groups instead of hiding.** Groups collect recipes under a heading in listings. See [attributes](https://just.systems/man/en/attributes.html).
