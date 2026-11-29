---
title: How to list Orca bots and chats
link_title: List Orca bots
subtitle: Find a bot's chats
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
links:
  - title: Bot command specs
    url: https://github.com/stablyai/orca/blob/main/src/cli/specs/bot.ts
---

## Discovery
<!-- {: .-snippets} -->

### Bots and chats
<!-- {: .-snippet} -->

```bash
orca bot list
orca bot chats --bot scout
```
<!-- {: data-highlight="bot list; bot chats"} -->

**Lists bots, then their chats.** `bot list` shows each purpose from `SOUL.md` and the address that reaches it; `chats --all` includes closed Home Chats. See [bot command specs](https://github.com/stablyai/orca/blob/main/src/cli/specs/bot.ts).

### Start fresh
<!-- {: .-snippet} -->

```bash
orca bot new-chat --bot scout
```
<!-- {: data-highlight="new-chat"} -->

**Starts a fresh Home Chat.** The old chat stays in history; the new one rereads `SOUL.md` and `MEMORY.md`. See [bot command specs](https://github.com/stablyai/orca/blob/main/src/cli/specs/bot.ts).
