---
title: How to unstage a file in Git
link_title: Git unstage file
subtitle: Keep edits, clear index
logo: { src: /assets/logos/git.svg }
category: Git
layout: snippet
parent: /git
description: "Run `git reset HEAD -- file.txt` to unstage one file while keeping its edits in the working tree."
last_verified_at: 2026-12-15
last_verified_with: "git 2.56.1."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: git-reset manual
    url: https://git-scm.com/docs/git-reset
  - title: Git cheatsheet
    url: /git
---

## Unstaging files
<!-- {: .-snippets} -->

### Unstage one file
<!-- {: .-snippet} -->

```bash
git reset HEAD -- file.txt
```
<!-- {: data-highlight="git reset HEAD"} -->

**Clears one index entry.** The edit stays in the working tree and shows up as unstaged. See [git-reset](https://git-scm.com/docs/git-reset).

### Unstage every file
<!-- {: .-snippet} -->

```bash
git reset
```
<!-- {: data-highlight="git reset"} -->

**Unstages everything.** With no arguments, `reset` matches the index to `HEAD` from any directory; file contents stay unchanged. See [git-reset](https://git-scm.com/docs/git-reset).

### Unstage selected hunks
<!-- {: .-snippet} -->

```bash
git reset -p -- file.txt
```
<!-- {: data-highlight="-p"} -->

**Unstages interactively.** Answer the prompts to unstage only part of a file. See [git-reset](https://git-scm.com/docs/git-reset).

### Use git restore
<!-- {: .-snippet} -->

```bash
git restore --staged file.txt
```
<!-- {: data-highlight="git restore"} -->

**Unstages the path.** `restore --staged` is the focused form of a path-limited reset. See [git-restore](https://git-scm.com/docs/git-restore).
