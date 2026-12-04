---
title: How to load a different .env file in Bun
link_title: Load a different .env file
subtitle: Environment file selection
description: 'Run `bun --env-file=.env.staging index.ts` to replace Bun''s default .env loading with one named file for a single command.'
layout: snippet
parent: /bun
category: Node.js
logo: { src: /assets/logos/bun-v2.svg }
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Bun 1.4.5."
links:
  - title: Environment variables
    url: https://bun.com/docs/runtime/environment-variables
  - title: Bun cheatsheet
    url: /bun
---

## Environment files
<!-- {: .-snippets} -->

### Load a named file
<!-- {: .-snippet} -->

```bash
bun --env-file=.env.staging index.ts
```
<!-- {: data-highlight="--env-file"} -->

**Replaces the default set.** Bun reads `.env`, `.env.<NODE_ENV>`, and their `.local` variants by default (`.env.local` is skipped when `NODE_ENV=test`); `--env-file` swaps that set for the named file. See [Environment Variables](https://bun.com/docs/runtime/environment-variables).

### Layer several files
<!-- {: .-snippet} -->

```bash
bun --env-file=.env \
  --env-file=.env.staging index.ts
```
<!-- {: data-highlight=".env.staging"} -->

**Later files win.** Repeat the flag to load more than one file; when a key appears twice, the last file's value is used. See [Environment Variables](https://bun.com/docs/runtime/environment-variables).

### Pass to a script
<!-- {: .-snippet} -->

```bash
bun run --env-file=.env.staging build
```
<!-- {: data-highlight="bun run"} -->

**Works before or after `run`.** The script's process sees the loaded values. See [Environment Variables](https://bun.com/docs/runtime/environment-variables).

### Keep shell overrides
<!-- {: .-snippet} -->

```bash
APP_ENV=production \
  bun --env-file=.env.staging index.ts
```
<!-- {: data-highlight="APP_ENV=production"} -->

**Keeps shell overrides.** A variable already set in the shell wins over the value from the loaded file. See [Environment Variables](https://bun.com/docs/runtime/environment-variables).

### Skip default files
<!-- {: .-snippet} -->

```bash
bun --no-env-file index.ts
```
<!-- {: data-highlight="--no-env-file"} -->

**Turns off automatic loading.** Use it when the process should see only shell variables; an explicit `--env-file` still loads. See [Environment Variables](https://bun.com/docs/runtime/environment-variables).
