---
title: How to update Fedora with DNF
link_title: DNF update Fedora
subtitle: Upgrade installed packages
category: Package managers
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "DNF 4.14.0, DNF5 5.2.17.0."
links:
  - title: Fedora DNF guide
    url: https://docs.fedoraproject.org/en-US/quick-docs/dnf/
  - title: DNF command reference
    url: https://dnf.readthedocs.io/en/latest/command_ref.html
---

## Updating Fedora
<!-- {: .-snippets} -->

### Update the system
<!-- {: .-snippet} -->

```sh
dnf update
```
<!-- {: data-highlight="dnf update"} -->

**Upgrades every package.** `update` is an alias for `upgrade` in both DNF 4 and DNF5. See [upgrade](https://dnf.readthedocs.io/en/latest/command_ref.html#upgrade-command-label).

### Preview available upgrades
<!-- {: .-snippet} -->

```sh
dnf check-update
```
<!-- {: data-highlight="dnf check-update"} -->

**Lists upgrades first.** DNF5 names this command `check-upgrade` and keeps `check-update` as an alias. See [check-update](https://dnf.readthedocs.io/en/latest/command_ref.html#check-update-command-label).

### Apply security fixes only
<!-- {: .-snippet} -->

```sh
dnf update --security
```
<!-- {: data-highlight="--security"} -->

**Limits updates to advisories.** DNF5 uses `dnf advisory list security` and `--advisory-severities` instead. See [updateinfo](https://dnf.readthedocs.io/en/latest/command_ref.html#updateinfo-command-label).
