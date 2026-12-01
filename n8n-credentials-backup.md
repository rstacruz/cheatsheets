---
title: How to back up and restore n8n credentials
link_title: n8n credential backup
subtitle: Export and import credentials
logo: { src: /assets/logos/n8n.svg }
category: Devops
layout: snippet
parent: /n8n
description: 'Run `n8n export:credentials --backup --output=backups/creds/` to save each credential as JSON, then restore with `import:credentials --separate`.'
last_verified_with: "n8n 3.4.1, Server CLI 2.49.9."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Back up and restore
    url: https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore
  - title: Use the command line
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line
  - title: n8n cheatsheet
    url: /n8n
---

## Credential backups
<!-- {: .-snippets} -->

### Export credentials
<!-- {: .-snippet} -->

```bash
n8n export:credentials --backup \
  --output=backups/creds/
```
<!-- {: data-highlight="export:credentials"} -->

**Writes one file each.** `--backup` sets `--all --pretty --separate`; exported secrets stay encrypted. See [backup guide](https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore).

### Import credentials
<!-- {: .-snippet} -->

```bash
n8n import:credentials --separate \
  --input=backups/creds/
```
<!-- {: data-highlight="import:credentials"} -->

**Restores the files.** The target needs the same `N8N_ENCRYPTION_KEY`, or a decrypted export. See [backup guide](https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore).

### Migrate to a new key
<!-- {: .-snippet} -->

```bash
n8n export:credentials --all \
  --decrypted --output=decrypted.json
```
<!-- {: data-highlight="--decrypted"} -->

**Writes plaintext secrets.** Delete the file after restoring; anyone holding it can read your credentials. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).
