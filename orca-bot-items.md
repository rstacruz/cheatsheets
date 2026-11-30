---
title: How to see what an Orca bot needs from you
link_title: Orca bot needs you
subtitle: Find waiting decisions
description: List work waiting on you with `orca bot item list --status needs-you`, then open one with `orca bot item show`.
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
parent: /orca
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
links:
  - title: Bot item specs
    url: https://github.com/stablyai/orca/blob/main/src/cli/specs/bot-items.ts
---

## Decisions
<!-- {: .-snippets} -->

### Needs you
<!-- {: .-snippet} -->

```bash
orca bot item list --status needs-you \
  --bot scout
orca bot item show 12
```
<!-- {: data-highlight="--status needs-you"} -->

**Lists open decisions for you.** Each item carries the context, one question and its quick replies; answer in Orca or the chat that asked. See [item command specs](https://github.com/stablyai/orca/blob/main/src/cli/specs/bot-items.ts).

### Close an item
<!-- {: .-snippet} -->

```bash
orca bot item done 12 \
  --note "Shipped in acme/web#482"
```
<!-- {: data-highlight="item done"} -->

**Closes a finished item.** Use `item cancel` with a reason for dropped work; a closed item can be reopened. See [item command specs](https://github.com/stablyai/orca/blob/main/src/cli/specs/bot-items.ts).
