---
title: How to add a custom provider to MiniMax Code
link_title: Add a MiniMax Code provider
subtitle: Connect a BYOK model
logo: { src: /assets/logos/minimax.svg }
category: Agents
layout: snippet
parent: /minimax-code
description: 'Use `mcode provider add` with a base URL, API format, and model; keep the key in `MCODE_PROVIDER_API_KEY`.'
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "MiniMax Code CLI 0.8.8."
links:
  - title: Configuration and models
    url: https://agent.minimax.io/docs/cli/configuration
  - title: MiniMax Code cheatsheet
    url: /minimax-code
---

## Custom providers
<!-- {: .-snippets} -->

### Register a provider
<!-- {: .-snippet} -->

```bash
export MCODE_PROVIDER_API_KEY="your-api-key"

mcode provider add \
  --name "My compatible service" \
  --base-url "https://api.example.com/v1" \
  --api-format openai-completions \
  --model "model-id" \
  --use
```
<!-- {: data-highlight="mcode provider add"} -->

**Registers a BYOK provider.** Formats include `openai-completions` and `anthropic-messages`; `--use` selects the first model. See [custom providers](https://agent.minimax.io/docs/cli/configuration#custom-providers).

### Use a MiniMax API key
<!-- {: .-snippet} -->

```bash
export MCODE_PROVIDER_API_KEY="minimax-key"
mcode provider set-minimax-key
```
<!-- {: data-highlight="mcode provider set-minimax-key"} -->

**Saves a MiniMax API key.** Use `--api-key-env <name>` for a different variable. See [credentials](https://agent.minimax.io/docs/cli/configuration#sign-in-and-minimax-credentials).

### Test a provider
<!-- {: .-snippet} -->

```bash
mcode provider test <provider-id> \
  --model <model-id>
```
<!-- {: data-highlight="mcode provider test"} -->

**Checks a configured model.** `mcode provider list --json` shows the IDs; `provider test` covers custom providers. See [provider commands](https://agent.minimax.io/docs/cli/reference#provider-commands).

### Remove a provider
<!-- {: .-snippet} -->

```bash
mcode provider remove <provider-id> --yes
```
<!-- {: data-highlight="mcode provider remove"} -->

**Deletes a custom provider.** The `--yes` flag skips confirmation. See [provider commands](https://agent.minimax.io/docs/cli/reference#provider-commands).
