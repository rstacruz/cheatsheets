---
title: How to add an MCP server in omp
link_title: Add an MCP server
subtitle: Configure and test server connections
logo: { set: icon-park-outline, name: terminal }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Run `/mcp add <name> --scope project` in omp to configure an MCP server, then `/mcp test <name>` to check the connection.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_with: "omp 19.4.4."
links:
  - title: MCP servers
    url: https://omp.sh/docs/mcp
  - title: Slash commands
    url: https://omp.sh/docs/slash
---

## MCP servers
<!-- {: .-snippets} -->

### Add a server
<!-- {: .-snippet} -->

```text
/mcp add github --scope project
```

**Adds a project-scoped server.** With no command argument, omp opens a setup wizard. See [MCP servers](https://omp.sh/docs/mcp).

### Test the connection
<!-- {: .-snippet} -->

```text
/mcp test github
```

**Checks the server.** Omp reports whether the connection and tools load. See [MCP servers](https://omp.sh/docs/mcp).

### List configured servers
<!-- {: .-snippet} -->

```text
/mcp list
```

**Lists configured servers.** Use `--scope user` to share one across projects. See [Slash commands](https://omp.sh/docs/slash).
