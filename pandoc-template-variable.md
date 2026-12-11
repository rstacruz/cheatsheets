---
title: How to set a Pandoc template variable
link_title: Set a template variable
subtitle: Template values from the CLI
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `pandoc notes.md -s -V author=Ada -o notes.html` to set a template variable from the command line.'
last_verified_with: "Pandoc 3.14, Weavon 0.3.0."
created_at: 2026-12-06
updated: 2026-12-07
last_verified_at: 2026-12-07
links:
  - title: Pandoc templates
    url: https://pandoc.org/MANUAL.html#templates
  - title: Pandoc cheatsheet
    url: /pandoc
---

## Set a variable
<!-- {: .-snippets} -->

### Pass a value
<!-- {: .-snippet} -->

```bash
pandoc notes.md -s -V author=Ada -o notes.html
```
<!-- {: data-highlight="-V author=Ada"} -->

**Overrides metadata at render time.** `--variable` is the long form; variables only matter when the template reads them. See [Variables](https://pandoc.org/MANUAL.html#variables).

### Read it in a template
<!-- {: .-snippet} -->

```html
<title>$title$</title>
<h1>$title$</h1>
<p>By $author$</p>
$body$
```

**Uses doctemplates syntax.** `$body$` inserts the converted document. See [Templates](https://pandoc.org/MANUAL.html#templates).
