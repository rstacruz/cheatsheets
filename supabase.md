---
title: Supabase
subtitle: Open source backend platform
logo: { set: icon-park-outline, name: lightning }
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
keywords: [supabase cli, supabase auth, supabase storage]
intro: |
  Supabase is an open source backend built on PostgreSQL with Auth, Storage, and Edge Functions. The CLI runs the same stack locally.
links:
  - title: Supabase documentation
    url: https://supabase.com/docs
  - title: CLI reference
    url: https://supabase.com/docs/reference/cli
---

## Local development

### Install the CLI

```sh
npm install supabase --save-dev
```
<!-- {: data-highlight="npm install supabase"} -->

Pin the version in `package.json` so the team shares one CLI. Update with `npm update supabase --save-dev`, or use the same package manager's upgrade command for Homebrew, Scoop, or Linux packages.

See: [Install the CLI](https://supabase.com/docs/guides/local-development/cli/getting-started#install-the-supabase-cli)

### Initialize a project

```sh
supabase init
```
<!-- {: data-highlight="supabase init"} -->

Creates a `supabase/` directory with a `config.jsonc` file, safe to commit. Run it from the app root before using the other commands.

See: [Set up a local project](https://supabase.com/docs/guides/local-development/cli/getting-started#set-up-a-local-project)

### Start the stack

```sh
supabase start
```
<!-- {: data-highlight="supabase start"} -->

Runs Postgres, Auth, Storage, Studio, and the API gateway in Docker. The first run pulls images; later runs reuse them.

See: [Run a local Supabase project](https://supabase.com/docs/guides/local-development/cli/getting-started#run-a-local-supabase-project)

### Show local credentials

```sh
supabase status
```
<!-- {: data-highlight="supabase status"} -->

Prints the API URL (`54321`), Studio (`54323`), Postgres (`54322`), and publishable/secret keys. Use `supabase status -o env` for shell-friendly values.

See: [Access your project's services](https://supabase.com/docs/guides/local-development/cli/getting-started#access-your-projects-services)

### Stop the stack

```sh
supabase stop
```
<!-- {: data-highlight="supabase stop"} -->

Stops the containers but keeps local data. Add `--no-backup` to delete the volumes and start from a clean database.

See: [Stop local services](https://supabase.com/docs/guides/local-development/cli/getting-started#stop-local-services)

## Authentication

### Sign in to the CLI

```sh
supabase login
```
<!-- {: data-highlight="supabase login"} -->

Opens a browser to create an access token. Use `--token <token>` for a non-interactive shell, and `supabase logout` to remove the stored token.

See: [Local development workflow](https://supabase.com/docs/guides/local-development/cli-workflows)

### Link a hosted project

```sh
supabase link --project-ref <ref>
```
<!-- {: data-highlight="supabase link"} -->

Connects this checkout to a hosted project; the ref comes from the Dashboard URL. `--skip-pooler` uses a direct database connection instead.

See: [Link your project](https://supabase.com/docs/guides/local-development/database-migrations#link-your-project)

### Check the signed-in account

```sh
supabase whoami
```
<!-- {: data-highlight="supabase whoami"} -->

Prints the account for the active token, useful when several profiles are configured with `--profile`.

See: [CLI reference](https://supabase.com/docs/reference/cli)

## Database

### Create a migration

```sh
supabase migration new create_employees
```
<!-- {: data-highlight="supabase migration new"} -->

Writes a timestamped SQL file under `supabase/migrations/`. Add the `create table` statement to that file before applying it.

See: [Local database migrations](https://supabase.com/docs/guides/local-development/database-migrations)

### Apply migrations locally

```sh
supabase db reset
```
<!-- {: data-highlight="supabase db reset"} -->

Rebuilds the local database from every migration, then runs the seed file. Use `supabase migration up` to apply only pending migrations.

See: [Apply your migration](https://supabase.com/docs/guides/local-development/database-migrations#apply-your-migration)

### Preview a push

```sh
supabase db push --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

Lists the migrations that would be applied without changing the database. Add `--remote` to preview against the linked project.

See: [Deploy database changes](https://supabase.com/docs/guides/local-development/database-migrations#deploy-database-changes)

### Push to a hosted project

```sh
supabase db push --remote --yes
```
<!-- {: data-highlight="--remote"} -->

Migrations target the local stack by default in CLI v3. `--remote` chooses the linked project; `--yes` replaces the prompt in CI.

See: [Migrating to CLI v3](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3#database-commands-target-the-local-stack-by-default)

### Pull remote schema changes

```sh
supabase db pull --remote
```
<!-- {: data-highlight="supabase db pull"} -->

Writes a migration for changes made in the Dashboard so local and remote histories match. Hosted pulls ask for confirmation or `--yes`.

See: [Link your project](https://supabase.com/docs/guides/local-development/database-migrations#link-your-project)

### Seed data

#### supabase/seed.sql

```sql
insert into public.employees (name)
values ('Erlich Bachman'), ('Monica Hall');
```
<!-- {: data-highlight="insert into"} -->

`supabase db reset` reruns this file after applying migrations, so every reset restores the same fixtures.

See: [Add sample data](https://supabase.com/docs/guides/local-development/database-migrations#add-sample-data)

### Check migration history

```sh
supabase migration list --remote
```
<!-- {: data-highlight="migration list"} -->

Compares local migration files with the database's history table. Use `--remote=<project-ref>` to check a project that is not linked.

See: [Migration list reference](https://supabase.com/docs/reference/cli/supabase-migration-list)

## Edge functions

### Create a function

```sh
supabase functions new hello-world
```
<!-- {: data-highlight="functions new"} -->

Creates `supabase/functions/hello-world/index.ts`. Write a `Deno.serve` handler in that file before serving or deploying it.

See: [Edge Functions quickstart](https://supabase.com/docs/guides/functions/quickstart)

### Serve locally

```sh
supabase functions serve hello-world \
  --env-file supabase/functions/.env
```
<!-- {: data-highlight="functions serve"} -->

Runs the function against the local stack. `--no-verify-jwt` allows calls without an `Authorization` header during development.

See: [Local secrets](https://supabase.com/docs/guides/functions/secrets#local-secrets)

### Deploy a function

```sh
supabase functions deploy hello-world
```
<!-- {: data-highlight="functions deploy"} -->

Deploys to the linked project; omit the name to deploy every function. Use `--yes` in CI and `--prune` to delete remote functions with no local source.

See: [Deploy Edge Functions](https://supabase.com/docs/guides/local-development/database-migrations#deploy-edge-functions)

### Set a function secret

```sh
supabase secrets set STRIPE_SECRET_KEY=sk_live_...
```
<!-- {: data-highlight="supabase secrets set"} -->

Sets a secret on the linked project; no redeploy is needed. Locally, functions read their values from `supabase/functions/.env`.

See: [Production secrets](https://supabase.com/docs/guides/functions/secrets#production-secrets)

## Client

### Create a client

```js
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
)
```
<!-- {: data-highlight="createClient("} -->

Use the publishable key in browser code; secret keys bypass Row Level Security and belong only in server code.

See: [Initializing the JavaScript client](https://supabase.com/docs/reference/javascript/initializing)

### Sign in a user

```js
const { data, error } = await supabase.auth
  .signInWithPassword({ email, password })
```
<!-- {: data-highlight="signInWithPassword"} -->

`data.session` holds the tokens after a successful sign-in. The error does not reveal whether the account exists.

See: [signInWithPassword](https://supabase.com/docs/reference/javascript/auth-signinwithpassword)

### Query data

```js
const { data } = await supabase
  .from('employees')
  .select('name, email')
  .eq('department', 'Engineering')
```
<!-- {: data-highlight=".from("} -->

Reads through the Data API, so the caller's Row Level Security policies decide which rows come back.

See: [Select data](https://supabase.com/docs/reference/javascript/select)

### Upload a file

```js
const { data, error } = await supabase.storage
  .from('avatars')
  .upload('public/avatar1.png', file)
```
<!-- {: data-highlight=".upload("} -->

The bucket must already exist. Pass `{ upsert: true }` to replace a file at the same path.

See: [Storage upload](https://supabase.com/docs/reference/javascript/file-buckets-upload)

### Generate types

```sh
supabase gen types > src/types/database.ts
```
<!-- {: data-highlight="supabase gen types"} -->

Generates types from the local schema by default. Add `--remote` for the linked project, or `--remote=<ref>` for another one.

See: [Code generation](https://supabase.com/docs/reference/cli/supabase-gen-types)

## Environment variables

### Configure the local stack

```json
{
  "auth": {
    "external": {
      "github": {
        "client_id": "env(SUPABASE_AUTH_GITHUB_CLIENT_ID)"
      }
    }
  }
}
```
<!-- {: data-highlight="env("} -->

An `env(...)` value in `supabase/config.jsonc` is read from the project's `.env` file. Restart the stack after editing it.

See: [CLI config](https://supabase.com/docs/guides/local-development/cli/config)

### Set function secrets locally

```sh
# supabase/functions/.env
STRIPE_SECRET_KEY=sk_test_...
```
<!-- {: data-highlight="supabase/functions/.env"} -->

Edge Functions read this file when the stack starts; a root `.env` file does not reach them. Keep both files out of Git.

See: [Where local values come from](https://supabase.com/docs/guides/functions/secrets#where-local-values-come-from)

### Configure a client app

```sh
# .env.local
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```
<!-- {: data-highlight="NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"} -->

Copy local values from `supabase status`, then switch to hosted values for production builds.

See: [Declare Supabase environment variables](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs#5-declare-supabase-environment-variables)

## Also see

### PostgreSQL

- [PostgreSQL cheatsheet](./postgresql)

Supabase uses Postgres for its database; the SQL and `psql` reference covers queries directly against it.

See: [PostgreSQL cheatsheet](./postgresql)

### Next.js

- [Next.js cheatsheet](./nextjs)

The Next.js quickstart uses cookie-based auth and a generated client; the framework sheet covers routing, caching, and server components.

See: [Next.js cheatsheet](./nextjs)
