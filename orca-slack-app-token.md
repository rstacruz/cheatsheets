---
title: How to set up Orca's Slack App Configuration Token
link_title: Set up Orca Slack token
subtitle: Connect a workspace once
logo: { set: icon-park-outline, name: key }
category: Agent IDEs
layout: snippet
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Slack connector
    url: https://orca.dev/docs/bots/connectors#slack
  - title: Bot security
    url: https://orca.dev/docs/bots/security
---

## Slack
<!-- {: .-snippets} -->

### Generate in Slack
<!-- {: .-snippet} -->

```text
Slack → Your App Configuration Tokens
  → Generate Token
```
<!-- {: data-highlight="Generate Token"} -->

**Creates a workspace token.** Pick the workspace, then copy the Refresh Token (`xoxe-`). See [Slack connector](https://orca.dev/docs/bots/connectors#slack).

### Paste in Orca
<!-- {: .-snippet} -->

```text
Bot → Connectors → Slack → paste token
```
<!-- {: data-highlight="Connectors → Slack"} -->

**Reuses it for later bots.** Orca Cloud stores one encrypted token per workspace. See [Slack connector](https://orca.dev/docs/bots/connectors#slack).

### Replace or forget
<!-- {: .-snippet} -->

```text
Settings → Bots → Slack workspaces → Forget
```
<!-- {: data-highlight="Forget"} -->

**Leaves existing bots in Slack.** New bots in that workspace need a new token. See [Bot security](https://orca.dev/docs/bots/security#take-access-back).
