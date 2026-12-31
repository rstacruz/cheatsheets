---
title: How to clone a specific Git branch
link_title: Git clone branch
subtitle: Check out one branch
logo: { src: /assets/logos/git.svg }
category: Git
layout: snippet
parent: /git
description: "Run `git clone -b <name> --single-branch <url>` to check out one branch without cloning the rest."
last_verified_at: 2026-12-15
last_verified_with: "git 2.56.1."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: git-clone manual
    url: https://git-scm.com/docs/git-clone
  - title: Git cheatsheet
    url: /git
---

## Cloning a branch
<!-- {: .-snippets} -->

### Clone one branch
<!-- {: .-snippet} -->

```bash
git clone -b <name> --single-branch <url>
```
<!-- {: data-highlight="-b <name>"} -->

**Checks out that branch.** `--single-branch` skips the other branches' histories. See [git-clone](https://git-scm.com/docs/git-clone).

### Name the directory
<!-- {: .-snippet} -->

```bash
git clone -b <name> --single-branch <url> \
  <dir>
```
<!-- {: data-highlight="<dir>"} -->

**Chooses the checkout folder.** Without it, Git names the folder after the repository. See [git-clone](https://git-scm.com/docs/git-clone).

### Keep the history shallow
<!-- {: .-snippet} -->

```bash
git clone -b <name> --depth 1 \
  --single-branch <url>
```
<!-- {: data-highlight="--depth 1"} -->

**Fetches one commit.** For a local path, use a `file://` URL so the depth applies. See [git-clone](https://git-scm.com/docs/git-clone).

