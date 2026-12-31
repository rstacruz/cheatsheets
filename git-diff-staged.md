---
title: How to see staged Git changes
link_title: Git review staged changes
subtitle: Review the index first
logo: { src: /assets/logos/git.svg }
category: Git
layout: snippet
parent: /git
description: "Run `git diff --staged` to review staged changes against HEAD; `git diff --cached` is an exact synonym."
last_verified_at: 2026-12-15
last_verified_with: "git 2.56.1."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: git-diff manual
    url: https://git-scm.com/docs/git-diff
  - title: Git cheatsheet
    url: /git
---

## Reviewing the index
<!-- {: .-snippets} -->

### Show staged changes
<!-- {: .-snippet} -->

```bash
git diff --staged
```
<!-- {: data-highlight="--staged"} -->

**Diffs index against HEAD.** `--cached` is an exact synonym. See [git-diff](https://git-scm.com/docs/git-diff).

### List staged file names
<!-- {: .-snippet} -->

```bash
git diff --staged --name-only
```
<!-- {: data-highlight="--name-only"} -->

#### Output

```text
f.txt
```

**Prints only the paths.** Swap `--name-only` for `--stat` to get per-file counts. See [git-diff](https://git-scm.com/docs/git-diff).

### Include unstaged edits
<!-- {: .-snippet} -->

```bash
git diff HEAD
```
<!-- {: data-highlight="git diff HEAD"} -->

**Compares everything to HEAD.** Staged and unstaged changes appear in one patch. See [git-diff](https://git-scm.com/docs/git-diff).

### Show unstaged only
<!-- {: .-snippet} -->

```bash
git diff
```
<!-- {: data-highlight="git diff"} -->

**Diffs the working tree.** It compares your files with the index; these are changes you could still stage. See [git-diff](https://git-scm.com/docs/git-diff).
