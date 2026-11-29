---
title: How to add an MCP tool to an Orca bot
link_title: Orca bot MCP tools
subtitle: One bot's own MCP server
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
links:
  - title: Other apps and tools
    url: https://orca.dev/docs/bots/connectors#other-apps-and-tools
---

## Tools
<!-- {: .-snippets} -->

### Add and sign in
<!-- {: .-snippet} -->

```bash
orca bot tools add \
  "npx -y @notionhq/notion-mcp-server" \
  --name notion --bot scout
orca bot tools connect notion --bot scout
```
<!-- {: data-highlight="tools add; tools connect"} -->

**Adds a per-bot MCP server.** `connect` opens the browser for a server that signs in; other apps use a Composio key instead. See [Other apps and tools](https://orca.dev/docs/bots/connectors#other-apps-and-tools).

### List and remove
<!-- {: .-snippet} -->

```bash
orca bot tools --bot scout
orca bot tools rm notion --bot scout
```
<!-- {: data-highlight="tools rm"} -->

**Lists and removes tools.** A server that needs a sign-in says so; `rm` removes only that bot's own copy. See [Other apps and tools](https://orca.dev/docs/bots/connectors#other-apps-and-tools).
