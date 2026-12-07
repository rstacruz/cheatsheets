---
title: How to scaffold an OpenUI app
link_title: Scaffold an OpenUI app
subtitle: Create a generative UI starter
category: Agents
layout: snippet
parent: /openui
description: 'Run `npx @openuidev/cli@latest create --name my-app` to scaffold a Next.js generative UI agent with streaming and a component library.'
last_verified_with: "@openuidev/cli 0.6.3."
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2026-12-07
fragments:
  - "@openuidev/cli"
  - "openui create"
  - "--name"
  - "--backend-"
  - "vercel-ai-sdk"
  - "langgraph"
  - "--example"
  - "--no-interactive"
  - "--no-install"
  - "-i"
  - "generate-api-key"
  - ".env"
links:
  - title: OpenUI cheatsheet
    url: /openui
  - title: CLI reference
    url: https://www.openui.com/docs/api-reference/cli
  - title: Getting started
    url: https://www.openui.com/docs/getting-started
---

## Scaffold

<!-- {: .-snippets} -->

### Start a project

<!-- {: .-snippet} -->

```bash
npx @openuidev/cli@latest create --name my-app
```
<!-- {: data-highlight="create"} -->

**Scaffolds an app.** The CLI prompts for a backend framework, installs dependencies, and can start the dev server. See [Getting started](https://www.openui.com/docs/getting-started).

### Pick a backend

<!-- {: .-snippet} -->

```bash
npx @openuidev/cli@latest create my-app \
  --backend-framework vercel-ai-sdk \
  --no-interactive
```
<!-- {: data-highlight="--backend-framework"} -->

**Chooses the agent stack.** `langgraph` is the default; `vercel-ai-sdk` and `vercel-eve` are alternatives. `--no-interactive` never prompts. See [CLI reference](https://www.openui.com/docs/api-reference/cli#create).

### Start from an example

<!-- {: .-snippet} -->

```bash
npx @openuidev/cli@latest create \
  --example shadcn
```
<!-- {: data-highlight="--example"} -->

**Uses a catalog example.** `--example` cannot be combined with `--backend-framework`. See [OpenUI examples](https://github.com/thesysdev/openui/tree/main/examples).

### Add a Gateway key

<!-- {: .-snippet} -->

```bash
npx @openuidev/cli@latest generate-api-key
```
<!-- {: data-highlight="generate-api-key"} -->

**Writes the key to `.env`.** Run it from the new project directory and keep the key server-side. See [Getting started](https://www.openui.com/docs/getting-started#3-call-a-model).
