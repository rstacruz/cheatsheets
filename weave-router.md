---
title: Weave Router
subtitle: Model router for AI agents
logo: { src: /assets/logos/weave-router.svg }
category: API
tier: t1
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Weave Router 0.2.44, @weave-os/router 0.2.44."
fragments:
  - "@weave-os/router"
  - "--claude"
  - "--codex"
  - "--opencode"
  - "--copilot"
  - "--local"
  - "weave-auto"
  - "rk_..."
  - "/v1/messages"
  - "/v1/route"
  - "make full-setup"
  - "localhost:8080"
  - "/force-model"
  - "$fm <model>"
keywords:
  - weave-os/router
  - "@weave-os/router"
  - weave-auto
  - model router
  - rk_ router key
intro: |
  [Weave Router](https://weaveos.com/products/router) is a model router for coding agents: each prompt goes to a right-sized model, cutting cost, behind endpoints your tools already use.
links:
  - title: Documentation
    url: https://weaveos.com/router/quickstart
  - title: GitHub repository
    url: https://github.com/weave-os/router
  - title: Configuration reference
    url: https://github.com/weave-os/router/blob/main/docs/CONFIGURATION.md
  - title: Endpoint reference
    url: https://github.com/weave-os/router/blob/main/docs/ENDPOINTS.md
---

## Quick start
<!-- {: .-three-column} -->

### Install

```bash
npx @weave-os/router
```

Needs Node 18+. Opens hosted setup, prompts for tool/scope. Get an `rk_…` key there or in Weave dashboard → Settings → API keys.

See: [Router quickstart](https://weaveos.com/router/quickstart)

### Connect a tool

| Command                        | Tool          |
| ------------------------------ | ------------- |
| `npx @weave-os/router --claude`    | Claude Code   |
| `npx @weave-os/router --codex`     | Codex         |
| `npx @weave-os/router --opencode`  | opencode      |
| `npx @weave-os/router --copilot`   | Copilot CLI   |
| `npx @weave-os/router --pi`        | pi            |

Skip the prompts for a specific tool. Copilot instead adds `weave/auto` (the picker name for `weave-auto`) to `/model`; GitHub's own models stay listed.

See: [Installation guide](https://github.com/weave-os/router/blob/main/install/README.md)

### Use your own app

```python
base_url = "https://router.weaveos.com/v1"
api_key = "rk_..."
model = "weave-auto"
```

Endpoint change only: swap the base URL, use an `rk_` key, and send `weave-auto`. The router accepts Anthropic, OpenAI, and Gemini request formats and translates between them.

See: [Endpoint reference](https://github.com/weave-os/router/blob/main/docs/ENDPOINTS.md)

### Switch off and on

```bash
npx @weave-os/router off --claude
npx @weave-os/router on --claude
npx @weave-os/router status --codex
```
<!-- {: data-highlight="router off; router on; router status"} -->

`off` keeps the config, so `on` is instant; `--uninstall --claude` removes it. Reopen Claude Code after toggling — it reads the setting at launch.

See: [Installation guide](https://github.com/weave-os/router/blob/main/install/README.md)

### Force a model

#### Claude Code

```text
/force-model <model-id>
/unforce-model
```
<!-- {: data-highlight="/force-model"} -->

#### Codex

```text
$fm <model-id>
$ufm
```
<!-- {: data-highlight="$fm"} -->

A pin overrides automatic routing — in Codex, `$fm` pins even under `weave-auto`, until `$ufm`. If every provider for your pinned model is excluded, the request fails.

See: [Forcing a model](https://github.com/weave-os/router/blob/main/docs/CONFIGURATION.md#forcing-a-model-or-a-routing-cluster)

## Routing rules

### How a request flows

![A tool sends a weave-auto request to Weave Router, which picks a provider model and translates the reply back](/assets/illustrations/weave-router-request-flow.svg "The tool keeps its format; the router picks the model and translates both ways.")
<!-- {: .-figure } -->

| Hop               | What changes                      |
| ----------------- | --------------------------------- |
| Tool sends        | `weave-auto`; request format unchanged |
| Router sends      | Model picked; request translated |
| Provider returns  | Reply translated back             |
<!-- {: .-headers} -->

The next card applies exclusions, difficulty, pins, and planner savings to that pick.

See: [Endpoint reference](https://github.com/weave-os/router/blob/main/docs/ENDPOINTS.md)

### How routing picks a model

![Both turns in a session route to the same model](/assets/illustrations/weave-router-session-pin.svg "The session pin stores the first-routed model and reuses it on later turns.")
<!-- {: .-figure } -->

| Step | What happens |
| ---- | ------------ |
| 1 | Exclusions and context fit narrow the eligible set |
| 2 | HMM classifier sorts the turn by difficulty (`hmm_embedding`) |
| 3 | Session pin reuses the first-routed model, if there is one |
| 4 | Planner switches only when savings beat the cache-write cost |

The pin keeps a session on its first-routed model; titles and probes don't set it — each is scored on its own (`ROUTER_SESSION_PIN_ENABLED`, on by default).

See: [Routing](https://github.com/weave-os/router/blob/main/docs/CONFIGURATION.md#routing)

### Model names

| Model                 | Meaning                              |
| --------------------- | ------------------------------------ |
| `weave-auto`          | Default automatic routing            |
| `weave-auto-efficient` | Cheaper lane; managed hosting only   |
| `weave/auto`          | Name shown in opencode/Copilot pickers |

`weave-auto-efficient` has no `weave-auto` fallback. Unassigned, it returns `403`; switching lane mid-conversation returns `409` — start a new thread. Not listed in `/v1/models`.

See: [The efficient routing model](https://github.com/weave-os/router/blob/main/docs/CONFIGURATION.md#the-weave-auto-efficient-routing-model)

### Allow and exclude models

```bash
npx @weave-os/router models --claude
npx @weave-os/router models disable gpt-5.6 --claude
npx @weave-os/router models enable gpt-5.6 --claude
```
<!-- {: data-highlight="models disable; models enable"} -->

Exclusions are subtracted before routing — policy, pins, and failover stay off excluded models/providers, even with your own key (BYOK). Excluding everything eligible returns `503`.

See: [Provider and model exclusions](https://github.com/weave-os/router/blob/main/docs/CONFIGURATION.md#provider-and-model-exclusions)

### Preview a routing decision

```bash
curl https://router.weaveos.com/v1/route/chat/completions \
  -H 'Authorization: Bearer rk_...' \
  -H 'Content-Type: application/json' \
  --data-binary @- <<'JSON'
{"model":"weave-auto","messages":[{"role":"user","content":"Hi"}]}
JSON
```
<!-- {: data-highlight="/v1/route/chat/completions"} -->

Returns the decision (model, effort, provider, reason); no upstream call. Serving re-runs routing and may pick another model — check the served turn's `x-router-model` header.

See: [Endpoint reference](https://github.com/weave-os/router/blob/main/docs/ENDPOINTS.md)

## Endpoints and keys

### Inference endpoints
<!-- {: .-full-width} -->

| Endpoint                          | Format                            |
| --------------------------------- | --------------------------------- |
| `POST /v1/messages`               | Anthropic Messages, routed        |
| `POST /v1/chat/completions`       | OpenAI Chat Completions, routed   |
| `POST /v1/responses`              | OpenAI Responses, routed          |
| `POST /v1beta/models/:action`     | Gemini `generateContent`          |
| `POST /v1/route`                  | Decision only; no upstream call   |
| `GET /v1/models`                  | Anthropic passthrough             |
| `GET /readyz` · `GET /livez`      | Liveness and readiness checks     |
<!-- {: .-headers} -->

Streaming, tool calls, and vision are supported. Non-streaming responses carry `x-router-cost-usd` headers; streamed cost arrives as the `weave_cost` object on the final `message_delta`.

See: [Endpoint reference](https://github.com/weave-os/router/blob/main/docs/ENDPOINTS.md)

### Router keys (rk_)

| Where the key goes                       | Client                          |
| ---------------------------------------- | ------------------------------- |
| `Authorization: Bearer rk_...`           | curl and OpenAI-compatible apps |
| `X-Weave-Router-Key: rk_...`             | Installer-configured opencode/Copilot |
| `WEAVE_ROUTER_KEY=rk_...`                | Non-interactive installer (`--non-interactive`) |
<!-- {: .-headers} -->

An `rk_` key is scoped to one installation — its models, exclusions, and usage. Provider keys are separate credentials and never replace it.

See: [Get started](https://github.com/weave-os/router#get-started)

### Provider keys and BYOK

| Variable             | Effect                                              |
| -------------------- | --------------------------------------------------- |
| `OPENROUTER_API_KEY` | Recommended baseline; enables the full model pool   |
| `OPENROUTER_BASE_URL` | Any OpenAI-compatible endpoint instead of OpenRouter |
| `ANTHROPIC_API_KEY`  | Unset passes the client's own Anthropic auth through |
| `OPENAI_API_KEY`     | Enables the OpenAI provider                         |
| `GOOGLE_API_KEY`     | Enables the Gemini provider                         |
| `ROUTER_MODEL_ID_MAP` | Rewrites catalog IDs on the OpenRouter wire only   |
<!-- {: .-headers} -->

A provider registers only when its key is present. Per-installation BYOK keys live encrypted in the dashboard's Postgres, for that installation only.

See: [Provider API keys](https://github.com/weave-os/router/blob/main/docs/CONFIGURATION.md#provider-api-keys)

## Self-hosting

### Run it locally

```bash
git clone https://github.com/weave-os/router.git
cd router
echo 'OPENROUTER_API_KEY=sk-or-v1-...' >> .env.local
echo 'ROUTER_ADMIN_PASSWORD=replace-me' >> .env.local
make full-setup
```
<!-- {: data-highlight="make full-setup"} -->

Needs Docker, Go 1.26+, provider key. Starts router + Postgres (stub classifier) at `http://localhost:8080`, dashboard `/ui/`; setup prints the `rk_` key. Local-dev only — never deploy it.

See: [Run it yourself](https://github.com/weave-os/router#run-it-yourself)

### Connect tools to a local router

```bash
npx @weave-os/router --codex --local
npx @weave-os/router --claude \
  --base-url https://router.acme.internal
```
<!-- {: data-highlight="--local; --base-url"} -->

`--local` targets `http://localhost:8080`. Cursor calls the base URL from its servers, so localhost is unreachable — use hosted/public with custom model `Weave Auto`.

See: [Installation guide](https://github.com/weave-os/router/blob/main/install/README.md)

### Production self-hosting

```bash
docker compose -f deploy/selfhosted/docker-compose.yml up -d
curl http://127.0.0.1:8080/readyz
curl http://127.0.0.1:8080/v1/version
```
<!-- {: data-highlight="deploy/selfhosted/docker-compose.yml"} -->

Serves the managed `prod/stable` graph, pinned by digest. Set `ROUTER_POSTGRES_PASSWORD`, `DATABASE_URL`, `EXTERNAL_KEY_ENCRYPTION_KEY`, `ROUTER_ADMIN_PASSWORD`, plus a provider key; front it with TLS (binds `127.0.0.1:8080`).

See: [Self-hosted production router](https://github.com/weave-os/router/blob/main/docs/SELF_HOSTED.md)

### Configuration

| Variable                            | Default         | Meaning                                  |
| ----------------------------------- | --------------- | ---------------------------------------- |
| `ROUTER_DEFAULT_STRATEGY`           | `hmm_embedding` | Classifier strategy when none is persisted |
| `ROUTER_SESSION_PIN_ENABLED`        | `true`          | Pin a session to its first-routed model  |
| `ROUTER_SIBLING_FAILOVER`           | `true`          | Rescue via a same-cluster peer model     |
| `ROUTER_PROVIDER_OVERLOADED`        | `true`          | 529 circuit breaker per model            |
| ---                                 | ---             | ---                                      |
| `ROUTER_POLICY_DEADLINE_FALLBACK`   | `false`         | Serve pin/default when the policy times out |
| `ROUTER_POLICY_DEADLINE_DEFAULT_MODEL` | —            | Static fallback model for a deadline miss |
| `ROUTER_EXCLUDED_MODELS`            | —               | Deployment-wide model exclusion list     |
| `ROUTER_EXCLUDED_PROVIDERS`         | —               | Deployment-wide provider exclusion list  |
<!-- {: .-headers} -->

With the deadline fallback off (the default), an undecided request returns `503` rather than guessing a model.

See: [Routing](https://github.com/weave-os/router/blob/main/docs/CONFIGURATION.md#routing)

## When routing fails

### When the routed model fails

![Sibling rescue works only before the first byte streams](/assets/illustrations/weave-router-rescue.svg "Before the commit point a sibling model can rescue the turn; after it, failures arrive in-stream.")
<!-- {: .-figure } -->

| Surface                | Rescue order                                        |
| ---------------------- | --------------------------------------------------- |
| `POST /v1/messages`    | Anthropic baseline, subscription retry, sibling rescue |
| Chat / Responses       | Subscription retries, cyber-refusal retry, sibling rescue |

Sibling rescue never returns the model that just failed, and respects exclusions and context fit — after the commit point, failures arrive as in-stream SSE errors instead.

See: [Failover and rescue](https://github.com/weave-os/router/blob/main/docs/FAILOVER.md#the-rescue-chain)

### Strikes, cooldowns, and overload

| Signal                              | Effect                                                   |
| ----------------------------------- | -------------------------------------------------------- |
| Upstream `429` or gateway `5xx`     | Cooldown demotion when transient rate-limit handling is on |
| Upstream `529`                      | Circuit opens after 3 overloads in 2 minutes; half-open probe after 30s |
| Rescued or committed-stream failure | Session strike on the failed model; two strikes evict its pin |

Strikes are soft: if excluding a model would leave nothing eligible, that exclusion is dropped for the turn.

See: [Strikes and cooldowns](https://github.com/weave-os/router/blob/main/docs/FAILOVER.md#strikes-demotions-and-cooldowns)

### Context overflow

| Error                     | Client           |
| ------------------------- | ---------------- |
| `prompt is too long`      | Anthropic-format |
| `context_length_exceeded` | OpenAI-format    |

The router never rewrites history; the client compacts against its requested window. Shorten the prompt or compact — it won't trim for you.

See: [Context overflow](https://github.com/weave-os/router/blob/main/docs/FAILOVER.md#context-overflow)

### Subscription quota fallback

| Signal                                          | Fallback                                          |
| ----------------------------------------------- | ------------------------------------------------- |
| Codex `usage_limit_reached`, `insufficient_quota` | OpenAI API key (BYOK or `OPENAI_API_KEY`); plan marked exhausted |

Without a fallback key, the quota error surfaces unchanged. A managed-subscription turn never fails over to a paid binding.

See: [Codex subscription quota](https://github.com/weave-os/router/blob/main/docs/FAILOVER.md#codex-subscription-quota)

## Also see

- [How to install Weave Router for Claude Code](./weave-router-claude-code)
- [How to install Weave Router for Codex](./weave-router-codex)
- [How to point any client at Weave Router](./weave-router-endpoint)
- [How to self-host Weave Router](./weave-router-self-hosted)
- [Claude Code cheatsheet](./claude-code)
- [Codex cheatsheet](./codex)
- [opencode cheatsheet](./opencode)
<!-- {: .-also-see} -->
