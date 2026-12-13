---
title: How to split a string in Lua
link_title: Split a string
subtitle: Split strings with gmatch patterns
category: Others
layout: snippet
parent: /lua
description: 'Split a string in Lua by looping over s:gmatch("[^,]+") and collecting each match into a table, one field per turn.'
last_verified_with: "Lua 5.4.9, Lua 5.5.1."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: String manipulation
    url: https://www.lua.org/manual/5.4/manual.html#6.4
  - title: Lua cheatsheet
    url: /lua
---

## Split a string
<!-- {: .-snippets} -->

### Split on a delimiter
<!-- {: .-snippet} -->

```lua
local parts = {}
for p in ("red,green,blue"):gmatch("[^,]+") do
  parts[#parts + 1] = p
end
print(table.concat(parts, "|"))
-- red|green|blue
```
<!-- {: data-highlight="gmatch"} -->

**`gmatch` collects the fields.** `[^,]+` matches runs of non-commas, so empty fields between `,,` are skipped. See [String manipulation](https://www.lua.org/manual/5.4/manual.html#6.4).

### Keep inner empty fields
<!-- {: .-snippet} -->

```lua
local csv = "Ada,36,London,"
local fields = {}
for f in csv:gmatch("(.-),") do
  fields[#fields + 1] = f
end
print(table.concat(fields, "|"))
-- Ada|36|London
```
<!-- {: data-highlight="(.-),"} -->

**`(.-),` keeps inner empties.** The pattern matches as little as possible up to each comma, so empty fields between commas survive; a trailing comma adds no final empty field. See [Patterns](https://www.lua.org/manual/5.4/manual.html#6.4).

### Split on whitespace
<!-- {: .-snippet} -->

```lua
for w in ("a b  c"):gmatch("%S+") do
  print(w)
end
-- a
-- b
-- c
```
<!-- {: data-highlight="%S+"} -->

**Splits on whitespace runs.** `%S` is any non-whitespace character, so runs of spaces, tabs, and newlines act as one separator. See [String manipulation](https://www.lua.org/manual/5.4/manual.html#6.4).
