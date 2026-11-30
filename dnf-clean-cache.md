---
title: How to clear the DNF cache
link_title: DNF clean cache
subtitle: Reset cached metadata
category: Package managers
layout: snippet
parent: /dnf
description: "Run `dnf clean all` to remove cached packages and metadata so the next command downloads fresh data."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "DNF 4.14.0, DNF5 5.2.17.0."
links:
  - title: DNF clean command
    url: https://dnf.readthedocs.io/en/latest/command_ref.html#clean-command-label
  - title: DNF5 makecache command
    url: https://dnf5.readthedocs.io/en/latest/commands/makecache.8.html
---

## Clearing cached data
<!-- {: .-snippets} -->

### Clear all cached data
<!-- {: .-snippet} -->

```sh
dnf clean all
```
<!-- {: data-highlight="dnf clean all"} -->

**Removes packages and metadata.** DNF downloads metadata again on the next command. See [clean](https://dnf.readthedocs.io/en/latest/command_ref.html#clean-command-label).

### Clear metadata only
<!-- {: .-snippet} -->

```sh
dnf clean metadata
```
<!-- {: data-highlight="dnf clean metadata"} -->

**Keeps downloaded RPMs.** Use this when repository metadata is stale but packages are still valid. See [clean](https://dnf.readthedocs.io/en/latest/command_ref.html#clean-command-label).

### Rebuild the cache
<!-- {: .-snippet} -->

```sh
dnf makecache --refresh
```
<!-- {: data-highlight="--refresh"} -->

**Forces a metadata refresh.** DNF5 skips downloads when local metadata is still current. See [makecache](https://dnf5.readthedocs.io/en/latest/commands/makecache.8.html).
