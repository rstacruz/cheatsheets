---
title: How to add an MCP server to Grok Build CLI
link_title: Grok Build MCP servers
subtitle: Connect external tools
logo: { src: /assets/logos/grok-build-v2.svg, mono: true }
category: Agents
layout: snippet
parent: /grok-build-cli
description: 'Add a stdio server with `grok mcp add <name> -- <command>`; use `--transport http` for remote ones and `--scope project` to ship config with the repo.'
last_verified_with: "Grok Build CLI 2.0.13."
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
links:
  - title: Grok Build CLI cheatsheet
    url: /grok-build-cli
  - title: MCP servers
    url: https://docs.grok.com/build/features/mcp-servers
  - title: CLI reference
    url: https://docs.grok.com/build/cli/reference
---

## Connect servers
<!-- {: .-snippets} -->

### Add a stdio server
<!-- {: .-snippet} -->

```bash
grok mcp add filesystem -- \
  npx -y \
  @modelcontextprotocol/server-filesystem \
  /path/to/dir
```
<!-- {: data-highlight="grok mcp add"} -->

**Adds a local server.** Everything after `--` is the command to run; tools appear as `<server>__<tool>`. See [MCP servers](https://docs.grok.com/build/features/mcp-servers).

### Add a remote server
<!-- {: .-snippet} -->

```bash
grok mcp add --transport http linear \
  https://mcp.linear.app/mcp
```
<!-- {: data-highlight="--transport http"} -->

**Connects over HTTP.** OAuth starts in a browser on first use; repeat `--header` for static tokens. See [MCP servers](https://docs.grok.com/build/features/mcp-servers#adding-a-server).

### Ship project config
<!-- {: .-snippet} -->

```bash
grok mcp add --scope project linear \
  --transport http https://mcp.linear.app/mcp
```
<!-- {: data-highlight="--scope project"} -->

**Writes `.grok/config.toml`.** A project server replaces a user server with the same name. See [Project scope](https://docs.grok.com/build/features/mcp-servers#project-scope).

### Diagnose failures
<!-- {: .-snippet} -->

```bash
grok mcp list
grok mcp doctor filesystem
```
<!-- {: data-highlight="grok mcp doctor"} -->

**Checks configuration.** Stdio stderr lands in `~/.grok/logs/mcp/`. See [Troubleshooting](https://docs.grok.com/build/features/mcp-servers#troubleshooting).
