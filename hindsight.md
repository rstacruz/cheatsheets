---
title: Hindsight
subtitle: Long-term memory for AI agents
logo: { src: /assets/logos/hindsight.svg }
category: API
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "Hindsight 1.3.1."
tier: t1
fragments:
  - "hindsight-api"
  - "memory retain"
  - "hs.retain("
  - "hs.recall("
  - "hs.reflect("
  - "memory recall"
  - "bank create"
  - "bank stats"
  - "mcp/{bank_id}"
  - "8888:8888"
  - "hindsight-client"
  - "--api-url"
  - "--budget high"
  - "--max-tokens"
  - "X-Bank-Id"
  - "claude mcp add"
keywords: [agent memory, memory banks, Vectorize, MCP server, retain, recall, reflect]
intro: |
  Hindsight (formerly Vectorize) gives AI agents long-term memory in isolated banks, with retain, recall and reflect APIs and an MCP server.
links:
  - title: Hindsight OSS documentation
    url: https://hindsight.ai/oss/
  - title: Quick start
    url: https://hindsight.ai/oss/developer/api/quickstart
  - title: GitHub repository
    url: https://github.com/hindsightai/hindsight
---

## Start

### With pip

```sh
# Install the API server
pip install hindsight-api
```

```sh
# Start with embedded PostgreSQL
export HINDSIGHT_API_LLM_API_KEY=sk-xxx
hindsight-api
```

The API listens on `http://localhost:8888`, with docs at `/docs`; pg0 stores data under `~/.hindsight/data/`. Set `HINDSIGHT_API_DATABASE_URL` for external PostgreSQL.

See: [Installation](https://hindsight.ai/oss/developer/installation)

### With Docker

```sh
export HINDSIGHT_API_LLM_API_KEY=sk-xxx
```

```sh
# Run the API and control plane
docker run -it --pull always --name hindsight \
  --restart unless-stopped --shm-size=1g \
  --stop-timeout 75 -p 8888:8888 -p 9999:9999 \
  -e HINDSIGHT_API_LLM_API_KEY=$HINDSIGHT_API_LLM_API_KEY \
  -v hindsight-data:/home/hindsight/.pg0 \
  images.hindsight.ai/hindsight:latest
```

The API serves port 8888 and the control plane (web UI) port 9999; the named volume keeps pg0 data across restarts.

See: [Installation](https://hindsight.ai/oss/developer/installation#docker)

### Connect the client

#### Install

```sh
pip install hindsight-client
```

#### Client

```python
from hindsight_client import Hindsight

hs = Hindsight(
  base_url="http://localhost:8888"
)
```

The Python client talks to a running server; the CLI, Node.js and Go clients use the same API.

See: [Quick start](https://hindsight.ai/oss/developer/api/quickstart)

## Memory
<!-- {: .-three-column} -->

### Retain

```python
hs.retain(
  bank_id="my-bank",
  content="Alice works at Google",
  context="career"
)
```
<!-- {: data-highlight="hs.retain("} -->

Extracts typed facts and links entities; source text is not stored verbatim. Pass `document_id` to replace a document instead of duplicating it.

See: [Retain API](https://hindsight.ai/oss/developer/api/retain)

### Recall

```python
hs.recall(
  bank_id="my-bank",
  query="What does Alice do?",
  budget="high"
)
```
<!-- {: data-highlight="hs.recall("} -->

Fuses semantic, keyword, graph and temporal search, then reranks into a token budget set by `max_tokens`.

See: [Recall API](https://hindsight.ai/oss/developer/api/recall)

### Reflect

```python
hs.reflect(
  bank_id="my-bank",
  query="Should I suggest Vue?",
  budget="mid"
)
```
<!-- {: data-highlight="hs.reflect("} -->

Returns an answer grounded in retrieved memories; the bank's mission and disposition shape its reasoning.

See: [Reflect API](https://hindsight.ai/oss/developer/api/reflect)

## CLI

### Install and configure

```sh
curl -fsSL https://hindsight.ai/get-cli | bash
```

```sh
# Write the default API endpoint
hindsight configure --api-url http://localhost:8888
```

```sh
# Override the endpoint in a shell or CI job
export HINDSIGHT_API_URL=http://localhost:8888
```

Environment variables outrank named profiles, which outrank `~/.hindsight/config`.

See: [CLI reference](https://hindsight.ai/oss/sdks/cli)

### Core commands

| Command | Use |
| --- | --- |
| `hindsight memory retain my-bank "fact"` | Store a fact |
| `hindsight memory recall my-bank "query"` | Search memories |
| `hindsight memory reflect my-bank "query"` | Synthesize an answer |

`retain-files` bulk-imports a file or directory under stable document IDs.

See: [CLI reference](https://hindsight.ai/oss/sdks/cli#core-commands)

### Useful flags

| Flag | Use |
| --- | --- |
| `--context "team chat"` | Shape fact extraction |
| `--budget high` | Deeper recall or reflect |
| `--max-tokens 8192` | Cap returned text |
| `--tags user:alice` | Scope memories by tag |

Run `hindsight memory <command> --help` for the full option list.

See: [CLI reference](https://hindsight.ai/oss/sdks/cli)

## Banks

### Auto-create on write

```python
hs.retain(bank_id="new-bank", content="Alice works at Google")
```

A first write creates the bank; reads of an unknown bank return `404`, so a typo fails loudly.

See: [Memory Banks](https://hindsight.ai/oss/developer/api/memory-banks)

### Create and inspect

```sh
# Create an empty bank
hindsight bank create my-bank
```
<!-- {: data-highlight="bank create"} -->

```sh
# Check its memory counts
hindsight bank stats my-bank
```
<!-- {: data-highlight="bank stats"} -->

Explicit creation catches a typo before any write; `bank stats` reports the bank's memory counts.

See: [Memory Banks](https://hindsight.ai/oss/developer/api/memory-banks)

### Set mission and disposition

```python
hs.update_bank_config(
  "my-bank",
  reflect_mission="You are a senior engineering assistant.",
  disposition_skepticism=4
)
```
<!-- {: data-highlight="reflect_mission; disposition_skepticism"} -->

Mission, directives and disposition steer `reflect`; `recall` ignores this configuration.

See: [Memory Banks](https://hindsight.ai/oss/developer/api/memory-banks#bank-configuration)

### Scope with tags

#### Retain

```python
hs.retain(
  bank_id="my-bank",
  content="Alice prefers Python",
  tags=["user:alice"]
)
```
<!-- {: data-highlight="tags="} -->

#### Filter recall

```python
hs.recall(
  bank_id="my-bank",
  query="What does Alice prefer?",
  tags=["user:alice"],
  tags_match="any_strict"
)
```
<!-- {: data-highlight="tags_match="} -->

Tags narrow which memories `recall` can see; `any_strict` drops untagged facts.

See: [Retain API](https://hindsight.ai/oss/developer/api/retain#tags-and-document_tags), [Recall API](https://hindsight.ai/oss/developer/api/recall#tags)

## MCP

### Endpoints

```text
http://localhost:8888/mcp/my-bank/
http://localhost:8888/mcp/
```

The path form pins every tool to one bank; `/mcp/` adds `list_banks`, `create_bank` and `get_bank_stats` and takes an explicit `bank_id` argument.

For a zero-setup local server, see [Start Hindsight locally](./hindsight-start-locally).

See: [MCP Server](https://hindsight.ai/oss/developer/mcp-server)

### Connect Claude Code

```sh
claude mcp add --transport http hindsight \
  http://localhost:8888/mcp/my-bank/
```
<!-- {: data-highlight="claude mcp add"} -->

Ask Claude to remember facts or search memory. Orca bots use a different, file-based memory; see [Fix Orca bot memory](./orca-bot-memory).

See: [Local MCP server](https://hindsight.ai/oss/sdks/integrations/local-mcp)

### Select a bank

| Setting | Selects by |
| --- | --- |
| `/mcp/my-bank/` | URL path |
| `X-Bank-Id: my-bank` | Header |
| `HINDSIGHT_MCP_BANK_ID=my-bank` | Env var |
<!-- {: .-headers} -->

The first match wins; set `HINDSIGHT_API_MCP_ENABLED=false` to disable MCP.

See: [MCP Server](https://hindsight.ai/oss/developer/mcp-server#bank-selection)

### Core tools

| Tool | Use |
| --- | --- |
| `retain` | Store a fact asynchronously |
| `sync_retain` | Store and wait for it |
| `recall` | Search the bank |
| `reflect` | Synthesize an answer |

Single-bank mode exposes 27 tools; multi-bank mode adds `list_banks`, `create_bank` and `get_bank_stats`.

See: [MCP Server](https://hindsight.ai/oss/developer/mcp-server#available-tools)
