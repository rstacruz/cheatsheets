---
title: How to sort a table in Lua
link_title: Sort a table in Lua
subtitle: Sort tables in place
category: Others
layout: snippet
parent: /lua
description: 'Sort a table in Lua with table.sort: ascending by default, a comparator function for descending order or sorting by a field.'
last_verified_with: "Lua 5.4.9, Lua 5.5.1."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: Table manipulation
    url: https://www.lua.org/manual/5.4/manual.html#6.6
  - title: Lua cheatsheet
    url: /lua
---

## Sort a table
<!-- {: .-snippets} -->

### Sort numbers ascending
<!-- {: .-snippet} -->

```lua
local nums = { 3, 1, 4, 1, 5 }
table.sort(nums)
print(table.concat(nums, ","))
-- 1,1,3,4,5
```
<!-- {: data-highlight="table.sort"} -->

**`table.sort` sorts ascending.** It sorts in place and returns nothing, so keep the same table reference. See [Table manipulation](https://www.lua.org/manual/5.4/manual.html#6.6).

### Sort descending
<!-- {: .-snippet} -->

```lua
local nums = { 3, 1, 4, 1, 5 }
table.sort(nums, function(a, b)
  return a > b
end)
print(table.concat(nums, ","))
-- 5,4,3,1,1
```
<!-- {: data-highlight="a > b"} -->

**A comparator reverses the order.** Return `true` when `a` should sort before `b`; flipping the comparison flips the order. See [Table manipulation](https://www.lua.org/manual/5.4/manual.html#6.6).

### Sort records by a field
<!-- {: .-snippet} -->

```lua
local people = {
  { name = "Ada", age = 36 },
  { name = "Bob", age = 25 },
}
table.sort(people, function(a, b)
  return a.age < b.age
end)
for _, p in ipairs(people) do
  print(p.name, p.age)
end
-- Bob	25
-- Ada	36
```
<!-- {: data-highlight="a.age < b.age"} -->

**Compare a record field.** Swap `a.age` for `a.name` to sort alphabetically; add a tie-breaker comparison if equal keys must keep a defined order. See [Table manipulation](https://www.lua.org/manual/5.4/manual.html#6.6).
