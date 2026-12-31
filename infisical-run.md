---
title: How to run a command with Infisical secrets
link_title: Infisical run
subtitle: Inject secrets into a process
logo: { src: /assets/logos/infisical.svg }
category: Security
layout: snippet
parent: /infisical
description: 'Run `infisical secrets-manager run -- npm run dev` to inject Infisical secrets as environment variables; the env and path flags pick the scope.'
last_verified_with: "Infisical CLI 0.45.21."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: secrets-manager run
    url: https://infisical.com/docs/cli/reference#secrets-manager-run
  - title: Infisical cheatsheet
    url: ./infisical
---

## Inject secrets
<!-- {: .-snippets} -->

### Run a command
<!-- {: .-snippet} -->

```bash
infisical secrets-manager run -- npm run dev
```
<!-- {: data-highlight="secrets-manager run"} -->

**Injects secrets, no plaintext.** `infisical run` aliases `secrets-manager run`; linked `dev` secrets fill the command's env. Logged-in fetches cache encrypted backups in `~/.infisical/secrets-backup`. See [secrets-manager run](https://infisical.com/docs/cli/reference#secrets-manager-run).

### Pick an environment and folders
<!-- {: .-snippet} -->

```bash
infisical secrets-manager run \
  --env=prod --path=/backend \
  --path=/shared -- node server.js
```
<!-- {: data-highlight="--env=prod; --path=/backend; --path=/shared"} -->

**Scopes the fetch.** `--env` takes an environment slug (default `dev`); repeat `--path` for several folders, and the last `--path` wins on duplicate names. See [secrets-manager run](https://infisical.com/docs/cli/reference#secrets-manager-run).

### Prefer your shell values
<!-- {: .-snippet} -->

```bash
DATABASE_URL=postgres://localhost:5432/dev \
  infisical secrets-manager run \
  --prefer-local-env -- npm run dev
```
<!-- {: data-highlight="--prefer-local-env"} -->

**Prefers your shell values.** `--prefer-local-env` keeps a set shell variable over the same-name secret, handy for a local database. See [secrets-manager run](https://infisical.com/docs/cli/reference#secrets-manager-run--flag-prefer-local-env).

### Restart when secrets change
<!-- {: .-snippet} -->

```bash
infisical secrets-manager run --watch \
  -- npm run dev
```
<!-- {: data-highlight="--watch"} -->

**Restarts on change.** `--watch` polls every 10 seconds (`--watch-interval`) and restarts the command when a secret changes, which suits local development only. See [secrets-manager run](https://infisical.com/docs/cli/reference#secrets-manager-run).

### Chain several commands
<!-- {: .-snippet} -->

```bash
infisical secrets-manager run \
  --command="npm run migrate && npm start"
```
<!-- {: data-highlight="--command"} -->

**Runs a shell chain.** `--command` takes a shell string instead of arguments after `--`, so a migration and the server share one injected environment. See [secrets-manager run](https://infisical.com/docs/cli/reference#secrets-manager-run).
