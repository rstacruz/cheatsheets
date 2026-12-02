---
title: How to rerun a Bun script when files change
link_title: Rerun Bun scripts on changes
subtitle: Watch and hot reload
description: 'Run `bun --watch index.ts` to restart when imported files change; use `bun --hot` to reload code without losing global state.'
layout: snippet
parent: /bun
category: Node.js
logo: { src: /assets/logos/bun.svg }
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Bun 1.4.5."
links:
  - title: Watch mode
    url: https://bun.com/docs/runtime/watch-mode
  - title: Bun cheatsheet
    url: /bun
---

## Reload
<!-- {: .-snippets} -->

### Restart on changes
<!-- {: .-snippet} -->

```bash
bun --watch index.ts
```
<!-- {: data-highlight="--watch"} -->

#### Output

```text
watching index.ts
updated index.ts
```

**Restarts on every save.** Bun watches imported files and reruns the process with the same arguments and environment. See [Watch mode](https://bun.com/docs/runtime/watch-mode).

### Watch tests
<!-- {: .-snippet} -->

```bash
bun --watch test
```
<!-- {: data-highlight="test"} -->

**Reruns the test suite.** Bun watches the imported test files and starts a fresh run after each saved edit. See [Watch mode](https://bun.com/docs/runtime/watch-mode).

### Type-check before restart
<!-- {: .-snippet} -->

```bash
bun --watch --check index.ts
```
<!-- {: data-highlight="--check"} -->

**Blocks bad runs.** Bun type-checks before each restart, and a type error stops execution until the next edit. See [Watch mode](https://bun.com/docs/runtime/watch-mode).

### Keep global state
<!-- {: .-snippet} -->

```bash
bun --hot server.ts
```
<!-- {: data-highlight="--hot"} -->

**Reloads without restarting.** Bun re-evaluates imported files while `globalThis` keeps its values, so a server stays up. See [Watch mode](https://bun.com/docs/runtime/watch-mode).
