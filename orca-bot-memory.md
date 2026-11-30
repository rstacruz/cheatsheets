---
title: How to read and fix an Orca bot's memory
link_title: Fix Orca bot memory
subtitle: Edit MEMORY.md
description: Read or edit `~/.orca/bots/scout/MEMORY.md` to fix a bot's memory, or remove a fact with `orca bot memory forget`.
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
parent: /orca
created_at: 2026-11-29
updated: 2026-11-30
last_verified_at: 2026-11-30
last_verified_with: "Orca 1.4.282."
links:
  - title: What you can review
    url: https://orca.dev/docs/bots/security#what-you-can-review
---

## Memory
<!-- {: .-snippets} -->

### Read the file
<!-- {: .-snippet} -->

```text
~/.orca/bots/scout/MEMORY.md
```
<!-- {: data-highlight="MEMORY.md"} -->

**Memory is a plain file.** Read or edit it directly; the nightly tidy-up may move details into `memory/` topic files. See [What you can review](https://orca.dev/docs/bots/security#what-you-can-review).

### Remove a fact
<!-- {: .-snippet} -->

```bash
orca bot memory forget --bot scout \
  --fact "Prefers squash merges"
```
<!-- {: data-highlight="memory forget"} -->

**Removes matching lines.** Pass the fact's words or its whole line; the rest of `MEMORY.md` stays. See [What you can review](https://orca.dev/docs/bots/security#what-you-can-review).
