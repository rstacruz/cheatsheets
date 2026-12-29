---
title: How to trigger a Paseo Hub agent with a webhook
link_title: Paseo Hub webhook triggers
subtitle: Start runs from HTTP POST
logo: { src: /assets/logos/paseo.svg, mono: true }
category: Agents
layout: snippet
parent: /paseo-hub
description: "Set `webhook.received` in a trigger to accept authenticated HTTP POSTs and queue an agent run for each delivery."
last_verified_with: "Paseo Hub 0.12.0, Paseo CLI 0.23.0."
created_at: 2026-11-28
updated: 2026-12-30
last_verified_at: 2026-12-30
links:
  - title: Inbound webhooks
    url: https://paseo.sh/docs/hub/triggers/webhooks
  - title: Hub activity
    url: https://paseo.sh/docs/hub/activity
---

## Inbound webhooks
<!-- {: .-snippets} -->

### Define a webhook trigger
<!-- {: .-snippet} -->

```yaml
name: alert-handler
on:
  webhook.received: {}
run:
  target:
    daemon: devbox
    cwd: /workspace/project
  agent:
    provider: codex
    mode: full-access
  continuation: { mode: new }
  prompt: Investigate this alert and finish.
```
<!-- {: data-highlight="webhook.received"} -->

**Accepts authenticated POSTs.** Every delivery appears in Activity under `webhook.received`. See [Inbound webhooks](https://paseo.sh/docs/hub/triggers/webhooks).

### Send a request
<!-- {: .-snippet} -->

```sh
curl -X POST "$WEBHOOK_URL" \
  -H "Authorization: Bearer $WEBHOOK_SECRET" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: alert-123" \
  -d '{"alert":"Disk usage over 95%"}'
```
<!-- {: data-highlight="curl -X POST"} -->

**Retries reuse the run.** A `202` response queues the agent with the body framed as untrusted data. See [Send a webhook request](https://paseo.sh/docs/hub/triggers/webhooks).

### Rotate the secret
<!-- {: .-snippet} -->

```text
Triggers → alert-handler → Rotate secret
```
<!-- {: data-highlight="Rotate secret"} -->

**Invalidates the old secret.** Copy the new value immediately; redeploying the same trigger name keeps the endpoint. See [Create or rotate the webhook secret](https://paseo.sh/docs/hub/triggers/webhooks).

### Check failures
<!-- {: .-snippet} -->

```text
400  invalid body or key
401  bad Bearer secret
403  allowance exhausted
409  trigger disabled
413  body over 32 KiB
429  over 60 deliveries/min
```

**Diagnoses delivery errors.** Hub returns `202` only when the run is queued. See [Request limits and responses](https://paseo.sh/docs/hub/triggers/webhooks).
