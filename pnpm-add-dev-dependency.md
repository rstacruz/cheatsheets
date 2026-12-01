---
title: How to add a dev dependency with pnpm
link_title: Add pnpm dev dependency
subtitle: Save dependencies by kind
description: 'Run `pnpm add -D vitest` to save a dev dependency; `pnpm add -O fsevents` saves an optional one.'
layout: snippet
parent: /pnpm
category: Package managers
logo: { src: /assets/logos/pnpm.svg }
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "pnpm 12.23.0."
links:
  - title: pnpm add
    url: https://pnpm.io/cli/add
  - title: pnpm cheatsheet
    url: /pnpm
---

## Add dependencies
<!-- {: .-snippets} -->

### Add a dev dependency
<!-- {: .-snippet} -->

```bash
pnpm add -D vitest
```
<!-- {: data-highlight="pnpm add -D"} -->

**Saves to devDependencies.** `-D` is the short form of `--save-dev`. See [pnpm add](https://pnpm.io/cli/add#--save-dev--d--d).

### Add an optional dependency
<!-- {: .-snippet} -->

```bash
pnpm add -O fsevents
```
<!-- {: data-highlight="pnpm add -O"} -->

**Uses optionalDependencies.** Installation continues when the package cannot load on this platform. See [pnpm add](https://pnpm.io/cli/add#--save-optional--o--o).

### Add to one workspace package
<!-- {: .-snippet} -->

```bash
pnpm --filter app add -D vitest
```
<!-- {: data-highlight="--filter app"} -->

**Targets one package.** The range is written to that workspace package's manifest. See [Filtering](https://pnpm.io/filtering).

### Add globally
<!-- {: .-snippet} -->

```bash
pnpm add -g prettier
```
<!-- {: data-highlight="pnpm add -g"} -->

**Installs globally.** Global packages stay outside the project and expose binaries on PATH. See [Global packages](https://pnpm.io/global-packages).
