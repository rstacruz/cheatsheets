---
title: How to connect LangBot to Telegram
link_title: LangBot Telegram bot
subtitle: BotFather token setup
logo: { set: icon-park-outline, name: robot-one }
category: Agents
layout: snippet
parent: /langbot
description: 'Create a bot with `BotFather`, paste its token into a `telegram-omni` bot in LangBot, then bind `message.received` to a Chat.'
last_verified_with: "LangBot 4.12.2, lbctl 0.6.12."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
fragments:
  - "BotFather"
  - "/newbot"
  - "telegram-omni"
  - "message.received"
  - "lbctl bot list"
  - "/setprivacy"
  - "Privacy Mode"
  - "long polling"
  - "api.telegram.org"
  - "Bot token"
  - "test message"
  - "streaming"
intro: |
  LangBot reaches Telegram by long polling with a BotFather token. This sheet covers creating the bot, binding a Chat, and testing replies.
links:
  - title: Telegram setup guide
    url: https://langbot.app/docs/en/usage/platforms/telegram
  - title: Bots overview
    url: https://langbot.app/docs/en/usage/platforms/readme
---

## Telegram bot
<!-- {: .-snippets} -->

### Create the bot
<!-- {: .-snippet} -->

```text
Telegram → @BotFather → /newbot
Name: <display name>
Username: <name ending in bot>
Token: <returned by BotFather, keep it secret>
```
<!-- {: data-highlight="/newbot"} -->

**Creates the bot with BotFather.** The token is the only credential LangBot needs; never post it in groups or screenshots. See [Telegram setup](https://langbot.app/docs/en/usage/platforms/telegram#create-a-bot).

### Add it in LangBot
<!-- {: .-snippet} -->

```text
Bots → Create bot → Telegram (telegram-omni)
Token: <BotFather token>
Route: message.received → Chat or Agent
```
<!-- {: data-highlight="telegram-omni"} -->

**Creates the Telegram bot.** Use the new `telegram-omni` adapter, not the deprecated legacy one, then enable Markdown or streaming as needed. See [Telegram setup](https://langbot.app/docs/en/usage/platforms/telegram#configure-and-enable).

### Verify the bot
<!-- {: .-snippet} -->

```bash
lbctl bot list
lbctl logs -f
```
<!-- {: data-highlight="lbctl bot list"} -->

**Verifies the bot is live.** Click **Start** in the bot's DM first; in groups, the bot must satisfy trigger rules such as a mention. See [Telegram setup](https://langbot.app/docs/en/usage/platforms/telegram#private-chats-and-groups).

### Fix group silence
<!-- {: .-snippet} -->

```text
@BotFather → /setprivacy → choose the bot
Group messages: disable Privacy Mode to read
  ordinary (non-directed) group traffic
Re-add the bot after changing Privacy Mode
```
<!-- {: data-highlight="Privacy Mode"} -->

**Adjusts group visibility.** Directed commands and replies arrive regardless; ordinary group messages need Privacy Mode off or admin status. See [Telegram setup](https://langbot.app/docs/en/usage/platforms/telegram#private-chats-and-groups).
