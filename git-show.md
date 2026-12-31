---
title: How to show a Git commit
link_title: Git show commit
subtitle: Inspect a commit and diff
logo: { src: /assets/logos/git.svg }
category: Git
layout: snippet
parent: /git
description: "Run `git show HEAD` to print the latest commit and its patch; with no argument, `show` reads `HEAD`."
last_verified_at: 2026-12-15
last_verified_with: "git 2.56.1."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: git-show manual
    url: https://git-scm.com/docs/git-show
  - title: Git cheatsheet
    url: /git
---

## Showing commits
<!-- {: .-snippets} -->

### Show the latest commit
<!-- {: .-snippet} -->

```bash
git show HEAD
```
<!-- {: data-highlight="git show"} -->

**Prints the commit and patch.** With no argument, `show` reads `HEAD`. See [git-show](https://git-scm.com/docs/git-show).

### Summarize a commit
<!-- {: .-snippet} -->

```bash
git show --stat <sha>
```
<!-- {: data-highlight="--stat"} -->

**Shows a diffstat.** Use it to see which files changed without the full patch. See [git-show](https://git-scm.com/docs/git-show).

### List changed files
<!-- {: .-snippet} -->

```bash
git show --name-only --oneline <sha>
```
<!-- {: data-highlight="--name-only"} -->

#### Output

```text
a971017 Append line
f.txt
```

**Prints just the file names.** `--oneline` keeps the commit subject on one line. See [git-show](https://git-scm.com/docs/git-show).

### Read a file at a commit
<!-- {: .-snippet} -->

```bash
git show <sha>:file.txt
```
<!-- {: data-highlight="<sha>:file.txt"} -->

**Reads a past version.** The path is relative to the repository root. See [gitrevisions](https://git-scm.com/docs/gitrevisions).
