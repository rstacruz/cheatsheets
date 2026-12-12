---
title: How to sync Atuin history between machines
link_title: Sync Atuin history
subtitle: Encrypted backup across machines
layout: snippet
parent: /atuin
category: Shell
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Atuin 18.28.0."
description: 'Run `atuin register` on one machine, save `atuin key` output, then `atuin login` elsewhere; `atuin sync` pushes and pulls.'
links:
  - title: Setting up sync
    url: https://docs.atuin.sh/latest/guide/sync/
---

## Syncing history
<!-- {: .-snippets} -->

### Register and save the key
<!-- {: .-snippet} -->

```bash
atuin register -u you \
  -e you@example.com
atuin key
```

**Prints your encryption key.** Save it somewhere safe: every other machine needs it to log in, and it cannot be recovered if lost. See [Setting up sync](https://docs.atuin.sh/latest/guide/sync/).

### Log in elsewhere
<!-- {: .-snippet} -->

```bash
atuin login -u you
```

**Prompts for key and password.** Pass `-k <key>` inline instead; history is end-to-end encrypted, so the server never sees it. Already have an account? Skip `register`. See [sync reference](https://docs.atuin.sh/latest/reference/sync/).

### Sync on demand
<!-- {: .-snippet} -->

```bash
atuin sync
atuin sync --force
```

**Pushes and pulls.** Auto-sync runs after commands, throttled by `sync_frequency`; `--force` re-downloads everything. See [sync reference](https://docs.atuin.sh/latest/reference/sync/).
