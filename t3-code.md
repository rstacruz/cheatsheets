---
title: T3 Code
subtitle: Control plane for coding agents
logo: { src: /assets/logos/t3-code.svg, mono: true }
category: Agent IDEs
created_at: 2026-12-06
updated: 2027-01-01
last_verified_at: 2027-01-01
last_verified_with: "T3 Code CLI 0.1.18, t3.codes docs."
tier: t1
fragments:
  - "t3"
  - "t3 serve"
  - "t3 up"
  - "t3 pair"
  - "t3 app"
  - "t3 status"
  - "t3 thread start"
  - "t3 thread"
  - "--worktree"
  - "--wait"
  - "New worktree"
  - "Cmd/Ctrl+K"
  - "mod+shift+a"
  - "Full access"
  - "t3 doctor"
keywords:
  - T3 Code
  - agent harness
  - worktrees
  - pull requests
  - remote access
intro: |
  [T3 Code](https://t3.codes/) drives your installed coding agents from desktop, web, or phone. This sheet covers setup, threads, worktrees, approvals, and shipping changes.
links:
  - title: T3 Code documentation
    url: https://t3.codes/docs
  - title: CLI reference
    url: https://t3.codes/docs/cli
  - title: GitHub repository
    url: https://github.com/pingdotgg/t3code
---

## Get started

<!-- {: .-two-column} -->

### How it works

![Desktop, web, and phone clients control one T3 Code host that drives the agent CLIs installed there.](/assets/illustrations/t3-code-clients-host.svg "Only the host needs the code, the CLIs, and an awake machine.")
<!-- {: .-figure } -->

- The server runs where your code and provider CLIs live, not in the client.
- Desktop, web, and phone are remote controls; the server does the work.
- Keep the host awake — agents pause when it sleeps or shuts down.

See: [How T3 Code works](https://t3.codes/docs)

### Install

#### Unix
```bash
curl -fsSL https://t3.codes/install.sh | sh
```

#### Try once
```bash
npx t3@latest
```

#### Windows
```powershell
irm https://t3.codes/install.ps1 | iex
```

The CLI lands in `~/.local/bin`. `npx` tries it once without installing. Desktop installs use `brew install --cask t3-code`, `winget install T3Tools.T3Code`, or a package from Releases.

See: [Install](https://t3.codes/docs/install)

### Start the server

#### Open web app
```bash
t3
```
<!-- {: data-highlight="t3"} -->

#### Open a project
```bash
t3 ./my-project
```

#### Headless
```bash
t3 serve
```

#### Desktop app
```bash
t3 app ../my-project
```

`t3` starts the server and opens the web app; `t3 serve` runs headless. `t3 app` opens a folder in the running desktop app.

See: [CLI](https://t3.codes/docs/cli)

### Check status

#### Command
```bash
t3 status
```
<!-- {: data-highlight="t3 status"} -->

#### Output

```text
This machine
  Service        not installed
  T3 Connect     off
  Local network  off

Change access: `npx t3 up`.
```

`t3 status` shows how other devices reach the host. Use `t3 pair` for a one-time pairing link and `t3 doctor` to reclaim database space. Updates are covered in the [updating docs](https://t3.codes/docs/updating).

See: [CLI](https://t3.codes/docs/cli)

## Threads and branches

<!-- {: .-two-column} -->

### Start a thread

```bash
t3 thread start . "Find why the tests are slow"
```
<!-- {: data-highlight="t3 thread start"} -->

**New thread** creates a task thread; `Shift`-click picks the current project. `mod+alt+n` starts a scratch thread; `Cmd/Ctrl+Enter` submits and opens another draft.

Inspect and follow up from the host; see Script threads below.

See: [Working with threads](https://t3.codes/docs/thread-sidebar)

### Use a worktree

```bash
t3 thread start . "Fix the bug" --worktree main
```
<!-- {: data-highlight="--worktree"} -->

**New worktree** gives a thread its own branch and directory. Threads sharing a checkout share a branch, so T3 blocks branch switches while one runs.

See: [Working with threads](https://t3.codes/docs/thread-sidebar)

### Script threads

```sh
# start a thread on this host
id=$(t3 thread start . "Find why the tests are slow")
```

```sh
# follow up and wait for the reply
t3 thread send "$id" "Now fix it" --wait
```

```sh
# inspect the thread
t3 thread show "$id"
t3 thread list
```

`--wait` prints the reply; it exits `1` on failure or `2` when input is needed. Add `--json` for structured output.

See: [Host scripts](https://t3.codes/docs/outside-agents#host-scripts-t3-thread)

### Organize threads

| Action | Effect |
| --- | --- |
| **Settle** | Done for now; a new message reactivates it |
| **Snooze** | Hide until wake time; keeps working |
| **Archive** | Leave sidebar and search; refuse messages |

Pin or drag threads between sections; `Cmd/Ctrl+K` jumps to any thread across environments. `mod+z` undoes settle, snooze, and archive while the notice is visible.

See: [Working with threads](https://t3.codes/docs/thread-sidebar#settle-snooze-and-archive)

## Approvals

<!-- {: .-two-column} -->

### Permission modes

| Mode | Behaviour |
| --- | --- |
| **Supervised** | Asks before commands and edits |
| **Auto-accept edits** | Edits without asking; commands may ask |
| **Auto** | Provider review approves routine actions |
| **Full access** | Runs commands and edits without prompts |

Set a thread's mode with `mod+shift+a` or the model picker. New threads default to Full access; projects can override it.

See: [Permission modes](https://t3.codes/docs/permission-modes)

### Push hooks

| Hook | When it runs |
| --- | --- |
| `pre-push` | Before the push sends refs |
| `reference-transaction` | As Git refs change |
| `hook.<name>.command` | From configured Git hooks |
<!-- {: .-headers} -->

Below Full access, the built-in PR tool asks every time before a push runs these hooks. Direct `git push` follows the provider's normal approval rules.

See: [Push hooks](https://t3.codes/docs/permission-modes#git-push-hooks-below-full-access)

## Review and ship

<!-- {: .-two-column} -->

### Review changes

![The Diff pane's source picker switches between turn changes, uncommitted edits, branch changes, and local commits; selecting a line attaches a review note to the composer.](/assets/illustrations/t3-code-diff-pane.svg "Pick a source, then select a line to attach a note.")
<!-- {: .-figure } -->

> Latest turn shows one turn; Changes compares against the base branch.

Open the Diff pane in the right panel. Select lines to attach review comments to your composer.

See: [Git, diffs and pull requests](https://t3.codes/docs/source-control#review-turn-changes)

### Watch a PR

![A host watcher polls a watched PR every two minutes, while failed checks, new comments or reviews, and merge-queue drops wake the parent agent thread.](/assets/illustrations/t3-code-pr-watch.svg "Polling watches; events wake the parent thread.")
<!-- {: .-figure } -->

- Required checks passing or failing
- Approval requests, reviews, and comments
- Conflicts and merge or closure

Watching ends on merge, close, Stop, settlement, or archive. Ask the parent agent to watch a PR; toggle off to stop watching without stopping the thread.

See: [Linked pull requests](https://t3.codes/docs/source-control#linked-pull-requests-and-watching)

## Remote access

<!-- {: .-two-column} -->

### Connect a phone

#### T3 Connect
```bash
t3 up
```
<!-- {: data-highlight="t3 up"} -->

#### Pairing link
```bash
t3 pair
```
<!-- {: data-highlight="t3 pair"} -->

T3 Connect avoids port-forwarding: run `t3 up`, sign in with the same account, and pick the environment. For LAN or Tailscale, enable network access and use `t3 pair` for a one-time link or QR code.

See: [Remote access](https://t3.codes/docs/remote-access)

### LAN and Tailscale

#### LAN
```bash
t3 serve --lan
```
<!-- {: data-highlight="--lan"} -->

#### Pair over LAN

```bash
t3 pair
```

#### Tailscale
```bash
t3 pair --tailscale
```
<!-- {: data-highlight="--tailscale"} -->

The hosted web app needs HTTPS: T3 Connect or Tailscale HTTPS. Plain LAN pairing opens in a local browser or the apps.

See: [Remote access](https://t3.codes/docs/remote-access#pair-over-a-lan-or-private-network)

### Run in the background

#### Install service
```bash
t3 service install
```
<!-- {: data-highlight="t3 service install"} -->

#### Check status
```bash
t3 service status
```

A background service keeps agents running after the desktop app closes. The host must stay awake.

See: [Background service](https://t3.codes/docs/background-service)

