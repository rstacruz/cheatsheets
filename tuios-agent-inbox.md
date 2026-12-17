---
title: How to answer coding agents from the TUIOS Inbox
link_title: Answer agents in TUIOS
subtitle: Answer agent prompts
logo: { src: /assets/logos/tuios.svg }
category: Terminal
layout: snippet
parent: /tuios
description: "Press `Ctrl+B i` for the TUIOS agents view; Needs you holds approvals and questions. Use `a` to allow and `X` to reject a held approval."
last_verified_with: "tuios 0.13.3."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Inbox and Review
    url: https://tuios.dev/docs/agent-inbox
  - title: Agents
    url: https://tuios.dev/docs/agents
---

## Inbox basics
<!-- {: .-snippets} -->

### Open the Inbox
<!-- {: .-snippet} -->

```text
Ctrl+B i    # agents view; Needs you
```
<!-- {: data-highlight="Ctrl+B i"} -->

**Opens the Inbox.** Needs you lists approvals, questions, errors, mail and resumable agents; finished turns wait under Ready for review. See [Agents view](https://tuios.dev/docs/agent-inbox#the-agents-view).

### Read a prompt
<!-- {: .-snippet} -->

```text
Space    # read the prompt; digits pick an option
r        # read it again
Esc      # back to the list
```
<!-- {: data-highlight="Space"} -->

**Peeks at the blocked prompt.** `Space` shows numbered options without leaving the agents view; `r` redraws it. See [Answering a prompt](https://tuios.dev/docs/agent-inbox#answering-a-prompt-from-the-inbox).

### Approve or reject
<!-- {: .-snippet} -->

```text
a    # allow once (or 1)
A    # always allow (or 2)
X    # reject (or 3)
R    # reject and type a reason
```
<!-- {: data-highlight="a; A; X; R"} -->

**Answers the held approval.** Digits `1`, `2` and `3` do the same; risky calls need a second press within 3 seconds. See [Approvals](https://tuios.dev/docs/agent-inbox#approvals-the-inbox-holds).

### Reply and review
<!-- {: .-snippet} -->

```text
r        # write a reply; Enter queues it
v        # review the agent's changes
D        # settle the agent out of view
```
<!-- {: data-highlight="r; v"} -->

**Queues replies and reviews work.** A reply to a busy agent waits in the queue until it comes to rest; `D` settles it. See [Queue](https://tuios.dev/docs/agent-inbox#replying-and-the-queue).

### Check from a shell
<!-- {: .-snippet} -->

```bash
tuios list-attention
```
<!-- {: data-highlight="tuios list-attention"} -->

**Prints the Inbox as text.** Filter with `--kind approval` or `--json`; only a person at a client can answer or dismiss. See [list-attention](https://tuios.dev/docs/cli-reference/remote-control-commands-part-2#tuios-list-attention).
