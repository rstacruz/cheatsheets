---
title: Herdr agents
subtitle: Coding agent state detection
logo: { src: /assets/logos/herdr.svg, mono: true }
category: Agent IDEs
created_at: 2026-10-31
updated: 2026-11-28
last_verified_at: 2026-11-28
last_verified_with: "herdr 0.9.5."
tier: t1
fragments:
  - "herdr agent"
  - "herdr agent wait"
  - "herdr agent read"
  - "agent start"
  - "agent prompt"
  - "agent wait"
  - "--kind codex"
  - "--wait"
  - "--until blocked"
  - "idle"
  - "working"
  - "blocked"
  - "done"
  - "--timeout"
  - "--kind claude"
  - "--until working"
  - "--lines 120"
keywords:
  - coding agents
  - agent states
  - agent automation
  - integrations
  - terminal
intro: |
  Herdr detects coding agents inside panes, tracks their `idle`, `working`, `blocked`, `done`, and `unknown` states, and rolls state up to tabs and workspaces. This reference covers the `herdr agent` command group.
links:
  - title: Agents
    url: https://herdr.dev/tui/docs/agents/
  - title: Agent automation
    url: https://herdr.dev/tui/docs/agent-automation/
  - title: Integrations
    url: https://herdr.dev/tui/docs/integrations/
  - title: Herdr TUI cheatsheet
    url: "./herdr-tui"
---

## Agents

### Start an agent

```bash
# needs an interactive shell at its prompt; never moves layout
# returns when ready; timeout >3000 to 300000 ms (default 30000)
herdr agent start reviewer --kind codex --pane w1:p2
herdr agent start reviewer --kind codex --pane w1:p2 --timeout 30000
herdr agent start reviewer --kind claude --pane w1:p2 \
  -- --model sonnet
```
<!-- {: data-highlight="herdr agent start"} -->

`--kind` takes a kind from Supported agents. Names match `[a-z][a-z0-9_-]{0,31}` and must be unique among live agents; a name clears on exit, release, or replacement.

Targets take a live agent name or pane ID; bare kinds are rejected.

See: [Agent automation](https://herdr.dev/tui/docs/agent-automation/#agent-identity-and-launch)

### Prompt and wait

```bash
herdr agent prompt reviewer "Review the current diff." --wait
herdr agent prompt reviewer "Ship it" --wait --timeout 120000
herdr agent prompt reviewer "Keep going" --wait --until working
herdr agent wait reviewer --until blocked --timeout 120000
```
<!-- {: data-highlight="--wait; --until"} -->

`--wait` settles on the first `idle`, `done`, or `blocked` state; `--until`
narrows it and requires `--wait`. Repeat `--until` for several states.
Submitting to a blocked agent returns `agent_blocked` before any input.

Standalone `agent wait` waits indefinitely without `--timeout`.

See: [Agent automation](https://herdr.dev/tui/docs/agent-automation/#choose-the-control-surface)

### Wait timing

| Situation | Result |
| --- | --- |
| Prompt accepted from a non-working state | Needs `working` or `blocked` within 5 s |
| That 5 s window passes | `agent_prompt_stalled` |
| A caller `--timeout` expires first | `timeout` |

The wait tracks lifecycle state, not one turn: an already-working agent's current turn may satisfy it.

See: [Agent automation](https://herdr.dev/tui/docs/agent-automation/#choose-the-control-surface)

### States

| State | Meaning |
| --- | --- |
| `idle` | Ready for input; seen in the UI |
| `working` | Actively running |
| `blocked` | Needs input, approval, or a decision |
| `done` | Finished; you have not looked at it yet |
| `unknown` | Present; lifecycle not confidently classified |

`done` is unseen `idle`; focus marks it seen. `unknown` does not prove success. `blocked` needs a recognized approval or question UI; unmatched prompts fall back to `idle`.

The sidebar rolls states up; `done` stays visible until viewed.

See: [Agents](https://herdr.dev/tui/docs/agents/#how-status-works)

## Inspect and control

### Inspect

```bash
herdr agent list
herdr agent get reviewer
herdr agent read reviewer --source recent-unwrapped --lines 120
herdr agent explain reviewer
herdr agent explain --file screen.txt --agent codex --json
```
<!-- {: data-highlight="herdr agent list; herdr agent get; herdr agent explain"} -->

#### Read sources

| Source | Returns |
| --- | --- |
| `visible` | Currently rendered viewport |
| `recent` | Recent output, including soft wraps |
| `recent-unwrapped` | Recent output, soft wraps joined |
| `detection` | Bottom-buffer snapshot used for detection |

`agent get` shows the resolved state. `agent explain` shows the final state, manifest source, matched rule, and idle fallback; add `--verbose` for full evidence or `--json` for machine output. Use `--ansi` when styling is evidence.

See: [CLI reference](https://herdr.dev/tui/docs/cli-reference/#agents)

### Scrollback reads

```bash
herdr agent read reviewer --source recent --lines 200
```
<!-- {: data-highlight="--lines 200"} -->

With an idle alternate-screen agent, `--lines` beyond the visible screen scrolls its transcript. An explicit history read while the agent is busy returns `agent_not_idle`.

See: [CLI reference](https://herdr.dev/tui/docs/cli-reference/#agents)

### Keys and focus

```bash
herdr agent send-keys reviewer esc
herdr agent send-keys reviewer ctrl+c
herdr agent focus reviewer
herdr agent rename reviewer reviewer-2
herdr agent rename reviewer --clear
herdr agent attach reviewer --takeover   # another client owns input
```
<!-- {: data-highlight="send-keys; focus; rename; attach"} -->

Herdr validates keys before writing bytes. Inspect a blocked agent with `agent get` and `agent read`. `attach` takes over the terminal; detach with `ctrl+b q`, and send a literal `ctrl+b` as `ctrl+b ctrl+b`.

[Herdr keys cheatsheet](./herdr-keys)
<!-- {: .-crosslink} -->

### Patterns

#### New tab, start, prompt

```bash
PANE=$(herdr tab create --workspace "$HERDR_WORKSPACE_ID" \
  | jq -r '.result.root_pane.pane_id') \
  && herdr agent start reviewer --kind omp --pane "$PANE" \
  && herdr agent prompt reviewer "Review the diff." --wait
```

#### Split pane, start agent

```bash
PANE=$(herdr pane split --current --direction right --cwd "$PWD" \
  --no-focus | jq -r '.result.pane.pane_id') \
  && herdr agent start reviewer --kind claude --pane "$PANE" \
  -- --model sonnet
```

#### Prompt, then read

```bash
herdr agent prompt reviewer "Summarize the failing tests." --wait \
  --timeout 120000
herdr agent read reviewer --source recent-unwrapped --lines 120
```

#### Wait until blocked

```bash
herdr agent wait reviewer --until blocked --timeout 120000
herdr agent get reviewer
herdr agent read reviewer --source detection --lines 40
```

Herdr returns JSON; extract IDs with `jq`, and target a live agent name or explicit pane ID rather than the UI-focused pane.

See: [Agent automation](https://herdr.dev/tui/docs/agent-automation/#recipes)

## Supported agents

### Integration and detection

- Herdr supports the agent, or the agent supports Herdr
- Either way you see `idle`, `working`, and `blocked`, and can wait on it from scripts

See: [Agents](https://herdr.dev/tui/docs/agents/#supported-agents)

### A–C

| Agent | Kind | Notes |
| --- | --- | --- |
| Amp | `amp` | state only |
| Antigravity CLI | `agy` | integration; install `antigravity-cli` |
| Claude Code | `claude` | integration |
| Cline | `cline` | state only, less tested |
| --- | --- | --- |
| Codex | `codex` | integration |
| Command Code | — | reports its own state |
| Crush | — | reports its own state |
| Cursor Agent CLI | `cursor` | integration |

See: [Agents](https://herdr.dev/tui/docs/agents/#supported-agents)

### D–K

| Agent | Kind | Notes |
| --- | --- | --- |
| Devin CLI | `devin` | integration |
| Droid | `droid` | integration |
| Gemini CLI | `gemini` | state only, less tested |
| GitHub Copilot CLI | `copilot` | integration |
| --- | --- | --- |
| Grok CLI | `grok` | integration |
| Hermes Agent | `hermes` | integration |
| Kilo Code CLI | `kilo` | integration; reports state |
| Kimi Code CLI | `kimi` | integration; reports state |
| Kiro CLI | `kiro` | reports state; no integration |

See: [Agents](https://herdr.dev/tui/docs/agents/#supported-agents)

### L–Q

| Agent | Kind | Notes |
| --- | --- | --- |
| Letta Code | `letta` | integration; CLI install only |
| Maki | `maki` | state only |
| MastraCode | `mastracode` | integration; state needs it |
| Muse Code | `muse` | reports its own state |
| --- | --- | --- |
| OMP | `omp` | integration; state needs it |
| OpenCode | `opencode` | integration; reports state |
| Pi | `pi` | integration; reports state |
| Prime Agent | — | reports its own state |
| Qoder CLI | `qodercli` | integration |
| Qwen Code | `qwen` | integration |

See: [Agents](https://herdr.dev/tui/docs/agents/#supported-agents)

### Unrecognized agents

An agent that reports its resume command returns in the same session after a restart. Unrecognized agents still run as plain terminals; prefix a wrapper with `HERDR_AGENT=claude` so Herdr sees the agent.

See: [Agents](https://herdr.dev/tui/docs/agents/#supported-agents)

## Integrations

### Installing integrations

```bash
herdr integration install claude
herdr integration uninstall claude
herdr integration status --outdated-only
```
<!-- {: data-highlight="herdr integration install; herdr integration status"} -->

#### Install values

- `pi`, `omp`, `claude`, `codex`, `copilot`, `devin`, `droid`
- `kimi`, `opencode`, `kilo`, `hermes`, `qodercli`, `qwen`
- `cursor`, `mastracode`, `antigravity-cli`, `grok`, `letta`

Every integration tells Herdr which session the agent is in, so the session resumes after a restart. Turn that off with `[session] resume_agents_on_restore = false`.

Native restore needs current integrations; check `herdr integration status` after upgrading.

See: [Integrations](https://herdr.dev/tui/docs/integrations/)

### State reporting

| Integration | State |
| --- | --- |
| `pi`, `omp`, `kimi`, `opencode`, `kilo`, `mastracode` | Reported by the agent |
| Others | Read from the screen |

Integrations that report state have it used instead of screen detection; the rest rely on the screen.

See: [Integrations](https://herdr.dev/tui/docs/integrations/)
