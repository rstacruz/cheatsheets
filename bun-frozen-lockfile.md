---
title: How to install with a frozen Bun lockfile
link_title: Frozen Bun lockfile
subtitle: Reproducible installs
description: 'Run `bun install --frozen-lockfile` to install from bun.lock and fail when package.json disagrees without rewriting the lockfile.'
layout: snippet
parent: /bun
category: Node.js
logo: { src: /assets/logos/bun-v2.svg }
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Bun 1.4.5."
links:
  - title: bun install
    url: https://bun.com/docs/pm/cli/install
  - title: Bun cheatsheet
    url: /bun
---

## Install
<!-- {: .-snippets} -->

### Freeze the lockfile
<!-- {: .-snippet} -->

```bash
bun install --frozen-lockfile
```
<!-- {: data-highlight="--frozen-lockfile"} -->

**Installs the locked versions.** Bun installs the versions in `bun.lock` and errors if `package.json` adds, removes, or changes a dependency. The lockfile stays unchanged. See [bun install](https://bun.com/docs/pm/cli/install).

### Use it in CI
<!-- {: .-snippet} -->

```bash
bun ci
```
<!-- {: data-highlight="bun ci"} -->

**Shortcut for CI.** `bun ci` installs with the lockfile frozen; Bun does not enable freezing automatically in CI. See [bun install](https://bun.com/docs/pm/cli/install).

### Check without installing
<!-- {: .-snippet} -->

```bash
bun install --frozen-lockfile --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

**Validates the lockfile.** Bun checks `package.json` against `bun.lock` without writing `node_modules`, saving the lockfile, or running lifecycle scripts. See [bun install](https://bun.com/docs/pm/cli/install#dry-run).

### Fix a mismatch
<!-- {: .-snippet} -->

```bash
bun install
```
<!-- {: data-highlight="bun install"} -->

**Refreshes the lockfile.** Re-run without the flag after editing dependencies, then commit the updated `bun.lock`. See [lockfile](https://bun.com/docs/pm/lockfile).
