---
title: How to install Weave Router for Codex
link_title: Weave Router for Codex
subtitle: Route Codex through Weave
logo: { src: /assets/logos/weave-router.svg }
category: Agents
layout: snippet
parent: /weave-router
description: 'Run `npx @weave-os/router --codex` to route Codex through Weave Router as `weave-auto`; run `off --codex` to return to your ChatGPT login.'
last_verified_with: "Weave Router 0.2.44, @weave-os/router 0.2.44."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Codex CLI guide
    url: https://weaveos.com/router/codex
  - title: Weave Router cheatsheet
    url: ./weave-router
---

## Codex
<!-- {: .-snippets} -->

### Install for Codex
<!-- {: .-snippet} -->

```bash
# user scope
npx @weave-os/router --codex
```

```bash
# per-repo install; run Codex with CODEX_HOME set
CODEX_HOME=<repo>/.codex \
  npx @weave-os/router --codex --scope project
```
<!-- {: data-highlight="--codex; --scope project"} -->

**Adds the weave provider.** It patches `~/.codex/config.toml` with `model_provider = "weave"` and `model = "weave-auto"`, preserving your ChatGPT login. See the [Codex CLI guide](https://weaveos.com/router/codex).

### Switch Codex off and on
<!-- {: .-snippet} -->

```bash
# next session goes direct; config kept
npx @weave-os/router off --codex
```
<!-- {: data-highlight="router off"} -->

**Back to your ChatGPT login.** `$disable-routing` does the same from inside Codex, and selecting Weave Router in `/model` resumes routing; `on --codex` switches back too. See the [installation guide](https://github.com/weave-os/router/blob/main/install/README.md).

### Force a model with $fm
<!-- {: .-snippet} -->

```text
$fm <model-id>
$ufm
```
<!-- {: data-highlight="$fm"} -->

**Pins the session from Codex.** `$fm` (`$force-model`) applies even in automatic mode until `$ufm` clears it; Codex's native `/model` selection forces a model without writing an `$fm` pin. See the [installation guide](https://github.com/weave-os/router/blob/main/install/README.md).
