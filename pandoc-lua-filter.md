---
title: How to run a Pandoc filter
link_title: Run a Pandoc filter
subtitle: Transform documents with Lua
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `pandoc notes.md --lua-filter=upper.lua -o out.md` to transform a document with a Lua filter.'
last_verified_with: "Pandoc 3.14, Weavon 0.3.0."
created_at: 2026-12-06
updated: 2026-12-07
last_verified_at: 2026-12-07
links:
  - title: Pandoc Lua filters
    url: https://pandoc.org/lua-filters.html
  - title: Pandoc cheatsheet
    url: /pandoc
---

## Run a filter
<!-- {: .-snippets} -->

### Apply a Lua filter
<!-- {: .-snippet} -->

```bash
pandoc notes.md --lua-filter=upper.lua \
  -t markdown -o out.md
```
<!-- {: data-highlight="--lua-filter"} -->

**Transforms the document tree.** `-L` is the short form; `--filter` runs executable filters instead. See [--lua-filter](https://pandoc.org/MANUAL.html#option--lua-filter).

### Write the filter
<!-- {: .-snippet} -->

```lua
function Str(elem)
  elem.text = elem.text:gsub("Pandoc", "PANDOC")
  return elem
end
```
<!-- {: data-highlight="function Str"} -->

**Visits every text node.** Return `nil` from `Str` to leave a node unchanged. See [Lua filters](https://pandoc.org/lua-filters.html).
