---
title: How to list OpenAI models
link_title: List OpenAI models
subtitle: Query the models endpoint
logo: { set: icon-park-outline, name: box }
category: API
layout: snippet
parent: /openai-api
description: 'Run `curl https://api.openai.com/v1/models -H "Authorization: Bearer $OPENAI_API_KEY"` to list model IDs, owners, and shutdown dates.'
last_verified_with: "Models API, curl 8.23.0."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "v1/models"
  - "OPENAI_API_KEY"
  - ".data[].id"
  - "jq -r"
  - "startswith"
  - "gpt-6.2-astra"
  - "gpt-6-luna"
  - "owned_by"
  - "shutdown_date"
  - "object: list"
  - "-s"
  - "select"
links:
  - title: List models
    url: https://developers.openai.com/api/reference/resources/models/methods/list
  - title: Models overview
    url: https://developers.openai.com/api/docs/models
  - title: OpenAI API cheatsheet
    url: ./openai-api
---

## Model discovery
<!-- {: .-snippets} -->

### List models
<!-- {: .-snippet} -->

```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```
<!-- {: data-highlight="/v1/models"} -->

**Returns all available models.** Entries include `id`, `owned_by`, and `shutdown_date`. See [List models](https://developers.openai.com/api/reference/resources/models/methods/list).

### Print only IDs
<!-- {: .-snippet} -->

```bash
curl -s https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  | jq -r '.data[].id'
```
<!-- {: data-highlight=".data[].id"} -->

**Extracts the model IDs.** `jq -r` prints one ID per line for scripts. See [List models](https://developers.openai.com/api/reference/resources/models/methods/list).

### Filter by prefix
<!-- {: .-snippet} -->

```bash
curl -s https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  | jq -r '.data[].id
           | select(startswith("gpt-6"))'
```
<!-- {: data-highlight="startswith"} -->

**Narrows to one model family.** `select` keeps IDs with the given prefix. See [Models overview](https://developers.openai.com/api/docs/models).
