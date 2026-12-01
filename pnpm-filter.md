---
title: How to run a script in selected pnpm workspace packages
link_title: Run pnpm in selected packages
subtitle: Select by name or relation
description: 'Use `pnpm --filter app run build` to target one package; `pnpm --filter "!app" run build` excludes it from a recursive run.'
layout: snippet
parent: /pnpm
category: Package managers
logo: { src: /assets/logos/pnpm.svg }
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "pnpm 12.23.0."
links:
  - title: Filtering
    url: https://pnpm.io/filtering
  - title: pnpm cheatsheet
    url: /pnpm
---

## Select packages
<!-- {: .-snippets} -->

### Target a package
<!-- {: .-snippet} -->

```bash
pnpm --filter app run build
```
<!-- {: data-highlight="--filter"} -->

**Selects one project.** `-F` is the short form and accepts scoped names. See [Matching](https://pnpm.io/filtering#--filter-package_name).

### Follow dependencies
<!-- {: .-snippet} -->

#### With dependencies

```bash
pnpm --filter 'app...' test
```
<!-- {: data-highlight="app..."} -->

#### Dependencies only

```bash
pnpm --filter 'app^...' test
```
<!-- {: data-highlight="app^..."} -->

**Follows the dependency graph.** The `^` form selects dependencies only. See [Matching](https://pnpm.io/filtering#--filter-package_name).

### Exclude a package
<!-- {: .-snippet} -->

```bash
pnpm --filter '!app' run build
```
<!-- {: data-highlight="!app"} -->

**Removes a match.** A leading `!` removes matching projects; a later selector can add them back. See [Excluding](https://pnpm.io/filtering#excluding).

### Changed since a branch
<!-- {: .-snippet} -->

```bash
pnpm --filter '...[origin/master]' test
```
<!-- {: data-highlight="[origin/master]"} -->

**Selects changed projects.** A leading `...` adds their dependents; Git 2.24 or newer is required. See [Filtering by since](https://pnpm.io/filtering#--filter-since).
