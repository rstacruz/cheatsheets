---
title: How to read a file in Lua
link_title: Read a file
subtitle: Read text files with io.open
category: Others
layout: snippet
parent: /lua
description: 'Read a file in Lua with io.open and read("a") for the whole file, or io.lines to loop over it one line at a time.'
last_verified_with: "Lua 5.4.9, Lua 5.5.1."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: Input and output facilities
    url: https://www.lua.org/manual/5.4/manual.html#6.8
  - title: Lua cheatsheet
    url: /lua
---

## Read a file
<!-- {: .-snippets} -->

### Read a file line by line
<!-- {: .-snippet} -->

```lua
for line in io.lines("notes.txt") do
  print(line)
end
```
<!-- {: data-highlight="io.lines"} -->

#### Output

```text
line one
line two
```

**`io.lines` yields each line.** The loop ends at EOF with no manual close; shown for a `notes.txt` holding two lines. See [Input and output](https://www.lua.org/manual/5.4/manual.html#6.8).

### Read a whole file into a string
<!-- {: .-snippet} -->

```lua
local f = assert(io.open("notes.txt"))
local text = f:read("a")
f:close()
print(text)
```
<!-- {: data-highlight='read("a")'} -->

#### Output

```text
line one
line two
```

**`read("a")` takes the whole file.** `assert` turns a failed open into an error instead of a `nil` handle to guard. See [Input and output](https://www.lua.org/manual/5.4/manual.html#6.8).

### Write a file
<!-- {: .-snippet} -->

```lua
local f = assert(io.open("notes.txt", "w"))
f:write("line one\nline two\n")
f:close()
```
<!-- {: data-highlight="io.open"} -->

**`io.open` with `w` writes.** `"w"` creates or truncates the file; use `"a"` to append instead. See [Input and output](https://www.lua.org/manual/5.4/manual.html#6.8).
