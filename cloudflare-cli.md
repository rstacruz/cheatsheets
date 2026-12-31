---
title: Cloudflare CLI
subtitle: Unified CLI for Cloudflare
category: Devops
tier: t1
created_at: 2026-12-10
updated: 2026-12-10
last_verified_at: 2026-12-10
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
logo: { set: simple-icons, name: cloudflare }
fragments:
  - "cf cli search"
  - "cf dev"
  - "cf deploy"
  - "--dry-run"
  - "--prebuilt"
  - "cf init"
  - "--mode staging"
  - "cf migrate"
  - "cf zones list"
  - "records list -z"
  - "tail --worker"
  - "cf auth login"
  - "cf build"
  - "cf workers types"
  - "--local"
  - "-z example.com"
intro: |
  [cf](https://developers.cloudflare.com/cf/) is Cloudflare's CLI for its API and Workers projects, with command search, JSON output, and typed TypeScript config.
keywords: [Cloudflare CLI, cf, Workers, DNS, Wrangler, cloudflare.config.ts]
links:
  - title: Cloudflare CLI documentation
    url: https://developers.cloudflare.com/cf/
  - title: Get started
    url: https://developers.cloudflare.com/cf/get-started/
  - title: GitHub repository
    url: https://github.com/cloudflare/cf
---

## Install

### Install globally

```sh
npm install --global cf
pnpm add --global cf
yarn global add cf
```

The package installs both `cf` and `cloudflare`; use `cloudflare` when another `cf` is on your `PATH`.

See: [Get started](https://developers.cloudflare.com/cf/get-started/)

### Check the version

```sh
cf --version
# 1.0.0
```
<!-- {: data-highlight="cf --version"} -->

A project-local `cf` dependency takes priority over the global command.

See: [Pin the cf version](https://developers.cloudflare.com/cf/ci/#pin-the-cf-version)

### Enable completion

```sh
cf complete zsh --install
```
<!-- {: data-highlight="cf complete"} -->

Supports `bash`, `zsh`, `fish`, and `powershell`; reload your shell afterwards.

See: [Set up shell completion](https://developers.cloudflare.com/cf/get-started/#set-up-shell-completion)

## Everyday commands
<!-- {: .-three-column} -->

### Find a command
<!-- {: .-prime} -->

```sh
cf cli search "create a DNS record"
```
<!-- {: data-highlight="cf cli search"} -->

Search runs locally, needs no login, and prints up to five matches.

See: [Find commands](https://developers.cloudflare.com/cf/get-started/#find-commands)

### Inspect a request

```sh
cf schema zones create
```
<!-- {: data-highlight="cf schema"} -->

Shows the API path, parameters, and body fields a generated command accepts.

See: [Use cf with coding agents](https://developers.cloudflare.com/cf/agents/)

### Preview first

```sh
cf d1 create --name my-db --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

Prints the request without sending it; no credentials required.

See: [Preview a change](https://developers.cloudflare.com/cf/get-started/resources/#3-preview-a-change)

### Run locally

```sh
cf dev
```
<!-- {: data-highlight="cf dev"} -->

Starts the project's configured dev server; extra arguments pass through.

See: [Start development](https://developers.cloudflare.com/cf/projects/#start-development)

### Deploy

```sh
cf deploy --dry-run
cf deploy
```
<!-- {: data-highlight="cf deploy"} -->

A dry run builds and validates without uploading; `cf deploy` then publishes.

See: [Deploy](https://developers.cloudflare.com/cf/projects/#deploy)

### Read JSON

```sh
cf zones list | jq -r '.[].name'
```
<!-- {: data-highlight="| jq -r"} -->

Results go to stdout; messages and pagination metadata go to stderr.

See: [Read command output](https://developers.cloudflare.com/cf/agents/#read-command-output)

## Workers projects

### Create a project

```sh
cf init my-worker
cd my-worker
```
<!-- {: data-highlight="cf init"} -->

Scaffolds a Worker with `cloudflare.config.ts` and installs its dependencies.

See: [Deploy your first Worker](https://developers.cloudflare.com/cf/get-started/first-worker/)

### Build

```sh
cf build
```
<!-- {: data-highlight="cf build"} -->

Writes `.cloudflare/output/v1/`; it uploads nothing and needs no credentials.

See: [Build](https://developers.cloudflare.com/cf/projects/#build)

### Deploy with metadata

```sh
cf deploy --message "Fix headers" --tag v1.2.0
```
<!-- {: data-highlight="--message; --tag"} -->

Records a message and tag on the new Worker Version.

See: [Deploy](https://developers.cloudflare.com/cf/projects/#deploy)

### Deploy prebuilt output

```sh
cf build
cf deploy --prebuilt
```
<!-- {: data-highlight="--prebuilt"} -->

Build once, then upload the same output from another job or machine. With `--mode`, both commands must use the same mode.

See: [Deploy a prebuilt build](https://developers.cloudflare.com/cf/projects/#deploy-a-prebuilt-build)

### Select a mode

```sh
cf dev --mode staging
cf deploy --mode staging
```
<!-- {: data-highlight="--mode staging"} -->

A mode selects the configuration returned by a function-form config file.

See: [Modes](https://developers.cloudflare.com/cf/projects/#modes)

## Manage a Worker

### Upload a version

```sh
cf workers versions create
cf workers triggers deploy
```
<!-- {: data-highlight="cf workers versions create"} -->

Uploads a version without routing traffic, then applies routes and schedules.

See: [Upload a version](https://developers.cloudflare.com/cf/projects/#upload-a-version)

### Deploy a preview

```sh
cf previews deploy --preview-name my-feature
```
<!-- {: data-highlight="cf previews deploy"} -->

Builds with `isPreview` set; the name defaults to the current CI or Git branch, so pass `--preview-name` when none is available.

See: [Deploy a preview](https://developers.cloudflare.com/cf/projects/#deploy-a-preview)

### Tail logs

```sh
cf observability tail --worker my-worker
```
<!-- {: data-highlight="cf observability tail"} -->

Streams Workers Logs events; enable Workers Logs for the Worker first.

See: [Wrangler to cf reference](https://developers.cloudflare.com/cf/wrangler/reference/)

### Update a secret

```sh
cf workers secrets update API_KEY --worker my-worker
```
<!-- {: data-highlight="cf workers secrets update"} -->

Creates a new Worker Version with the secret; `put` in Wrangler is `update` here.

See: [Secrets](https://developers.cloudflare.com/cf/wrangler/reference/#secrets)

### Generate types

```sh
cf workers types
# creates .cloudflare/types/index.d.ts
```
<!-- {: data-highlight="cf workers types"} -->

Generated from `cloudflare.config.ts`.

See: [Generate types](https://developers.cloudflare.com/cf/projects/#generate-types)

## Configuration

### Minimum config

```ts
import { defineConfig } from 'cf/config'
import * as entry from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'api',
    entrypoint: entry,
    compatibilityDate: '2026-12-08',
  },
})
```
<!-- {: data-highlight="defineConfig({"} -->

The `cf-worker` import lets TypeScript infer binding types from the entrypoint.

See: [Programmatic configuration](https://developers.cloudflare.com/cf/projects/cloudflare-config/)

### Declare bindings

```ts
worker: {
  env: {
    API_ORIGIN: bindings.text('https://api.example.com'),
    DB: bindings.d1({ name: 'application-db' }),
    API_KEY: bindings.secret(),
  },
},
```
<!-- {: data-highlight="bindings.d1; bindings.secret"} -->

Each key under `worker.env` becomes a binding on the Worker's `env` object.

See: [Declare bindings](https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings)

### Declare triggers

```ts
worker: {
  triggers: [
    triggers.fetch({
      pattern: 'api.example.com/*',
      zone: 'example.com',
    }),
    triggers.scheduled({ schedule: '0 * * * *' }),
  ],
},
```
<!-- {: data-highlight="triggers.fetch; triggers.scheduled"} -->

Add these values to `worker.triggers`; they invoke the Worker from routes, cron schedules, queues, and more.

See: [Declare triggers](https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-triggers)

### Publish to a domain

```ts
worker: {
  domains: ['api.example.com'],
},
```
<!-- {: data-highlight="domains: ['api.example.com']"} -->

Use `worker.domains` for custom domains; use `triggers.fetch()` for routes.

See: [Configure the Worker](https://developers.cloudflare.com/cf/projects/cloudflare-config/#configure-the-worker)

### Enable logs

```ts
worker: {
  observability: { enabled: true },
},
```
<!-- {: data-highlight="observability: { enabled: true }"} -->

Workers Logs must be enabled before `cf observability tail` streams events.

See: [Enable Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#enable-workers-logs)

### Use modes in config

```ts
export default defineConfig(({ mode }) => ({
  worker: {
    name: mode === 'staging' ? 'api-staging' : 'api',
    compatibilityDate: '2026-12-08',
  },
}))
```
<!-- {: data-highlight="mode === 'staging'"} -->

Return one complete configuration per mode; configs are not merged.

See: [Select a mode](https://developers.cloudflare.com/cf/projects/cloudflare-config/#select-a-mode)

## Resources

### List zones

```sh
cf zones list --name example.com
```
<!-- {: data-highlight="cf zones list"} -->

Zone-scoped commands accept a zone ID or a domain name.

See: [Run your first command](https://developers.cloudflare.com/cf/get-started/#run-your-first-command)

### List DNS records

```sh
cf dns records list -z example.com --type A
```
<!-- {: data-highlight="cf dns records list"} -->

`-z` overrides `CLOUDFLARE_ZONE_ID`; one page is returned per call.

See: [List DNS records](https://developers.cloudflare.com/cf/get-started/resources/#2-list-dns-records)

### Create a DNS record

```sh
cf dns records create -z example.com \
  --body '{"type":"A","name":"test","content":"192.0.2.1"}'
```
<!-- {: data-highlight="cf dns records create"} -->

Generated commands take request bodies through `--body` as JSON.

See: [Create the record](https://developers.cloudflare.com/cf/get-started/resources/#4-create-the-record)

### Delete a DNS record

```sh
cf dns records delete RECORD_ID -z example.com --force
```
<!-- {: data-highlight="cf dns records delete"} -->

Deletion prompts by default; on some commands `--force` skips more than the prompt.

See: [Delete the record](https://developers.cloudflare.com/cf/get-started/resources/#6-delete-the-record)

### Read local data

```sh
cf kv keys list --namespace-id KV_ID --local
cf d1 raw DB_ID --sql 'SELECT 1' --local
```
<!-- {: data-highlight="--local"} -->

`--local` reads the dev server's persisted state, not the Cloudflare API.

See: [Local resource data](https://developers.cloudflare.com/cf/projects/#local-resource-data)

## Authentication

### Sign in

```sh
cf auth login
cf auth whoami
```
<!-- {: data-highlight="cf auth login"} -->

Add `--no-browser` on a remote machine to print the approval link.

See: [Sign in](https://developers.cloudflare.com/cf/get-started/#sign-in)

### Use named profiles

```sh
cf auth create work
cf auth activate work
cf --profile work zones list
```
<!-- {: data-highlight="cf auth activate"} -->

Running `cf auth activate` here binds the profile to the current directory and its subdirectories.

See: [Use named profiles](https://developers.cloudflare.com/cf/get-started/#use-named-profiles)

### Authenticate in CI

```sh
export CLOUDFLARE_API_TOKEN=TOKEN
export CLOUDFLARE_ACCOUNT_ID=ACCOUNT_ID
```
<!-- {: data-highlight="CLOUDFLARE_API_TOKEN"} -->

A token takes priority over stored logins; give it only the needed permissions.

See: [Use cf in CI](https://developers.cloudflare.com/cf/ci/)

### Select a zone in scripts

```sh
export CLOUDFLARE_ZONE_ID=ZONE_ID
```
<!-- {: data-highlight="CLOUDFLARE_ZONE_ID"} -->

Pass `-z example.com` to override it for one command.

See: [Select a zone](https://developers.cloudflare.com/cf/get-started/#select-a-zone)

## Migrate from Wrangler

### Preview the migration

```sh
cf migrate --dry-run
```
<!-- {: data-highlight="cf migrate --dry-run"} -->

Shows the files that would change without writing them.

See: [Migrate a Wrangler project](https://developers.cloudflare.com/cf/wrangler/migrate/)

### Convert the project

```sh
cf migrate
```
<!-- {: data-highlight="cf migrate"} -->

Writes `cloudflare.config.ts` and lists follow-ups to finish by hand.

See: [Migrate a Wrangler project](https://developers.cloudflare.com/cf/wrangler/migrate/)

### Map old commands

| Wrangler                  | cf                            |
| ------------------------- | ----------------------------- |
| `wrangler dev`            | `cf dev`                      |
| `wrangler deploy`         | `cf deploy`                   |
| `wrangler types`          | `cf workers types`            |
| `wrangler tail NAME`      | `cf observability tail --worker NAME` |
| `wrangler secret put KEY` | `cf workers secrets update KEY` |
| `wrangler deploy --env staging` | `cf deploy --mode staging`    |
<!-- {: .-headers } -->

Environments become branches on `mode`; configs are not merged.

See: [Wrangler to cf reference](https://developers.cloudflare.com/cf/wrangler/reference/)

### Verify the migration

```sh
cf build
cf deploy --dry-run
```
<!-- {: data-highlight="cf deploy --dry-run"} -->

Resolve every `TODO(@cloudflare)` in the config before the build succeeds.

See: [Resolve follow-up items](https://developers.cloudflare.com/cf/wrangler/migrate/#resolve-follow-up-items)
