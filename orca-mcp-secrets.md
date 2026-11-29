---
title: How to add an MCP server to an Orca bot
link_title: Add an MCP server
subtitle: Give a bot its tools
logo: { set: icon-park-outline, name: key }
category: Agents
layout: snippet
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Bot security
    url: https://orca.dev/docs/bots/security#secrets
  - title: Bot connectors
    url: https://orca.dev/docs/bots/connectors#other-apps-and-tools
---

## MCP
<!-- {: .-snippets} -->

### Add a web server
<!-- {: .-snippet} -->

```bash
orca bot tools add \
  https://mcp.example.com/sse \
  --name docs --bot Scout
```
<!-- {: data-highlight="orca bot tools add"} -->

**Stores headers encrypted.** Orca adds saved headers and sign-ins to each call; the bot never holds them. See [Bot security](https://orca.dev/docs/bots/security#secrets).

### Add a command server
<!-- {: .-snippet} -->

```bash
orca bot tools add \
  "npx -y @notionhq/notion-mcp-server" \
  --name notion --bot Scout
```
<!-- {: data-highlight="@notionhq/notion-mcp-server"} -->

**Keeps keys in settings.** A command server's environment is saved in its bot settings, readable only by your user. See [Bot security](https://orca.dev/docs/bots/security#secrets).

### Remove a server
<!-- {: .-snippet} -->

```bash
orca bot tools rm notion --bot Scout
```
<!-- {: data-highlight="orca bot tools rm"} -->

**Removes it from this bot.** `orca bot tools` lists the servers that remain. See [Bot security](https://orca.dev/docs/bots/security#secrets).
