---
title: How to run Chrome DevTools MCP headless or isolated
link_title: Run headless or isolated
subtitle: Choose a browser profile mode
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Run `chrome-devtools start --headless --isolated` to hide Chrome and use a temporary profile; the CLI enables both by default.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "--headless"
  - "--isolated"
  - "--no-headless"
  - "--no-isolated"
  - "--userDataDir"
  - "cd4a-profile"
  - "chrome-devtools"
  - "start"
  - "true"
  - "false"
  - "user-data-dir"
  - "args"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Configuration
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md
  - title: CLI guide
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md
---

## Browser modes
<!-- {: .-snippets} -->

### CLI defaults
<!-- {: .-snippet} -->

```bash
chrome-devtools start \
  --headless --isolated
```
<!-- {: data-highlight="--headless --isolated"} -->

**Enables both flags.** The CLI already uses these defaults. See [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#how-it-works).

### MCP server defaults
<!-- {: .-snippet} -->

```json
{
  "args": ["chrome-devtools-mcp@latest",
           "--headless", "--isolated"]
}
```
<!-- {: data-highlight="--headless"} -->

**Overrides MCP defaults.** The server leaves both flags off unless you set them. See [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md).

### Show the browser
<!-- {: .-snippet} -->

```bash
chrome-devtools start \
  --no-headless --no-isolated
```
<!-- {: data-highlight="--no-headless"} -->

**Uses a visible window.** `--no-isolated` keeps the default user data directory. See [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md#isolated).

### Keep a profile
<!-- {: .-snippet} -->

```bash
chrome-devtools start \
  --userDataDir=/tmp/cd4a-profile
```
<!-- {: data-highlight="--userDataDir"} -->

**Reuses one profile.** Setting `--userDataDir` disables the CLI's isolated default. See [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md#userdatadir-user-data-dir).
