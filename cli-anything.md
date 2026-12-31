---
title: CLI-Anything
subtitle: CLIs for GUI applications
logo: { set: icon-park-outline, name: application }
category: Agent skills
keywords:
  - CLI-Anything
  - cli-hub
  - cli-anything-hub
  - cli-hub install
  - cli-hub-meta-skill
  - /cli-anything
created_at: 2026-12-14
updated: 2026-12-14
tier: t1
last_verified_at: 2026-12-14
last_verified_with: "cli-hub 0.4.1."
fragments:
  - "cli-hub list"
  - "cli-hub search"
  - "cli-hub install"
  - "cli-hub info"
  - "cli-hub launch"
  - "cli-anything-hub"
  - "npx skills add"
  - "/cli-anything"
  - "-c image"
  - "--json"
  - "cli-hub matrix"
  - "matrix preflight"
  - "--capability"
  - "previews watch"
intro: |
  CLI-Anything turns GUI apps, codebases, and web APIs into stateful, agent-native CLIs; CLI-Hub is its registry and package manager.
links:
  - title: CLI-Anything documentation
    url: https://hkuds.github.io/CLI-Anything/
  - title: GitHub repository
    url: https://github.com/HKUDS/CLI-Anything
  - title: CLI-Hub documentation
    url: https://clianything.cc/docs.html
  - title: cli-hub-meta-skill
    url: https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md
---

## Everyday use
<!-- {: .-three-column} -->

### Install the hub

```bash
pip install cli-anything-hub
cli-hub --version
# cli-hub 0.4.1
```

Needs Python 3.10+. A `cli-anything-<app>` command installed this way is a *harness*; some also need its app installed (GIMP, Blender, …).

See: [CLI-Hub documentation](https://clianything.cc/docs.html), [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md)

### Install and run a CLI
<!-- {: .-prime} -->

```bash
cli-hub install gimp
cli-anything-gimp
```
<!-- {: data-highlight="cli-hub install"} -->

```bash
# or launch it through the hub
cli-hub launch gimp
```
<!-- {: data-highlight="cli-hub launch"} -->

Installing creates the harness command (`cli-anything-gimp`); bare, it opens a REPL, and `cli-hub launch` passes arguments through.

See: [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md)

### Find a CLI

```bash
cli-hub list
cli-hub list -c image
```
<!-- {: data-highlight="cli-hub list"} -->

```bash
# or search, then inspect one
cli-hub search "3d modeling"
cli-hub info gimp
```
<!-- {: data-highlight="cli-hub search"} -->

`list` groups by category; `info` shows the entry point, requirements, skill path, and whether it is installed.

See: [Live catalog SKILL.md](https://reeceyang.sgp1.cdn.digitaloceanspaces.com/SKILL.md)

### Run a harness with JSON

```bash
cli-anything-kdenlive --json \
  project create --name my-project
```
<!-- {: data-highlight="--json"} -->

Any harness takes `--json` before its subcommand; project commands save state you can undo in the REPL (`session undo`).

See: [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md)

### Use the REPL

```text
$ cli-anything-drawio
◆ drawio ❯ help
◆ drawio ❯ session undo
```
<!-- {: data-highlight="session undo"} -->

Bare, a harness opens its REPL; `help` lists commands, and `session undo`/`redo` walk the state history.

See: [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md)

### Update and remove CLIs

```bash
cli-hub update gimp
cli-hub uninstall gimp
```
<!-- {: data-highlight="cli-hub update; cli-hub uninstall"} -->

`update` pulls the latest harness version from the registry; `uninstall` removes the installed harness command.

See: [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md)

### Get machine-readable lists

```bash
cli-hub list --json | jq '.[].name'
cli-hub search blender --json
```
<!-- {: data-highlight="cli-hub list --json; cli-hub search blender --json"} -->

Listing and search take `--json` for scripts and agents; every matrix subcommand does too.

See: [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md#json-output)

### Give your agent the meta-skill

```text
Find appropriate CLI software in CLI-Hub
and complete the task: …
```

#### Install the skill

```bash
npx skills add HKUDS/CLI-Anything \
  --skill cli-hub-meta-skill -g -y
```
<!-- {: data-highlight="npx skills add"} -->

`-g` installs for all projects; drop it for a project-local skill. Works with Claude Code, Codex, OpenClaw, and other SKILL-compatible agents.

See: [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md)

## Generating a new CLI

### Build a CLI with /cli-anything

#### Install in Claude Code

```text
/plugin marketplace add HKUDS/CLI-Anything
→ then /plugin install cli-anything
```

#### Run /cli-anything

```text
/cli-anything ./gimp
```
<!-- {: data-highlight="/cli-anything"} -->

Seven phases: analyze, design, implement, plan tests, write tests, document, publish. Accepts a local path or a repo URL.

See: [CLI-Anything](https://github.com/HKUDS/CLI-Anything#-claude-code)

### Refine a generated CLI

```text
/cli-anything:refine ./gimp "batch processing and filters"
```
<!-- {: data-highlight="/cli-anything:refine"} -->

Refining diffs the app's full capability list against CLI coverage, then adds the missing commands, tests, and docs incrementally.

See: [CLI-Anything](https://github.com/HKUDS/CLI-Anything#-claude-code)

### Test and validate a harness

```text
/cli-anything:test ./gimp
/cli-anything:validate ./gimp
/cli-anything:list
```
<!-- {: data-highlight="/cli-anything:test; /cli-anything:validate"} -->

Auxiliary commands keep the `:subcommand` form. If `/cli-anything <path>` isn't recognized (older Claude Code builds), use `/cli-anything:cli-anything <path>`.

See: [CLI-Anything](https://github.com/HKUDS/CLI-Anything#-claude-code)

## Workflow matrices

### Preflight a matrix

```bash
cli-hub matrix list
cli-hub can transcribe
```

```bash
# narrow to one capability
cli-hub matrix preflight video-creation \
  -c text.transcribe --fix-hints
```
<!-- {: data-highlight="matrix preflight"} -->

`can transcribe` searches every matrix; `-c text.transcribe` narrows preflight to one capability, and `--fix-hints` prints how to close each gap. Exit 3 is partial coverage.

See: [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md)

### Install one capability

```bash
# preview the plan first
cli-hub matrix install video-creation \
  --capability text.transcribe --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

```bash
# then install for real
cli-hub matrix install video-creation \
  --capability text.transcribe
```
<!-- {: data-highlight="--capability"} -->

Scope installs with `--capability`, `--recipe`, or `--only a,b` — a matrix can pull in a dozen CLIs you do not need.

See: [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md)

### Audit and resume installs

```bash
cli-hub matrix doctor video-creation
cli-hub matrix install video-creation \
  --resume
```
<!-- {: data-highlight="matrix doctor; --resume"} -->

`doctor` audits which matrix CLIs are actually present; `--resume` retries only the CLIs that failed last time.

See: [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md)

## Previews

### Inspect a preview bundle

```bash
# publish state from the harness
cli-anything-blender --json \
  preview capture --recipe quick
```

```bash
# inspect the bundle
cli-hub previews inspect \
  /path/to/bundle-or-session
```
<!-- {: data-highlight="previews inspect"} -->

The harness publishes state and prints its bundle/session path; `cli-hub previews` never captures it — it only inspects, renders, watches, or opens.

See: [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md#preview-viewer)

### Render or watch a preview

```bash
cli-hub previews html \
  /path/to/bundle-or-session \
  -o page.html
```
<!-- {: data-highlight="previews html"} -->

```bash
# follow a live session
cli-hub previews watch \
  /path/to/session --open
```
<!-- {: data-highlight="previews watch"} -->

A live session carries `session.json` (current head) and `trajectory.json` (command-to-preview history) for the watcher to follow.

See: [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md#preview-viewer)

## Reference

### Command reference
<!-- {: .-full-width} -->

| Command | What it does |
| --- | --- |
| `cli-hub list [-c category]` | Browse the registry |
| `cli-hub search <query>` | Search name, description, category |
| `cli-hub info <name>` | Details and install command |
| `cli-hub install <name>` | Install one CLI harness |
| `cli-hub launch <name> [args…]` | Run an installed CLI |
| `cli-hub update <name>` | Update to latest version |
| `cli-hub uninstall <name>` | Remove an install |
| --- | --- |
| `cli-hub can <capability>` | Find a capability across matrices |
| `cli-hub matrix list` | Browse workflow matrices |
| `cli-hub matrix search <query>` | Search capabilities and recipes |
| `cli-hub matrix info <name>` | Show a matrix's capabilities |
| `cli-hub matrix recipes` | List task-oriented recipes |
| `cli-hub matrix preflight <name>` | Check providers, list gaps |
| `cli-hub matrix install <name>` | Install a matrix, optionally scoped |
| `cli-hub matrix doctor <name>` | Audit a matrix install |
| `cli-hub previews inspect <path>` | Inspect a preview bundle |
| `cli-hub previews html <path>` | Render a preview page |
| `cli-hub previews watch <path>` | Serve a live preview |
| `cli-hub previews open <path>` | Open a preview in a browser |

<!-- {: .-headers} -->

Registry entries install as standalone packages (`pip`, `npm`, `brew`, `uv`, `go`, or bundled binaries); each keeps its own entry point.

See: [CLI-Hub documentation](https://clianything.cc/docs.html)

### Browse by category

```bash
cli-hub list -c image
cli-hub list -c 3d
```

- `3d`
- `ai`
- `audio`
- `automation`
- `communication`
- `data-science`
- `database`
- `debugging`
- `design`
- `devops`
- `devtools`
- `diagrams`
- `finance`
- `game`
- `gamedev`
- `generation`
- `graphics`
- `image`
- `knowledge`
- `knowledge-management`
- `mobile`
- `music`
- `network`
- `office`
- `osint`
- `productivity`
- `project-management`
- `science`
- `scientific`
- `search`
- `storage`
- `streaming`
- `testing`
- `video`
- `web`
<!-- {: .-enum-wide} -->

Live registry slugs at 0.4.1. Unsure between two? `search` matches names and descriptions too (`cli-hub search blender --json`).

See: [CLI-Hub documentation](https://clianything.cc/docs.html)

### Turn off analytics

```bash
export CLI_HUB_NO_ANALYTICS=1
```
<!-- {: data-highlight="CLI_HUB_NO_ANALYTICS=1"} -->

CLI-Hub sends anonymous PostHog usage events by default; this opt-out stops them (legacy Umami via `CLI_HUB_ANALYTICS_PROVIDER=umami`).

See: [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md#analytics)

## Also see

- [Agent skills cheatsheet](./skills)
- [Claude Code hooks cheatsheet](./claude-code-hooks)
- [Claude Code MCP cheatsheet](./claude-code-mcp)
<!-- {: .-also-see} -->
