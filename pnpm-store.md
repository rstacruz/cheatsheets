---
title: How to clear the pnpm store
link_title: Clear the pnpm store
subtitle: Store and metadata cache
description: 'Run `pnpm store prune` to remove unreferenced packages from the content-addressed store; `pnpm store path` prints its location.'
layout: snippet
parent: /pnpm
category: Package managers
logo: { src: /assets/logos/pnpm.svg }
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "pnpm 12.23.0."
links:
  - title: pnpm store
    url: https://pnpm.io/cli/store
  - title: pnpm cheatsheet
    url: /pnpm
---

## Manage stored packages
<!-- {: .-snippets} -->

### Prune unreferenced packages
<!-- {: .-snippet} -->

```bash
pnpm store prune
```
<!-- {: data-highlight="pnpm store prune"} -->

**Frees store space.** Unreferenced packages are removed. See [pnpm store](https://pnpm.io/cli/store#prune).

### Find the store
<!-- {: .-snippet} -->

```bash
pnpm store path
```
<!-- {: data-highlight="pnpm store path"} -->

**Prints the active store.** Set `store-dir` to use a different location. See [pnpm store](https://pnpm.io/cli/store#path).

### Check store integrity
<!-- {: .-snippet} -->

```bash
pnpm store status
```
<!-- {: data-highlight="pnpm store status"} -->

**Detects modified files.** It compares unpacked packages with their stored hashes. See [pnpm store](https://pnpm.io/cli/store#status).

### Delete cached metadata
<!-- {: .-snippet} -->

```bash
pnpm cache delete 'lodash*'
```
<!-- {: data-highlight="pnpm cache delete"} -->

**Deletes matching entries.** Registry metadata can be refetched on the next install. See [pnpm cache](https://pnpm.io/cli/cache).

### Prune old cache formats
<!-- {: .-snippet} -->

```bash
pnpm cache prune
```
<!-- {: data-highlight="pnpm cache prune"} -->

**Removes unreadable caches.** Older pnpm versions refetch metadata after a prune. See [pnpm cache](https://pnpm.io/cli/cache).
