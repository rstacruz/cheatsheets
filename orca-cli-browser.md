---
title: How to automate Orca's built-in browser
link_title: Automate Orca's browser
subtitle: Drive pages from the CLI
description: Drive the built-in browser with `orca goto`, `orca snapshot`, `orca click --element`, and `orca fill`; re-snapshot after each navigation.
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
layout: snippet
parent: /orca-cli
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
# open a page
orca goto --url http://localhost:3000 \
  --worktree active --json
```

```bash
# refs for the page
orca snapshot --worktree active --json
```
<!-- {: data-highlight="orca snapshot"} -->

**Loads a page, lists refs.** Refs such as `@e3` come from the latest snapshot. See [built-in browser](https://orca.dev/docs/cli/reference#built-in-browser).

### Click and fill
<!-- {: .-snippet} -->

```bash
# act on a ref
orca click --element @e3 --worktree active \
  --json
```
<!-- {: data-highlight="--element @e3"} -->

```bash
# type into a field
orca fill --element @e1 \
  --value "me@example.com" --json
```
<!-- {: data-highlight="orca fill" } -->

**Acts on a snapshot ref.** Re-snapshot after navigation or a stale-ref error. See [built-in browser](https://orca.dev/docs/cli/reference#built-in-browser).

### Screenshot
<!-- {: .-snippet} -->

```bash
# viewport capture
orca screenshot --worktree active --json
```

```bash
# whole page
orca full-screenshot --worktree active --json
```
<!-- {: data-highlight="full-screenshot"} -->

**Captures the active tab.** `full-screenshot` captures the entire scrollable page. See [built-in browser](https://orca.dev/docs/cli/reference#built-in-browser).

### Emulate a phone
<!-- {: .-snippet} -->

```bash
# switch viewport
orca set device --name "iPhone 12" \
  --worktree active --json
```
<!-- {: data-highlight="set device" } -->

```bash
# device-sized capture
orca screenshot --worktree active --json
```

**Switches the viewport.** Device profiles apply to the active tab for responsive checks. See [device emulation](https://orca.dev/docs/cli/reference#built-in-browser).
