---
title: How to pause or delete an Orca bot webhook
link_title: Pause or delete a webhook
subtitle: Stop calls, keep the bot
logo: { set: icon-park-outline, name: key }
category: Agent IDEs
layout: snippet
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Bot connectors
    url: https://orca.dev/docs/bots/connectors#webhooks
  - title: Bot security
    url: https://orca.dev/docs/bots/security
---

## Revoking
<!-- {: .-snippets} -->

### Pause the hook
<!-- {: .-snippet} -->

```text
Bot → Connectors → Webhooks → Pause
```
<!-- {: data-highlight="Pause"} -->

**Stops new runs.** The URL and key keep working, so Resume is instant. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Delete the hook
<!-- {: .-snippet} -->

```text
Bot → Connectors → Webhooks → Delete hook…
```
<!-- {: data-highlight="Delete hook…"} -->

**Revokes the URL.** Waiting calls are cancelled and a new webhook gets a new URL. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Delete the automation
<!-- {: .-snippet} -->

```text
Delete hook… → Delete both
```
<!-- {: data-highlight="Delete both"} -->

**Removes the automation too.** Use it when the webhook is the only trigger and its run history is no longer needed. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).
