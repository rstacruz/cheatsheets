---
title: How to clone a specific Git branch
link_title: Git clone branch
subtitle: Check out one branch
logo: { src: /assets/logos/git.svg }
category: Git
layout: snippet
last_verified_with: "git 2.56.0."
created_at: 2026-11-29
updated: 2026-11-29
tier: t3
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

### Fetch another branch later
<!-- {: .-snippet} -->

#### Track it

```bash
git remote set-branches --add origin <other>
```
<!-- {: data-highlight="set-branches --add"} -->

#### Fetch it

```bash
git fetch origin <other>
```
<!-- {: data-highlight="git fetch origin"} -->

**Adds the remote-tracking ref.** Run `git switch <other>` to create a local branch. See [git-remote](https://git-scm.com/docs/git-remote).
