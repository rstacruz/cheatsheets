---
title: How to add an MCP server in omp
link_title: Add an MCP server
subtitle: Configure and test server connections
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Run `/mcp add <name> --scope project` in omp to configure an MCP server, then `/mcp test <name>` to check the connection.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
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

**Checks the server.** omp reports whether the connection and tools load. See [MCP servers](https://omp.sh/docs/mcp).

### List configured servers
<!-- {: .-snippet} -->

```text
/mcp list
```

**Lists configured servers.** Check which servers this session can use. See [Slash commands](https://omp.sh/docs/slash).
