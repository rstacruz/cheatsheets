---
title: How to clear an Orca bot's memory
link_title: Clear Orca bot memory
subtitle: Remove a remembered fact
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
links:
  - title: What you can review
    url: https://orca.dev/docs/bots/security#what-you-can-review
---

## Memory
<!-- {: .-snippets} -->

### Forget a fact
<!-- {: .-snippet} -->

```bash
orca bot memory forget --bot scout \
  --fact "Prefers squash merges"
```
<!-- {: data-highlight="memory forget"} -->

**Removes every matching line.** Pass the fact's words or its whole line; the rest of `MEMORY.md` stays, including topic files. See [What you can review](https://orca.dev/docs/bots/security#what-you-can-review).

### Read the file
<!-- {: .-snippet} -->

```text
~/.orca/bots/scout/MEMORY.md
```
<!-- {: data-highlight="MEMORY.md"} -->

**Memory is a plain file.** Read or edit it directly; the nightly tidy-up may move details into `memory/` topic files and leave pointers. See [What you can review](https://orca.dev/docs/bots/security#what-you-can-review).
