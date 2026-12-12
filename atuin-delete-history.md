---
title: How to delete commands from Atuin history
link_title: Delete Atuin history
subtitle: Remove entries or wipe all
layout: snippet
parent: /atuin
category: Shell
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Atuin 18.28.0."
description: 'Run `atuin search --delete <query>` to remove matching entries, or `atuin search --delete-it-all` to wipe the whole database.'
links:
  - title: Deleting history
    url: https://docs.atuin.sh/latest/guide/delete-history/
---

## Deleting history
<!-- {: .-snippets} -->

### Delete by query
<!-- {: .-snippet} -->

```bash
atuin search --delete secret-cmd
```
<!-- {: data-highlight="--delete"} -->

**Removes every match.** The query matches like a search, so preview it as a plain search first, then narrow it (`--cwd`, `--exit`) before deleting. See [Deleting history](https://docs.atuin.sh/latest/guide/delete-history/).

### Prune filtered entries
<!-- {: .-snippet} -->

```bash
atuin history prune --dry-run
atuin history prune
```
<!-- {: data-highlight="history prune"} -->

**Deletes what filters exclude.** Preview with `--dry-run`, then prune for real; use it after adding rules to `history_filter`. See [history prune](https://docs.atuin.sh/latest/reference/prune/).

### Delete everything
<!-- {: .-snippet} -->

```bash
atuin search --delete-it-all
```
<!-- {: data-highlight="--delete-it-all"} -->

**Wipes the whole database.** Deletions sync to your other machines; to start completely fresh, delete the sync account and re-register. See [Deleting history](https://docs.atuin.sh/latest/guide/delete-history/).
