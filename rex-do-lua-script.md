---
title: How to run a Lua script with rex do
link_title: Run Lua with rex do
subtitle: Drive Rex from Lua
description: 'Run `rex do ./layout.lua branch=main` to execute a Lua script against Rex, passing `branch=main` as `rex.args.branch`.'
logo: { set: icon-park-outline, name: layout-one }
category: Terminal
layout: snippet
parent: /rex
last_verified_with: "rex 1.0.2-preview.3."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Lua scripts
    url: https://www.superlogical.com/rex/docs/automate/lua-scripts
---

## Running Lua scripts
<!-- {: .-snippets} -->

### Pass arguments to a script
<!-- {: .-snippet} -->

#### greet.lua

```lua
return "hello " .. (rex.args.name or "world")
```

#### Run it

```bash
rex do ./greet.lua name=rex
```

#### Output

```text
"hello rex"
```

**Reads `rex.args`.** Trailing `key=value` pairs become `rex.args`, typed by how they're written: `n=2` is a number. See [Lua scripts](https://www.superlogical.com/rex/docs/automate/lua-scripts#arguments).

### Run inline Lua
<!-- {: .-snippet} -->

```bash
rex do -e 'return { ok = true }' \
  --json
```
<!-- {: data-highlight="rex do -e"} -->

#### Output

```text
{
  "ok": true
}
```

**Returns JSON.** A script's return value prints as JSON — indented when `--json` is passed — and a script that returns nothing prints nothing. See [Lua scripts](https://www.superlogical.com/rex/docs/automate/lua-scripts#results-and-errors).

### Open a window from Lua
<!-- {: .-snippet} -->

```lua
rex.session.new_window{
  layout = rex.layout.block{
    flavor = "com.superlogical.terminal.shell",
    options = { command = { "htop" } },
  },
}
```
<!-- {: data-highlight="rex.session.new_window"} -->

#### Run it

```bash
rex do ./htop.lua
```

**Opens a new window.** Scripts use the same `rex` API as in `init.lua`, against the current session. See [Lua scripts](https://www.superlogical.com/rex/docs/automate/lua-scripts).
