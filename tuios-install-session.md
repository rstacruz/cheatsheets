---
title: How to install TUIOS and start a session
link_title: Start a TUIOS session
subtitle: Install and start
logo: { src: /assets/logos/tuios.svg }
category: Terminal
layout: snippet
parent: /tuios
description: "Install with `brew install tuios`, start `tuios new work`, press n for a window and i to type; `Ctrl+B d` detaches and `tuios attach work` resumes."
last_verified_with: "tuios 0.13.3."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Getting started
    url: https://tuios.dev/docs/getting-started
  - title: Sessions
    url: https://tuios.dev/docs/sessions
---

## Install and open a window
<!-- {: .-snippets} -->

### Install
<!-- {: .-snippet} -->

```bash
brew install tuios
```

**Installs on Linux and macOS.** The install script, AUR, Nix, Docker and pre-built binaries are on the upstream page. See [Getting started](https://tuios.dev/docs/getting-started#install).

### Start a session
<!-- {: .-snippet} -->

```bash
tuios new work
```
<!-- {: data-highlight="tuios new work"} -->

**Creates and attaches `work`.** A bare `tuios` attaches to the last session; `tuios ls` lists sessions. See [Sessions](https://tuios.dev/docs/sessions).

### Open a window
<!-- {: .-snippet} -->

```text
n       # new window in window mode
i       # type into the shell
```
<!-- {: data-highlight="n"} -->

**Opens a shell window.** `n` opens a tiled window; `i` or `Enter` sends keys to it. See [Your first session](https://tuios.dev/docs/getting-started#your-first-session).

### Detach and return
<!-- {: .-snippet} -->

#### Detach

```text
Ctrl+B d
```
<!-- {: data-highlight="Ctrl+B d"} -->

#### Return

```bash
tuios attach work
```
<!-- {: data-highlight="tuios attach work"} -->

**Leaves the session running.** `Ctrl+B d` exits the client while shells keep running; `tuios attach work` draws it again. See [Attaching and detaching](https://tuios.dev/docs/sessions#attaching-and-detaching).
