---
title: How to format a string in Lua
link_title: Format a string
subtitle: Format numbers, text, and padding
category: Others
layout: snippet
parent: /lua
description: 'Format a string in Lua with string.format: %s and %d for text and integers, %.2f for decimals, %q to quote text.'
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

## Format a string
<!-- {: .-snippets} -->

### Format text and numbers
<!-- {: .-snippet} -->

```lua
print(string.format("%s is %d", "Ada", 36))
-- Ada is 36

print(string.format("%.2f", 3.14159))
-- 3.14

print(string.format("%e", 12345))
-- 1.234500e+04
```
<!-- {: data-highlight="string.format"} -->

**Placeholders fill in values.** `%s` takes text, `%d` an integer, `%f` a float with precision after the dot, and `%e` scientific notation. See [String manipulation](https://www.lua.org/manual/5.4/manual.html#6.4).

### Format hex and quoted text
<!-- {: .-snippet} -->

```lua
print(string.format("%x %X", 255, 255))
-- ff FF

print(string.format("%q", 'say "hi"'))
-- "say \"hi\""
```
<!-- {: data-highlight="%x; %q"} -->

**`%x` prints hex, `%q` quotes.** `%X` is uppercase hex; `%q` escapes embedded quotes so the result reads back as a Lua literal. See [String manipulation](https://www.lua.org/manual/5.4/manual.html#6.4).

### Pad and align output
<!-- {: .-snippet} -->

```lua
print(string.format("%-10s|", "hi"))
-- hi        |

print(string.format("%5.1f%%", 87.65))
--  87.7%
```
<!-- {: data-highlight="%-10s; %5.1f"} -->

**Width pads, `-` left-aligns.** The number is a minimum width, and `%%` prints a literal percent sign. See [String manipulation](https://www.lua.org/manual/5.4/manual.html#6.4).
