---
title: Atuin
subtitle: Searchable shell history database
logo: { src: /assets/logos/atuin.svg }
category: Shell
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
last_verified_with: "Atuin 18.28.0."
tier: t2
fragments:
  - "atuin setup"
  - "atuin import"
  - "atuin sync"
  - "atuin stats"
  - "Ctrl-R"
  - "--cmd-only"
  - "history_filter"
  - "sync_frequency"
  - "search_mode"
  - "bind_up_arrow"
  - "atuin key"
  - "enter_accept"
keywords:
  - shell history
  - Ctrl-R search
  - history sync
  - SQLite history
intro: |
  [Atuin](https://docs.atuin.sh/) replaces shell history with a searchable SQLite database, synced across machines with end-to-end encryption.
links:
  - title: Atuin documentation
    url: https://docs.atuin.sh/
  - title: GitHub repository
    url: https://github.com/atuinsh/atuin
  - title: Installation guide
    url: https://docs.atuin.sh/latest/guide/installation/
---

## Getting started

### Install

```bash
curl --proto '=https' --tlsv1.2 \
  -LsSf https://setup.atuin.sh | sh
```

The script installs the binary and runs `atuin setup`, which adds the shell hook and offers sync. Restart your shell afterwards, or add the init line yourself when installing with a package manager.

See: [Installation](https://docs.atuin.sh/latest/guide/installation/)

### Search with Ctrl-R
<!-- {: .-prime} -->

![Atuin search: query at top, matching commands below with duration and age](/assets/illustrations/atuin-search-tui.svg "The query filters every recorded command, on every machine")
<!-- {: .-figure } -->

| Key | Action |
| --- | --- |
| `Ctrl-R` | Open history search |
| `Up` | Open search with the current line |
| `Enter` | Run the selected command |
| `Tab` | Put it on the command line to edit |
| `Ctrl-R` again | Cycle the filter mode |
| `Ctrl-S` | Cycle the search mode |

<!-- {: .-shortcuts .-headers} -->

Atuin records the directory, duration, exit code, host, and session of every command. Pressing `Ctrl-R` inside search cycles the filter mode: global, host, session, workspace, directory, then session-preload.

See: [Basic usage](https://docs.atuin.sh/latest/guide/basic-usage/)

### Import existing history

```bash
atuin import auto
```
<!-- {: data-highlight="import auto"} -->

#### Output

```text
Importing history...
Detected Bash
Importing history from bash
Import complete!
```

Setup imports your current shell's history file and leaves it untouched. Pick the shell when `auto` guesses wrong (`atuin import zsh`, `fish`, or `nu`); for bash or zsh, set `HISTFILE` to read another file.

See: [Import existing history](https://docs.atuin.sh/latest/guide/import/)

## Reading your history

### Search from the CLI

```bash
atuin search --cmd-only git
atuin search --cmd-only \
  --cwd ~/project --exit 0 npm
```

`--cmd-only` prints just the command text, ready to pipe or paste. `--before` and `--after` take dates like `yesterday 3pm`; `--search-mode` overrides `search_mode` for one run.

See: [search reference](https://docs.atuin.sh/latest/reference/search/)

### List history

```bash
atuin history list --cmd-only
```
<!-- {: data-highlight="history list"} -->

#### Output

```text
git status
ls -la
npm install
```

Add `--format` for custom columns, or `--style json` for full entries as JSON. The default order is oldest first; `--reverse=false` reads newest first.

See: [history list reference](https://docs.atuin.sh/latest/reference/list/)

### Filter and search modes

| Mode | Narrows results to |
| --- | --- |
| `global` | Every machine, every directory |
| `host` | This machine only |
| `directory` | Commands run in this directory |
| `workspace` | Anywhere in this Git or Jujutsu repository |
| `session` | This shell session only |
| `session-preload` | This session, plus history from before it |

<!-- {: .-headers} -->

Search modes pick the matcher instead: `prefix`, `fulltext`, `fuzzy` (the default), or `daemon-fuzzy`. Set the defaults once with `filter_mode` and `search_mode` in the config file.

See: [Advanced usage](https://docs.atuin.sh/latest/guide/advanced-usage/)

### Top commands

```bash
atuin stats
```
<!-- {: data-highlight="atuin stats"} -->

#### Output

```text
[▮▮▮▮▮▮▮▮▮▮] 2 git status
[▮▮▮▮▮     ] 1 ls
[▮▮▮▮▮     ] 1 npm install
Total commands:   4
Unique commands:  3
```

Pass a period (`week`, `month`, or `year`), `-c` for the top-N count, or `--filter-mode directory` to scope it. The `[stats]` `common_subcommands` setting counts subcommands like `git status` separately.

See: [stats reference](https://docs.atuin.sh/latest/reference/stats/)

## Sync

### Register and log in

#### Atuin Cloud

```bash
atuin setup --sync cloud
atuin key
```

#### Self-hosted server

```bash
atuin setup --only --sync https://your.server
atuin register -u you -e you@example.com
atuin key
```

On another machine with the same `sync_address`, `atuin login -u you` prompts for password and key. Save the `atuin key` output somewhere safe: it encrypts your history and cannot be recovered.

See: [Setting up sync](https://docs.atuin.sh/latest/guide/sync/)

### Sync now

```bash
atuin sync
atuin sync --force
atuin status
```

Sync runs automatically after commands, throttled by `sync_frequency` (default `5m`). `--force` re-downloads everything from the server; `atuin status` shows the last sync time.

See: [sync reference](https://docs.atuin.sh/latest/reference/sync/)

## Managing history

### Delete entries

```bash
atuin search --delete secret-cmd
atuin history prune --dry-run
atuin history prune
```

`--delete` removes everything matching the query. `history prune` removes entries matching your exclusion filters, so preview with `--dry-run` first; `atuin search --delete-it-all` wipes the whole database.

See: [Deleting history](https://docs.atuin.sh/latest/guide/delete-history/)

### Keep secrets out

```toml
history_filter = [
  "^secret-cmd",
  "--password=.+",
]

cwd_filter = ["^/private/"]
secrets_filter = true
```
<!-- {: data-highlight="history_filter; cwd_filter; secrets_filter"} -->

Filters are unanchored regexes matched against the command (or directory for `cwd_filter`). `secrets_filter` (on by default) also drops AWS keys, GitHub tokens, and Slack secrets before they are saved.

See: [Keeping secrets out](https://docs.atuin.sh/latest/guide/excluding-commands/)

## Configuration

### Config file and commands

```bash
atuin config get search_mode
atuin config set search_mode fuzzy
```

#### ~/.atuin/config.toml

```toml
search_mode = "fuzzy"
sync_frequency = "5m"
```

`atuin config set` edits the file in place, preserving comments; `config print` shows the file's values, and `config get <key> --resolved` shows effective values. `atuin doctor` collects diagnostics for bug reports.

See: [config reference](https://docs.atuin.sh/latest/reference/config/)

### Common settings

| Setting | Effect |
| --- | --- |
| `search_mode` | `prefix`, `fulltext`, `fuzzy`, or `daemon-fuzzy` matching |
| `filter_mode` | Starting filter: `global`, `host`, `session`, `directory` |
| `enter_accept` | `Enter` runs the selected command; `false` only inserts it |
| `inline_height` | Search window lines; `0` is full screen |
| `style` | UI density: `auto`, `compact`, or `full` |
| `sync_frequency` | How often auto-sync runs |
| `bind_up_arrow` | `false` leaves `Up` to your shell |

<!-- {: .-headers} -->

Set `enter_accept = false` to insert instead of run. Lower `inline_height`, or set `style = "compact"`, to keep search in a smaller window.

See: [Config](https://docs.atuin.sh/latest/configuration/config/)
