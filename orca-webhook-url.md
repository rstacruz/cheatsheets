---
title: How to find an Orca bot webhook URL
link_title: Find an Orca webhook URL
subtitle: Copy without exposing the key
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

## Finding
<!-- {: .-snippets} -->

### Copy from the card
<!-- {: .-snippet} -->

```text
Bot → Connectors → Webhooks → Copy URL
```
<!-- {: data-highlight="Copy URL"} -->

**Copies without showing.** Orca fetches the full URL, key included, and puts it on the clipboard. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### Reveal on the chat card
<!-- {: .-snippet} -->

```text
Webhook card → Reveal
```
<!-- {: data-highlight="Reveal"} -->

**Shows it on screen.** The Webhooks row copies the URL but does not offer Reveal. See [Webhooks](https://orca.dev/docs/bots/connectors#webhooks).

### List from the CLI
<!-- {: .-snippet} -->

```bash
orca webhooks list --bot Scout
```
<!-- {: data-highlight="orca webhooks list"} -->

**Never prints the key.** Use the card when you need the URL itself. See [CLI reference](https://orca.dev/docs/cli/reference).
