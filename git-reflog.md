---
title: How to recover a lost Git commit with reflog
link_title: Git recover lost commit
subtitle: Find commits missing from log
logo: { src: /assets/logos/git.svg }
category: Git
layout: snippet
parent: /git
description: "Run `git reflog --oneline` to find commits dropped by a reset, then save one with `git branch recovered HEAD@{2}`."
last_verified_at: 2026-12-15
last_verified_with: "git 2.56.1."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: git-reflog manual
    url: https://git-scm.com/docs/git-reflog
  - title: Git cheatsheet
    url: /git
---

## Recovering commits
<!-- {: .-snippets} -->

### List recent moves
<!-- {: .-snippet} -->

```bash
git reflog --oneline
```
<!-- {: data-highlight="git reflog"} -->

#### Output

```text
87688f9 HEAD@{0}: reset: moving to HEAD~1
2443dc6 HEAD@{1}: commit: Append line
87688f9 HEAD@{2}: commit (initial): Add file
```

**Shows where HEAD has been.** Commits dropped by a reset still appear here. See [git-reflog](https://git-scm.com/docs/git-reflog).

### Inspect an entry
<!-- {: .-snippet} -->

```bash
git show HEAD@{2}
```
<!-- {: data-highlight="HEAD@{2}"} -->

**Reads that snapshot.** `@{n}` counts reflog entries back from the current tip. See [gitrevisions](https://git-scm.com/docs/gitrevisions).

### Save it as a branch
<!-- {: .-snippet} -->

```bash
git branch recovered HEAD@{2}
```
<!-- {: data-highlight="git branch recovered"} -->

**Keeps the commit reachable.** A branch stays after the reflog entry expires. See [git-reflog](https://git-scm.com/docs/git-reflog).

### Move the branch back
<!-- {: .-snippet} -->

```bash
git reset --hard HEAD@{2}
```
<!-- {: data-highlight="--hard"} -->

**Restores that tip.** It discards current edits, so save or branch them first. See [git-reset](https://git-scm.com/docs/git-reset).
