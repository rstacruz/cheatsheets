---
title: How to add Chrome DevTools MCP to Claude Code
link_title: Claude Code DevTools MCP
subtitle: MCP server and plugin setup
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Run `claude mcp add chrome-devtools --scope user npx chrome-devtools-mcp@latest` to add the server; install the plugin when you also want skills.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "claude mcp add"
  - "--scope user"
  - "--scope project"
  - "claude mcp list"
  - "chrome-devtools"
  - "mcpServers"
  - "npx"
  - "-y"
  - "@latest"
  - "/skills"
  - "plugin"
  - ".mcp.json"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Client configurations
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md
---

## Claude Code
<!-- {: .-snippets} -->

### Add the server
<!-- {: .-snippet} -->

```bash
claude mcp add chrome-devtools \
  --scope user \
  npx chrome-devtools-mcp@latest
```
<!-- {: data-highlight="claude mcp add"} -->

**Adds a user-scoped server.** Use `--scope project` for an `.mcp.json` in the repo. See [Claude Code setup](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md#claude-code).

### Add config manually
<!-- {: .-snippet} -->

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y",
               "chrome-devtools-mcp@latest"]
    }
  }
}
```
<!-- {: data-highlight="mcpServers"} -->

**Uses the standard config.** Paste it into your MCP settings file. See [Getting started](https://github.com/ChromeDevTools/chrome-devtools-mcp#getting-started).

### Verify the setup
<!-- {: .-snippet} -->

```bash
claude mcp list
```

**Lists configured servers.** Restart Claude Code, then check `/skills` if you also installed the plugin. See [Claude Code setup](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md#claude-code).
