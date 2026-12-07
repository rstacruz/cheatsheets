---
title: How to run Chrome DevTools MCP in slim mode
link_title: Run MCP in slim mode
subtitle: Expose only three tools
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Add `chrome-devtools-mcp@latest --slim` to MCP args to expose only `navigate`, `evaluate`, and `screenshot` for basic browser tasks.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "--slim"
  - "navigate"
  - "evaluate"
  - "screenshot"
  - "navigate()"
  - "evaluate()"
  - "screenshot()"
  - "filePath"
  - "script"
  - "url"
  - "mcpServers"
  - "args"
  - "@latest"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Slim tool reference
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/slim-tool-reference.md
  - title: Configuration
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md
---

## Slim mode
<!-- {: .-snippets} -->

### Add the flag
<!-- {: .-snippet} -->

```json
{
  "args": ["-y", "chrome-devtools-mcp@latest",
           "--slim"]
}
```
<!-- {: data-highlight="--slim"} -->

**Limits the tool set.** Slim mode leaves three tools for basic browser tasks; the `chrome-devtools` skill does not apply. See [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md).

### Navigate
<!-- {: .-snippet} -->

```text
navigate(url)
```

**Loads a URL.** The slim reference lists `url` as its only parameter. See [Slim tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/slim-tool-reference.md#navigate).

### Evaluate
<!-- {: .-snippet} -->

```text
evaluate(script)
```

**Runs JavaScript.** The `script` parameter holds the code to run. See [Slim tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/slim-tool-reference.md#evaluate).

### Screenshot
<!-- {: .-snippet} -->

```text
screenshot(filePath?)
```

**Takes a PNG.** Omit `filePath` to return the image instead of saving it. See [Slim tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/slim-tool-reference.md#screenshot).
