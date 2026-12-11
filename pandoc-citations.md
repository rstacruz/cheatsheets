---
title: How to add citations with Pandoc
link_title: Add Pandoc citations
subtitle: Citations and bibliographies
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `pandoc paper.md --citeproc --bibliography=refs.bib -o paper.html` to resolve citations and add a bibliography.'
last_verified_with: "Pandoc 3.14, Weavon 0.3.0."
created_at: 2026-12-06
updated: 2026-12-07
last_verified_at: 2026-12-07
links:
  - title: Pandoc citations
    url: https://pandoc.org/MANUAL.html#citations
  - title: Pandoc cheatsheet
    url: /pandoc
---

## Add citations
<!-- {: .-snippets} -->

### Render references
<!-- {: .-snippet} -->

```bash
pandoc paper.md --citeproc \
  --bibliography=refs.bib -o paper.html
```
<!-- {: data-highlight="--citeproc"} -->

**Resolves `@key` citations.** `--citeproc` adds the bibliography; `-C` is the short form. See [Citations](https://pandoc.org/MANUAL.html#citations).

### Choose a style
<!-- {: .-snippet} -->

```bash
pandoc paper.md --citeproc \
  --bibliography=refs.bib --csl=apa.csl \
  -o paper.html
```
<!-- {: data-highlight="--csl"} -->

**Selects a CSL style file.** Set it explicitly when output must match a publisher's style. See [--csl](https://pandoc.org/MANUAL.html#option--csl).
