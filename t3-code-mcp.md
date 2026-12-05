---
title: How to connect an outside agent to T3 Code over MCP
link_title: T3 Code over MCP
subtitle: MCP client setup
category: Agent IDEs
layout: snippet
parent: /t3-code
description: "Copy the environment's MCP URL from Settings → Sharing & access, then run `claude mcp add --transport http t3 <url>` or the Codex equivalent."
created_at: 2026-12-06
updated: 2026-12-06
keywords: [T3 Code MCP, Claude Code MCP, Codex MCP]
links:
  - title: Outside agents
    url: https://t3.codes/docs/outside-agents
  - title: T3 Code cheatsheet
    url: /t3-code
---

## Outside agents
<!-- {: .-snippets} -->

### Copy the MCP URL
<!-- {: .-snippet} -->

```text
https://<environment-address>/mcp
```

**Finds the MCP URL.** OAuth needs `https://` or `localhost`; a plain HTTP LAN address cannot complete sign-in. See [Outside agents](https://t3.codes/docs/outside-agents#quick-setup).

### Connect Claude Code
<!-- {: .-snippet} -->

#### Add
```sh
claude mcp add --transport http t3 <url>
```

#### Sign in
```sh
claude mcp login t3
```

**Adds the MCP server.** Use `--no-browser` on headless hosts. See [CLI clients](https://t3.codes/docs/outside-agents#cli-clients-and-chatgpt).

### Connect Codex
<!-- {: .-snippet} -->

#### Add
```sh
codex mcp add t3 --url <url>
```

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

**Grants scoped permissions.** Repeat `--scope` for more scopes, or set read versus full access on the sign-in page. See [Approve access](https://t3.codes/docs/outside-agents#approve-access-and-permissions).
