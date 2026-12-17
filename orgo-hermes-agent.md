---
title: How to run Hermes Agent on an Orgo computer
link_title: Orgo Hermes Agent
subtitle: Launch Hermes from a template
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
layout: snippet
parent: /orgo
description: 'Launch the curated Hermes template with `orgo computers create --name hermes --template hermes-agent` and set an `ANTHROPIC_API_KEY` secret.'
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo 2.6.0, Hermes Agent template system/hermes-agent@1.1.16."
links:
  - title: Hermes Agent guide
    url: https://docs.orgo.ai/guides/hermes
  - title: Templates
    url: https://docs.orgo.ai/guides/templates/introduction
---

## Run Hermes Agent
<!-- {: .-snippets} -->

### Launch the template
<!-- {: .-snippet} -->

```bash
orgo computers create \
  --name hermes --template hermes-agent
```
<!-- {: data-highlight="--template hermes-agent"} -->

**Boots a configured Hermes computer.** The template includes Hermes installed with its gateway supervised, and runs on 2 vCPU with 8 GB of RAM. See [Hermes Agent](https://docs.orgo.ai/guides/hermes).

### Give Hermes a model
<!-- {: .-snippet} -->

```bash
orgo secrets set ANTHROPIC_API_KEY
```
<!-- {: data-highlight="orgo secrets set"} -->

**Sets the model key.** A workspace secret named `ANTHROPIC_API_KEY` is written into Hermes' env file at launch; without one, Orgo's models are used. See [Hermes Agent](https://docs.orgo.ai/guides/hermes).

### Restart the gateway
<!-- {: .-snippet} -->

```bash
supervisorctl restart hermes-gateway
```
<!-- {: data-highlight="supervisorctl restart hermes-gateway"} -->

**Picks up messaging settings.** Run `hermes gateway setup` in the computer's terminal, then restart the supervised gateway so the template keeps it running. See [Hermes Agent](https://docs.orgo.ai/guides/hermes).
