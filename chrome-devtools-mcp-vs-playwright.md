---
title: Chrome DevTools MCP vs Playwright MCP
link_title: DevTools MCP vs Playwright
subtitle: Pick a browser server
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Chrome DevTools MCP records traces and inspects DevTools data; Playwright MCP drives pages through accessibility snapshots.'
last_verified_with: "chrome-devtools-mcp 1.15.0, @playwright/mcp 0.0.86."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "chrome-devtools"
  - "@playwright/mcp"
  - "npx -y"
  - "mcpServers"
  - "start_trace"
  - "--reload"
  - "--autoStop"
  - "browser_snapshot"
  - "browser_click"
  - "DevTools"
  - "snapshot"
  - "vision"
  - "@latest"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Chrome DevTools MCP
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp
  - title: Playwright MCP
    url: https://github.com/microsoft/playwright-mcp
---

## Browser MCP servers
<!-- {: .-snippets} -->

### Install either server
<!-- {: .-snippet} -->

```bash
# run Chrome DevTools MCP
npx -y chrome-devtools-mcp@latest
```

```bash
# run Playwright MCP
npx -y @playwright/mcp@latest
```

**Runs each MCP server.** Add one to your client's `mcpServers`. See [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp#getting-started), [Playwright MCP](https://github.com/microsoft/playwright-mcp#getting-started).

### Chrome DevTools MCP
<!-- {: .-snippet} -->

```bash
chrome-devtools performance_start_trace 1 \
  --reload --autoStop
```

**Focuses on DevTools data.** Traces, network requests, and console messages come from Chrome DevTools. See [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp#key-features).

### Playwright MCP
<!-- {: .-snippet} -->

```text
browser_snapshot
browser_click
```

**Uses accessibility snapshots.** Its tree replaces screenshots and vision-tuned input. See [Playwright MCP](https://github.com/microsoft/playwright-mcp#key-features).
