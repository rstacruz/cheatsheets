---
title: How to start Hindsight locally
link_title: Start Hindsight locally
subtitle: Run the memory server
logo: { set: icon-park-outline, name: brain }
category: API
layout: snippet
parent: /hindsight
description: 'Run `uvx --from hindsight-api hindsight-local-mcp` with `HINDSIGHT_API_LLM_API_KEY` to start Hindsight on `localhost:8888` with embedded PostgreSQL.'
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "Hindsight 1.3.1."
links:
  - title: Local MCP server
    url: https://hindsight.ai/oss/sdks/integrations/local-mcp
  - title: Installation
    url: https://hindsight.ai/oss/developer/installation
---

## Start locally
<!-- {: .-snippets} -->

### Start the server
<!-- {: .-snippet} -->

```bash
HINDSIGHT_API_LLM_API_KEY=sk-... \
  uvx --from hindsight-api \
  hindsight-local-mcp
```
<!-- {: data-highlight="hindsight-local-mcp"} -->

**Starts the local API.** It listens on port 8888; pg0 stores data in `~/.pg0/hindsight-mcp/` and migrations run at boot. See [Local MCP server](https://hindsight.ai/oss/sdks/integrations/local-mcp).

### Use Ollama instead
<!-- {: .-snippet} -->

```bash
HINDSIGHT_API_LLM_PROVIDER=ollama \
  HINDSIGHT_API_LLM_MODEL=llama3.2 \
  uvx --from hindsight-api \
  hindsight-local-mcp
```
<!-- {: data-highlight="HINDSIGHT_API_LLM_PROVIDER"} -->

**Skips the API key.** Ollama runs extraction locally; the first start downloads the embedding model. See [Local MCP server](https://hindsight.ai/oss/sdks/integrations/local-mcp#setup).

### Run the full stack
<!-- {: .-snippet} -->

```bash
export HINDSIGHT_API_LLM_API_KEY=sk-xxx
docker run -it --pull always --name hindsight \
  --shm-size=1g -p 8888:8888 -p 9999:9999 \
  -e HINDSIGHT_API_LLM_API_KEY \
  -v hindsight-data:/home/hindsight/.pg0 \
  images.hindsight.ai/hindsight:latest
```
<!-- {: data-highlight="docker run"} -->

**Adds the web UI.** The API serves port 8888 and the control plane (web UI) port 9999. See [Installation](https://hindsight.ai/oss/developer/installation#docker).
