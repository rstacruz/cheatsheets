---
title: How to define a pnpm workspace
link_title: Define a pnpm workspace
subtitle: Packages and catalogs
description: 'Add a `packages` list to `pnpm-workspace.yaml` to link local projects; pnpm writes one shared lockfile at the workspace root.'
layout: snippet
parent: /pnpm
category: Package managers
logo: { src: /assets/logos/pnpm.svg }
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "pnpm 12.23.0."
links:
  - title: Workspace
    url: https://pnpm.io/workspaces
  - title: pnpm cheatsheet
    url: /pnpm
---

## Define a workspace
<!-- {: .-snippets} -->

### List the projects
<!-- {: .-snippet} -->

#### pnpm-workspace.yaml

```yaml
packages:
  - 'packages/*'
  - 'apps/*'
```
<!-- {: data-highlight="packages"} -->

**Selects workspace projects.** Glob patterns name the folders pnpm should link. See [Workspace](https://pnpm.io/workspaces#declaring-a-workspace).

### Define a catalog
<!-- {: .-snippet} -->

#### pnpm-workspace.yaml

```yaml
catalog:
  typescript: ^5.9.0
  vitest: ^4.0.0
```
<!-- {: data-highlight="catalog:"} -->

**Shares version ranges.** One catalog entry upgrades every package that uses it. See [Catalogs](https://pnpm.io/catalogs).

### Use a catalog entry
<!-- {: .-snippet} -->

#### package.json

```json
{
  "devDependencies": {
    "typescript": "catalog:"
  }
}
```
<!-- {: data-highlight='"typescript": "catalog:"'} -->

**References the default catalog.** `catalog:` expands to the range defined in the workspace file. See [Catalog protocol](https://pnpm.io/catalogs#the-catalog-protocol-catalog).
