---
title: ARTEX
subtitle: Autonomous penetration testing platform
logo: { src: /assets/logos/artex.svg }
category: Security
keywords:
  - ARTEX
  - ARTEX pentest
  - autonomous penetration testing
  - artex docker
  - artex install
created_at: 2026-12-17
updated: 2026-12-17
tier: t1
last_verified_at: 2026-12-17
last_verified_with: "ARTEX 0.7.2."
fragments:
  - "127.0.0.1:8787"
  - "localhost:8787"
  - "docker compose"
  - "Setup token"
  - "/api/health"
  - "install.sh"
  - "artex-runner"
  - "artex-worker"
  - ":8788"
  - "OPENAI_API_KEY"
  - "/setup"
  - "artex-egress-pr"
intro: |
  [ARTEX](https://github.com/BaaRai/ARTEX) is a self-hosted, model-agnostic AI pentesting system whose findings stay bound to captured HTTP evidence.
links:
  - title: Install guide
    url: https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md
  - title: GitHub repository
    url: https://github.com/BaaRai/ARTEX
  - title: Releases
    url: https://github.com/BaaRai/ARTEX/releases
  - title: Operations
    url: https://github.com/BaaRai/ARTEX/blob/main/docs/OPS.md
---

## Quick start

### Install with the script

```bash
git clone https://github.com/BaaRai/ARTEX.git
cd ARTEX
./install.sh
```

Choose all-Docker; on Linux the script installs Docker when missing, writes `.env`, and builds the console, runner and sandbox images.

See: [Install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md)

### Get the setup token and log in

```bash
docker compose logs artex | grep "Setup token"
```
<!-- {: data-highlight="Setup token"} -->

Open http://localhost:8787, paste the token at `/setup`, and choose the console password.

See: [Quick start](https://github.com/BaaRai/ARTEX/blob/main/README.md#quick-start)

### Check the stack

```bash
docker compose ps
curl -sS http://127.0.0.1:8787/api/health
```
<!-- {: data-highlight="/api/health"} -->

`/api/health` answers without a session; `postgres` and `artex` must show running, not restarting.

See: [Install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md)

### Configure an LLM provider

![System → LLM lists provider profiles, with Pool settings and Create at the top](/assets/illustrations/artex-llm-profiles.png "Cropped from ARTEX screenshots · © BaaRai/ARTEX contributors · AGPL-3.0.")
<!-- {: .-figure } -->

#### In the UI

- Open **System → LLM** and add a profile: Anthropic, OpenAI-compatible, Bedrock gateway, or keyless Ollama
- Test the connection, then pick the profile when creating a task

#### In .env

```bash
ANTHROPIC_API_KEY=sk-...
OPENAI_API_KEY=sk-...
```
<!-- {: data-highlight="ANTHROPIC_API_KEY; OPENAI_API_KEY"} -->

In an LLM profile, Anthropic base URLs omit `/v1`; OpenAI-compatible ones end in `/v1`. Local Ollama needs its exact `host:port` in `ARTEX_LLM_PRIVATE_ENDPOINTS`.

See: [Configuration](https://github.com/BaaRai/ARTEX/blob/main/README.md#configuration)

### Create a task

![Current tasks shows each goal with status, progress, findings, and the New task button](/assets/illustrations/artex-tasks.png "Cropped from ARTEX screenshots · © BaaRai/ARTEX contributors · AGPL-3.0.")
<!-- {: .-figure } -->

- Link a company or assets, then set **scope** rows for the target
- Write the goal; the planner splits it into *intents* — one planned step each, claimed by one worker
- Pick an LLM profile (or chain) and start the task
- Tool calls can pause for approval; **Turbo** (per-task, off by default) accepts approval requests automatically, but deny rules and persistent changes (custom tools, MCP servers, skills) still wait for an operator

Assets outside the declared scope are not explored; the target gate can also refuse unapproved declared targets.

See: [How it works](https://github.com/BaaRai/ARTEX/blob/main/README.md#how-it-works), [Shannon cheatsheet](./shannon)

## Run a pentest

### Review findings and evidence

![Findings table shows severity, evidence counts, status, and Retest and Deepen actions](/assets/illustrations/artex-findings.png "Cropped from ARTEX screenshots · © BaaRai/ARTEX contributors · AGPL-3.0.")
<!-- {: .-figure } -->

- Open a finding to see its bound request/response capture
- A finding is `verified` only with proof and verbatim evidence quotes
- Run **retest** to re-check a fix: `Still reproducible`, `Fixed`, or `Inconclusive`

Original evidence and reports stay attached after a retest, so a fixed finding keeps its proof trail.

See: [Evidence, not chat logs](https://github.com/BaaRai/ARTEX/blob/main/README.md#evidence-not-chat-logs)

### What the stack runs

![The console talks to PostgreSQL while the runner spawns a worker and egress proxy per task](/assets/illustrations/artex-stack.svg "One console, one database, sandboxed workers per task.")
<!-- {: .-figure } -->

| Service | Role |
| --- | --- |
| `postgres` | Asset and exploration graphs |
| `artex` | Console/API :8787, recording proxy :8788 |
| `artex-runner` | Spawns per-task workers |
| `artex-worker` | Sandboxed agent execution |
| `artex-egress-proxy` | Task egress and scope checks |
<!-- {: .-headers} -->

Worker and egress services are build-only: the runner starts one of each per task, so a plain `up --build` never builds their images.

See: [Sandbox](https://github.com/BaaRai/ARTEX/blob/main/docs/SANDBOX.md)
