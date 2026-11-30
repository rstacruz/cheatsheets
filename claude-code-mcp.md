---
title: How to add an MCP server to Claude Code
link_title: Claude Code MCP servers
subtitle: Connect tools over MCP
logo: { src: /assets/logos/claude.svg }
category: Agents
layout: snippet
parent: /claude-code
description: "Add an MCP server with `claude mcp add` at local, project, or user scope, load one with `claude --mcp-config mcp.json`, and verify with `claude mcp list`."
last_verified_with: "Claude Code 2.1.330."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
tier: t1
fragments:
  - "claude mcp add"
  - "mcp list"
  - "/mcp"
  - "--scope project"
  - "--scope user"
  - "--transport http"
  - "--env"
  - "--mcp-config"
  - ".mcp.json"
  - "Pending approval"
  - "mcp get"
  - "Connected"
  - "local"
  - "claude mcp"
  - "mcp.notion.com"
links:
  - title: Claude Code cheatsheet
    url: /claude-code
  - title: MCP servers
    url: https://code.claude.com/docs/en/mcp
  - title: CLI reference
    url: https://code.claude.com/docs/en/cli-reference
---

## Connect servers
<!-- {: .-snippets} -->

### Add a server
<!-- {: .-snippet} -->

```bash
claude mcp add --transport http notion \
  https://mcp.notion.com/mcp
```
<!-- {: data-highlight="claude mcp add"} -->

**Adds a remote HTTP server.** Stdio servers use `claude mcp add <name> --env KEY=... -- <command>`; `--` separates Claude's flags from the server command. See [MCP](https://code.claude.com/docs/en/mcp).

### Choose a scope
<!-- {: .-snippet} -->

```bash
claude mcp add --scope project \
  --transport http shared https://example.com/mcp
```
<!-- {: data-highlight="--scope project"} -->

**Chooses where it loads.** `local` is private to this project in `~/.claude.json`; `project` writes `.mcp.json` and needs approval; `--scope user` loads everywhere. `-s` is short. See [installation scopes](https://code.claude.com/docs/en/mcp#mcp-installation-scopes).

### Verify the connection
<!-- {: .-snippet} -->

```bash
claude mcp list
```
<!-- {: data-highlight="claude mcp list"} -->

**Checks the connection.** Statuses include `✔ Connected` and `⏸ Pending approval`; use `claude mcp get notion` for details. In-session `/mcp` manages connections. `claude --mcp-config mcp.json` loads servers for one run. See [server status](https://code.claude.com/docs/en/mcp#server-status).
