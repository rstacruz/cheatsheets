---
title: n8n
subtitle: Workflow automation platform
logo: { src: /assets/logos/n8n.svg }
category: Devops
tier: t2
last_verified_with: "n8n 3.4.1 (Docker), Server CLI 2.49.9."
last_verified_at: 2026-12-02
fragments:
  - "n8n start"
  - "list:workflow"
  - "n8n --version"
  - "execute --id="
  - "n8n audit"
  - "export:workflow"
  - "import:workflow"
  - "--separate"
  - "--backup"
  - "publish:workflow"
  - "--onlyId"
  - "n8nio/n8n"
  - "compose up -d"
  - "docker exec -u"
  - "N8N_PORT=5679"
  - "DB_TYPE=postgres"
  - "GENERIC_TIMEZONE"
  - "N8N_ENCRYPTION_"
  - "--decrypted"
created_at: 2026-12-02
updated: 2026-12-02
keywords: [n8n CLI, n8n commands, n8n Docker, n8n workflow import, n8n credentials]
intro: |
  [n8n](https://n8n.io/) is a workflow automation platform. This reference covers its Server CLI, Docker setup, and environment configuration for self-hosted instances.
links:
  - title: n8n documentation
    url: https://docs.n8n.io/
  - title: Server CLI commands
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line
  - title: Docker cheatsheet
    url: /docker
  - title: Docker Compose cheatsheet
    url: /docker-compose
---

## Run n8n
<!-- {: .-three-column} -->

### Start the server

```bash
n8n start
```
<!-- {: data-highlight="n8n start"} -->

Starts the editor and active workflows. On 3.x this runs inside the Docker image; legacy 2.x installs also support `npx n8n`. Add `-o` to open a browser.

See: [Install with npm](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-npm)

### Show CLI help

```bash
n8n --help
```
<!-- {: data-highlight="n8n --help"} -->

Lists every Server CLI command; add `--help` to any command for its flags. Run `n8n --version` to print the installed build.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

### Execute a workflow

```bash
n8n execute --id=5
```
<!-- {: data-highlight="execute --id="} -->

Runs a saved workflow once. `--rawOutput` prints only its JSON; import a file first, since `--file` is no longer supported.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

### List workflows

```bash
n8n list:workflow --active=true --onlyId
```
<!-- {: data-highlight="n8n list:workflow"} -->

Prints IDs only; `--active=false` filters unpublished workflows. Default output is `id|name`. There is no `list:credential` command.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

### Run a security audit

```bash
n8n audit
```
<!-- {: data-highlight="n8n audit"} -->

Checks credentials, database, nodes, filesystem, and instance settings; narrow it with `--categories=database,credentials`.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

## Workflows
<!-- {: .-three-column} -->

### Export one workflow

```bash
n8n export:workflow --id=5 \
  --output=file.json
```
<!-- {: data-highlight="n8n export:workflow"} -->

Writes one workflow as JSON. Find IDs with `n8n list:workflow --onlyId`. Use `--published` for the live version.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

### Back up workflows

```bash
n8n export:workflow --backup \
  --output=backups/latest/
```
<!-- {: data-highlight="--backup"} -->

`--backup` sets `--all --pretty --separate`, writing one readable JSON file per workflow into the directory.

See: [Back up and restore](https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore)

### Import workflows

```bash
n8n import:workflow --separate \
  --input=backups/latest/
```
<!-- {: data-highlight="n8n import:workflow"} -->

`--separate` reads every `*.json` in the directory. Imports are unpublished by default; matching IDs overwrite existing workflows.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

### Publish a workflow

![A draft workflow moves to the published version, which webhooks and cron triggers run](/assets/illustrations/n8n-publish-model.svg "Triggers run the published version; draft edits wait in the editor.")
<!-- {: .-figure } -->

```bash
n8n publish:workflow --id=5
```
<!-- {: data-highlight="publish:workflow"} -->

Publishes the current draft; pass `--versionId` to publish a specific version. There is deliberately no `--all` flag.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

### Unpublish workflows

```bash
n8n unpublish:workflow --all
```
<!-- {: data-highlight="unpublish:workflow"} -->

Unpublishes every workflow; use `--id=5` for one. Replaces the deprecated `update:workflow --active=false`.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

## Credentials
<!-- {: .-three-column} -->

### Back up credentials

```bash
n8n export:credentials --backup \
  --output=backups/credentials/
```
<!-- {: data-highlight="export:credentials"} -->

Writes one JSON file per credential. Exported secrets stay encrypted unless you pass `--decrypted`.

See: [Back up and restore](https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore)

### Import credentials

```bash
n8n import:credentials --separate \
  --input=backups/credentials/
```
<!-- {: data-highlight="import:credentials"} -->

Restores every `*.json` file in the directory. The target needs the same `N8N_ENCRYPTION_KEY` to decrypt them.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

### Migrate to a new key

```bash
n8n export:credentials --all \
  --decrypted --output=decrypted.json
```
<!-- {: data-highlight="--decrypted"} -->

Writes plaintext secrets for a move to an instance with a different key. Delete the file once the restore succeeds.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

## Docker

### One-line setup

```bash
curl -fsSL https://get.n8n.io | sh
```
<!-- {: data-highlight="get.n8n.io"} -->

Creates `./n8n` with a Compose file and generated secrets, then starts the editor at `http://localhost:5678`.

See: [One-line setup](https://docs.n8n.io/deploy/host-n8n/install-options/one-line-setup)

### Run a container

```bash
# create the volume
docker volume create n8n_data
```

```bash
# start the container
docker run -it --rm \
  --name n8n -p 5678:5678 \
  -e GENERIC_TIMEZONE=Europe/Paris \
  -e TZ=Europe/Paris \
  -e N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true \
  -v n8n_data:/home/node/.n8n \
  n8nio/n8n:3.4.1
```
<!-- {: data-highlight="n8nio/n8n:3.4.1"} -->

The named volume keeps the database, config, and encryption key across container restarts. Pin the image tag for repeatable updates.

See: [Install with Docker](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker)

### Compose lifecycle

```bash
docker compose -f ./n8n/compose.yml up -d
```
<!-- {: data-highlight="docker compose"} -->

`docker compose ps` shows service health and `curl -sf http://localhost:5678/healthz` checks readiness.

See: [Install using Docker Compose](https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose)

### CLI inside a container

```bash
docker exec -u node -it n8n \
  n8n import:workflow --input=file.json
```
<!-- {: data-highlight="docker exec -u node"} -->

Server CLI commands run inside the container as the `node` user. Copy input files into the mounted volume first.

See: [Use the command line](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line)

### Update the image

```bash
# pull the newest image
docker compose pull
```
<!-- {: data-highlight="docker compose pull"} -->

```bash
# recreate the container
docker compose up -d
```

There is no `n8n update` command; update the image instead. `n8n db:revert` rolls back one database migration.

See: [Update n8n](https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/update-n8n)

## Configure
<!-- {: .-three-column} -->

### Set port and host

```bash
N8N_PORT=5679
N8N_HOST=n8n.example.com
```
<!-- {: data-highlight="N8N_PORT; N8N_HOST"} -->

Put these in `.env` or pass them with `-e`. Port defaults to 5678; `N8N_LISTEN_ADDRESS` sets the bind address.

See: [Deployment variables](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/deployment)

### Set an encryption key

```bash
export N8N_ENCRYPTION_KEY=\
  $(openssl rand -hex 32)
```
<!-- {: data-highlight="N8N_ENCRYPTION_KEY"} -->

n8n generates a random key on first launch. Export it for this shell, or paste the hex into `.env` as `N8N_ENCRYPTION_KEY=<hex>`; keep the key across restores.

See: [Deployment variables](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/deployment)

### Use Postgres

```bash
DB_TYPE=postgresdb
DB_POSTGRESDB_HOST=postgres
DB_POSTGRESDB_DATABASE=n8n
```
<!-- {: data-highlight="DB_TYPE=postgresdb"} -->

Also set `DB_POSTGRESDB_USER` and `DB_POSTGRESDB_PASSWORD`. MySQL and MariaDB are no longer supported backends.

See: [Database variables](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/database)

### Set the timezone

```bash
GENERIC_TIMEZONE=Europe/Paris
TZ=Europe/Paris
```
<!-- {: data-highlight="GENERIC_TIMEZONE"} -->

`GENERIC_TIMEZONE` drives schedule nodes; `TZ` sets the container clock. Both matter for cron triggers.

See: [Timezone variables](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/timezone-and-localization)

### Read secrets from files

```bash
N8N_ENCRYPTION_KEY_FILE=/run/secrets/key
```
<!-- {: data-highlight="N8N_ENCRYPTION_KEY_FILE"} -->

Append `_FILE` to read a value from a mounted Docker or Kubernetes secret instead of the environment.

See: [Basic configuration](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration)

## Also see

- [Docker cheatsheet](./docker)
- [Docker Compose cheatsheet](./docker-compose)
