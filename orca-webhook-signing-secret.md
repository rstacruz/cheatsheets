---
title: How to add a signing secret to an Orca webhook
link_title: Add an Orca webhook signature
subtitle: Require signed webhook calls
logo: { set: icon-park-outline, name: key }
category: Agent IDEs
layout: snippet
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Bot security
    url: https://orca.dev/docs/bots/security#take-access-back
  - title: Bot connectors
    url: https://orca.dev/docs/bots/connectors#webhooks
---

## Signing
<!-- {: .-snippets} -->

### Add the secret
<!-- {: .-snippet} -->

```text
Bot → Connectors → Webhooks → Add a signature…
```
<!-- {: data-highlight="Add a signature…"} -->

**Requires a signed call.** Pick the sender, then paste its secret or generate one. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Pick the sender
<!-- {: .-snippet} -->

```text
Standard Webhooks  generate or paste
GitHub             generate only
Sentry             paste the sender's
Linear             paste the sender's
PagerDuty          paste the sender's
Stripe             paste the sender's
```

**Matches the sender's scheme.** Orca Cloud verifies each sender's own signature. See [Bot security](https://orca.dev/docs/bots/security#take-access-back).

### Change the secret
<!-- {: .-snippet} -->

```text
Add a signature… → Change…
```
<!-- {: data-highlight="Change…"} -->

**Replaces it with no overlap.** Update the sender in the same pass; old signatures stop working. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).
