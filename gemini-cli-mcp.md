---
title: How to add an MCP server to Gemini CLI
link_title: Gemini CLI MCP servers
subtitle: Connect tools over MCP
logo: { src: /assets/logos/gemini.svg }
category: Agents
layout: snippet
parent: /gemini-cli
description: 'Add a server with `gemini mcp add`, choose `--scope user` or project scope, and check connections with `gemini mcp list` or `/mcp list`.'
last_verified_with: "Gemini CLI 0.73.0."
created_at: 2026-12-02
updated: 2026-12-13
last_verified_at: 2026-12-13
fragments:
  - "gemini mcp add"
  - "mcp list"
  - "mcp remove"
  - "--scope user"
  - "--scope project"
  - "--transport http"
  - "stdio"
  - "url"
  - "args"
  - "/mcp reload"
  - "mcpServers"
  - "httpUrl"
  - "command"
  - "env"
  - "npx -y"
links:
  - title: Gemini CLI cheatsheet
    url: /gemini-cli
  - title: MCP servers
    url: https://geminicli.com/docs/tools/mcp-server/
  - title: CLI reference
    url: https://geminicli.com/docs/cli/cli-reference/
---

## Connect servers
<!-- {: .-snippets} -->

### Add a stdio server
<!-- {: .-snippet} -->

```bash
gemini mcp add files npx -y \
  @modelcontextprotocol/server-filesystem .
```
<!-- {: data-highlight="gemini mcp add"} -->

**Spawns a local MCP server.** The command and its arguments follow the server name. See [MCP servers](https://geminicli.com/docs/tools/mcp-server/).

### Add an HTTP server
<!-- {: .-snippet} -->

```bash
gemini mcp add --transport http api \
  https://example.com/mcp
```
<!-- {: data-highlight="--transport http"} -->

**Connects to a remote endpoint.** `--transport` also accepts `sse` and `stdio`, which is the default. See [MCP servers](https://geminicli.com/docs/tools/mcp-server/).

### Choose a scope
<!-- {: .-snippet} -->

```bash
gemini mcp add --scope user db \
  node server.js
```
<!-- {: data-highlight="--scope user"} -->

**Saves to user settings.** `--scope project` is the default and writes `.gemini/settings.json`. Project scope needs a trusted folder; use user scope otherwise. See [MCP servers](https://geminicli.com/docs/tools/mcp-server/).

### Configure in settings.json
<!-- {: .-snippet} -->

```json
{
  "mcpServers": {
    "local": {
      "command": "node",
      "args": ["server.js", "."],
      "env": {
        "LOG_LEVEL": "$LOG_LEVEL"
      }
    }
  }
}
```
<!-- {: data-highlight="mcpServers"} -->

**Defines servers as JSON.** Use `httpUrl` for HTTP streaming or `url` for SSE. See [server configuration](https://geminicli.com/docs/tools/mcp-server/#server-specific-configuration-mcpservers).

### List and remove servers
<!-- {: .-snippet} -->

```bash
gemini mcp list
gemini mcp remove github
```
<!-- {: data-highlight="gemini mcp list; gemini mcp remove"} -->

**Lists and removes configured servers.** In a session, `/mcp list` shows tools and `/mcp reload` restarts them. See [CLI reference](https://geminicli.com/docs/cli/cli-reference/#mcp-server-management).
