---
title: How to uninstall mise tools
link_title: Uninstall mise tools
subtitle: Remove versions and clean up
logo: { src: /assets/logos/mise.svg, mono: true }
category: Package managers
layout: snippet
parent: /mise
description: 'Run `mise uninstall node@22.0.0` for one version, `mise uninstall --all node` for all, `mise prune` for unused ones, and `mise implode` for mise itself.'
tier: t1
last_verified_with: 'mise 2026.10.17 APIs.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "mise uninstall"
  - "node@22.0.0"
  - "--all"
  - "mise unuse"
  - "mise prune"
  - "--dry-run"
  - "ls --prunable"
  - "mise implode"
  - "--prunable"
  - "node@20"
  - "mise.toml"
  - "mise ls"
  - "-y"
links:
  - title: mise cheatsheet
    url: ./mise
  - title: mise uninstall
    url: https://mise.jdx.dev/cli/uninstall.html
  - title: mise prune
    url: https://mise.jdx.dev/cli/prune.html
  - title: Uninstalling mise
    url: https://mise.jdx.dev/installing-mise.html#uninstalling
---

## Removal
<!-- {: .-snippets} -->

### Remove a version
<!-- {: .-snippet} -->

```bash
mise uninstall node@22.0.0
mise unuse node@20 # edits config
```
<!-- {: data-highlight="mise uninstall"} -->

**Removes installed tools.** `uninstall` leaves `mise.toml` alone; `unuse` drops the matching request and removes the install. See [mise uninstall](https://mise.jdx.dev/cli/uninstall.html).

### Remove all versions
<!-- {: .-snippet} -->

```bash
mise uninstall --all node
mise uninstall --all # every tool
```
<!-- {: data-highlight="--all"} -->

**Deletes every version.** Use `--all` when a version prefix matches several installs; omit the name to remove all installed tools. See [removing tools](https://mise.jdx.dev/dev-tools/#remove-tools).

### Prune and remove mise
<!-- {: .-snippet} -->

```bash
mise ls --prunable    # unused versions
mise prune --dry-run  # preview
mise prune            # delete them
mise implode -n -y    # preview removal
mise implode -y       # remove mise
```
<!-- {: data-highlight="mise prune; mise implode"} -->

**Cleans up stale installs.** `prune` deletes versions no tracked config selects; `implode` removes mise, its tools, cache, and state. Package-manager installs use their manager instead. See [mise prune](https://mise.jdx.dev/cli/prune.html), [uninstalling](https://mise.jdx.dev/installing-mise.html#uninstalling).
