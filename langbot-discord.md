---
title: How to connect LangBot to Discord
link_title: LangBot Discord bot
subtitle: Discord application setup
logo: { set: icon-park-outline, name: robot-one }
category: Agents
layout: snippet
parent: /langbot
description: 'Create a Discord application, enable the Server Members and Message Content intents, then paste its Client ID and token into LangBot.'
last_verified_with: "LangBot 4.12.2, lbctl 0.6.12."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
fragments:
  - "discord-omni"
  - "Client ID"
  - "Message Content"
  - "Server Members"
  - "lbctl bot list"
  - "Reset Token"
  - "Guild Install"
  - "Gateway Intents"
  - "Embed Links"
  - "Attach Files"
  - "View Channels"
  - "Send Messages"
intro: |
  LangBot connects to Discord through a bot application. This sheet covers creating the application, enabling intents, and verifying delivery.
links:
  - title: Discord setup guide
    url: https://langbot.app/docs/en/usage/platforms/discord
  - title: Bots overview
    url: https://langbot.app/docs/en/usage/platforms/readme
---

## Discord bot
<!-- {: .-snippets} -->

### Create the application
<!-- {: .-snippet} -->

```text
discord.com/developers/applications
→ New Application (avoid "Discord" in the name)
→ Bot → Reset Token (shown once, keep it secret)
```
<!-- {: data-highlight="Reset Token"} -->

**Creates the Discord application.** Resetting later invalidates the old token, so update LangBot whenever you reset it. See [Discord setup](https://langbot.app/docs/en/usage/platforms/discord#create-the-application-and-bot).

### Enable privileged intents
<!-- {: .-snippet} -->

```text
Bot → Privileged Gateway Intents
✓ Server Members Intent
✓ Message Content Intent
```
<!-- {: data-highlight="Server Members Intent; Message Content Intent"} -->

**Enables the required intents.** The adapter requests both intents; Presence Intent is not required. Save changes after toggling them. See [Discord setup](https://langbot.app/docs/en/usage/platforms/discord#create-the-application-and-bot).

### Connect it in LangBot
<!-- {: .-snippet} -->

```text
Bots → Create bot → Discord (discord-omni)
Client ID: <Application ID>
Token: <Bot token>
Route: message.received → Chat with a model
```
<!-- {: data-highlight="Client ID"} -->

**Binds a Chat route.** Enter the Application ID as Client ID, not a server or channel ID, then enable the bot and save. See [Discord setup](https://langbot.app/docs/en/usage/platforms/discord#connect-langbot).

### Install it in a server
<!-- {: .-snippet} -->

```text
OAuth2 → URL Generator
Integration type: Guild Install
Scopes: bot
Permissions: View Channels, Send Messages,
  Embed Links, Attach Files,
  Read Message History, Add Reactions
```
<!-- {: data-highlight="Guild Install"} -->

**Authorizes the bot.** Pick Guild Install as the integration type and grant the listed permissions; Administrator is unnecessary. See [Discord setup](https://langbot.app/docs/en/usage/platforms/discord#install-in-a-test-server).

### Verify delivery
<!-- {: .-snippet} -->

```bash
lbctl logs | grep "Discord adapter"
lbctl bot list
```
<!-- {: data-highlight="Discord adapter"} -->

**Confirms the gateway login.** Look for `Discord adapter running as ...`, then send a real message matching the trigger rules in a channel. See [Discord setup](https://langbot.app/docs/en/usage/platforms/discord#verify-delivery).
