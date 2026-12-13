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

Native mode is the default: Python is set up automatically, with no admin rights needed. Open `http://localhost:5300` and create the administrator account.

See: [One-line install](https://langbot.app/docs/en/deploy/langbot/one-line)

### First bot

![The Edit Bot page: sidebar with Bots selected, Enable on, and an event route binding message.received to the default Chat.](/assets/illustrations/langbot-edit-bot.svg "Name the bot, bind `message.received` to a Chat, enable, and save.")
<!-- {: .-figure } -->

1. Add a model under **Models** (see [Models](#models)).
2. Create a bot under **Bots** and bind `message.received` to a Chat.
3. Enable the bot, then send it a test message in the chat app.

Going live needs all three: a working model, a route to a Chat, and a real reply in the platform. A bot is one platform adapter; a Chat holds the model, prompt, and runner it routes to.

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

`/reset` aliases `/new`. Commands use the bot's prefix (default `/`) and enabled system commands beat same-named plugin commands.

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

Run `lbctl doctor` first when something breaks. It names each failing check and the next command to run.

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

Native logs rotate under `logs/langbot.log` in the instance directory. Docker deployments add `--service langbot_plugin_runtime` for plugin logs.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#start-stop-and-logs)

### Upgrade

```bash
lbctl upgrade --dry-run
lbctl upgrade --yes
lbctl upgrade --version v4.12.2 --yes
```
<!-- {: data-highlight="lbctl upgrade"} -->

Upgrades back up data first and restore the old version if the new one fails its health check. `lbctl update` upgrades lbctl itself, not LangBot.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#upgrade-langbot)

### Uninstall

```bash
lbctl uninstall --yes
lbctl uninstall --purge-data --yes
```
<!-- {: data-highlight="lbctl uninstall"} -->

Uninstall stops the service but keeps data under `~/.langbot/instances/<name>`. Add `--purge-data` to delete the instance data too.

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

Local installs connect automatically. Remote and Cloud instances take an API key from the WebUI, passed by environment variable, never on the command line.

See: [LangBot CLI](https://github.com/langbot-app/langbot-cli#configure-remote-instances)

## Docker

### Run with Compose

```bash
git clone https://github.com/langbot-app/LangBot
cd LangBot/docker
docker compose --profile all up -d
```
<!-- {: data-highlight="docker compose"} -->

The dashboard listens on `http://localhost:5300`. Restrict dashboard and runtime ports to trusted sources on a server.

See: [Docker deployment](https://langbot.app/docs/en/deploy/langbot/docker)

### Images and vector stores

| Image tag | Store |
| --- | --- |
| `rockchin/langbot:latest-seekdb` | **SeekDB** |
| `rockchin/langbot:latest-milvus` | **Milvus** |
| `rockchin/langbot:latest-valkey` | **Valkey Search** |

The default image ships Chroma, Qdrant, and pgvector support. Swap only the `langbot` service tag, then `pull` and `up -d` again.

See: [Docker deployment](https://langbot.app/docs/en/deploy/langbot/docker#optional-vector-store-images-optional)

### Adopt a Compose deployment

```bash
curl -fsSL https://langbot.app/install.sh | bash -s -- --lbctl-only
lbctl --endpoint http://127.0.0.1:5300 adopt \
  --file "$(pwd)/docker-compose.yaml" --project docker --profile all
lbctl status
```
<!-- {: data-highlight="adopt"} -->

Adoption leaves the Compose file unchanged. Afterwards `status`, `upgrade`, and `logs` work through lbctl; re-run `adopt` after hand-editing the Compose file.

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

The WebUI asks for model name, provider, request URL, and API key. The first model you add becomes the default Chat's model. For the CLI, `--help` on each command shows the YAML body shape.

See: [Models](https://langbot.app/docs/en/usage/models/readme)

### Test a model

```bash
lbctl provider scan-models <uuid> --type llm
lbctl model test <uuid> --type llm
```
<!-- {: data-highlight="lbctl model test"} -->

Enable **Tool Use** on the model whenever MCP tools, sandbox tools, or Skills should be callable. Without it, bound tools never run.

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

LangBot fronts providers with LiteLLM, so other OpenAI-compatible endpoints work too. LangBot Models adds starter quota once you initialize with a LangBot Space account.

See: [Features](https://langbot.app/docs/en/insight/features#model-and-agent-platform-support)

### Embedding and rerank models

| Option | Type |
| --- | --- |
| `chroma-built-in` | Embedding, no parameters |
| `seekdb-built-in` | Embedding, needs SeekDB extra |
| **Rerank model** | Optional top-K re-scoring |

Embedding models power knowledge bases. Rerank is optional: without one, retrieval results keep their original order.

See: [Models](https://langbot.app/docs/en/usage/models/readme#embedding-model)

## Bots and platforms

### Create a bot

1. Open **Bots → Create bot** and pick the platform adapter.
2. Paste the platform credentials (token, client ID, or webhook).
3. Under **Event routing**, bind `message.received` to a Chat or Agent.
4. Save, enable the bot, and send a test message.

Bots hand events to a Chat, Agent, workflow, or plugin processor via routes. One route can override the bot's default message policy.

See: [Bots](https://langbot.app/docs/en/usage/platforms/readme)

### Message policy

| Category | Settings |
| --- | --- |
| **Trigger** | @mention, prefix, regex, access control, group commands |
| **Safety** | Content filter, rate limit |
| **Output** | Long text, delay, @sender, quoting |

Trigger rules decide when a bot answers in groups. **Reply to commands in groups without @** lets `/help` work without a mention.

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

Webhook platforms (Slack webhook mode, LINE, Lark, WeCom) need a public HTTPS callback. Socket Mode and polling adapters do not.

See: [Platform support](https://langbot.app/docs/en/insight/platform-features)

### Discord

```text
Client ID: <Application ID from Developer Portal>
Token: <Bot token, shown once>
Intents: Server Members + Message Content
```
<!-- {: data-highlight="Server Members; Message Content"} -->

Create the app in the Discord Developer Portal, enable both privileged intents, then install the bot with View Channels, Send Messages, Embed Links, Attach Files, Read Message History, and Add Reactions permissions.

See: [Discord](https://langbot.app/docs/en/usage/platforms/discord), [Discord bot snippet](/langbot-discord)

### Telegram

```bash
lbctl bot list
lbctl logs -f
```

Enter the token BotFather returns, bind `message.received`, enable, then click **Start** in the bot's DM and send a test message. Telegram uses long polling, so no inbound webhook is needed.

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

The App-Level Token needs the `connections:write` scope. Webhook mode instead needs a public HTTPS endpoint copied from the bot page into Slack's Event Subscriptions as the Request URL.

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

A Chat (formerly Pipeline) holds the runner, model, and prompt. New bots route to the default Chat until you bind another one. The built-in runner is the "Local Agent" some docs name.

See: [Chat](https://langbot.app/docs/en/usage/pipelines/readme)

### Group chat context

![Two memory settings compared: each member gets a separate conversation, or the whole group shares one conversation.](/assets/illustrations/langbot-group-context.svg "Separate per member keeps memories apart; shared by group keeps one group memory.")
<!-- {: .-figure } -->

| Setting | Behavior |
| --- | --- |
| **Separate per member** | Each member, own conversation (default) |
| **Shared by group** | Whole group, one conversation |

The setting lives under the Chat's **Runner**. Resetting one member also resets the shared group conversation when shared.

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

External runners like Dify receive these as workflow start variables. Add the ones your start node needs, such as `launcher_type`.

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

The WebUI also installs `.lbpkg` uploads and marketplace picks, choosing the latest version compatible with your LangBot release.

See: [Plugins](https://langbot.app/docs/en/plugin/plugin-intro#installing-plugins)

### Enable and configure

```bash
lbctl plugin config get <author> <name>
lbctl plugin config update <author> <name> --file config.yaml
lbctl plugin upgrade <author> <name> --wait
```
<!-- {: data-highlight="lbctl plugin config; lbctl plugin upgrade"} -->

Installing is not enough: enable the plugin on each bot under **Plugins & commands**, then fill its config page. Only marketplace plugins offer in-place updates.

See: [Plugins](https://langbot.app/docs/en/plugin/plugin-intro#plugin-management)

### MCP servers

```bash
lbctl mcp-server list
lbctl mcp-server test <name> --wait
```
<!-- {: data-highlight="lbctl mcp-server test"} -->

MCP servers (stdio or HTTP) extend the built-in Agent with external tools. Tools only fire when the model's **Tool Use** capability is on.

See: [MCP server](https://langbot.app/docs/en/usage/mcp/readme)

### Skills

```bash
lbctl skill list
lbctl skill install upload --dir ./my-skill
```
<!-- {: data-highlight="lbctl skill install"} -->

Skills are on-demand instruction packs the Agent pulls into context when a task matches. Installs take a directory or a `.zip` upload.

See: [Skills](https://langbot.app/docs/en/usage/skills/readme)

## Knowledge bases

### Create and ingest

```bash
lbctl knowledge-base create --file knowledge-base.yaml
lbctl knowledge-base ingest <uuid> --file ./guide.pdf --wait
lbctl knowledge-base ingest <uuid> --dir ./documents --wait
```
<!-- {: data-highlight="lbctl knowledge-base create; lbctl knowledge-base ingest"} -->

Uploads cap at 10 MiB per file. `--dir` imports a tree recursively; `--wait` follows each ingestion task to completion.

See: [Knowledge base](https://langbot.app/docs/en/usage/knowledge/readme)

### Bind to a Chat

1. Create the knowledge base and pick a Knowledge Engine.
2. Configure its embedding model (built-in Chroma needs none).
3. In the Chat, set the runner to **Local Agent** and select it.

Binding only works with the **Local Agent** runner. Add a rerank model under the Chat to keep the top-K (default 5) results.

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

Runtime config lives in `data/config.yaml`, generated on first start. Set `api.webhook_prefix` to your public URL for webhook platforms, and keep `global_api_key` empty on untrusted networks.

See: [System settings](https://langbot.app/docs/en/deploy/settings)

### Ports

| Port | Service |
| --- | --- |
| `5300` | WebUI and API |
| `5401` | Plugin debugging |
| `5410` | Sandbox / Box (native) |
| `2280-2285` | Adapter ports (Docker) |

Native installs need 5401 and 5410 free, so run multiple instances with Docker. The HTTP port itself is set at install time.

See: [Manage with lbctl](https://langbot.app/docs/en/deploy/lbctl#install-options)
