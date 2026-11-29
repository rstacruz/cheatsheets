---
title: How to inspect Orca bot webhook calls
link_title: Orca bot webhooks
subtitle: Read what a hook received
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
links:
  - title: Webhooks
    url: https://orca.dev/docs/bots/connectors#webhooks
---

## Webhooks
<!-- {: .-snippets} -->

### List hooks
<!-- {: .-snippet} -->

```bash
orca webhooks list --bot scout
```
<!-- {: data-highlight="webhooks list"} -->

**Lists a bot's hooks.** Open one with `orca webhooks show --hook <id>` for its automation, state and last call; no command prints the URL. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Show one call
<!-- {: .-snippet} -->

```bash
orca webhooks calls --hook <hook-id> \
  --call <call-id> --json
```
<!-- {: data-highlight="webhooks calls"} -->

**Shows a call as sent.** The hook's key is removed; an ignored call prints why it was ignored. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).
