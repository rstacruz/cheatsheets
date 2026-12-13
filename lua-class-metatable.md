---
title: How to make a class in Lua
link_title: Lua class with metatables
subtitle: Classes with metatables and __index
category: Others
layout: snippet
parent: /lua
description: 'Make a class in Lua with a metatable: set __index to the class table so each instance inherits its methods.'
last_verified_with: "Lua 5.4.9, Lua 5.5.1."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: Metatables and metamethods
    url: https://www.lua.org/manual/5.4/manual.html#2.4
  - title: Lua cheatsheet
    url: /lua
---

## Make a class
<!-- {: .-snippets} -->

### Define the class and constructor
<!-- {: .-snippet} -->

```lua
local Account = { balance = 0 }
Account.__index = Account

function Account:new(balance)
  local t = setmetatable({}, self)
  t.balance = balance or 0
  return t
end
```
<!-- {: data-highlight="Account.__index"} -->

**`__index` links instances to methods.** `new` is called on the class, so `self` is the class table passed as the metatable. See [Metatables and metamethods](https://www.lua.org/manual/5.4/manual.html#2.4).

### Add a method
<!-- {: .-snippet} -->

```lua
function Account:withdraw(amount)
  self.balance = self.balance - amount
  return self.balance
end

local acct = Account:new(9000)
print(acct:withdraw(200))  -- 8800
```
<!-- {: data-highlight="Account:withdraw"} -->

**Colon calls pass `self` implicitly.** Missing-key lookups fall through the instance to `Account`, so `acct:withdraw` finds this method. See [Function calls](https://www.lua.org/manual/5.4/manual.html#3.4.10).

### Subclass another class
<!-- {: .-snippet} -->

```lua
local Savings = setmetatable({}, {
  __index = Account,
})
Savings.__index = Savings

function Savings:withdraw(amount)
  if amount > self.balance then
    return "insufficient"
  end
  return Account.withdraw(self, amount)
end

local s = Savings:new(500)
print(s:withdraw(700))  -- "insufficient"
print(s:withdraw(100))  -- 400
```
<!-- {: data-highlight="__index = Account"} -->

**Subclassing chains `__index` lookups.** Instances look in `Savings` first, then `Account`; call the parent explicitly to reuse its method. See [Metatables and metamethods](https://www.lua.org/manual/5.4/manual.html#2.4).
