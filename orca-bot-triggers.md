---
title: Orca Bot Triggers
subtitle: Events that start a bot
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
parent: /orca
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Orca 1.4.288."
tier: t1
fragments:
  - "trigger-options"
  - "github.ci_failed"
  - "github.pr_opened"
  - "review_requested"
  - "pr_conflicted"
  - "workflow"
  - "slack.mentioned"
  - "linear.assigned"
  - "gmail.new_email"
  - "starting_soon"
  - "webhook.call"
  - "subject="
  - "from=me"
  - "label="
  - "run="
  - "contains="
  - "project="
  - "--on"
keywords:
  - Orca bot triggers
  - github.ci_failed
  - automation events
  - bot automations
  - webhook.call
intro: |
  [Orca bots](https://orca.dev/docs/bots) start automations on events from GitHub, Slack, Linear, Google or a webhook. This reference lists every `--on` trigger and its filters.
links:
  - title: Bot automations and events
    url: https://orca.dev/docs/cli/automations#bot-automations-and-events
  - title: Bot connectors
    url: https://orca.dev/docs/bots/connectors
  - title: CLI automation reference
    url: https://github.com/stablyai/orca/blob/main/skill-guides/orca-cli/references/automations.md
---

## Start
<!-- {: .-three-column} -->

### Create a rule

```bash
orca automations create --bot scout \
  --name "CI failures" \
  --on "github.ci_failed in=acme/web" \
  --prompt "Say if the failure is flaky"
```
<!-- {: data-highlight="--on \"github.ci_failed" } -->

`--on` replaces `--trigger` and repeats for more events. A rule fires only when the bot has that connector and Orca Cloud sends the event.

See: [Bot automations and events](https://orca.dev/docs/cli/automations#bot-automations-and-events)

### List trigger options

```bash
orca automations trigger-options \
  --bot scout
```

Run this before creating a rule: it lists only the events the bot's connectors, Orca Cloud version and Google account can deliver.

See: [Trigger options](https://github.com/stablyai/orca/blob/main/skill-guides/orca-cli/references/automations.md)

## GitHub

### Pull requests

| Event | Fires when |
| --- | --- |
| `pr_opened` | A pull request is opened |
| `pr_pushed` | New commits land on an open pull request |
| `pr_merged` | A pull request is merged |
| `pr_conflicted` | A pull request conflicts with its base branch |
| `pr_closed` | A pull request closes without merging |
| `pr_ready` | A draft pull request is marked ready |
| --- | --- |
| `review` | A pull request review is submitted |
| `review_comment` | Someone comments on a pull request's diff |
| `review_requested` | Your review is requested |

`ci_passed`, `ci_finished` and `pr_conflicted` follow one pull request, so they need `subject=`. Your own reviews, comments and pushes start nothing.

See: [GitHub connector](https://orca.dev/docs/bots/connectors#github)

### Issues and comments

| Event | Fires when |
| --- | --- |
| `issue_opened` | An issue is opened |
| `issue_closed` | An issue is closed |
| `comment` | Someone comments on an issue or pull request |
| `mentioned` | Your owner is mentioned in a comment or review |
| `assigned` | You are assigned an issue or pull request |
| `labeled` | An issue or pull request gets a label |

A comment that @-mentions the bot asks it directly instead of starting a rule.

See: [GitHub connector](https://orca.dev/docs/bots/connectors#github)

### CI and deploys

| Event | Fires when |
| --- | --- |
| `ci_failed` | A check, status or workflow run finishes without passing |
| `ci_passed` | Every check and status on a commit passes |
| `ci_finished` | Every check and status on a commit finishes |
| `deploy_finished` | A deployment succeeds or fails |
| `security_alert` | A Dependabot, code scanning or secret alert opens |
| `workflow_finished` | The GitHub Actions run named by `run=` finishes |

`ci_failed` fires once per commit on the first failing result; cancelled, timed out and waiting runs count. `workflow_finished` is always a wait: add `--once --by <time>`.

See: [GitHub connector](https://orca.dev/docs/bots/connectors#github)

### GitHub filters

| Filter | Applies to | Effect |
| --- | --- | --- |
| `in=owner/repo` | Every event | Limit to one repository |
| `subject=owner/repo#482` | One pull request or issue | Follow only that subject |
| `from=me` | `pr_opened` | Include pull requests you open |
| `from=@name` | Most events | Only these people |
| `except=@name` | Most events | Skip these people |
| --- | --- | --- |
| `label=bug` | `labeled` | Require that label |
| `run=<link>` | `workflow_finished` | Wait on one Actions run |
| `contains=` | Every event | Match text in the event |

`ci_passed`, `ci_finished` and `pr_conflicted` reject `from=` and `except=` because nobody "does" a pull request's state. `workflow_finished` takes only `run=` and `contains=`.

See: [GitHub events](https://github.com/stablyai/orca/blob/main/skill-guides/orca-cli/references/automations.md)

## Slack

### Slack events

| Event | Fires when |
| --- | --- |
| `mentioned` | Your owner is mentioned in a channel the bot is in |
| `message` | A new message is posted in a channel |
| `reaction` | Someone reacts to a message in a channel |

`message` counts top-level posts unless `subject=` names a thread. A DM or a mention of the bot asks it directly instead.

See: [Slack connector](https://orca.dev/docs/bots/connectors#slack)

### Slack filters

| Filter | Effect |
| --- | --- |
| `in=#eng` | Listen in that channel; a channel id works too |
| `subject=<thread link>` | Follow one thread, replies included |
| `on=mine` | Only reactions to your own messages |
| `from=@name` | Only these people |
| `except=@name` | Skip these people |

`on=mine` works only with `reaction`.

See: [Slack connector](https://orca.dev/docs/bots/connectors#slack)

## Linear

### Linear events

| Event | Fires when |
| --- | --- |
| `assigned` | You are assigned an issue |
| `mentioned` | Your owner is mentioned in a comment |
| `issue_created` | An issue is created |
| `issue_moved` | An issue moves to another status |

See: [Linear connector](https://orca.dev/docs/bots/connectors#linear)

### Linear filters

| Filter | Effect |
| --- | --- |
| `in=ENG` | Listen in one team |
| `project="Web App"` | Only issues in that project |
| `subject=ENG-123` | Follow one issue |
| `from=@name` | Only these people |
| `except=@name` | Skip these people |

`project=` takes a name, an id or a ref; a comment counts by its issue's project.

See: [Linear connector](https://orca.dev/docs/bots/connectors#linear)

## Other sources

### Gmail

#### Events

| Event | Fires when |
| --- | --- |
| `gmail.new_email` | A new email arrives |

#### Filters

| Filter | Effect |
| --- | --- |
| `from=` | Sender addresses or domains |
| `to=` | Recipients in To or Cc |
| `subject=` | Match the subject text |
| `label=` | A Gmail label |
| `account=` | One Google account |

Mail matches `from=` only when its domain check (DMARC) passed. Rules are checked on the bot's computer about once a minute.

See: [Google connector](https://orca.dev/docs/bots/connectors#google)

### Calendar

#### Events

| Event | Fires when |
| --- | --- |
| `calendar.starting_soon` | An event starts soon |

#### Filters

| Filter | Effect |
| --- | --- |
| `before=10` | Minutes before the start; default 10 |
| `calendar=` | A calendar id; default primary |
| `account=` | One Google account |

`before=` takes 0 to 1440 minutes.

See: [Google connector](https://orca.dev/docs/bots/connectors#google)

### Webhooks

#### Event

| Event | Fires when |
| --- | --- |
| `webhook.call` | The automation's URL is called |

#### Filters

| Filter | Effect |
| --- | --- |
| `where="body.action = opened"` | Require a field to match |
| `contains=` | Match text in the body |
| `pick=body.action` | Quote only these fields to the run |
| `subject-from=body.issue.id` | Fold calls with the same value |
| `subject=` | Only calls with this subject |

`where=` operators are `=`, `!=`, `in`, `contains`, `exists` and `!exists`. Copy the URL from the automation card; anyone with it can start a run.

See: [Webhooks](https://orca.dev/docs/bots/connectors#webhooks)

## Also see

- [Orca Bots cheatsheet](./orca-bots)
- [Orca cheatsheet](./orca)
- [Schedule an Orca bot](./orca-bot-schedule)
