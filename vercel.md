---
title: Vercel
subtitle: Deploy and manage web projects
category: Devops
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Vercel CLI 68.0.0."
keywords:
  - vercel cli commands
  - vercel deploy preview
  - vercel env pull
  - vercel domains
  - vercel logs
  - vercel monorepo
intro: |
  The [Vercel CLI](https://vercel.com/docs/cli) deploys projects and manages environments, domains, and logs. This sheet covers everyday commands and CI flags.
links:
  - title: Vercel CLI docs
    url: https://vercel.com/docs/cli
  - title: Deploying from CLI
    url: https://vercel.com/docs/cli/deploying-from-cli
  - title: Environment variables
    url: https://vercel.com/docs/cli/env
  - title: Global options
    url: https://vercel.com/docs/cli/global-options
---

## Deploy
<!-- {: .-three-column} -->

### First deploy

```sh
vercel
```
<!-- {: data-highlight="vercel"} -->

The first deploy of a new project is a production deployment, even without `--prod`. `stdout` is the URL unless `--json` or non-interactive mode is set.

See: [vercel deploy](https://vercel.com/docs/cli/deploy)

### Preview deploy

```sh
vercel deploy --yes
```
<!-- {: data-highlight="vercel deploy"} -->

`deploy` is optional, so bare `vercel` is the same command. In an existing project, it creates a preview deployment.

See: [Environments](https://vercel.com/docs/deployments/environments)

### Production deploy

```sh
vercel --prod
```
<!-- {: data-highlight="--prod"} -->

`--prod` assigns the project's production domains to the new deployment.

See: [vercel deploy](https://vercel.com/docs/cli/deploy#prod)

### Deploy a monorepo app

```sh
vercel --cwd apps/web \
  --project my-app
```
<!-- {: data-highlight="--cwd; --project"} -->

Each app gets its own project. `--cwd` selects the app directory; `--project` names the target without linking.

See: [Monorepos FAQ](https://vercel.com/docs/monorepos/monorepo-faq)

### Prebuilt deploy

```sh
vercel pull --environment=preview
vercel build
vercel deploy --prebuilt
```
<!-- {: data-highlight="--prebuilt"} -->

It uploads `.vercel/output` instead of source. System Environment Variables are missing at build time with `--prebuilt`.

See: [Deploying from CLI](https://vercel.com/docs/cli/deploying-from-cli)

### Stage a production deploy

```sh
vercel --prod --skip-domain
vercel promote dpl_abc123
```
<!-- {: data-highlight="--skip-domain; vercel promote"} -->

`--skip-domain` leaves domains on the current deployment. Promote the staged one after checks pass.

See: [vercel promote](https://vercel.com/docs/cli/promote)

## Local development
<!-- {: .-three-column} -->

### Dev server

```sh
vercel dev --listen 3000
```
<!-- {: data-highlight="vercel dev"} -->

Replicates Functions and routing locally. Prefer your framework's dev server when it already covers those features.

See: [vercel dev](https://vercel.com/docs/cli/dev)

### Dev without a project

```sh
vercel dev --local
```
<!-- {: data-highlight="--local"} -->

`--local` skips login and linking. Settings come from `vercel.json`; no cloud variables are pulled.

See: [vercel dev](https://vercel.com/docs/cli/dev#local)

### Run with cloud variables

```sh
vercel env run -- next dev
```
<!-- {: data-highlight="vercel env run"} -->

Fetches variables without writing a file. Defaults to Development; use `-e preview` for Preview values. `--` separates CLI flags.

See: [vercel env](https://vercel.com/docs/cli/env)

## Authentication and linking

### Log in

```sh
vercel login
vercel whoami
vercel switch my-team
```
<!-- {: data-highlight="vercel login"} -->

Signs in through a browser; `whoami` checks the account and `switch` changes teams.

See: [vercel login](https://vercel.com/docs/cli/login)

### Link a project

```sh
vercel link --yes --project my-app
```
<!-- {: data-highlight="vercel link"} -->

Writes IDs to `.vercel/project.json`. Later commands in that directory target the linked project.

See: [vercel link](https://vercel.com/docs/cli/link)

## Environment variables

### Add a variable

```sh
vercel env add API_KEY \
  --environment production,preview
```
<!-- {: data-highlight="vercel env add"} -->

Production and Preview values default to Secret; Development defaults to Config. `--no-sensitive` stores a Config value.

See: [vercel env](https://vercel.com/docs/cli/env)

### Pull into a local file

```sh
vercel env pull .env.local
```
<!-- {: data-highlight="vercel env pull"} -->

Merges into an existing file instead of replacing local-only entries. Pull again after changing values on Vercel.

See: [vercel env](https://vercel.com/docs/cli/env)

### Branch-specific values

```sh
vercel env add API_URL \
  --environment preview \
  --git-branch feature-x
```
<!-- {: data-highlight="--git-branch"} -->

Preview variables can target a Git branch; CLI deploys need matching Git metadata.

See: [vercel env](https://vercel.com/docs/cli/env)

### List variables

```sh
vercel env list --environment production
```
<!-- {: data-highlight="vercel env list"} -->

Lists a chosen environment. Secret values stay masked.

See: [vercel env](https://vercel.com/docs/cli/env)

## Domains and aliases

### Add a domain

```sh
vercel domains add example.com my-app
```
<!-- {: data-highlight="vercel domains add"} -->

Adds a domain you own to a project. Use `vercel domains buy` to register one through Vercel.

See: [vercel domains](https://vercel.com/docs/cli/domains)

### Check DNS

```sh
vercel domains verify example.com
```
<!-- {: data-highlight="vercel domains verify"} -->

Reports misconfigured DNS and what to fix.

See: [vercel domains](https://vercel.com/docs/cli/domains)

### List domains

```sh
vercel domains list --limit 100
```
<!-- {: data-highlight="vercel domains list"} -->

Lists domains in the current scope; `--scope` selects another team.

See: [vercel domains](https://vercel.com/docs/cli/domains)

### Alias a deployment

```sh
vercel alias set my-app-a1b2c3.vercel.app \
  preview.example.com
```
<!-- {: data-highlight="vercel alias set"} -->

Points a hostname at one deployment. Omit the protocol prefix; `vercel alias list` shows current aliases.

See: [vercel alias](https://vercel.com/docs/cli/alias)

## Logs
<!-- {: .-three-column} -->

### Runtime logs

```sh
vercel logs --since 1h
```
<!-- {: data-highlight="--since"} -->

Defaults: linked project, last 30 minutes, 100 records, newest first.

See: [vercel logs](https://vercel.com/docs/cli/logs)

### Filter errors

```sh
vercel logs runtime \
  --query 'level:error' \
  --environment production
```
<!-- {: data-highlight="--query"} -->

`--query` uses a KQL subset; bare words search the message.

See: [vercel logs](https://vercel.com/docs/cli/logs)

### Request records

```sh
vercel logs requests \
  --query 'httpStatus >= 500'
```
<!-- {: data-highlight="vercel logs requests"} -->

CDN request records are a separate source, with status, route, and cache fields.

See: [vercel logs](https://vercel.com/docs/cli/logs)

## Projects
<!-- {: .-three-column} -->

### List and inspect

```sh
vercel project list
vercel project inspect my-app
```
<!-- {: data-highlight="vercel project list; vercel project inspect"} -->

The command is `project`, singular; `list` is the default subcommand.

See: [vercel project](https://vercel.com/docs/cli/project)

### Create a project

```sh
vercel project create my-app
```
<!-- {: data-highlight="vercel project create"} -->

Creates the project in the current scope; add `--scope my-team` for another team.

See: [vercel project](https://vercel.com/docs/cli/project)

### Open in the dashboard

```sh
vercel open
```
<!-- {: data-highlight="vercel open"} -->

Opens the linked project in the Vercel dashboard.

See: [vercel open](https://vercel.com/docs/cli/open)

## CI flags

### Authenticate with a token

```sh
export VERCEL_TOKEN=vcp_xxx
vercel whoami
```
<!-- {: data-highlight="VERCEL_TOKEN"} -->

`VERCEL_TOKEN` keeps the secret out of process arguments. `--token` wins when both are set.

See: [Global options](https://vercel.com/docs/cli/global-options#token)

### Identify the project

```sh
export VERCEL_ORG_ID=team_xxx
export VERCEL_PROJECT_ID=prj_xxx
```
<!-- {: data-highlight="VERCEL_ORG_ID; VERCEL_PROJECT_ID"} -->

Copy both IDs from local `.vercel/project.json`; CI then needs no `vercel link`.

See: [Global options](https://vercel.com/docs/cli/global-options#project)

### Non-interactive deploy

```sh
vercel deploy --yes --non-interactive
```
<!-- {: data-highlight="--non-interactive"} -->

`--yes` accepts setup defaults; `--non-interactive` disables prompts. Agent environments default to non-interactive.

See: [Global options](https://vercel.com/docs/cli/global-options#non-interactive)

### Global flags

```sh
vercel --scope my-team \
  --project my-app \
  --cwd apps/web
```

#### Options

| Flag | Purpose |
| --- | --- |
| `-S, --scope <team>` | Run against a team |
| `-p, --project <name>` | Choose a project |
| `--cwd <dir>` | Run in another directory |
| `-t, --token <token>` | Authenticate |
| `--non-interactive` | Disable prompts |
<!-- {: .-headers} -->

See: [Global options](https://vercel.com/docs/cli/global-options)

## Also see

- [Vercel preview deploy](./vercel-deploy-preview)
- [Pull Vercel env vars](./vercel-env-pull)
- [Alias a Vercel deployment](./vercel-alias)
- [Filter Vercel logs](./vercel-logs)
- [Deploy a monorepo app](./vercel-monorepo)
- [Deploy to Vercel from CI](./vercel-ci-token)
- [Add a Vercel domain](./vercel-domains)
- [Next.js cheatsheet](./nextjs)
- [npm cheatsheet](./npm)
