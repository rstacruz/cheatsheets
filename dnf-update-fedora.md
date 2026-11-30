---
title: How to update Fedora with DNF
link_title: DNF update Fedora
subtitle: Upgrade installed packages
category: Package managers
layout: snippet
parent: /dnf
description: "Run `dnf upgrade` to upgrade every installed package to the newest version that resolves cleanly."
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
dnf upgrade
```
<!-- {: data-highlight="dnf upgrade"} -->

**Upgrades every package.** DNF selects the newest version that resolves cleanly. See [upgrade](https://dnf.readthedocs.io/en/latest/command_ref.html#upgrade-command-label).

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
dnf upgrade --security
```
<!-- {: data-highlight="--security"} -->

**Limits updates to advisories.** DNF5 also accepts `--security`; use `dnf advisory list --security` to query them. See [upgrade](https://dnf5.readthedocs.io/en/latest/commands/upgrade.8.html).
