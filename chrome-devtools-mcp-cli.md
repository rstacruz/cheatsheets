---
title: How to use the chrome-devtools CLI
link_title: chrome-devtools CLI
subtitle: Drive Chrome from the shell
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Run `chrome-devtools list_pages`, `chrome-devtools navigate_page 1 --url URL`, and `chrome-devtools stop` to drive a browser from the shell.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "chrome-devtools"
  - "status"
  - "start"
  - "stop"
  - "list_pages"
  - "navigate_page"
  - "--url"
  - "--sessionId"
  - "--idleTimeout"
  - "example.com"
  - "--output-format"
  - "json"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: CLI guide
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md
---

## Chrome DevTools CLI
<!-- {: .-snippets} -->

### Start the daemon
<!-- {: .-snippet} -->

```bash
# check the daemon
chrome-devtools status
```

```bash
# start the daemon
chrome-devtools start
```

**Starts a background daemon.** The first tool call starts it automatically too. See [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#how-it-works).

### Navigate a page
<!-- {: .-snippet} -->

```bash
# list open pages
chrome-devtools list_pages
```

```bash
# load a URL
chrome-devtools navigate_page 1 \
  --url "https://example.com"
```
<!-- {: data-highlight="navigate_page"} -->

**Loads a URL.** Page 1 is the target; page-scoped tools take the ID first. See [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md).

### Output as JSON
<!-- {: .-snippet} -->

```bash
chrome-devtools list_pages \
  --output-format=json
```

**Returns machine-readable output.** Use it in scripts. See [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#output-format).

### Stop the daemon
<!-- {: .-snippet} -->

```bash
chrome-devtools stop
```
<!-- {: data-highlight="chrome-devtools stop"} -->

**Stops the background daemon.** It closes the browser launched by the CLI. See [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#troubleshooting).

### Use a session
<!-- {: .-snippet} -->

```bash
# create a session ID
ID=$(uuidgen)
```

```bash
# start an isolated daemon
chrome-devtools start --sessionId="$ID"
```

```bash
# stop that session
chrome-devtools stop --sessionId="$ID"
```

**Separates browsers by ID.** Pass the same ID to every tool command. See [CLI sessions](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#sessions).

### Auto-stop the daemon
<!-- {: .-snippet} -->

```bash
chrome-devtools start --idleTimeout=30m
```
<!-- {: data-highlight="--idleTimeout"} -->

**Stops idle daemons.** The browser and daemon exit after 30m without a tool call. See [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#timeouts).
