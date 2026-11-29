---
title: How to call an Orca bot webhook
link_title: Call an Orca webhook
subtitle: POST runs from scripts
logo: { set: icon-park-outline, name: key }
category: Agent IDEs
layout: snippet
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Bot connectors
    url: https://orca.dev/docs/bots/connectors#webhooks
  - title: CLI reference
    url: https://orca.dev/docs/cli/reference
---

## Sending
<!-- {: .-snippets} -->

### Send the call
<!-- {: .-snippet} -->

```bash
curl -fsS -X POST "$ORCA_WEBHOOK_URL" \
  -H 'Content-Type: application/json' \
  -d '{"action":"opened"}'
```
<!-- {: data-highlight="curl -fsS -X POST"} -->

**Posts one JSON body.** A 200 receipt only means the call was accepted. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Store the URL
<!-- {: .-snippet} -->

```bash
export ORCA_WEBHOOK_URL='<paste Copy URL>'
```
<!-- {: data-highlight="ORCA_WEBHOOK_URL"} -->

**Stores the credential.** The URL includes the key, so keep it in a secret manager, not a committed file. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Read the receipt
<!-- {: .-snippet} -->

```text
queued     accepted; the run will start
ignored    filters did not match
paused     the hook is paused
duplicate  the call was already accepted
```

**Receipts are not results.** `queued` means Orca accepted the call; follow the run in chat. See [CLI reference](https://orca.dev/docs/cli/reference).
