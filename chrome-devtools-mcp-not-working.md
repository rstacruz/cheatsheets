---
title: Chrome DevTools MCP not working
link_title: Fix MCP connection
subtitle: Diagnose startup failures
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Run `npx chrome-devtools-mcp@latest --help` to test the server, add `npx -y` to client args, and inspect client logs for startup errors.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "--help"
  - "-y"
  - "npx"
  - "NODE_DEBUG"
  - "--log-file"
  - "cd4a.log"
  - "status"
  - "stop"
  - "rm -rf"
  - "npm cache"
  - "--force"
  - "Target closed"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Troubleshooting
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/troubleshooting.md
---

## Troubleshooting
<!-- {: .-snippets} -->

### Test the server
<!-- {: .-snippet} -->

```bash
npx chrome-devtools-mcp@latest --help
```

**Checks that the server starts.** If it fails, check Node and npm versions first. See [General tips](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/troubleshooting.md#general-tips).

### Capture a debug log
<!-- {: .-snippet} -->

```bash
NODE_DEBUG=* npx chrome-devtools-mcp@latest \
  --log-file=/tmp/cd4a.log
```
<!-- {: data-highlight="NODE_DEBUG"} -->

**Writes a startup log.** Add `-y` to your client's `npx` args if installation prompts block it. See [Debugging](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/troubleshooting.md#debugging).

### Reset a stuck daemon
<!-- {: .-snippet} -->

```bash
chrome-devtools status
chrome-devtools stop
```
<!-- {: data-highlight="chrome-devtools stop"} -->

**Clears a stuck CLI daemon.** Then run the next tool call to start it again. See [CLI troubleshooting](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#troubleshooting).

### Fix a broken npx cache
<!-- {: .-snippet} -->

```bash
rm -rf ~/.npm/_npx
npm cache clean --force
```
<!-- {: data-highlight="npm cache clean"} -->

**Repairs module errors.** Clearing `_npx` removes other cached npx tools too. See [ERR_MODULE_NOT_FOUND](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/troubleshooting.md#error-err_module_not_found-cannot-find-module-).
