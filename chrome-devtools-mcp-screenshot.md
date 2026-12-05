---
title: How to take a screenshot with Chrome DevTools MCP
link_title: Take a page screenshot
subtitle: Capture a view or element
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Call `take_screenshot` with `filePath` to save a PNG; `format`, `quality`, `fullPage`, and `uid` control the capture.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "take_screenshot"
  - "--filePath"
  - "shot.png"
  - "--fullPage"
  - "full.png"
  - "--format"
  - "--quality"
  - "jpeg"
  - "webp"
  - "--uid"
  - "element.png"
  - "png"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Tool reference
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md
---

## Screenshots
<!-- {: .-snippets} -->

### Save the viewport
<!-- {: .-snippet} -->

```bash
chrome-devtools take_screenshot 1 \
  --filePath shot.png
```
<!-- {: data-highlight="take_screenshot"} -->

**Saves the viewport.** Omit `--filePath` to attach the image to the response. See [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#take_screenshot).

### Capture the full page
<!-- {: .-snippet} -->

```bash
chrome-devtools take_screenshot 1 \
  --fullPage --filePath full.png
```
<!-- {: data-highlight="--fullPage"} -->

**Captures the whole page.** This cannot be combined with `--uid`. See [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#take_screenshot).

### Reduce the size
<!-- {: .-snippet} -->

```bash
chrome-devtools take_screenshot 1 \
  --format jpeg --quality 80 \
  --filePath shot.jpg
```
<!-- {: data-highlight="--format jpeg"} -->

**Uses JPEG compression.** Formats are `png`, `jpeg`, and `webp`; quality is ignored for PNG. See [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#take_screenshot).

### Capture an element
<!-- {: .-snippet} -->

```bash
chrome-devtools take_screenshot 1 \
  --uid 12 --filePath element.png
```
<!-- {: data-highlight="--uid"} -->

**Screenshots one element.** Get the UID from `take_snapshot` first. See [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#take_screenshot).
