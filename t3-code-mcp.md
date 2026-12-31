---
title: How to connect an outside agent to T3 Code over MCP
link_title: T3 Code over MCP
subtitle: MCP client setup
category: Agent IDEs
layout: snippet
parent: /t3-code
description: "Run `claude mcp add --transport http t3 <url>` with the MCP URL from Settings → Sharing & access, or use the Codex equivalent."
created_at: 2026-12-06
updated: 2027-01-01
last_verified_with: "T3 Code CLI 0.1.18."
last_verified_at: 2027-01-01
keywords: [T3 Code MCP, Claude Code MCP, Codex MCP]
links:
  - title: Outside agents
    url: https://t3.codes/docs/outside-agents
  - title: T3 Code cheatsheet
    url: /t3-code
---

## Outside agents
<!-- {: .-snippets} -->

### Connect Claude Code
<!-- {: .-snippet} -->

#### Add
```sh
claude mcp add --transport http t3 <url>
```
<!-- {: data-highlight="claude mcp add"} -->

#### Sign in
```sh
claude mcp login t3
```

**Adds the MCP server.** Model Context Protocol (MCP) lets an outside agent launch and message T3 Code threads. Use `--no-browser` on headless hosts. See [CLI clients](https://t3.codes/docs/outside-agents#cli-clients-and-chatgpt).

### Copy the MCP URL
<!-- {: .-snippet} -->

#### Settings

```text
Settings → Sharing & access → MCP URL
```

#### CLI

```sh
t3 mcp url
```
<!-- {: data-highlight="t3 mcp url"} -->

**OAuth needs `https://` or `localhost`.** The address ends in `/mcp`; a plain HTTP LAN address cannot complete sign-in. See [Outside agents](https://t3.codes/docs/outside-agents).

### Connect Codex
<!-- {: .-snippet} -->

#### Add
```sh
codex mcp add t3 --url <url>
```
<!-- {: data-highlight="codex mcp add"} -->

#### Sign in
```sh
codex mcp login t3
```

**Uses the same MCP endpoint.** Approve the sign-in page on first connect; sessions last 30 days. See [CLI clients](https://t3.codes/docs/outside-agents#cli-clients-and-chatgpt).

### Restrict access
<!-- {: .-snippet} -->

```sh
t3 pair --scope orchestration:read
```
<!-- {: data-highlight="--scope orchestration:read"} -->

**Grants scoped permissions.** Repeat `--scope` for more scopes, or set read versus full access on the sign-in page. See [Approve access](https://t3.codes/docs/outside-agents#approve-access-and-permissions).
