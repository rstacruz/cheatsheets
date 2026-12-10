---
title: How to retain and recall a memory
link_title: Retain and recall a memory
subtitle: Store and search facts
logo: { set: icon-park-outline, name: brain }
category: API
layout: snippet
parent: /hindsight
description: 'Run `hindsight memory retain my-bank "text"` then `hindsight memory recall my-bank "query"` to save a fact and search it back.'
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "Hindsight 1.3.1."
links:
  - title: Retain API
    url: https://hindsight.ai/oss/developer/api/retain
  - title: Recall API
    url: https://hindsight.ai/oss/developer/api/recall
---

## Retain and recall
<!-- {: .-snippets} -->

### Store a fact
<!-- {: .-snippet} -->

```bash
hindsight memory retain my-bank \
  "Alice works at Google"
```
<!-- {: data-highlight="memory retain"} -->

**Extracts structured facts.** Entity links are built automatically; the original text is not kept verbatim. See [Retain API](https://hindsight.ai/oss/developer/api/retain).

### Search it back
<!-- {: .-snippet} -->

```bash
hindsight memory recall my-bank \
  "What does Alice do?"
```
<!-- {: data-highlight="memory recall"} -->

**Fuses four searches.** Semantic, keyword, graph and temporal results are reranked into a token budget. See [Recall API](https://hindsight.ai/oss/developer/api/recall).

### From Python
<!-- {: .-snippet} -->

#### Retain

```python
client.retain(bank_id="my-bank",
              content="Alice works at Google")
```
<!-- {: data-highlight="client.retain"} -->

#### Recall

```python
client.recall(bank_id="my-bank",
              query="What does Alice do?")
```
<!-- {: data-highlight="client.recall"} -->

**Uses the same API.** Create `client = Hindsight(base_url="http://localhost:8888")` from `hindsight_client` first. See [Quick start](https://hindsight.ai/oss/developer/api/quickstart).
