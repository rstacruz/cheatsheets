---
title: How to back up and restore ARTEX
link_title: Back up and restore ARTEX
subtitle: Database, data and keys
description: 'Run `scripts/backup.sh --with-data` to dump PostgreSQL and archive data/, and back up keys/ separately or sealed secrets cannot be restored.'
layout: snippet
category: Security
parent: /artex
last_verified_with: "ARTEX 0.7.2."
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
links:
  - title: Backups
    url: https://github.com/BaaRai/ARTEX/blob/main/README.md#backups
  - title: Operations
    url: https://github.com/BaaRai/ARTEX/blob/main/docs/OPS.md
---

## Backup and restore
<!-- {: .-snippets} -->

### Back up the database and data
<!-- {: .-snippet} -->

```bash
scripts/backup.sh --with-data
```
<!-- {: data-highlight="backup.sh"} -->

**Dumps PostgreSQL with rotation.** `--with-data` also archives `data/`; the dump runs in the `postgres` service, so no host `psql` is needed. See [Backups](https://github.com/BaaRai/ARTEX/blob/main/README.md#backups).

### Back up the keys separately
<!-- {: .-snippet} -->

```bash
tar -czf backups/artex-keys.tar.gz keys
```
<!-- {: data-highlight="artex-keys.tar.gz"} -->

**Protects keys for SQL.** Without `keys/jwt.key` and `keys/secret.key`, sessions and encrypted secrets in a dump cannot be restored. See [Operations](https://github.com/BaaRai/ARTEX/blob/main/docs/OPS.md).

### Copy Desktop volumes first
<!-- {: .-snippet} -->

```bash
# GHCR: swap in -f docker-compose.ghcr.yml
docker compose -f docker-compose.yml \
  -f docker-compose.desktop.yml cp \
  artex:/app/data ./data
docker compose -f docker-compose.yml \
  -f docker-compose.desktop.yml cp \
  artex:/app/keys ./keys
```
<!-- {: data-highlight="cp"} -->

**Copies named volumes first.** On Docker Desktop, `./data` and `./keys` are named volumes; copy them out before `backup.sh` or `tar`. See [Docker Desktop](https://github.com/BaaRai/ARTEX/blob/main/README.md#docker-desktop-on-windows-and-macos).

### Empty the database first
<!-- {: .-snippet} -->

```bash
docker compose stop artex
docker compose exec -T postgres sh -c \
  'dropdb -U $POSTGRES_USER --force $POSTGRES_DB'
docker compose exec -T postgres sh -c \
  'createdb -U $POSTGRES_USER $POSTGRES_DB'
```
<!-- {: data-highlight="dropdb; createdb"} -->

**Recreates an empty database.** Stops `artex` and recreates the database so restore does not collide with existing schema objects. See [Backups](https://github.com/BaaRai/ARTEX/blob/main/README.md#backups).

### Restore into an empty database
<!-- {: .-snippet} -->

```bash
gunzip -c backups/artex-db-<timestamp>.sql.gz \
| docker compose exec -T postgres sh -c \
'exec psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```
<!-- {: data-highlight="gunzip -c"} -->

**Restores one timestamped dump.** Migrations are forward-only, so reset the database first and restore a pre-upgrade dump. See [Backups](https://github.com/BaaRai/ARTEX/blob/main/README.md#backups).
