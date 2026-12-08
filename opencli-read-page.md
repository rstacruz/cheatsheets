---
title: How to read a web page with OpenCLI
link_title: Read a page with OpenCLI
subtitle: Export a rendered page
description: 'Run `opencli web read --url https://example.com --stdout true -f md` to export a rendered page as Markdown without saving a file.'
category: Terminal
layout: snippet
parent: /opencli
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "OpenCLI 2.0.3."
links:
  - title: OpenCLI cheatsheet
    url: /opencli
  - title: web read adapter
    url: https://opencli.info/docs/adapters/browser/web.html
---

## Read pages
<!-- {: .-snippets} -->

### Print Markdown
<!-- {: .-snippet} -->

```bash
opencli web read --url https://example.com \
  --stdout true -f md
```
<!-- {: data-highlight="opencli web read"} -->

**Prints Markdown.** `--stdout true` skips the output file; `-f md` selects Markdown. See [web read](https://opencli.info/docs/adapters/browser/web.html).

### Save to a directory
<!-- {: .-snippet} -->

```bash
opencli web read --url https://example.com \
  --output ./pages
```
<!-- {: data-highlight="--output"} -->

**Saves a file.** The default directory is `./web-articles`; images download with the page. See [web read](https://opencli.info/docs/adapters/browser/web.html).

### Wait for rendered content
<!-- {: .-snippet} -->

```bash
opencli web read --url https://example.com \
  --wait-for '.article-body' \
  --wait-until networkidle -f md
```
<!-- {: data-highlight="--wait-for"} -->

**Waits for the DOM.** `--wait-for` needs a CSS selector; `networkidle` waits for quiet requests. See [render-aware reading](https://opencli.info/docs/adapters/browser/web.html).
