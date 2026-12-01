---
title: How to run a script in all pnpm workspaces
link_title: Run scripts in pnpm workspaces
subtitle: Recursive workspace runs
description: 'Run `pnpm -r run build` to execute build in every workspace package; `pnpm -r run --if-present test` skips packages without the script.'
layout: snippet
parent: /pnpm
category: Package managers
logo: { src: /assets/logos/pnpm.svg }
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "pnpm 12.23.0."
links:
  - title: pnpm recursive
    url: https://pnpm.io/cli/recursive
  - title: pnpm cheatsheet
    url: /pnpm
---

## Run across packages
<!-- {: .-snippets} -->

### Run everywhere
<!-- {: .-snippet} -->

```bash
pnpm -r run build
```
<!-- {: data-highlight="-r"} -->

**Runs in workspace packages.** Tasks follow dependency order; the root is skipped by default. See [pnpm recursive](https://pnpm.io/cli/recursive).

### Skip missing scripts
<!-- {: .-snippet} -->

```bash
pnpm -r run --if-present test
```
<!-- {: data-highlight="--if-present"} -->

**Tolerates absent scripts.** The flag suppresses the error when no selected package defines the script. See [pnpm run](https://pnpm.io/cli/run#--if-present).

### Narrow to a subset
<!-- {: .-snippet} -->

```bash
pnpm -r --filter 'app...' run build
```
<!-- {: data-highlight="app..."} -->

**Includes dependencies.** The `...` suffix adds everything the package depends on; `^` drops the named package. See [Filtering](https://pnpm.io/filtering#matching).

### Preview the task graph
<!-- {: .-snippet} -->

```bash
pnpm -r run --dry-run build
```
<!-- {: data-highlight="--dry-run"} -->

**Prints tasks without running them.** `--json` emits the resolved graph. See [pnpm run](https://pnpm.io/cli/run#--dry-run).
