---
title: How to create OpenAI embeddings
link_title: Create OpenAI embeddings
subtitle: Turn text into vectors
logo: { set: icon-park-outline, name: connection }
category: API
layout: snippet
parent: /openai-api
description: 'Use `client.embeddings.create(model="text-embedding-3-small", input="Hello")` to get a vector in `response.data[0].embedding`.'
last_verified_with: "Embeddings API, openai Python 3.62.2."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "OPENAI_API_KEY"
  - "v1/embeddings"
  - "embedding-3-sm"
  - "embeddings.cr"
  - "input="
  - "dimensions=256"
  - "response.data"
  - "data[0]"
  - "vector"
  - "curl"
  - "-H"
  - "-d"
links:
  - title: Embeddings guide
    url: https://developers.openai.com/api/docs/guides/embeddings
  - title: Create embeddings
    url: https://developers.openai.com/api/reference/resources/embeddings/methods/create
  - title: OpenAI API cheatsheet
    url: ./openai-api
---

## Embeddings
<!-- {: .-snippets} -->

### Create an embedding
<!-- {: .-snippet} -->

```python
from openai import OpenAI

client = OpenAI()
response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Hello",
)
vector = response.data[0].embedding
```
<!-- {: data-highlight=".embeddings.create("} -->

**Returns one float vector.** `response.data[0].embedding` holds the values. See [Embeddings guide](https://developers.openai.com/api/docs/guides/embeddings).

### With curl
<!-- {: .-snippet} -->

```bash
curl https://api.openai.com/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{"model":"text-embedding-3-small",
       "input":"Hello"}'
```
<!-- {: data-highlight="/v1/embeddings"} -->

**Posts to the embeddings endpoint.** The reply contains one vector per input. See [Create embeddings](https://developers.openai.com/api/reference/resources/embeddings/methods/create).

### Reduce dimensions
<!-- {: .-snippet} -->

```python
response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Hello",
    dimensions=256,
)
```
<!-- {: data-highlight="dimensions=256"} -->

**Shortens the vector.** Smaller embeddings reduce storage and search cost. See [Create embeddings](https://developers.openai.com/api/reference/resources/embeddings/methods/create).

### Embed a batch
<!-- {: .-snippet} -->

```python
response = client.embeddings.create(
    model="text-embedding-3-small",
    input=["first", "second"],
)
vectors = [item.embedding
           for item in response.data]
```
<!-- {: data-highlight='input=["first", "second"]'} -->

**Embeds several strings.** Each result's `index` matches its input. See [Embeddings guide](https://developers.openai.com/api/docs/guides/embeddings).
