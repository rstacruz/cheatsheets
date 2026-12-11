---
title: How to convert Markdown to HTML
link_title: Markdown to HTML
subtitle: HTML from Markdown
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `pandoc notes.md -o notes.html` to write an HTML fragment; the standalone flag adds a head and title.'
last_verified_with: "Pandoc 3.14, Weavon 0.3.0."
created_at: 2026-12-06
updated: 2026-12-07
last_verified_at: 2026-12-07
links:
  - title: Pandoc User's Guide
    url: https://pandoc.org/MANUAL.html
  - title: Pandoc cheatsheet
    url: /pandoc
---

## Convert to HTML
<!-- {: .-snippets} -->

### Convert a Markdown file
<!-- {: .-snippet} -->

```bash
pandoc notes.md -o notes.html
```
<!-- {: data-highlight="-o notes.html"} -->

**Writes an HTML fragment.** The file extension picks the writer; stdout is used without `-o`. See [Pandoc manual](https://pandoc.org/MANUAL.html).

### Write a full document
<!-- {: .-snippet} -->

```bash
pandoc notes.md -s -o notes.html
```
<!-- {: data-highlight="-s"} -->

**Adds a document wrapper.** `-s` includes a `<head>` and reads `title` from YAML metadata. See [--standalone](https://pandoc.org/MANUAL.html#option--standalone).
