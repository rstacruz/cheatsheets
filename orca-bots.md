---
title: Orca Bots
subtitle: AI teammates inside Orca
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
created_at: 2026-11-29
updated: 2026-11-30
last_verified_at: 2026-11-30
last_verified_with: "Orca 1.4.282."
tier: t1
fragments:
  - "orca bot"
  - "orca automations"
  - "--bot scout"
  - "weekdays"
  - "github.ci_failed"
  - "watch-pr"
  - "--on"
  - "SOUL.md"
  - "MEMORY.md"
  - "Who can ask"
  - "Needs you"
  - "orca bot chats"
  - "orca bot tools"
  - "--trigger"
keywords:
  - Orca Bots
  - AI teammate
  - Slack bot
  - GitHub bot
  - agent automations
intro: |
  [Orca Bots](https://orca.dev/docs/bots) are AI teammates that run your own Claude Code or Codex on your computer, reached from Slack, GitHub, Linear, chat or a schedule.
links:
  - title: Bots quickstart
    url: https://orca.dev/docs/bots
  - title: Bot connectors
    url: https://orca.dev/docs/bots/connectors
  - title: Bot security
    url: https://orca.dev/docs/bots/security
  - title: Orca repository
    url: https://github.com/stablyai/orca
---

## Getting started

### Create a bot

1. In **Bots**, select **+** → **New bot** → **Start from scratch**, or **Browse templates**.
2. Name it, describe its job in one sentence, and check the computer and agent it runs on.
3. Select **Create**. A template arrives with a purpose; its schedules start off.

- **It lives on your computer:** it runs your own Claude Code or Codex, on that plan.
- **That machine must be awake:** Slack, GitHub and Linear requests wait up to a day if it is asleep.

See: [Create a bot](https://orca.dev/docs/bots#create-a-bot)

### Give it a first job

```text
Every morning, summarize acme/web changes and what needs review.
When CI fails on a pull request, say whether it is flaky or real.
```
<!-- {: data-highlight="summarize acme/web changes"} -->

The bot does one small piece now and writes its purpose to `SOUL.md`; later chats start from the same place. One giant first job is the common beginner mistake.

See: [Give it a first job](https://orca.dev/docs/bots#give-it-a-first-job)

### Soul and memory

```text
~/.orca/bots/scout/
  SOUL.md      # who it is and how it works
  MEMORY.md    # one fact per line
  memory/      # topic files
```
<!-- {: data-highlight="SOUL.md; MEMORY.md"} -->

The first paragraph of `SOUL.md` is the purpose. Memory is plain Markdown you can edit; the nightly tidy-up moves details into `memory/`, and chat offers **Undo** to restore `MEMORY.md`.

See: [What you can review](https://orca.dev/docs/bots/security#what-you-can-review)

## Talk to it

### Chat

```text
@scout what broke the nightly build?
```
<!-- {: data-highlight="@scout"} -->

Select the bot to open its chat, or type `@` in any Orca chat to bring it in. **Home** is where it reports back and asks you questions.

See: [Talk to it](https://orca.dev/docs/bots#talk-to-it)

### What needs you

```bash
orca bot item list --status needs-you --bot scout
orca bot item show 12
```
<!-- {: data-highlight="--status needs-you"} -->

**Home** groups work as **Needs you**, **In progress**, **Waiting**, **Planned** and **Closed**. **Waiting** names what will wake the bot, such as CI, a review or a deploy.

See: [Talk to it](https://orca.dev/docs/bots#talk-to-it)

## Automate it

### Schedule a prompt

```bash
orca automations create --bot scout \
  --name "Morning triage" \
  --trigger weekdays --time 09:00 \
  --prompt "Triage new issues and post a summary"
```
<!-- {: data-highlight="--trigger weekdays"} -->

Schedules take `hourly`, `daily`, `weekdays`, `weekly`, cron or RRULE. A schedule runs only while the bot's computer is awake and online.

See: [Scheduled automations](https://orca.dev/docs/cli/automations#bot-automations-and-events)

### Start on an event

#### Event trigger

```bash
orca automations create --bot scout \
  --name "CI failures" \
  --on "github.ci_failed in=acme/web" \
  --prompt "Say whether the failure is flaky or real"
```
<!-- {: data-highlight="--on \"github.ci_failed"} -->

#### One-off wait

```bash
orca automations watch-pr acme/web#482 --bot scout \
  --for 2h --prompt "Fix failures, then say when it is ready"
```
<!-- {: data-highlight="watch-pr"} -->

`--on` replaces `--trigger` and can be repeated; use a second automation for a schedule. `watch-pr` fires once on the next CI, conflict, review or merge event, then deletes itself.

See: [Bot automations and events](https://orca.dev/docs/cli/automations#bot-automations-and-events)

### Background runs

- **Look around:** reads Slack, Linear, GitHub and your projects a few times a day; lists **Suggestions** and cannot write or send.
- **Memory upkeep:** after a day with new chats, tidies memory after 3 AM; reviewable, with **Undo** when available.
- **Control:** change the cadence or turn both off under the bot's settings.

See: [What runs without you asking](https://orca.dev/docs/bots#what-runs-without-you-asking)

## Connect

### Slack

```text
@scout check out the Safari bug in #eng
```
<!-- {: data-highlight="#eng"} -->

Each bot is its own Slack app. The first one needs a Slack **App Configuration Token** (`xoxe-`), and an admin may need to approve it.

See: [Slack](https://orca.dev/docs/bots/connectors#slack)

### GitHub

- **Setup:** install the Orca app on the repositories the bot may work in, then mention it as its **How to ask** line shows.
- **Replies:** come from the Orca app where it was asked.
- **Other work:** comments, labels and reviews use your account; pushes use your git login.

See: [GitHub](https://orca.dev/docs/bots/connectors#github)

### Other apps

```bash
orca bot tools add \
  "npx -y @notionhq/notion-mcp-server" \
  --name notion --bot scout
orca bot tools connect notion --bot scout
```
<!-- {: data-highlight="tools add; tools connect"} -->

A tool added this way belongs to that bot only. For apps Orca does not connect itself, add a Composio key.

See: [Other apps and tools](https://orca.dev/docs/bots/connectors#other-apps-and-tools)

## Manage safely

### Permissions

| **Mode** | Behaviour |
| --- | --- |
| **Ask for approval** | Stops before it acts |
| **Accept edits / Approve for me** | Fewer prompts; agent-dependent |
| **Full access** | Runs without stopping |

New bots start in **Full access**; switch a shared bot to **Ask for approval** if its agent supports it. Every chat and automation run stays in history; remove a connector or pause an automation from the bot's settings.

See: [Permissions](https://orca.dev/docs/bots/security#permissions)

### Who can ask

- **Default:** only you can ask; add teammates under **Who can ask** to let them ask from Slack, GitHub or Linear.
- **Your access:** their requests run on your computer with your credentials, so add only people you trust at your keyboard.
- **Take access back:** use **Keep only me**, turn off Google or a connector, or turn bots off in **Settings → Bots**.

See: [Who can ask](https://orca.dev/docs/bots/security#who-can-ask)

### Troubleshooting

- **Bot is silent:** its computer must be awake; requests wait up to a day.
- **No Bots section:** turn on **Settings → Bots → Enable bots**.
- **Events do not fire:** sign in to Orca, add the connector, then check `orca automations trigger-options --bot scout`.
- **Schedules paused:** template schedules start off, and turning bots off stops new runs.

See: [Bots quickstart](https://orca.dev/docs/bots#put-it-on-a-schedule)

### Bot CLI

| Command | Purpose |
| --- | --- |
| `orca bot list` | Bots, purposes and addresses |
| `orca bot chats --bot scout` | Chats and their IDs |
| `orca bot new-chat --bot scout` | Start a fresh Home Chat |
| `orca bot memory forget --fact "…"` | Remove a memory fact |
| `orca automations list` | All automations |

Most bot commands also run from the bot's own chat, where `--bot` is implied.

See: [Bot command specs](https://github.com/stablyai/orca/blob/main/src/cli/specs/bot.ts)

## Also see

- [Orca cheatsheet](./orca)
- [Orca CLI cheatsheet](./orca-cli)
<!-- {: .-also-see} -->
