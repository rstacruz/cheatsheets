---
title: How to convert Markdown to PDF
link_title: Markdown to PDF
subtitle: PDF from Markdown
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `pandoc notes.md -o notes.pdf` to write a PDF; choose an engine or use the Weavon embedded engine.'
last_verified_with: "Pandoc 3.14, Weavon 0.3.0."
created_at: 2026-12-06
updated: 2026-12-07
last_verified_at: 2026-12-07
links:
  - title: PDF output in the Pandoc manual
    url: https://pandoc.org/MANUAL.html#option--pdf-engine
  - title: Pandoc cheatsheet
    url: /pandoc
---

## Convert to PDF
<!-- {: .-snippets} -->

### Write a PDF
<!-- {: .-snippet} -->

```bash
pandoc notes.md -o notes.pdf
```
<!-- {: data-highlight="-o notes.pdf"} -->

**Writes a PDF document.** The extension picks the writer; a PDF engine must be installed. See [PDF output](https://pandoc.org/MANUAL.html#option--pdf-engine).

### Pick a PDF engine
<!-- {: .-snippet} -->

```bash
pandoc notes.md -o notes.pdf --pdf-engine=xelatex
```
<!-- {: data-highlight="--pdf-engine=xelatex"} -->

**Chooses the PDF engine.** `xelatex` uses LaTeX; `typst` and `weasyprint` avoid LaTeX. See [PDF output](https://pandoc.org/MANUAL.html#option--pdf-engine).

### Write a PDF without TeX
<!-- {: .-snippet} -->

```bash
weavon notes.md -o notes.pdf \
  --pdf-engine=embedded
```
<!-- {: data-highlight="--pdf-engine=embedded"} -->

**Uses the embedded engine.** Weavon renders text, math, and SVG with no TeX install. See [Weavon README](https://github.com/weavon/weavon#readme).
