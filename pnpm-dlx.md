---
title: How to run a package without installing it
link_title: Run packages without installing
subtitle: Temporary package execution
description: 'Run `pnpm dlx cowsay hi` to fetch a package into a temporary environment and run its binary without changing package.json.'
layout: snippet
parent: /pnpm
category: Package managers
logo: { src: /assets/logos/pnpm.svg }
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "pnpm 12.23.0."
links:
  - title: pnx (pnpm dlx)
    url: https://pnpm.io/cli/pnx
  - title: pnpm cheatsheet
    url: /pnpm
---

## Run a package
<!-- {: .-snippets} -->

### Run a binary
<!-- {: .-snippet} -->

```bash
pnpm dlx cowsay hi
```
<!-- {: data-highlight="pnpm dlx"} -->

**Runs a temporary package.** `pnx` and `pnpx` are aliases in pnpm 12. See [pnx](https://pnpm.io/cli/pnx).

### Pin a version
<!-- {: .-snippet} -->

```bash
pnpm dlx cowsay@1.5.0 hi
```
<!-- {: data-highlight="@1.5.0"} -->

**Pins the package version.** An exact version avoids surprises when a tool republishes. See [pnx](https://pnpm.io/cli/pnx).

### Add helper packages
<!-- {: .-snippet} -->

```bash
pnpm dlx --package cowsay \
  --package lolcatjs \
  -c 'echo hi | cowsay | lolcatjs'
```
<!-- {: data-highlight="--package"} -->

**Adds helper packages.** `--package` installs them into the temporary environment; `-c` runs the command through a shell. See [pnx options](https://pnpm.io/cli/pnx#--package-name).

### Allow build scripts
<!-- {: .-snippet} -->

```bash
pnpm dlx --allow-build=esbuild \
  my-bundler bundle
```
<!-- {: data-highlight="--allow-build"} -->

**Approves dependency scripts.** The executed package may build by default; dependencies need approval. See [pnx options](https://pnpm.io/cli/pnx#--allow-build).
