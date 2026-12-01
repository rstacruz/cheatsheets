---
title: How to install from a pnpm lockfile
link_title: Install from a pnpm lockfile
subtitle: Frozen and partial installs
description: 'Run `pnpm install --frozen-lockfile` in CI to fail when `pnpm-lock.yaml` is stale; use `pnpm install --lockfile-only` to resolve without linking.'
layout: snippet
parent: /pnpm
category: Package managers
logo: { src: /assets/logos/pnpm.svg }
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "pnpm 12.23.0."
links:
  - title: pnpm install
    url: https://pnpm.io/cli/install
  - title: pnpm cheatsheet
    url: /pnpm
---

## Work with the lockfile
<!-- {: .-snippets} -->

### Install exactly
<!-- {: .-snippet} -->

```bash
pnpm install --frozen-lockfile
```
<!-- {: data-highlight="--frozen-lockfile"} -->

**Fails on a stale lockfile.** CI enables this mode by default. See [pnpm install](https://pnpm.io/cli/install#--frozen-lockfile).

### Resolve without linking
<!-- {: .-snippet} -->

```bash
pnpm install --lockfile-only
```
<!-- {: data-highlight="--lockfile-only"} -->

**Updates only pnpm-lock.yaml.** No packages are added to `node_modules`. See [pnpm install](https://pnpm.io/cli/install#--lockfile-only).

### Repair a broken lockfile
<!-- {: .-snippet} -->

```bash
pnpm install --fix-lockfile
```
<!-- {: data-highlight="--fix-lockfile"} -->

**Repairs broken entries.** pnpm re-resolves their metadata while keeping compatible locked versions. See [pnpm install](https://pnpm.io/cli/install#--fix-lockfile).

### Refresh checksums
<!-- {: .-snippet} -->

```bash
pnpm install --update-checksums
```
<!-- {: data-highlight="--update-checksums"} -->

**Refreshes integrity values.** Current checksums replace stale ones in the lockfile. See [pnpm install](https://pnpm.io/cli/install#--update-checksums).
