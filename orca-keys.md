---
title: Orca keys
subtitle: Bot webhook keys and tokens
logo: { set: icon-park-outline, name: key }
category: Agent IDEs
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
tier: t1
fragments:
  - "webhook.call"
  - "orcawh_"
  - "orca webhooks"
  - "wh_"
  - "Copy URL"
  - "Rotate key…"
  - "24 hours"
  - "Delete hook…"
  - "Add a signature…"
  - "xoxe-"
  - "webhooks calls"
  - "webhooks check"
  - "Reveal"
  - "Signing secret"
  - "Pause"
  - "Sample call"
  - "Orca Cloud"
keywords:
  - Orca webhook
  - webhook key
  - rotate key
  - signing secret
  - Slack configuration token
  - Composio key
  - MCP secrets
intro: |
  Orca bot automations can start from webhooks. This reference covers webhook keys, signing secrets, connector tokens, and safe rotation.
links:
  - title: Bot connectors
    url: https://orca.dev/docs/bots/connectors
  - title: Bot security
    url: https://orca.dev/docs/bots/security
  - title: CLI reference
    url: https://orca.dev/docs/cli/reference
  - title: GitHub repository
    url: https://github.com/stablyai/orca
---

## Webhook keys

### Create a webhook

```bash
orca automations create --name "Deploy pings" \
  --bot Scout --prompt "Answer the deploy question" \
  --on "webhook.call"
```
<!-- {: data-highlight="webhook.call"} -->

Creating the automation also creates its hook. To make one from chat, tell the bot `Set up a webhook that…`; the same automation card then shows **Copy URL**.

See: [Webhooks](https://orca.dev/docs/bots/connectors#webhooks)

### Copy the URL

```text
Bot → Connectors → Webhooks → Copy URL
```
<!-- {: data-highlight="Copy URL"} -->

The URL ends in `/hooks/wh_…/orcawh_…`; the last segment is the key. **Copy URL** fetches it without showing it; **Reveal** shows it on the automation card. Never rebuild it from a hook id.

See: [Bot connectors](https://orca.dev/docs/bots/connectors)

### Call it

```bash
curl -fsS -X POST "$ORCA_WEBHOOK_URL" \
  -H 'Content-Type: application/json' \
  -d '{"action":"opened","repo":"acme/web"}'
```
<!-- {: data-highlight="curl -fsS -X POST"} -->

A `200` receipt means the call was accepted, not that the run finished. The `status` is `queued`, `ignored`, `duplicate`, or `paused`.

See: [Webhooks](https://orca.dev/docs/bots/connectors#webhooks)

### List hooks

```bash
orca webhooks list --bot Scout
```
<!-- {: data-highlight="orca webhooks list"} -->

The CLI shows each hook id, state, and last call, never the URL or key. `orca webhooks show --hook wh_…` reads one hook; `orca webhooks calls --hook wh_…` lists its calls.

See: [CLI reference](https://orca.dev/docs/cli/reference)

## Rotate and revoke

### Rotate a key

```text
Bot → Connectors → Webhooks → Rotate key…
```
<!-- {: data-highlight="Rotate key…"} -->

The URL gets a new key. **Keep the old key working for 24 hours** lets senders overlap; **Stop the old key now** invalidates it at once and cancels waiting calls.

See: [Webhooks](https://orca.dev/docs/bots/connectors#webhooks)

### Pause or delete

| Action | Effect |
| --- | --- |
| `Pause` | Stops new runs; the URL and key still work |
| `Delete hook…` | Revokes the URL and cancels waiting calls |
<!-- {: .-headers} -->

Deleting the only trigger also offers **Delete both**, which removes the automation and its run history. A new webhook gets a new URL.

See: [Webhooks](https://orca.dev/docs/bots/connectors#webhooks)

### Read the call log

```bash
orca webhooks calls --hook wh_7Kx2pQ9mZbV4tL1r
```
<!-- {: data-highlight="orca webhooks calls"} -->

Each row shows the call id, state, and run id. Add `--call <id>` to print the caller's body with the key scrubbed. A sample call starts a real run and skips signature checks, so test before adding one.

See: [CLI reference](https://orca.dev/docs/cli/reference)

## Signing secrets

### Add a signature

```text
Bot → Connectors → Webhooks → Add a signature…
```
<!-- {: data-highlight="Add a signature…"} -->

Pick the sender, then paste its secret or generate one where offered. Once saved, Orca accepts only calls signed with that secret, so a leaked URL alone cannot start the automation.

See: [Bot security](https://orca.dev/docs/bots/security#take-access-back)

### Supported senders

| Sender | Secret |
| --- | --- |
| Standard Webhooks | Orca makes one, or paste yours |
| GitHub | Orca makes one |
| Sentry, Linear, PagerDuty, Stripe | Paste the sender's |
<!-- {: .-headers} -->

Orca Cloud verifies each sender's own signature. Changing the secret replaces it with no overlap, so update the sender in the same pass.

See: [Webhooks](https://orca.dev/docs/bots/connectors#webhooks)

## Other keys

### Slack app token

```text
Slack → Your App Configuration Tokens → Generate Token
```
<!-- {: data-highlight="Generate Token"} -->

Copy the **Refresh Token** (`xoxe-`), not the Access Token beside it. Paste it under the bot's **Connectors → Slack**. Orca Cloud keeps one encrypted token per workspace.

See: [Slack setup](https://orca.dev/docs/bots/connectors#slack)

### GitHub

```bash
gh auth status
```
<!-- {: data-highlight="gh auth status"} -->

Orca uses the `gh` login on the machine running Orca; there is no Orca token to rotate. The bot's GitHub connector uses the Orca app instead, managed under **Settings → GitHub**.

See: [GitHub connector](https://orca.dev/docs/bots/connectors#github)

### Linear

```bash
printf %s "$LINEAR_API_KEY" | \
  orca linear connect
```
<!-- {: data-highlight="orca linear connect"} -->

Each Orca host keeps its own Linear connection. Add `--environment build-vm` to connect a headless server or recipe VM.

See: [CLI reference](https://orca.dev/docs/cli/reference#linear)

### Composio and MCP

```bash
orca bot tools add https://mcp.example.com/sse \
  --name docs --bot Scout
```
<!-- {: data-highlight="orca bot tools add"} -->

Composio keys live in the bot's **Connectors** tab; Orca keeps them, and the bot never sees them. MCP web headers are encrypted and injected per call; command-server keys sit in settings readable only by your user.

See: [Bot security](https://orca.dev/docs/bots/security#secrets)

## Environment and safety

### CLI name

```bash
orca status --json
```
<!-- {: data-highlight="orca status"} -->

If `orca` is another program, use `orca-ide` on Linux or set `ORCA_CLI_COMMAND` to Orca's binary.

See: [Orca CLI overview](https://orca.dev/docs/cli/overview)

### Sender environment

```bash
# .env — keep out of git
ORCA_WEBHOOK_URL='<paste Copy URL>'
ORCA_WEBHOOK_SECRET='<paste signing secret>'
```
<!-- {: data-highlight="ORCA_WEBHOOK_URL; ORCA_WEBHOOK_SECRET"} -->

Load it with `set -a; . ./.env; set +a`, or use your secret manager. Never commit the file or paste the URL into a ticket.

See: [Bot security](https://orca.dev/docs/bots/security#secrets)

### Where keys live

| Secret | Stored by |
| --- | --- |
| Webhook URL and key | Orca Cloud; CLI never prints it |
| Signing secret | Orca Cloud; generated ones are copy-only |
| Slack configuration token | Orca Cloud, encrypted per workspace |
| Google and Composio sign-ins | Host keychain, or a `0600` file |
| MCP web headers | Encrypted; injected by Orca |
| MCP command env | Bot settings, readable by your user |
<!-- {: .-headers} -->

See: [Bot security](https://orca.dev/docs/bots/security#secrets)

### If a key leaks

- **Webhook URL:** **Rotate key…** → **Stop the old key now**.
- **Signing secret:** **Change…** to a new secret; old signatures stop working.
- **Slack token:** **Settings → Bots → Slack workspaces → Forget**.
- **GitHub or Linear token:** revoke it at the provider, then reconnect.
- **Unsure:** check `orca webhooks calls` for calls you did not send; delete the hook.

A hook starts at most 200 runs an hour; an account, 300. Orca Cloud can keep webhook bodies for up to 7 days.

See: [Bot security](https://orca.dev/docs/bots/security#take-access-back)

## Also see

- [Orca cheatsheet](./orca)
- [Orca CLI cheatsheet](./orca-cli)
- [Orca Bots cheatsheet](./orca-bots)
<!-- {: .-also-see} -->
