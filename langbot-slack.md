---
title: How to connect LangBot to Slack
link_title: LangBot Slack bot
subtitle: Socket Mode app setup
logo: { set: icon-park-outline, name: robot-one }
category: Agents
layout: snippet
parent: /langbot
description: 'Use Quick Slack setup in Socket Mode: authorize the app, add an App-Level Token with `connections:write`, then route messages to a Chat.'
last_verified_with: "LangBot 4.12.2, lbctl 0.6.12."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
fragments:
  - "Socket Mode"
  - "xapp-"
  - "message.received"
  - "App-Level Token"
  - "xoxb-"
  - "Bot Token"
  - "webhook"
  - "OAuth2"
  - "Quick setup"
  - "Messages tab"
  - "app_mention"
  - "chat:write"
intro: |
  LangBot connects to Slack in Socket Mode or by webhook. This sheet covers the recommended Socket Mode quick setup, which needs no public URL.
links:
  - title: Slack setup guide
    url: https://langbot.app/docs/en/usage/platforms/slack
  - title: Bots overview
    url: https://langbot.app/docs/en/usage/platforms/readme
---

## Slack bot
<!-- {: .-snippets} -->

### Choose Socket Mode
<!-- {: .-snippet} -->

```text
Bots → Create bot → Slack
Connection: Socket Mode (recommended)
Quick Slack setup → Start
```
<!-- {: data-highlight="Socket Mode"} -->

**Picks the outbound connection.** Socket Mode lets LangBot connect to Slack, so local and private-network deployments need no public webhook. See [Slack setup](https://langbot.app/docs/en/usage/platforms/slack#quick-setup-recommended).

### Authorize the app
<!-- {: .-snippet} -->

```text
api.slack.com/apps → App Configuration Tokens
Access + Refresh Token → paste into assistant
Create and configure → Authorize in Slack → Allow
```
<!-- {: data-highlight="Authorize in Slack"} -->

**Creates the Slack app.** Configuration tokens only set up the app through the setup panel in the LangBot web UI; they are not runtime tokens. See [Slack setup](https://langbot.app/docs/en/usage/platforms/slack#2-get-app-configuration-tokens).

### Add the App-Level Token
<!-- {: .-snippet} -->

```text
Open app settings → Basic Information
→ App-Level Tokens → Generate Token and Scopes
Scope: connections:write
Token: xapp-... → paste into the assistant
```
<!-- {: data-highlight="connections:write"} -->

**Grants the Socket Mode connection.** The token must belong to the same app, with the `connections:write` scope; leave token rotation disabled. See [Slack setup](https://langbot.app/docs/en/usage/platforms/slack#5-socket-mode-add-an-app-level-token).

### Route and test
<!-- {: .-snippet} -->

```text
Fill adapter configuration
Event routing: message.received → Chat or Agent
Save and enable → DM the app's Messages tab
```
<!-- {: data-highlight="message.received; Messages tab"} -->

**Starts answering in Slack.** A reply in the Messages tab confirms the route; in channels, invite the bot and mention it. See [Slack setup](https://langbot.app/docs/en/usage/platforms/slack#6-fill-configuration-set-routing-and-enable-the-bot).
