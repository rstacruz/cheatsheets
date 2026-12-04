---
title: How to connect Chrome DevTools MCP to a running Chrome
link_title: Connect to running Chrome
subtitle: Reuse an existing session
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Pass `--browserUrl http://127.0.0.1:9222` to join a debuggable Chrome, or run `chrome-devtools start --autoConnect` with Chrome 144+.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "--browserUrl"
  - "9222"
  - "--autoConnect"
  - "--wsEndpoint"
  - "--wsHeaders"
  - "ws://"
  - "chrome://inspect"
  - "remote-debug"
  - "Chrome 144+"
  - "start"
  - "stdio"
  - "browser/abc123"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Advanced usage
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/advanced-usage.md
  - title: Configuration
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md
---

## Running Chrome
<!-- {: .-snippets} -->

### Connect by URL
<!-- {: .-snippet} -->

```bash
chrome-devtools start --browserUrl \
  http://127.0.0.1:9222
```
<!-- {: data-highlight="--browserUrl"} -->

**Joins a debuggable Chrome.** Start Chrome with remote debugging on port 9222 first. See [Advanced usage](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/advanced-usage.md#connecting-to-a-running-chrome-instance).

### Auto-connect
<!-- {: .-snippet} -->

```bash
chrome-devtools start --autoConnect
```
<!-- {: data-highlight="--autoConnect"} -->

**Finds a local Chrome.** Requires Chrome 144+ with remote debugging enabled in `chrome://inspect/#remote-debugging`. See [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md#autoconnect-auto-connect).

### Connect by WebSocket
<!-- {: .-snippet} -->

```bash
chrome-devtools start --wsEndpoint \
  ws://127.0.0.1:9222/devtools/browser/abc123
```
<!-- {: data-highlight="--wsEndpoint"} -->

**Uses a WebSocket endpoint.** Add `--wsHeaders` for authenticated endpoints. See [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md#wsendpoint-ws-endpoint--w).
