---
title: How to call the OpenAI API with curl
link_title: OpenAI API with curl
subtitle: Send requests from the terminal
logo: { set: icon-park-outline, name: terminal }
category: API
layout: snippet
parent: /openai-api
description: 'Use `curl https://api.openai.com/v1/responses` with `Authorization: Bearer $OPENAI_API_KEY` and a JSON `input` to generate text.'
last_verified_with: "Responses API (gpt-6.2-astra), curl 8.23.0."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "OPENAI_API_KEY"
  - "v1/responses"
  - '"model":'
  - '"input":'
  - '"stream": true'
  - "gpt-6.2-astra"
  - "Authorization"
  - "Bearer"
  - "application/json"
  - "Say hello"
  - "v1/models"
  - "-H"
links:
  - title: Create a model response
    url: https://developers.openai.com/api/reference/resources/responses/methods/create
  - title: OpenAI API cheatsheet
    url: ./openai-api
---

## Curl requests
<!-- {: .-snippets} -->

### Generate text
<!-- {: .-snippet} -->

```bash
curl https://api.openai.com/v1/responses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{"model":"gpt-6.2-astra",
       "input":"Say hello"}'
```
<!-- {: data-highlight="/v1/responses"} -->

**Posts a JSON prompt.** The `input` field accepts a plain string. See [Create a model response](https://developers.openai.com/api/reference/resources/responses/methods/create).

### Add instructions
<!-- {: .-snippet} -->

```bash
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-6.2-astra",
       "instructions":"Talk like a pirate.",
       "input":"Are semicolons optional?"}'
```
<!-- {: data-highlight="instructions"} -->

**Sets the response style.** `instructions` outrank user messages. See [Text generation](https://developers.openai.com/api/docs/guides/text).

### Stream text
<!-- {: .-snippet} -->

```bash
curl -N https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-6.2-astra",
       "input":"Say hello","stream":true}'
```
<!-- {: data-highlight='"stream":true'} -->

**Prints events as they arrive.** `-N` disables curl buffering. See [Streaming responses](https://developers.openai.com/api/docs/guides/streaming-responses).

### List models
<!-- {: .-snippet} -->

```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```
<!-- {: data-highlight="/v1/models"} -->

**Returns all available models.** Entries include `id`, `owned_by`, and `shutdown_date`. See [List models](https://developers.openai.com/api/reference/resources/models/methods/list).
