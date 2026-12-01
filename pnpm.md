---
title: pnpm
subtitle: Fast Node.js package manager
logo: { src: /assets/logos/pnpm.svg }
category: Package managers
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
last_verified_with: "pnpm 12.23.0."
tier: t2
fragments:
  - "pnpm install"
  - "pnpm add -D"
  - "pnpm run"
  - "--frozen-lock"
  - "pnpm remove"
  - "pnpm dlx"
  - "pnpm exec"
  - "pnpm -r run"
  - "--filter app"
  - "workspace:*"
  - "pnpm store prune"
  - "pnpm store path"
  - "pnpm cache prune"
  - "pnpm why"
  - "pnpm outdated"
  - "--lockfile-only"
keywords: [pnpm commands, pnpm workspace, pnpm vs npm, pnpm dlx, pnpm lockfile]
intro: |
  [pnpm](https://pnpm.io/) is a Node.js package manager that keeps one copy of each package in a content-addressed store and links them into projects.
links:
  - title: pnpm documentation
    url: https://pnpm.io/
  - title: CLI reference
    url: https://pnpm.io/pnpm-cli
  - title: Workspaces
    url: https://pnpm.io/workspaces
---

## Install and packages

### Install

| Command                         | Use                          |
| ------------------------------- | ---------------------------- |
| `pnpm install`                  | Link dependencies            |
| `pnpm install --frozen-lockfile` | Fail if the lockfile is stale |
| `pnpm install --prod`           | Skip devDependencies         |
| `pnpm install --offline`        | Use only cached packages     |
| `pnpm install --ignore-scripts` | Skip lifecycle scripts       |

See: [pnpm install](https://pnpm.io/cli/install)

### Add packages

| Command                   | Use                       |
| ------------------------- | ------------------------- |
| `pnpm add lodash`         | Add to dependencies       |
| `pnpm add -D vitest`      | Add to devDependencies    |
| `pnpm add -O fsevents`    | Add to optionalDependencies |
| `pnpm add -g prettier`    | Install globally          |
| `pnpm add -E lodash`      | Pin an exact version      |

See: [pnpm add](https://pnpm.io/cli/add)

### Update packages

```bash
pnpm update
pnpm update --latest
```
<!-- {: data-highlight="pnpm update"} -->

See: [pnpm update](https://pnpm.io/cli/update)

### Remove packages

```bash
pnpm remove lodash
pnpm remove -D vitest
pnpm remove -g prettier
```
<!-- {: data-highlight="pnpm remove"} -->

See: [pnpm remove](https://pnpm.io/cli/remove)

### Package sources

```bash
pnpm add lodash@beta
pnpm add github:user/repo
pnpm add ./local-package
pnpm add ./archive.tgz
```
<!-- {: data-highlight="pnpm add"} -->

See: [Package sources](https://pnpm.io/cli/add#supported-package-sources)

## Scripts and binaries

### Run scripts

```bash
pnpm run build
pnpm build
pnpm test
pnpm run build --watch
```
<!-- {: data-highlight="pnpm run"} -->

`pnpm build` is shorthand; arguments after the script name reach the script.

See: [pnpm run](https://pnpm.io/cli/run)

### Execute local binaries

```bash
pnpm exec prettier --write .
pnpm exec vitest run
```
<!-- {: data-highlight="pnpm exec"} -->

`pnpm exec` resolves binaries from the project's `node_modules/.bin`.

See: [pnpm exec](https://pnpm.io/cli/exec)

### Run without installing

```bash
pnpm dlx create-vue my-app
pnpm dlx cowsay@1.5.0 hi
```
<!-- {: data-highlight="pnpm dlx"} -->

`pnpm dlx` (also called `pnx`) runs a package from a temporary environment.

See: [pnx](https://pnpm.io/cli/pnx)

### Recursive scripts

```bash
pnpm -r run build
pnpm -r run --if-present test
pnpm -r exec pwd
```
<!-- {: data-highlight="-r"} -->

`-r` runs the command in every workspace package; use `--filter` to narrow it.

See: [pnpm recursive](https://pnpm.io/cli/recursive)

## Workspaces

### Declare a workspace

#### pnpm-workspace.yaml

```yaml
packages:
  - 'packages/*'
  - 'apps/*'
```
<!-- {: data-highlight="packages"} -->

`pnpm install` links matching projects and writes one shared lockfile at the root.

See: [Workspace](https://pnpm.io/workspaces)

### Target a package

```bash
pnpm --filter app add lodash
pnpm --filter app run build
pnpm --filter '@scope/*' test
```
<!-- {: data-highlight="--filter"} -->

`-F` is the short form; names may be scoped or globbed.

See: [Filtering](https://pnpm.io/filtering)

### Filter by relationship

```bash
pnpm --filter 'app...' test
pnpm --filter 'app^...' test
pnpm --filter '...lib' test
```
<!-- {: data-highlight="app...; app^...; ...lib"} -->

`...` follows dependencies; leading `...` follows dependents.

See: [Filtering](https://pnpm.io/filtering#matching)

### Exclude a package

```bash
pnpm --filter '!app' run build
```
<!-- {: data-highlight="!app"} -->

A leading `!` removes matching projects from the selection.

See: [Excluding](https://pnpm.io/filtering#excluding)

### Share a version with a catalog

#### pnpm-workspace.yaml

```yaml
catalog:
  typescript: ^5.9.0
```
<!-- {: data-highlight="catalog:"} -->

Packages use `"typescript": "catalog:"`; one edit upgrades every consumer.

See: [Catalogs](https://pnpm.io/catalogs)

### Link workspace packages

#### packages/app/package.json

```json
{
  "dependencies": {
    "lib": "workspace:*"
  }
}
```
<!-- {: data-highlight="workspace:"} -->

`workspace:` refuses to resolve from the registry; publish replaces it with a version.

See: [Workspace protocol](https://pnpm.io/workspaces#workspace-protocol-workspace)

### Changed packages

```bash
pnpm --filter '...[origin/master]' test
pnpm --filter '{packages/**}[main]' run build
```
<!-- {: data-highlight="[origin/master]"} -->

Selects packages changed since a branch; a leading `...` adds their dependents.

See: [Filtering by changed packages](https://pnpm.io/filtering#--filter-since)

## Lockfile

### Frozen installs

```bash
pnpm install --frozen-lockfile
pnpm install --no-frozen-lockfile
```
<!-- {: data-highlight="--frozen-lockfile"} -->

CI enables frozen installs by default; the command fails when `pnpm-lock.yaml` is stale.

See: [pnpm install](https://pnpm.io/cli/install#--frozen-lockfile)

### Resolve and repair the lockfile

```bash
pnpm install --lockfile-only
pnpm install --fix-lockfile
pnpm install --update-checksums
```
<!-- {: data-highlight="--lockfile-only"} -->

`--lockfile-only` resolves without linking; `--fix-lockfile` repairs broken entries; `--update-checksums` refreshes integrity values.

See: [pnpm install](https://pnpm.io/cli/install#--lockfile-only)

## Store and cache

### Package store

```bash
pnpm store path
pnpm store prune
pnpm store status
```
<!-- {: data-highlight="pnpm store"} -->

The store keeps one copy of each unpacked package; `prune` removes unreferenced ones.

See: [pnpm store](https://pnpm.io/cli/store)

### Metadata cache

```bash
pnpm cache path
pnpm cache prune
pnpm cache delete 'lodash*'
```
<!-- {: data-highlight="pnpm cache"} -->

The metadata cache holds registry responses, separate from package contents.

See: [pnpm cache](https://pnpm.io/cli/cache)

## Inspecting

### List dependencies

```bash
pnpm list --depth 0
pnpm list --depth Infinity
pnpm list --long
pnpm why lodash
```
<!-- {: data-highlight="pnpm list; pnpm why"} -->

`--depth 0` lists direct dependencies; `--depth Infinity` shows the full tree; `pnpm why` explains a package.

See: [pnpm list](https://pnpm.io/cli/list), [pnpm why](https://pnpm.io/cli/why)

### Health checks

| Command                     | Use                                |
| --------------------------- | ---------------------------------- |
| `pnpm outdated`             | List outdated dependencies         |
| `pnpm audit`                | Check known vulnerabilities        |
| `pnpm audit --fix`          | Adds overrides for fixed versions  |
| `pnpm audit --fix=update`   | Updates packages to fixed versions |
| `pnpm doctor`               | Diagnose the installation          |

See: [pnpm audit](https://pnpm.io/cli/audit), [pnpm doctor](https://pnpm.io/cli/doctor)

## Also see

- [npm cheatsheet](./npm)
- [Node.js cheatsheet](./nodejs)
