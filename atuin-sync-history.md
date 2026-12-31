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
description: 'Run `atuin setup --sync cloud` to register, save the `atuin key` output, then `atuin login` on other machines; `atuin sync` pushes and pulls.'
links:
  - title: Setting up sync
    url: https://docs.atuin.sh/latest/guide/sync/
---

## Syncing history
<!-- {: .-snippets} -->

### Register and save the key
<!-- {: .-snippet} -->

```bash
atuin setup --sync cloud
atuin key
```
<!-- {: data-highlight="setup --sync; atuin key"} -->

**Registers and prints your key.** Save it somewhere safe — other machines need it to log in, and it cannot be recovered. Self-hosting? Set `sync_address` via `atuin setup --only --sync https://your.server` first, then register. See [Setting up sync](https://docs.atuin.sh/latest/guide/sync/).

### Log in elsewhere
<!-- {: .-snippet} -->

```bash
atuin login -u you
```
<!-- {: data-highlight="atuin login"} -->

**Prompts for key and password.** Answer at the prompt; `-k <key>` would put the key in your shell history, so save it for scripts. Already have an account? Skip registering. See [sync reference](https://docs.atuin.sh/latest/reference/sync/).

### Sync on demand
<!-- {: .-snippet} -->

```bash
atuin sync
atuin sync --force
```
<!-- {: data-highlight="atuin sync"} -->

**Pushes and pulls.** Auto-sync runs after commands, throttled by `sync_frequency`; `--force` re-downloads everything. See [sync reference](https://docs.atuin.sh/latest/reference/sync/).
