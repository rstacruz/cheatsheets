---
title: How to list and switch DNF modules
link_title: DNF list modules
subtitle: Inspect available streams
category: Package managers
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "DNF 4.14.0."
links:
  - title: DNF module command
    url: https://dnf.readthedocs.io/en/latest/command_ref.html#module-command-label
  - title: DNF modularity
    url: https://dnf.readthedocs.io/en/latest/modularity.html
---

## Working with modules
<!-- {: .-snippets} -->

### List module streams
<!-- {: .-snippet} -->

```sh
dnf module list nodejs
```
<!-- {: data-highlight="dnf module list"} -->

**Shows streams for a package.** `[d]` marks the default stream; RHEL 8 and 9 ship metadata, some Fedora releases ship none. See [module](https://dnf.readthedocs.io/en/latest/command_ref.html#module-command-label).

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
