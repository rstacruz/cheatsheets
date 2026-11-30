---
title: How to share node_modules with Orca worktrees
link_title: Share worktree dependencies
subtitle: node_modules and .env
description: List `node_modules` and other gitignored paths under `sharedDirectories` in `orca.yaml` so new worktrees reuse them.
logo: { src: /assets/logos/orca.svg, mono: true }
category: Agent IDEs
layout: snippet
parent: /orca
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Shared directories and gitignored files
    url: https://orca.dev/docs/model/worktrees#shared-directories--gitignored-files
  - title: Orca cheatsheet
    url: /orca
---

## Share files with new worktrees
<!-- {: .-snippets} -->

### Share a directory
<!-- {: .-snippet} -->

#### orca.yaml

```yaml
worktree:
  sharedDirectories:
    - node_modules
    - .cache
```
<!-- {: data-highlight="sharedDirectories"} -->

**Links gitignored directories.** Entries must exist in the primary checkout and be gitignored; tracked or missing paths are skipped. See [shared directories](https://orca.dev/docs/model/worktrees#shared-directories--gitignored-files).

### Copy an env file
<!-- {: .-snippet} -->

#### .worktreeinclude

```text
.env
.env.local
.vscode/settings.json
```
<!-- {: data-highlight=".env"} -->

**Copies gitignored files.** Each worktree owns its copy, unlike a shared directory. Only literal paths work; globs and negation are skipped. See [gitignored files](https://orca.dev/docs/model/worktrees#shared-directories--gitignored-files).

### Check the ignore rule
<!-- {: .-snippet} -->

```sh
git check-ignore node_modules .env
```
<!-- {: data-highlight="git check-ignore"} -->

**Confirms a path is ignored.** Both sharing mechanisms only act on gitignored paths, so a tracked path is skipped by Orca. See [shared directories](https://orca.dev/docs/model/worktrees#shared-directories--gitignored-files).
