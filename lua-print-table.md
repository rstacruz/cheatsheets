---
title: How to print a table in Lua
link_title: Print a table
subtitle: Print any table three ways
category: Others
layout: snippet
parent: /lua
description: 'Print a table in Lua with a for loop: ipairs for ordered arrays, pairs for key-value tables, printing one row per entry.'
last_verified_with: "Lua 5.4.9, Lua 5.5.1."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: Basic functions
    url: https://www.lua.org/manual/5.4/manual.html#6.1
  - title: Lua cheatsheet
    url: /lua
---

## Print a table
<!-- {: .-snippets} -->

### Print a table in order
<!-- {: .-snippet} -->

```lua
local tags = { "lua", "5.4", "scripting" }
for i, v in ipairs(tags) do
  print(i, v)
end
-- 1	lua
-- 2	5.4
-- 3	scripting
```
<!-- {: data-highlight="ipairs"} -->

**`ipairs` prints arrays in order.** `i` is the 1-based index and `v` the value; `print` separates arguments with a tab. See [For statement](https://www.lua.org/manual/5.4/manual.html#3.3.5).

### Print a key-value table
<!-- {: .-snippet} -->

```lua
local user = { name = "Ada", age = 36 }
for k, v in pairs(user) do
  print(k, v)
end
```
<!-- {: data-highlight="pairs"} -->

**`pairs` visits every key.** Order is unspecified, so sort the keys first when the output must be stable. See [Basic functions](https://www.lua.org/manual/5.4/manual.html#6.1).

### Join values into one line
<!-- {: .-snippet} -->

```lua
local tags = { "lua", "5.4", "scripting" }
print(table.concat(tags, ", "))
-- lua, 5.4, scripting
```
<!-- {: data-highlight="table.concat"} -->

**`table.concat` joins one line.** It takes the array part only and accepts strings or numbers, so convert other types first. See [Table manipulation](https://www.lua.org/manual/5.4/manual.html#6.6).
