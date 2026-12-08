---
title: How to run Grok Build CLI as an ACP server
link_title: Grok Build ACP server
subtitle: Serve editors over stdio
logo: { src: /assets/logos/grok-build-v2.svg, mono: true }
category: Agents
layout: snippet
parent: /grok-build-cli
description: 'Run `grok agent stdio` to speak JSON-RPC over stdin/stdout; authenticate first with `grok login` or the `XAI_API_KEY` environment variable.'
last_verified_with: "Grok Build CLI 2.0.13."
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
links:
  - title: Grok Build CLI cheatsheet
    url: /grok-build-cli
  - title: Headless & scripting
    url: https://docs.grok.com/build/cli/headless-scripting
  - title: CLI reference
    url: https://docs.grok.com/build/cli/reference
---

## Serve over ACP
<!-- {: .-snippets} -->

### Start the server
<!-- {: .-snippet} -->

```bash
grok agent stdio
```
<!-- {: data-highlight="grok agent stdio"} -->

**Runs an ACP agent.** JSON-RPC goes over stdin/stdout; `session/update` streams assistant text. See [ACP](https://docs.grok.com/build/cli/headless-scripting#acp).

### Authenticate first
<!-- {: .-snippet} -->

```bash
grok login
export XAI_API_KEY="xai-..."
```
<!-- {: data-highlight="XAI_API_KEY"} -->

**Authenticates clients.** ACP uses a cached login or the API key; `session/prompt` returns completion metadata. See [ACP](https://docs.grok.com/build/cli/headless-scripting#acp).
