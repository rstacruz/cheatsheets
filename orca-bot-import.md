---
title: How to import a bot into Orca
link_title: Import an Orca bot
subtitle: Bring over persona and memory
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
links:
  - title: Import a bot
    url: https://orca.dev/docs/bots/import
---

## Import
<!-- {: .-snippets} -->

### Find bots
<!-- {: .-snippet} -->

```bash
orca bot import sources
```
<!-- {: data-highlight="import sources"} -->

**Finds bots to import.** Scans OpenClaw, Hermes and OpenBot folders on this computer; then pick one under **New bot → Import from another app…**. See [Import a bot](https://orca.dev/docs/bots/import).

### Read a folder
<!-- {: .-snippet} -->

```bash
orca bot import read ~/oldbot
```
<!-- {: data-highlight="import read"} -->

**Reads a folder safely.** Lists files and refuses key, login and chat-history files; secret-looking lines are replaced. See [Import a bot](https://orca.dev/docs/bots/import).
