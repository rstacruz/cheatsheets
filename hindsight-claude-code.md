---
title: How to add memory to Claude Code
link_title: Add memory to Claude Code
subtitle: Connect a memory bank
logo: { set: icon-park-outline, name: brain }
category: API
layout: snippet
parent: /hindsight
description: 'Run `claude mcp add --transport http hindsight http://localhost:8888/mcp/my-bank/` to give Claude Code Hindsight memory tools.'
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "Hindsight 1.3.1."
links:
  - title: Local MCP server
    url: https://hindsight.ai/oss/sdks/integrations/local-mcp
  - title: Coding agents
    url: https://hindsight.ai/oss/sdks/integrations/coding-agents
---

## Add memory
<!-- {: .-snippets} -->

### Connect a bank
<!-- {: .-snippet} -->

```bash
claude mcp add --transport http hindsight \
  http://localhost:8888/mcp/my-bank/
```
<!-- {: data-highlight="claude mcp add"} -->

**Pins tools to one bank.** Use `/mcp/` only for `list_banks`, `create_bank`, or `get_bank_stats`. See [Local MCP server](https://hindsight.ai/oss/sdks/integrations/local-mcp#bank-modes).

### Remember a fact
<!-- {: .-snippet} -->

```text
Remember that I prefer Python for backend work.
```

**Calls the retain tool.** Claude stores extracted facts and linked entities, not the raw conversation. See [MCP Server](https://hindsight.ai/oss/developer/mcp-server#retain).

### Ask what it remembers
<!-- {: .-snippet} -->

```text
What do you remember about Python?
```

**Calls the recall tool.** Results come from semantic, keyword, graph and temporal search. See [MCP Server](https://hindsight.ai/oss/developer/mcp-server#recall).

### Wire project memory
<!-- {: .-snippet} -->

```bash
npx @vectorize-io/hindsight-coding-agents \
  install claude-code
```
<!-- {: data-highlight="install claude-code"} -->

**Adds hooks and MCP.** The plugin's repo bank is minted by its first retain, and memory is injected at session start. See [Coding agents](https://hindsight.ai/oss/sdks/integrations/coding-agents).
