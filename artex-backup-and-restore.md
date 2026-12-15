---
title: How to back up and restore ARTEX
link_title: Back up and restore ARTEX
subtitle: Database, data and keys
description: 'Run `scripts/backup.sh --with-data` to dump PostgreSQL and archive data/, and back up keys/ separately or sealed secrets cannot be restored.'
layout: snippet
category: Security
parent: /artex
last_verified_with: "ARTEX 0.7.2."
created_at: 2026-12-15
updated: 2026-12-15
last_verified_at: 2026-12-15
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

**Protects the sealing key.** Without `keys/secret.key`, the JWTs and encrypted secrets in a database dump cannot be verified or decrypted. See [Operations](https://github.com/BaaRai/ARTEX/blob/main/docs/OPS.md).

### Restore into an empty database
<!-- {: .-snippet} -->

```bash
gunzip -c backups/artex-db-<timestamp>.sql.gz \
| docker compose exec -T postgres sh -c \
'exec psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```
<!-- {: data-highlight="gunzip -c"} -->

**Restores one timestamped dump.** Migrations are forward-only, so rolling back means restoring a pre-upgrade dump into an empty database. See [Backups](https://github.com/BaaRai/ARTEX/blob/main/README.md#backups).
