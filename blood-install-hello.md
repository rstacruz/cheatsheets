---
title: How to install Blood and run hello world
link_title: Install Blood
subtitle: Install and hello world
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "Install Blood with `sh install.sh`, add `~/.blood/bin` to `PATH`, then run `blood new hello`, `blood test`, and `blood run` to start."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: Get started
    url: https://github.com/anomalyco/blood#get-started
  - title: CLI guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/README.md
---

## Install and start
<!-- {: .-snippets} -->

### Install
<!-- {: .-snippet} -->

```sh
url=https://github.com/anomalyco/blood
curl -fsSLO \
  "$url/raw/HEAD/tools/install/install.sh"
sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

**Installs Blood and its libraries.** Downloads the installer, places `blood` and its bundled standard-library store in `~/.blood`, then exposes `blood` on `PATH`. See [Get started](https://github.com/anomalyco/blood#get-started).

### Create a project
<!-- {: .-snippet} -->

```sh
blood new hello && cd hello
```
<!-- {: data-highlight="blood new"} -->

**Creates the starter package.** Writes `package.blood` and `main.blood`; `blood new` prints the check, test, and run commands. See [Get started](https://github.com/anomalyco/blood#get-started).

### Test and run
<!-- {: .-snippet} -->

```sh
blood test
blood run
```
<!-- {: data-highlight="blood test; blood run"} -->

**Runs tests, then the program.** `blood test` skips tests whose results cannot change; `blood run` builds and runs `main`, printing `hello from hello`. See [Get started](https://github.com/anomalyco/blood#get-started).

### Check and lint
<!-- {: .-snippet} -->

```sh
blood check
blood lint --fix
```
<!-- {: data-highlight="blood check; blood lint --fix"} -->

**Checks types and fixes lints.** `blood check` verifies types, ownership, and capabilities; `blood lint --fix` applies safe lints. See [CLI guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/README.md).
