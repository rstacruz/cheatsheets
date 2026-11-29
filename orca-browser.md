---
title: How to automate Orca's built-in browser
link_title: Automate Orca's browser
subtitle: Drive pages from the CLI
logo: { set: icon-park-outline, name: code-brackets }
category: Agents
layout: snippet
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
tier: t3
links:
  - title: Built-in browser
    url: https://orca.dev/docs/cli/reference#built-in-browser
  - title: Browser overview
    url: https://orca.dev/docs/browser/overview
---

## Browser automation
<!-- {: .-snippets} -->

### Open and snapshot
<!-- {: .-snippet} -->

```bash
orca goto --url http://localhost:3000 \
  --worktree active --json
orca snapshot --worktree active --json
```
<!-- {: data-highlight="orca snapshot"} -->

**Loads a page, lists refs.** Refs such as `@e3` come from the latest snapshot. See [built-in browser](https://orca.dev/docs/cli/reference#built-in-browser).

### Click and fill
<!-- {: .-snippet} -->

```bash
orca click --element @e3 --worktree active \
  --json
orca fill --element @e1 \
  --value "me@example.com" --json
```
<!-- {: data-highlight="--element @e3"} -->

**Acts on a snapshot ref.** Re-snapshot after navigation or a stale-ref error. See [built-in browser](https://orca.dev/docs/cli/reference#built-in-browser).

### Screenshot
<!-- {: .-snippet} -->

```bash
orca screenshot --worktree active --json
orca full-screenshot --worktree active --json
```
<!-- {: data-highlight="full-screenshot"} -->

**Captures the active tab.** `full-screenshot` captures the entire scrollable page. See [built-in browser](https://orca.dev/docs/cli/reference#built-in-browser).

### Emulate a phone
<!-- {: .-snippet} -->

```bash
orca set device --name "iPhone 12" \
  --worktree active --json
orca screenshot --worktree active --json
```
<!-- {: data-highlight='--name "iPhone 12"'} -->

**Switches the viewport.** Device profiles apply to the active tab for responsive checks. See [device emulation](https://orca.dev/docs/cli/reference#built-in-browser).
