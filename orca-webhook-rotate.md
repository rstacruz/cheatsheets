---
title: How to rotate an Orca webhook key
link_title: Rotate an Orca webhook key
subtitle: Replace a hook URL safely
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

## Rotating
<!-- {: .-snippets} -->

### Rotate with overlap
<!-- {: .-snippet} -->

```text
Bot → Connectors → Webhooks → Rotate key…
```
<!-- {: data-highlight="Rotate key…"} -->

**Overlaps for 24 hours.** The default keeps both URLs working while you update every sender. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Stop the old key
<!-- {: .-snippet} -->

```text
Rotate key… → Stop the old key now
```
<!-- {: data-highlight="Stop the old key now"} -->

**Revokes it immediately.** Waiting calls are cancelled; use this when the URL leaked. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Update the sender
<!-- {: .-snippet} -->

```bash
export ORCA_WEBHOOK_URL='<new Copy URL>'
```
<!-- {: data-highlight="ORCA_WEBHOOK_URL"} -->

**Updates every sender.** Copy the new URL into each sender before the overlap ends. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).
