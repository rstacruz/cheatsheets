---
title: How to add an upstream Git remote
link_title: Git add upstream
subtitle: Track a fork's original
logo: { src: /assets/logos/git.svg }
category: Git
layout: snippet
parent: /git
description: "Run `git remote add upstream <url>` to register a fork's original repository, then fetch with `git fetch upstream`."
last_verified_at: 2026-12-15
last_verified_with: "git 2.56.1."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: git-remote manual
    url: https://git-scm.com/docs/git-remote
  - title: Git cheatsheet
    url: /git
---

## Adding upstream
<!-- {: .-snippets} -->

### Add the remote
<!-- {: .-snippet} -->

```bash
git remote add upstream <url>
```
<!-- {: data-highlight="git remote add"} -->

**Registers a second remote.** In a fork, `upstream` usually points at the original repository. See [git-remote](https://git-scm.com/docs/git-remote).

### Fetch upstream commits
<!-- {: .-snippet} -->

```bash
git fetch upstream
```
<!-- {: data-highlight="git fetch upstream"} -->

**Downloads its refs.** Fetching updates remote-tracking branches without changing your branch. See [git-fetch](https://git-scm.com/docs/git-fetch).

### Check the URLs
<!-- {: .-snippet} -->

```bash
git remote -v
```
<!-- {: data-highlight="-v"} -->

#### Output

```text
origin	https://ex.co/me.git (fetch)
origin	https://ex.co/me.git (push)
upstream	https://ex.co/up.git (fetch)
upstream	https://ex.co/up.git (push)
```

**Lists remote names and URLs.** Each remote shows a fetch and a push URL. See [git-remote](https://git-scm.com/docs/git-remote).

### Replace a URL
<!-- {: .-snippet} -->

```bash
git remote set-url upstream <new-url>
```
<!-- {: data-highlight="set-url"} -->

**Changes where a remote points.** Existing remote-tracking refs keep their names. See [git-remote](https://git-scm.com/docs/git-remote).
