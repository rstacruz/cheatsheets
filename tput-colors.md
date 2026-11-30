---
title: How to colorize terminal output with tput
link_title: Colorize output with tput
subtitle: Use terminfo colors in scripts
logo: { set: icon-park-outline, name: color-card }
category: Shell
layout: snippet
parent: /ansi
description: "Run `tput colors` with `TERM=xterm-256color` to check the palette, then use `tput setaf 1` for colored output."
last_verified_with: "ncurses 6.6."
created_at: 2026-11-28
updated: 2026-11-28
tier: t3
links:
  - title: tput(1)
    url: https://man7.org/linux/man-pages/man1/tput.1.html
  - title: ANSI codes cheatsheet
    url: /ansi
---

## Terminal colors with tput
<!-- {: .-snippets} -->

### Count colors
<!-- {: .-snippet} -->

```bash
TERM=xterm-256color tput colors
```
<!-- {: data-highlight="tput colors"} -->

#### Output

```text
256
```
<!-- {: data-highlight="256"} -->

**Reports palette size.** Use this to decide between 8, 256, and RGB colors; see [tput(1)](https://man7.org/linux/man-pages/man1/tput.1.html).

### Set foreground
<!-- {: .-snippet} -->

```bash
TERM=xterm-256color tput setaf 1
```
<!-- {: data-highlight="setaf 1"} -->

#### Escaped output

```text
\033[31m$
```
<!-- {: data-highlight="31m"} -->

**Sets a terminfo foreground.** `setaf 1` emits red on xterm, so scripts avoid hard-coded escapes; see [tput(1)](https://man7.org/linux/man-pages/man1/tput.1.html).

### Set background
<!-- {: .-snippet} -->

```bash
TERM=xterm-256color tput setab 2
```
<!-- {: data-highlight="setab 2"} -->

#### Escaped output

```text
\033[42m$
```
<!-- {: data-highlight="42m"} -->

**Sets a terminfo background.** `setab 2` emits a green background; see [tput(1)](https://man7.org/linux/man-pages/man1/tput.1.html).

### Reset attributes
<!-- {: .-snippet} -->

```bash
TERM=xterm-256color tput sgr0
```
<!-- {: data-highlight="sgr0"} -->

#### Escaped output

```text
\033(B\033[m$
```
<!-- {: data-highlight="\033[m"} -->

**Restores default colors and styles.** Capture it once at startup for cleanup; re-query if `$TERM` changes; see [tput(1)](https://man7.org/linux/man-pages/man1/tput.1.html).
