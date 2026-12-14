---
title: How to add World Monitor as an MCP server
link_title: Add World Monitor MCP server
subtitle: Connect Claude, Codex, or Cursor
description: 'Add `https://worldmonitor.app/mcp` to Claude Code, Codex, or Cursor, then sign in with OAuth; no API key to paste.'
logo: { set: icon-park-outline, name: dashboard }
category: Apps
layout: snippet
parent: /worldmonitor
last_verified_with: "worldmonitor 0.2.2, World Monitor 2.11.11."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: MCP Quickstart
    url: https://www.worldmonitor.app/docs/mcp-quickstart
---

## Adding the server
<!-- {: .-snippets} -->

### Add it in Claude Code
<!-- {: .-snippet} -->

```bash
claude mcp add --transport http \
  worldmonitor https://worldmonitor.app/mcp
```
<!-- {: data-highlight="claude mcp add"} -->

**One command, then sign in.** Run `/mcp` in Claude Code, pick `worldmonitor`, and choose **Authenticate**. See [MCP Quickstart](https://www.worldmonitor.app/docs/mcp-quickstart).

### Add it in Codex
<!-- {: .-snippet} -->

```bash
codex mcp add worldmonitor \
  --url https://worldmonitor.app/mcp
codex mcp login worldmonitor
```
<!-- {: data-highlight="codex mcp add"} -->

**Two commands, then sign in.** Your browser opens the World Monitor consent page; a free account works. See [MCP Quickstart](https://www.worldmonitor.app/docs/mcp-quickstart).

### Add it in Cursor
<!-- {: .-snippet} -->

```json
{
  "mcpServers": {
    "worldmonitor": {
      "url": "https://worldmonitor.app/mcp"
    }
  }
}
```
<!-- {: data-highlight="worldmonitor.app/mcp"} -->

**Paste into `~/.cursor/mcp.json`.** Under **Settings → MCP**, click **Needs login** next to the server to sign in. See [MCP Quickstart](https://www.worldmonitor.app/docs/mcp-quickstart).

### Bridge stdio-only clients
<!-- {: .-snippet} -->

```bash
npx -y mcp-remote https://worldmonitor.app/mcp \
  --header "X-WorldMonitor-Key:wm_xxxxxxxx"
```
<!-- {: data-highlight="mcp-remote"} -->

**Remote endpoint, local process.** No space after the colon in the header, and never send the key as a bearer token. See [MCP overview](https://www.worldmonitor.app/docs/mcp-overview).
