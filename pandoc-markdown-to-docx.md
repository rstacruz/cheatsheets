---
title: How to convert Markdown to DOCX
link_title: Markdown to DOCX
subtitle: Word documents from Markdown
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `pandoc notes.md -o notes.docx` to write a Word document with native headings, lists, and tables.'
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

## Convert to Word
<!-- {: .-snippets} -->

### Write a DOCX file
<!-- {: .-snippet} -->

```bash
pandoc notes.md -o notes.docx
```
<!-- {: data-highlight="-o notes.docx"} -->

**Writes a Word document.** Headings and lists become native Word structures. See [Pandoc manual](https://pandoc.org/MANUAL.html).

### Use a reference document
<!-- {: .-snippet} -->

```bash
pandoc notes.md -o notes.docx \
  --reference-doc=style.docx
```
<!-- {: data-highlight="--reference-doc"} -->

**Copies the reference styling.** The DOCX supplies styles and page setup. See [--reference-doc](https://pandoc.org/MANUAL.html#option--reference-doc).
