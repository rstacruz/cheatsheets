---
title: Lua
category: Others
subtitle: Lightweight scripting language
logo: { src: /assets/logos/lua.svg, mono: true }
last_verified_with: "Lua 5.4.9, Lua 5.5.1."
created_at: 2012-07-03
updated: 2026-12-13
last_verified_at: 2026-12-13
tier: t4
intro: |
  [Lua](https://www.lua.org/) is a lightweight scripting language. This reference covers tables, syntax, operators, errors, metatables, and the standard library.
links:
  - title: Lua 5.4 reference manual
    url: https://www.lua.org/manual/5.4/manual.html
  - title: LuaJIT
    url: https://luajit.org/
---

## Getting started

### Hello world
<!-- {: .-prime} -->

```lua
print("Hello, world!")
-- Hello, world!
```
<!-- {: data-highlight="print"} -->

Top-level statements run directly; there is no `main`.

See: [About Lua](https://www.lua.org/about.html)

### Run Lua code

```bash
lua hello.lua          # run a script
lua -e 'print("Hi")'   # run one statement
lua -i hello.lua       # script, then REPL
lua                    # REPL alone; Ctrl-D exits
```

Install from [lua.org/download](https://www.lua.org/download.html) or your package manager.

See: [Getting started](https://www.lua.org/start.html)

## Tables
<!-- {: .-three-column} -->

### Create and index tables

```lua
local t = {}
t.name = "Ada"          -- string key
t["age"] = 36           -- same as t.age
t.missing               -- nil (no error)

-- array part, 1-based
local list = { "a", "b", "c" }
list[2]  -- "b"
#list  -- 3
list[#list + 1] = "d"   -- append
```
<!-- {: data-highlight="list[2]; #list"} -->

`#` is only reliable on hole-free arrays; a `nil` in the middle makes the border unspecified.

See: [Table constructors](https://www.lua.org/manual/5.4/manual.html#3.4.9)

### Iterate tables

```lua
local t = { "a", "b", c = 3 }

for i, v in ipairs(t) do  -- in order
  print(i, v)  -- 1 a, then 2 b
end

for k, v in pairs(t) do    -- all keys
  print(k, v)
end
```
<!-- {: data-highlight="ipairs; pairs"} -->

`ipairs` stops at the first `nil`, so it only suits hole-free arrays. `pairs` order is unspecified; collect keys, sort them with `table.sort`, then iterate the sorted keys for stable output.

See: [Print a table](/lua-print-table), [For statement](https://www.lua.org/manual/5.4/manual.html#3.3.5)

### Table utilities

```lua
local list = { "a", "b", "c", "d" }

table.insert(list, "e")     -- append
table.insert(list, 2, "x")  -- at index 2
table.remove(list, 2)  -- returns it
table.concat(list, ", ") -- a, b, c, d, e
table.sort(list)  -- ascending
```
<!-- {: data-highlight="table.insert; table.remove; table.concat; table.sort"} -->

`sort` mutates in place and returns nothing; pass a comparator for descending or by-field order.

See: [Sort a table](/lua-sort-table), [Table manipulation](https://www.lua.org/manual/5.4/manual.html#6.6)

## Syntax basics

### Comments

```lua
-- single-line comment
--[[
multi-line
comment
]]
local x = 1 -- trailing comment
```
<!-- {: data-highlight="--[["} -->

See: [Lexical conventions](https://www.lua.org/manual/5.4/manual.html#3.1)

### Variables and scope

```lua
local x = 2        -- block-scoped (prefer this)
name = "Ada"       -- global (avoid: pollutes _G)

local a, b = 1, 2  -- multiple assignment
a, b = b, a        -- swap
```
<!-- {: data-highlight="local a, b"} -->

Assigning `nil` deletes a key or clears a variable.

See: [Variables](https://www.lua.org/manual/5.4/manual.html#3.2)

### Values and types

```lua
type(nil)     -- "nil"
type(42)      -- "number"
type("hi")    -- "string"
type(true)    -- "boolean"
type({})      -- "table"
type(print)   -- "function"
```
<!-- {: data-highlight="type("} -->

Only `nil` and `false` are falsy; `0` and `""` are truthy.

See: [Values and types](https://www.lua.org/manual/5.4/manual.html#2.1)

### Strings

```lua
local s = "double quotes"
local t = 'single quotes'
"con" .. "cat"      -- concat with ..
#"hello"            -- length: 5
[[multi
line]]              -- long string, no escapes
"tab\tnewline\n"    -- escapes in short strings
```

See: [Lexical conventions](https://www.lua.org/manual/5.4/manual.html#3.1)

### Conditionals

```lua
local score = 85

if score >= 90 then
  print("A")
elseif score >= 80 then
  print("B")
else
  print("C")
end

local ok = true
local label = ok and "yes" or "no"  -- and/or idiom, no ternary
```
<!-- {: data-highlight="if; elseif"} -->

See: [Control structures](https://www.lua.org/manual/5.4/manual.html#3.3.4)

### Loops

```lua
for i = 1, 3 do print(i) end        -- 1, 2, 3

for i = 10, 1, -2 do print(i) end   -- 10, 8, 6, 4, 2

local t = { "a", "b" }
for k, v in pairs(t) do  -- generic for, order unspecified
  print(k, v)
end

local n = 3
while n > 0 do
  n = n - 1
end

repeat
  n = n + 1
until n >= 10

for i = 1, 10 do
  if i == 3 then break end  -- exits the loop
  print(i)                  -- 1, 2
end
```
<!-- {: data-highlight="for; while; repeat; break"} -->

`repeat … until` tests at the end and can see locals declared inside its block.

See: [Control structures](https://www.lua.org/manual/5.4/manual.html#3.3.4)

### Functions

```lua
local function add(a, b)
  return a + b
end

print(add(2, 3))   -- 5

-- anonymous function as a value
local double = function(x) return x * 2 end

-- varargs and multiple returns
local function greet(name, ...)
  local extras = { ... }
  return "Hello " .. name, #extras
end

print(greet("Ada", 1, 2))
```
<!-- {: data-highlight="local function add"} -->

Functions are values. Multiple returns truncate to one value in expressions; assign to separate variables to keep them all.

See: [Function definitions](https://www.lua.org/manual/5.4/manual.html#3.4.11)

### Methods and self

```lua
local counter = { n = 0 }

function counter:inc(step)      -- sugar for (self, step)
  self.n = self.n + (step or 1)
end

counter:inc()          -- counter.inc(counter)
counter.inc(counter, 4)
print(counter.n)       -- 5
```
<!-- {: data-highlight="counter:inc"} -->

The colon passes the table itself as the hidden first argument, `self`.

See: [Function calls](https://www.lua.org/manual/5.4/manual.html#3.4.10)

## Operators

### Arithmetic operators

| Operator | Meaning | Metamethod |
| --- | --- | --- |
| `+` | Add | `__add` |
| `-` | Subtract | `__sub` |
| `*` | Multiply | `__mul` |
| `/` | Divide (always float) | `__div` |
| `//` | Floor divide | `__idiv` |
| `%` | Modulo | `__mod` |
| `^` | Power | `__pow` |
| --- | --- | --- |
| `-x` | Negate | `__unm` |
| `..` | Concatenate | `__concat` |
| `#` | Length | `__len` |
<!-- {: .-headers} -->

A metamethod is the metatable field Lua calls for an operator. Bitwise `&`, `|`, `~`, `>>`, `<<` need integers (5.3+).

See: [Expressions](https://www.lua.org/manual/5.4/manual.html#3.4)

### Comparison operators

| Operator | Meaning | Metamethod |
| --- | --- | --- |
| `==` | Equal | `__eq` |
| `~=` | Not equal | `__eq` |
| `<` | Less than | `__lt` |
| `<=` | Less or equal | `__le` |
| `>` | Greater than (swapped) | `__lt` |
| `>=` | Greater or equal (swapped) | `__le` |
<!-- {: .-headers} -->

`>` and `>=` swap operands, reusing `__lt`/`__le`; there are no `__gt`/`__ge` metamethods.

See: [Relational operators](https://www.lua.org/manual/5.4/manual.html#3.4.4)

### Logic and truthiness

```lua
nil and "x"     -- nil
false or "y"    -- "y"
0 and 20        -- 20 (0 is truthy)
local x = x or "default"  -- default when nil/false
```
<!-- {: data-highlight="and; or"} -->

`and`/`or` return an operand, so `x or default` picks a fallback; `not` always returns a boolean.

See: [Logical operators](https://www.lua.org/manual/5.4/manual.html#3.4.5)

## Errors

### Raise errors

```lua
error("file missing")              -- stops with a message
error("bad input", 0)              -- level 0: no position prefix
assert(f ~= nil, "f is required")  -- message if the check fails

local f = assert(io.open("data.txt"))
```
<!-- {: data-highlight="error(; assert("} -->

`assert` returns its arguments when the check passes, so wrapping `io.open` turns a failed open into an error.

See: [Basic functions](https://www.lua.org/manual/5.4/manual.html#6.1)

### Catch errors with pcall

```lua
local ok, err = pcall(function() error("boom", 0) end)
print(ok, err)   -- false, boom

local ok2, result = pcall(function() return 1 + 2 end)
print(ok2, result)   -- true, 3
```
<!-- {: data-highlight="pcall("} -->

`pcall` returns `false` plus the message instead of raising; `xpcall` adds a handler that runs before unwinding.

See: [Basic functions](https://www.lua.org/manual/5.4/manual.html#6.1)

## Metatables and classes

### Metamethods

```lua
local mt = {
  __add = function(a, b) return a.value + b.value end,
  __tostring = function(self) return "Box(" .. self.value .. ")" end,
}
local function box(v)
  return setmetatable({ value = v }, mt)
end

print(box(2) + box(3))  -- 5
print(box(5))           -- Box(5), via __tostring
```
<!-- {: data-highlight="setmetatable; __add; __tostring"} -->

Metamethods are fields of the metatable, named after the operation (`__add`, `__index`, `__call`, …). `__index` also handles missing-key lookups.

See: [Metatables and metamethods](https://www.lua.org/manual/5.4/manual.html#2.4)

### Classes with __index

```lua
local Account = { balance = 0 }
Account.__index = Account

function Account:new(balance)
  return setmetatable({ balance = balance or 0 }, self)
end

function Account:withdraw(amount)
  self.balance = self.balance - amount
  return self.balance
end

local acct = Account:new(9000)
print(acct:withdraw(200))   -- 8800
```
<!-- {: data-highlight="Account.__index"} -->

`__index = Account` makes lookups that miss on the instance fall through to the class table; instance fields shadow it.

See: [Make a class](/lua-class-metatable), [Metatables and metamethods](https://www.lua.org/manual/5.4/manual.html#2.4)

## Standard library

### Global functions

| Function | What it does |
| --- | --- |
| `print(...)` | Writes args tab-separated, plus newline |
| `tostring(x)` | Converts to a string (uses `__tostring`) |
| `tonumber(x [, base])` | Parses a number, optional base |
| `type(x)` | Returns the type name |
| `pairs(t)` | Iterates all keys (order unspecified) |
| `ipairs(t)` | Iterates the array part in order |
| --- | --- |
| `rawget(t, k)` / `rawset(t, k, v)` | Access skipping metamethods |
| `select(n, ...)` | Picks varargs from index `n` (`#` counts them) |
| --- | --- |
| `dofile(path)` | Runs a chunk from a file |
| `require(name)` | Loads a module by name |
| `load(chunk)` | Compiles a string/function chunk |
| `setmetatable(t, mt)` / `getmetatable(t)` | Sets or reads a metatable |
<!-- {: .-headers} -->

See: [Basic functions](https://www.lua.org/manual/5.4/manual.html#6.1)

### String library

```lua
("Hello"):upper()        -- "HELLO"
("Hello"):sub(1, 4)      -- "Hell"
("a,b"):gsub(",", ";")   -- "a;b", 1
("2026-12-13"):match("(%d+)-(%d+)")  -- "2026", "12"
"n=" .. 42               -- "n=42"
```
<!-- {: data-highlight=":upper(; :sub(; :gsub(; :match("} -->

Method calls dispatch through the string metatable, so `("x"):upper()` is `string.upper("x")`. Patterns use `%` classes, not regex.

See: [Format a string](/lua-string-format), [Split a string](/lua-split-string), [String manipulation](https://www.lua.org/manual/5.4/manual.html#6.4)

### Math library

```lua
math.max(1, 9, 3)     -- 9
math.floor(3.9)       -- 3
math.sqrt(144)        -- 12.0
math.random(1, 6)     -- integer from 1 to 6, inclusive
math.randomseed(42)   -- fixed seed: same sequence every run
```
<!-- {: data-highlight="math.random(1, 6); math.randomseed"} -->

Since 5.4 the generator is seeded at startup, so skip `randomseed` unless you need a reproducible sequence.

See: [Mathematical functions](https://www.lua.org/manual/5.4/manual.html#6.7)

### File input and output

```lua
local f = assert(io.open("notes.txt", "w"))
f:write("line one\nline two\n")
f:close()

local text = assert(io.open("notes.txt")):read("a")

for line in io.lines("notes.txt") do
  print(line)
end
```
<!-- {: data-highlight="io.open; io.lines"} -->

Modes are `"r"`, `"w"`, `"a"`, each optionally `+` for update and `b` for binary. `read("a")` reads the whole file; `read("l")` reads a line.

See: [Read a file](/lua-read-file), [Input and output](https://www.lua.org/manual/5.4/manual.html#6.8)

## Versions and dialects

### Check your Lua version

```lua
print(_VERSION)   -- "Lua 5.4"; LuaJIT prints "Lua 5.1"
```
<!-- {: data-highlight="_VERSION"} -->

LuaJIT implements 5.1 plus extensions (`ffi`, and a `jit` global). Detect it with `jit ~= nil`.

See: [LuaJIT](https://luajit.org/)

### Removed after 5.1

| Removed | Replacement |
| --- | --- |
| `setfenv` / `getfenv` | Use _ENV upvalues |
| `loadstring` | Use load |
| `table.foreach` | Use a pairs/ipairs loop |
| `table.getn` / `table.setn` | Use #t |
| `string.gfind` | Use string.gmatch |
| global `unpack` | Use table.unpack |
<!-- {: .-headers} -->

These were removed in 5.2; calling one raises "attempt to call a nil value".

See: [Lua versions](https://www.lua.org/versions.html)
