---
title: How to connect an agent to T3 Code
link_title: Connect agent to T3 Code
subtitle: Provider setup in T3 Code
category: Agent IDEs
layout: snippet
parent: /t3-code
description: "Run `claude auth login` or `codex login` on the host machine, then enable the CLI in Settings → Providers in T3 Code."
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "T3 Code CLI 0.1.13."
last_verified_at: 2026-12-06
keywords: [T3 Code providers, Claude Code, Codex login]
links:
  - title: Provider setup
    url: https://t3.codes/docs/install#providers
  - title: T3 Code cheatsheet
    url: /t3-code
---

## Connect a provider
<!-- {: .-snippets} -->

### Sign in on the host
<!-- {: .-snippet} -->

```sh
# Claude Code
claude auth login
```

```sh
# Codex CLI
codex login
```

**Uses your existing subscription.** T3 Code drives the CLIs installed on the host; it does not resell tokens. See [Providers](https://t3.codes/docs/install#providers).

### Enable the provider
<!-- {: .-snippet} -->

```text
Settings → Providers → select the environment
Enable the signed-in CLI
New thread → model picker → choose provider
```

**Turns the signed-in CLI on.** The provider then appears in the model picker for new threads. See [User guide](https://t3.codes/docs).

### Fix a missing CLI
<!-- {: .-snippet} -->

```text
Settings → Providers → <provider>
Binary path → /absolute/path/to/cli
Use Update now on an outdated provider card
```

**Helps version managers.** T3 Code cannot find CLIs that are absent from the server's `PATH`. See [Providers](https://t3.codes/docs/install#providers).

### Extend the probe timeout
<!-- {: .-snippet} -->

```sh
T3CODE_CODEX_PROBE_TIMEOUT_MS=60000 t3 serve
```
<!-- {: data-highlight="T3CODE_CODEX_PROBE_TIMEOUT_MS"} -->

**Raises the provider check timeout.** Set the matching variable for another provider and restart the server. See [Provider check timeouts](https://t3.codes/docs/install#provider-check-timeouts).
