---
title: How to list DNF 4 module streams
link_title: DNF 4 module list
subtitle: RHEL module streams
category: Package managers
layout: snippet
parent: /dnf
description: "Run `dnf module list nodejs` in DNF 4 to show available streams and mark the default with `[d]`."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "DNF 4.14.0."
links:
  - title: DNF module command
    url: https://dnf.readthedocs.io/en/latest/command_ref.html#module-command-label
  - title: DNF modularity
    url: https://dnf.readthedocs.io/en/latest/modularity.html
  - title: DNF5 migration guide
    url: https://dnf5.readthedocs.io/en/latest/migrating_to_dnf5.7.html
---

## Working with DNF 4 modules
<!-- {: .-snippets} -->

### List DNF 4 module streams
<!-- {: .-snippet} -->

```sh
dnf module list nodejs
```
<!-- {: data-highlight="dnf module list"} -->

**Shows streams for a package.** `[d]` marks the default stream; DNF5 discontinued modularity, so use this with DNF 4 on RHEL 8/9. See [DNF5 migration](https://dnf5.readthedocs.io/en/latest/migrating_to_dnf5.7.html).

### Inspect one stream
<!-- {: .-snippet} -->

```sh
dnf module info nodejs:20
```
<!-- {: data-highlight="dnf module info"} -->

**Describes a stream.** The output lists profiles and packages available from that stream. See [module](https://dnf.readthedocs.io/en/latest/command_ref.html#module-command-label).

### Switch streams
<!-- {: .-snippet} -->

```sh
dnf module switch-to nodejs:22
```
<!-- {: data-highlight="dnf module switch-to"} -->

**Switches an enabled stream.** `switch-to` handles the change directly; use `reset` to clear a stream before `enable`. See [module](https://dnf.readthedocs.io/en/latest/command_ref.html#module-command-label).
