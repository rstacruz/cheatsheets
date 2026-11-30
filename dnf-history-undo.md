---
title: How to undo a DNF transaction
link_title: DNF undo transaction
subtitle: Reverse a transaction
category: Package managers
layout: snippet
parent: /dnf
description: "Run `dnf history undo 12` to reverse a past transaction by removing, restoring, or downgrading packages."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "DNF 4.14.0, DNF5 5.2.17.0."
links:
  - title: DNF history command
    url: https://dnf.readthedocs.io/en/latest/command_ref.html#history-command-label
  - title: DNF5 history command
    url: https://dnf5.readthedocs.io/en/latest/commands/history.8.html
---

## Undoing transactions
<!-- {: .-snippets} -->

### Undo a transaction
<!-- {: .-snippet} -->

```sh
dnf history undo 12
```
<!-- {: data-highlight="dnf history undo"} -->

**Reverses one transaction.** DNF removes packages it installed, restores removed packages, and downgrades upgrades when older versions remain available. See [history](https://dnf.readthedocs.io/en/latest/command_ref.html#history-command-label).

### Find the transaction ID
<!-- {: .-snippet} -->

```sh
dnf history list
```
<!-- {: data-highlight="dnf history list"} -->

**Lists past transactions.** DNF5 requires `dnf history list`; bare `dnf history` no longer works. See [history](https://dnf.readthedocs.io/en/latest/command_ref.html#history-command-label).

### Inspect before undoing
<!-- {: .-snippet} -->

```sh
dnf history info 12
```
<!-- {: data-highlight="dnf history info"} -->

**Shows what a transaction did.** Check the package list before reverting, then use the same ID with `undo`. See [history](https://dnf.readthedocs.io/en/latest/command_ref.html#history-command-label).
