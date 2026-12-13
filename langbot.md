---
title: LangBot
subtitle: AI agent bot platform
logo: { set: icon-park-outline, name: robot-one }
category: Agents
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "LangBot 4.12.2, lbctl 0.6.12."
tier: t1
fragments:
  - "lbctl"
  - "lbctl status"
  - "lbctl logs"
  - "lbctl doctor"
  - "lbctl upgrade"
  - "install.sh"
  - "localhost:5300"
  - "docker compose"
  - "--profile all"
  - "message.received"
  - "lbctl bot list"
  - "lbctl model list"
  - "/whoami"
  - "/new"
  - "config.yaml"
  - "ollama"
keywords:
  - LangBot
  - lbctl
  - AI bot
  - Discord bot
  - Telegram bot
  - Slack bot
  - chat agents
intro: |
  [LangBot](https://langbot.app) is an open-source platform for running
  AI agents inside chat apps like Discord, Slack, and Telegram.
links:
  - title: LangBot documentation
    url: https://langbot.app/docs/en/insight/guide
  - title: Manage LangBot with lbctl
    url: https://langbot.app/docs/en/deploy/lbctl
  - title: Docker deployment
    url: https://langbot.app/docs/en/deploy/langbot/docker
  - title: LangBot repository
    url: https://github.com/langbot-app/LangBot
---

## Getting started

### Install

#### macOS and Linux

```bash
curl -fsSL https://langbot.app/install.sh | bash
```

#### Windows

```powershell
irm https://langbot.app/install.ps1 | iex
```

Native mode installs Python automatically — no admin rights needed. Open `http://localhost:5300` and create the admin account.

See: [One-line install](https://langbot.app/docs/en/deploy/langbot/one-line)

### First bot

![The Edit Bot page: sidebar with Bots selected, Enable on, and an event route binding message.received to the default Chat.](/assets/illustrations/langbot-edit-bot.svg "Name the bot, bind `message.received` to a Chat, enable, and save.")
<!-- {: .-figure } -->

1. Add a model under **Models** (see [Models](#models)).
2. Create a bot under **Bots** and bind `message.received` to a Chat.
3. Enable the bot, then send it a test message in the chat app.

All three are required. A bot is one platform adapter; a Chat holds the model, prompt, and runner it routes to.

See: [Bots](https://langbot.app/docs/en/usage/platforms/readme)

## In-chat commands

### Everyday commands

| Command | Effect |
| --- | --- |
| `/help` | List available commands |
| `/new` | Start a new conversation |
| `/stop` | Stop the current reply |
| `/retry` | Regenerate the last reply |
| `/undo` | Remove the last turn |
| `/remind` | Manage reminders in this chat |
| `/whoami` | Show sender and session IDs |

`/reset` aliases `/new`. Commands use the bot prefix (default `/`); system commands beat same-named plugin commands.

See: [System commands](https://langbot.app/docs/en/deploy/system-commands)

### Admin commands

| Command | Effect |
| --- | --- |
| `/status` | Show session status |
| `/usage` | Show session usage |
| `/model` | Show/change session model |
| `/tools` | List available tools |
| `/plugins` | List enabled plugins |
| `/version` | Show the LangBot version |

- Empty admin list: nobody can run admin commands; add sender IDs from `/whoami` under **Sessions**
- `/model` is disabled by default; enable it on the bot first

See: [System commands](https://langbot.app/docs/en/deploy/system-commands)

## Managing with lbctl

### Status and doctor

```bash
lbctl status     # state, versions, URL, deployment type
lbctl doctor     # Python/Docker, ports, disk, network checks
lbctl list       # all instances on this machine
```
<!-- {: data-highlight="lbctl status; lbctl doctor; lbctl list"} -->

Run `lbctl doctor` first when broken: it names each failed check and the next command.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#status-and-diagnostics)

### Start, stop, and logs

```bash
lbctl start
lbctl stop
lbctl restart
lbctl logs
lbctl logs -f
lbctl logs --tail 1000
```
<!-- {: data-highlight="lbctl start; lbctl stop; lbctl restart; lbctl logs"} -->

Native logs rotate at `logs/langbot.log`. Docker: add `--service langbot_plugin_runtime` for plugin logs.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#start-stop-and-logs)

### Upgrade

```bash
lbctl upgrade --dry-run
lbctl upgrade --yes
lbctl upgrade --version v4.12.2 --yes
```
<!-- {: data-highlight="lbctl upgrade"} -->

Upgrades back up data first and roll back on a failed health check. `lbctl update` upgrades lbctl itself.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#upgrade-langbot)

### Uninstall

```bash
lbctl uninstall --yes
lbctl uninstall --purge-data --yes
```
<!-- {: data-highlight="lbctl uninstall"} -->

Uninstall stops the service; data stays in `~/.langbot/instances/<name>` unless `--purge-data`.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#uninstall)

### Connect to a remote instance

```bash
export LANGBOT_API_KEY=<your API key>
lbctl context add remote --endpoint https://your-langbot.example.com \
  --api-key-env LANGBOT_API_KEY
lbctl --context remote whoami
lbctl --context remote bot list
```
<!-- {: data-highlight="lbctl context add"} -->

Local installs connect automatically. Remote/Cloud: pass the WebUI API key by environment variable, never on the CLI.

See: [LangBot CLI](https://github.com/langbot-app/langbot-cli#configure-remote-instances)

## Docker

### Run with Compose

```bash
git clone https://github.com/langbot-app/LangBot
cd LangBot/docker
docker compose --profile all up -d
```
<!-- {: data-highlight="docker compose"} -->

Dashboard: `http://localhost:5300`. On a server, restrict dashboard and runtime ports.

See: [Docker deployment](https://langbot.app/docs/en/deploy/langbot/docker)

### Images and vector stores

| Image tag | Store |
| --- | --- |
| `rockchin/langbot:latest-seekdb` | **SeekDB** |
| `rockchin/langbot:latest-milvus` | **Milvus** |
| `rockchin/langbot:latest-valkey` | **Valkey Search** |

Default image ships Chroma, Qdrant, and pgvector. Swap only the `langbot` tag, then `pull` and `up -d`.

See: [Docker deployment](https://langbot.app/docs/en/deploy/langbot/docker#optional-vector-store-images-optional)

### Adopt a Compose deployment

```bash
curl -fsSL https://langbot.app/install.sh | bash -s -- --lbctl-only
lbctl --endpoint http://127.0.0.1:5300 adopt \
  --file "$(pwd)/docker-compose.yaml" --project docker --profile all
lbctl status
```
<!-- {: data-highlight="adopt"} -->

The Compose file is unchanged; `status`/`upgrade`/`logs` now work via lbctl. Re-run `adopt` after hand edits.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#bring-an-existing-docker-compose-deployment-under-lbctl)

## Models

### Add a model

![The Add Model dialog: Chat or Embedding tab, name, provider, request URL, masked API key, Vision and Tool Use capability checkboxes, Add and Test buttons.](/assets/illustrations/langbot-add-model.svg "Fill name, provider, request URL, and key — then enable only the capabilities the model supports.")
<!-- {: .-figure } -->

```bash
lbctl provider create --file provider.yaml
lbctl model create --type llm --file model.yaml
lbctl model list --type llm
```
<!-- {: data-highlight="lbctl model create"} -->

WebUI: name, provider, request URL, API key. First model added becomes the default Chat's. CLI: `--help` shows each YAML body.

See: [Models](https://langbot.app/docs/en/usage/models/readme)

### Test a model

```bash
lbctl provider scan-models <uuid> --type llm
lbctl model test <uuid> --type llm
```
<!-- {: data-highlight="lbctl model test"} -->

Enable **Tool Use** for MCP/sandbox tools or Skills. Without it, bound tools never run.

See: [Models](https://langbot.app/docs/en/usage/models/readme#custom-models)

### Providers

| Provider | Notes |
| --- | --- |
| **OpenAI** | Any OpenAI-format model |
| **Anthropic** | Native Claude provider |
| **DeepSeek** | DeepSeek API |
| **Google Gemini** | Gemini API |
| **Ollama** | Local models |
| **LM Studio** | Local OpenAI-compatible server |
| **OpenRouter** | Aggregated models gateway |

Providers are fronted by LiteLLM — other OpenAI-compatible endpoints work too. LangBot Models adds starter quota after Space account init.

See: [Features](https://langbot.app/docs/en/insight/features#model-and-agent-platform-support)

### Embedding and rerank models

| Option | Type |
| --- | --- |
| `chroma-built-in` | Embedding, no parameters |
| `seekdb-built-in` | Embedding, needs SeekDB extra |
| **Rerank model** | Optional top-K re-scoring |

Embedding powers knowledge bases. Rerank is optional; without it, results keep their original order.

See: [Models](https://langbot.app/docs/en/usage/models/readme#embedding-model)

## Bots and platforms

### Create a bot

1. Open **Bots → Create bot** and pick the platform adapter.
2. Paste the platform credentials (token, client ID, or webhook).
3. Under **Event routing**, bind `message.received` to a Chat or Agent.
4. Save, enable the bot, and send a test message.

Bots route events to a Chat, Agent, workflow, or plugin. A route can override the bot's message policy.

See: [Bots](https://langbot.app/docs/en/usage/platforms/readme)

### Message policy

| Category | Settings |
| --- | --- |
| **Trigger** | @mention, prefix, regex, access control, group commands |
| **Safety** | Content filter, rate limit |
| **Output** | Long text, delay, @sender, quoting |

Trigger rules gate group replies. **Reply to commands in groups without @** lets `/help` work unmentioned.

See: [Bots](https://langbot.app/docs/en/usage/platforms/readme#event-routing-plugins-and-message-policy)

### Platforms

| Platform | Notes |
| --- | --- |
| **Discord** | Official adapter, gateway connection |
| **Telegram** | Official adapter, long polling |
| **Slack** | Socket Mode or webhook |
| **LINE** | Official adapter, webhook callback |
| **Lark** | Official adapter, streaming replies |
| **DingTalk** | Official adapter, streaming replies |
| --- | --- |
| **WeCom** | Enterprise WeChat bot |
| **QQ** | Personal via OneBot, or official API |
| **WeChat** | Personal and Official Account |
| **WhatsApp** | Business Cloud API, community |

Webhook platforms (Slack webhook, LINE, Lark, WeCom) need public HTTPS. Socket Mode and polling adapters don't.

See: [Platform support](https://langbot.app/docs/en/insight/platform-features)

### Discord

```text
Client ID: <Application ID from Developer Portal>
Token: <Bot token, shown once>
Intents: Server Members + Message Content
```
<!-- {: data-highlight="Server Members; Message Content"} -->

In the Developer Portal, enable both privileged intents, then install with View Channels, Send Messages, Embed Links, Attach Files, Read Message History, and Add Reactions.

See: [Discord](https://langbot.app/docs/en/usage/platforms/discord), [Discord bot snippet](/langbot-discord)

### Telegram

```bash
lbctl bot list
lbctl logs -f
```

Paste the BotFather token, bind `message.received`, enable, click **Start** in the DM, send a test. Long polling — no inbound webhook needed.

See: [Telegram](https://langbot.app/docs/en/usage/platforms/telegram), [Telegram bot snippet](/langbot-telegram)

### Slack

![Socket Mode: LangBot connects out to Slack with no public URL. Webhook: Slack posts events to LangBot at a public HTTPS URL.](/assets/illustrations/langbot-slack-modes.svg "Socket Mode needs no public URL; Webhook mode needs a public HTTPS callback.")
<!-- {: .-figure } -->

```text
Connection: Socket Mode (no public webhook)
App-Level Token: xapp-... (scope: connections:write)
Bot Token: xoxb-...
```
<!-- {: data-highlight="connections:write"} -->

App-Level Token needs the `connections:write` scope. Webhook: paste your public URL into Slack's Event Subscriptions as the Request URL.

See: [Slack](https://langbot.app/docs/en/usage/platforms/slack), [Slack bot snippet](/langbot-slack)

## Chats and agents

### Runners

| Runner | Use |
| --- | --- |
| **Built-in Agent** | Default, uses configured models |
| **Dify** | Existing Dify app or workflow |
| **n8n** | Existing n8n workflow |
| **Coze** | Existing Coze bot |
| **Langflow** | Existing Langflow flow |

Chat (formerly Pipeline) holds runner, model, prompt. New bots route to the default Chat; the built-in runner is docs' "Local Agent".

See: [Chat](https://langbot.app/docs/en/usage/pipelines/readme)

### Group chat context

![Two memory settings compared: each member gets a separate conversation, or the whole group shares one conversation.](/assets/illustrations/langbot-group-context.svg "Separate per member keeps memories apart; shared by group keeps one group memory.")
<!-- {: .-figure } -->

| Setting | Behavior |
| --- | --- |
| **Separate per member** | Each member, own conversation (default) |
| **Shared by group** | Whole group, one conversation |

Under the Chat's **Runner**. Resetting one member also resets shared group memory.

See: [Chat](https://langbot.app/docs/en/usage/pipelines/readme#group-chat-context)

### External agent variables

| Variable | Meaning |
| --- | --- |
| `launcher_type` | `person` or `group` |
| `launcher_id` | User or group ID |
| `sender_id` | Sender ID |
| `session_id` | LangBot session ID |
| `conversation_id` | Conversation ID |
| --- | --- |
| `user_message_text` | Plain message text |
| `msg_create_time` | Received timestamp (seconds) |
| `group_name` | Group name, if any |
| `sender_name` | Sender name |

External runners (e.g. Dify) get these as start variables — add the ones your start node needs.

See: [Chat](https://langbot.app/docs/en/usage/pipelines/readme#conversation-variables)

## Plugins and extensions

### Install a plugin

```bash
lbctl plugin install marketplace --file plugin.yaml --wait
lbctl plugin install github --file plugin.yaml --wait
lbctl plugin install local --file plugin.zip --wait
lbctl plugin list
```
<!-- {: data-highlight="lbctl plugin install"} -->

Also installs `.lbpkg` uploads; marketplace picks the latest version matching your LangBot release.

See: [Plugins](https://langbot.app/docs/en/plugin/plugin-intro#installing-plugins)

### Enable and configure

```bash
lbctl plugin config get <author> <name>
lbctl plugin config update <author> <name> --file config.yaml
lbctl plugin upgrade <author> <name> --wait
```
<!-- {: data-highlight="lbctl plugin config; lbctl plugin upgrade"} -->

Install ≠ enable: turn it on per bot under **Plugins & commands**, fill its config page. Only marketplace plugins update in place.

See: [Plugins](https://langbot.app/docs/en/plugin/plugin-intro#plugin-management)

### MCP servers

```bash
lbctl mcp-server list
lbctl mcp-server test <name> --wait
```
<!-- {: data-highlight="lbctl mcp-server test"} -->

MCP servers (stdio/HTTP) add external tools to the built-in Agent — only when **Tool Use** is on.

See: [MCP server](https://langbot.app/docs/en/usage/mcp/readme)

### Skills

```bash
lbctl skill list
lbctl skill install upload --dir ./my-skill
```
<!-- {: data-highlight="lbctl skill install"} -->

Skills are instruction packs pulled into context on a match. Install from a directory or `.zip`.

See: [Skills](https://langbot.app/docs/en/usage/skills/readme)

## Knowledge bases

### Create and ingest

```bash
lbctl knowledge-base create --file knowledge-base.yaml
lbctl knowledge-base ingest <uuid> --file ./guide.pdf --wait
lbctl knowledge-base ingest <uuid> --dir ./documents --wait
```
<!-- {: data-highlight="lbctl knowledge-base create; lbctl knowledge-base ingest"} -->

Per-file cap: 10 MiB. `--dir` imports recursively; `--wait` follows tasks to completion.

See: [Knowledge base](https://langbot.app/docs/en/usage/knowledge/readme)

### Bind to a Chat

1. Create the knowledge base and pick a Knowledge Engine.
2. Configure its embedding model (built-in Chroma needs none).
3. In the Chat, set the runner to **Local Agent** and select it.

Works only with the **Local Agent** runner. Rerank under the Chat keeps top-K results (default 5).

See: [Knowledge base](https://langbot.app/docs/en/usage/knowledge/readme#using-the-knowledge-base)

## Configuration

### config.yaml

```yaml
api:
  port: 5300
  webhook_prefix: 'https://bot.example.com' # public URL
  global_api_key: ''
database:
  use: sqlite
vdb:
  use: chroma
storage:
  use: local
```
<!-- {: data-highlight="webhook_prefix"} -->

Generated at `data/config.yaml` on first start. Set `api.webhook_prefix` for webhook platforms; leave `global_api_key` empty on untrusted networks.

See: [System settings](https://langbot.app/docs/en/deploy/settings)

### Ports

| Port | Service |
| --- | --- |
| `5300` | WebUI and API |
| `5401` | Plugin debugging |
| `5410` | Sandbox / Box (native) |
| `2280-2285` | Adapter ports (Docker) |

Multiple instances need Docker: native ports 5401/5410 must be free. HTTP port is set at install.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#install-options)
