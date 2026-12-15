---
title: How to revert a merge commit in Git
link_title: Git revert merge
subtitle: Undo a merge safely
logo: { src: /assets/logos/git.svg }
category: Git
layout: snippet
parent: /git
description: "Run `git revert -m 1 <merge-sha>` to undo a merge by keeping the first parent as the mainline."
last_verified_at: 2026-12-15
last_verified_with: "git 2.56.1."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: git-revert manual
    url: https://git-scm.com/docs/git-revert
  - title: Git cheatsheet
    url: /git
---

## Reverting a merge
<!-- {: .-snippets} -->

### Revert the merge
<!-- {: .-snippet} -->

```bash
git revert -m 1 <merge-sha>
```
<!-- {: data-highlight="-m 1"} -->

**Adds an inverse commit.** `-m 1` keeps the first parent as the mainline, so the merged branch's changes are undone. See [git-revert](https://git-scm.com/docs/git-revert).

### Find the merge commit
<!-- {: .-snippet} -->

```bash
git log --merges --oneline -5
```
<!-- {: data-highlight="--merges"} -->

#### Output

```text
a379a30 Merge feature
```

**Lists recent merges.** The newest merge is usually the pull request you want to back out. See [git-log](https://git-scm.com/docs/git-log).

### Check the mainline parent
<!-- {: .-snippet} -->

```bash
git show --no-patch --format='%h %p' <merge-sha>
```
<!-- {: data-highlight="%p"} -->

**Shows both parents.** The first parent is usually the branch you merged into; if it is second instead, use `-m 2`. See [git-show](https://git-scm.com/docs/git-show).

### Stage without committing
<!-- {: .-snippet} -->

```bash
git revert -n -m 1 <merge-sha>
```
<!-- {: data-highlight="-n"} -->

**Leaves the revert staged.** `-n` skips the commit so you can edit the result or combine several reverts. See [git-revert](https://git-scm.com/docs/git-revert).
