---
title: How to convert DOCX to Markdown
link_title: DOCX to Markdown
subtitle: Markdown from Word
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `pandoc doc.docx -t markdown -o doc.md` to convert a Word document into plain Markdown.'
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

## Convert from Word
<!-- {: .-snippets} -->

### Convert a DOCX file
<!-- {: .-snippet} -->

```bash
pandoc doc.docx -t markdown -o doc.md
```
<!-- {: data-highlight="-t markdown"} -->

**Writes plain Markdown.** `-t` sets the writer; the input extension chooses the reader. See [Pandoc manual](https://pandoc.org/MANUAL.html).

### Extract embedded images
<!-- {: .-snippet} -->

```bash
pandoc doc.docx -t markdown \
  --extract-media=media -o doc.md
```
<!-- {: data-highlight="--extract-media"} -->

**Saves images beside the text.** Markdown links point into `media/`. See [--extract-media](https://pandoc.org/MANUAL.html#option--extract-media).
