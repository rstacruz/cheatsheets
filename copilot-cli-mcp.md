---
title: How to add an MCP server to GitHub Copilot CLI
link_title: Copilot CLI MCP servers
subtitle: Connect tools over MCP
category: Agents
layout: snippet
parent: /github-copilot-cli
description: 'Add a local server with `copilot mcp add NAME -- COMMAND`, a remote one with `--transport http`, and list them with `copilot mcp list`.'
last_verified_with: "GitHub Copilot CLI 1.0.120."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "/mcp"
  - "/mcp list"
  - "copilot mcp add"
  - "--transport http"
  - "npx -y"
  - "stdio"
  - "sse"
  - "context7"
  - "mcpServers"
  - "command"
  - "args"
  - ".mcp.json"
  - "copilot mcp get"
links:
  - title: Copilot CLI cheatsheet
    url: /github-copilot-cli
  - title: Adding MCP servers
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers
  - title: CLI command reference
    url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference
---

## Connect servers
<!-- {: .-snippets} -->

### Add a local server
<!-- {: .-snippet} -->

```bash
copilot mcp add context7 -- \
  npx -y @upstash/context7-mcp
```
<!-- {: data-highlight="copilot mcp add"} -->

**Starts a stdio server.** The command after `--` launches the process. See [MCP guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers).

### Add a remote server
<!-- {: .-snippet} -->

```bash
copilot mcp add --transport http notion \
  https://mcp.notion.com/mcp
```
<!-- {: data-highlight="--transport http"} -->

**Connects over HTTP.** `--transport` also accepts `sse`; `stdio` is the default. See [MCP guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers).

### Pass credentials
<!-- {: .-snippet} -->

```bash
copilot mcp add docs \
  --env CONTEXT7_API_KEY=TOKEN \
  -- npx -y @upstash/context7-mcp
```
<!-- {: data-highlight="--env"} -->

**Sets server variables.** Repeat `--env` for more keys; use environment references in shared files. See [MCP guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers).

### Configure in a file
<!-- {: .-snippet} -->

```json
{
  "mcpServers": {
    "playwright": {
      "type": "local",
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```
<!-- {: data-highlight="mcpServers"} -->

**Defines servers as JSON.** Put it in `~/.copilot/mcp-config.json` or `.mcp.json`. See [MCP guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers).

### Browse servers
<!-- {: .-snippet} -->

```text
/mcp
/mcp list
```
<!-- {: data-highlight="/mcp list"} -->

**Opens the MCP dashboard.** `/mcp auth NAME` signs in to OAuth servers. See [MCP guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers).

### Manage servers
<!-- {: .-snippet} -->

```bash
copilot mcp list
copilot mcp get context7
copilot mcp remove context7
```
<!-- {: data-highlight="copilot mcp get"} -->

**Inspects and removes servers.** `copilot mcp disable` keeps a server configured but inactive. See [CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
