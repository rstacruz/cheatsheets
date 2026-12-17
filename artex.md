---
title: ARTEX
subtitle: Autonomous penetration testing platform
logo: { src: /assets/logos/artex.svg }
category: Security
keywords:
  - ARTEX
  - ARTEX pentest
  - autonomous penetration testing
  - artex docker
  - artex install
created_at: 2026-12-17
updated: 2026-12-17
tier: t1
last_verified_at: 2026-12-17
last_verified_with: "ARTEX 0.7.2."
fragments:
  - "127.0.0.1:8787"
  - "localhost:8787"
  - "docker compose"
  - "Setup token"
  - "/api/health"
  - "ghcr.io/baarai"
  - "RUNNER_TOKEN"
  - "artex-runner"
  - ":8788"
  - "ARTEX_SANDBOX"
  - "ARTEX_BIND_ADDR"
  - "artex-worker"
  - "backup.sh"
  - "install.sh"
intro: |
  [ARTEX](https://github.com/BaaRai/ARTEX) is a self-hosted, model-agnostic AI pentesting system whose findings stay bound to captured HTTP evidence.
links:
  - title: Install guide
    url: https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md
  - title: GitHub repository
    url: https://github.com/BaaRai/ARTEX
  - title: Releases
    url: https://github.com/BaaRai/ARTEX/releases
  - title: Operations
    url: https://github.com/BaaRai/ARTEX/blob/main/docs/OPS.md
---

## Quick start

### Install with the script

```bash
git clone https://github.com/BaaRai/ARTEX.git
cd ARTEX
./install.sh
```

Choose all-Docker; on Linux the script installs Docker when missing, writes `.env`, and builds the console, runner and sandbox images.

See: [Install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md)

### Install with Docker Compose

```bash
cp .env.example .env
docker compose build artex artex-runner
docker compose --profile build-only build \
  artex-worker artex-egress-proxy
docker compose up -d
```

Set `POSTGRES_PASSWORD`, and set `ARTEX_RUNNER_TOKEN` to the output of `openssl rand -hex 32`, in `.env`; both build commands are required.

See: [Install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md)

### Get the setup token and log in

```bash
docker compose logs artex | grep "Setup token"
```
<!-- {: data-highlight="Setup token"} -->

Open http://localhost:8787, paste the token at `/setup`, and choose the console password.

See: [Quick start](https://github.com/BaaRai/ARTEX/blob/main/README.md#quick-start)

### Check the stack

```bash
docker compose ps
curl -sS http://127.0.0.1:8787/api/health
```
<!-- {: data-highlight="/api/health"} -->

`/api/health` answers without a session; `postgres` and `artex` must show running, not restarting.

See: [Install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md)

### Configure an LLM provider

![System → LLM lists provider profiles, with Pool settings and Create at the top](/assets/illustrations/artex-llm-profiles.png "Cropped from ARTEX screenshots · © BaaRai/ARTEX contributors · AGPL-3.0.")
<!-- {: .-figure } -->

#### In the UI

- Open **System → LLM** and add a profile: Anthropic, OpenAI-compatible, Bedrock gateway, or keyless Ollama
- Test the connection, then pick the profile when creating a task

#### In .env

```bash
ANTHROPIC_API_KEY=sk-...
OPENAI_API_KEY=sk-...
```
<!-- {: data-highlight="ANTHROPIC_API_KEY; OPENAI_API_KEY"} -->

In an LLM profile, Anthropic base URLs omit `/v1`; OpenAI-compatible ones end in `/v1`. Local Ollama needs its exact `host:port` in `ARTEX_LLM_PRIVATE_ENDPOINTS`.

See: [Configuration](https://github.com/BaaRai/ARTEX/blob/main/README.md#configuration)

### Create a task

![Current tasks shows each goal with status, progress, findings, and the New task button](/assets/illustrations/artex-tasks.png "Cropped from ARTEX screenshots · © BaaRai/ARTEX contributors · AGPL-3.0.")
<!-- {: .-figure } -->

- Link a company or assets, then set **scope** rows for the target
- Write the goal; the planner splits it into *intents* — one planned step each, claimed by one worker
- Pick an LLM profile (or chain) and start the task

Assets outside the declared scope are not explored; the target gate can also refuse unapproved declared targets.

See: [How it works](https://github.com/BaaRai/ARTEX/blob/main/README.md#how-it-works), [Shannon cheatsheet](./shannon)

### Approve tool calls

![Approval records shows pending and decided calls with matched rules, status, and who decided each one](/assets/illustrations/artex-approval-records.png "Cropped from ARTEX screenshots · © BaaRai/ARTEX contributors · AGPL-3.0.")
<!-- {: .-figure } -->

| Decided by | Meaning |
| --- | --- |
| `human` | Operator clicked approve or deny |
| `rule` | String, regex, or argv-prefix rule matched |
| `model` | Review model approved or denied |
| `system` | Timed out or cancelled |
| `turbo` | Auto-approved by the task's Turbo mode |
<!-- {: .-headers} -->

Turbo is a per-task switch (default off, set at creation or overview); deny rules still wait for an operator, as do custom tools, MCP servers, and skills.

See: [Control without slowing down](https://github.com/BaaRai/ARTEX/blob/main/README.md#control-without-slowing-down)

## Run a pentest

### Review findings and evidence

![Findings table shows severity, evidence counts, status, and Retest and Deepen actions](/assets/illustrations/artex-findings.png "Cropped from ARTEX screenshots · © BaaRai/ARTEX contributors · AGPL-3.0.")
<!-- {: .-figure } -->

- Open a finding to see its bound request/response capture
- A finding is `verified` only with proof and verbatim evidence quotes
- Run **retest** to re-check a fix: `Still reproducible`, `Fixed`, or `Inconclusive`

Original evidence and reports stay attached after a retest, so a fixed finding keeps its proof trail.

See: [Evidence, not chat logs](https://github.com/BaaRai/ARTEX/blob/main/README.md#evidence-not-chat-logs)

### Capture authenticated traffic

![Traffic lists captured requests with host, method, status, type, and response size](/assets/illustrations/artex-traffic.png "Cropped from ARTEX screenshots · © BaaRai/ARTEX contributors · AGPL-3.0.")
<!-- {: .-figure } -->

- Load the unpacked extension from `extension/` (Developer Mode → Load unpacked)
- Set the ARTEX URL and token, then **Start capture** on the tab
- Browse normally; press **Stop** when done

Log in yourself (captcha, OTP, 2FA included); text traffic batches to `POST /api/traffic/ingest` locally.

See: [Browser extension](https://github.com/BaaRai/ARTEX/blob/main/README.md#evidence-not-chat-logs)

### What the stack runs

![The console talks to PostgreSQL while the runner spawns a worker and egress proxy per task](/assets/illustrations/artex-stack.svg "One console, one database, sandboxed workers per task.")
<!-- {: .-figure } -->

| Service | Role |
| --- | --- |
| `postgres` | Asset and exploration graphs |
| `artex` | Console/API :8787, recording proxy :8788 |
| `artex-runner` | Spawns per-task workers |
| `artex-worker` | Sandboxed agent execution |
| `artex-egress-proxy` | Task egress and scope checks |
<!-- {: .-headers} -->

Worker and egress services are build-only: the runner starts one of each per task, so a plain `up --build` never builds their images.

See: [Sandbox](https://github.com/BaaRai/ARTEX/blob/main/docs/SANDBOX.md)

## Configure ARTEX

### Set the database connection

| Variable | Purpose |
| --- | --- |
| `ARTEX_PG_DSN` | Full connection URL; overrides parts |
| `ARTEX_PG_HOST` / `ARTEX_PG_PORT` | Host and port (5432) |
| `ARTEX_PG_USER` / `ARTEX_PG_PASSWORD` | Login; password raw, not URL-encoded |
| `ARTEX_PG_DBNAME` / `ARTEX_PG_SSLMODE` | Database and TLS mode |
<!-- {: .-headers} -->

Prefer the parts over a DSN when the password contains `/`, `?`, `%`, `@`, `:` or spaces.

See: [External PostgreSQL](https://github.com/BaaRai/ARTEX/blob/main/README.md#external-postgresql)

### Cap run budgets

| Variable | Caps |
| --- | --- |
| `ARTEX_TASK_BUDGET_TOKENS` | Task spend in tokens |
| `ARTEX_TASK_BUDGET_TURNS` | Task spend in turns |
| `ARTEX_INTENT_BUDGET_TOKENS` | One worker run, tokens |
| `ARTEX_INTENT_BUDGET_TURNS` | One worker run, turns |
<!-- {: .-headers} -->

Leave unset or `0` for no cap; a set budget under 50,000 tokens stops workers from starting, so stay above 70,000.

See: [Configuration](https://github.com/BaaRai/ARTEX/blob/main/README.md#configuration)

### Pace target requests

| `ARTEX_NOISE_PROFILE` | Rate per host |
| --- | --- |
| `quiet` | 2 req/s, burst 4 |
| `balanced` | 5 req/s, burst 10 |
| `aggressive` | 20 req/s, burst 40 |
<!-- {: .-headers} -->

A profile adds jitter, backs off on 429/503, and caches identical GETs briefly; raw scanners like nmap are not paced.

See: [Configuration](https://github.com/BaaRai/ARTEX/blob/main/README.md#configuration)

### Require sandbox workers

```bash
ARTEX_SANDBOX=required
```
<!-- {: data-highlight="ARTEX_SANDBOX=required"} -->

On by default: agents run in disposable per-task containers; without a runner, no task starts.

See: [Sandbox](https://github.com/BaaRai/ARTEX/blob/main/docs/SANDBOX.md)

### Reach the console remotely

#### Tunnel (keeps loopback)

```bash
ssh -L 8787:127.0.0.1:8787 user@server
```
<!-- {: data-highlight="8787:127.0.0.1:8787"} -->

#### Expose the bind address

```bash
ARTEX_BIND_ADDR=0.0.0.0 docker compose up -d artex
```
<!-- {: data-highlight="ARTEX_BIND_ADDR=0.0.0.0"} -->

Loopback is the default; only expose the bind address behind a firewall or reverse proxy.

See: [Install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md)

## Install variants

### Run the prebuilt GHCR stack

```bash
curl -fsSLO https://raw.githubusercontent.com/BaaRai/ARTEX/main/\
docker-compose.ghcr.yml
curl -fsSLO https://raw.githubusercontent.com/BaaRai/ARTEX/main/\
.env.example
cp .env.example .env
# set POSTGRES_PASSWORD and ARTEX_RUNNER_TOKEN
# (ARTEX_RUNNER_TOKEN: openssl rand -hex 32)
# pin ARTEX_IMAGE_TAG=v0.7.2; the file defaults to 0.7.1
docker compose -f docker-compose.ghcr.yml --profile build-only pull
docker compose -f docker-compose.ghcr.yml up -d
```

Pulls `ghcr.io/baarai/artex`; the build-only pull fetches worker and egress images too. Add `-f docker-compose.ghcr.yml` to later `docker compose` commands.

See: [Compose stack from the prebuilt image](https://github.com/BaaRai/ARTEX/blob/main/README.md#compose-stack-from-the-prebuilt-image)

### Run on Docker Desktop

```bash
docker compose build artex artex-runner
docker compose --profile build-only build \
  artex-worker artex-egress-proxy
docker compose -f docker-compose.yml \
  -f docker-compose.desktop.yml up -d
```

Windows/macOS bind mounts defeat the isolation self-test and crash-loop the console; named volumes fix it.

See: [Docker Desktop on Windows and macOS](https://github.com/BaaRai/ARTEX/blob/main/README.md#docker-desktop-on-windows-and-macos)

### Run a release binary

```bash
cp config.example.json config.json
./start.sh
```
<!-- {: data-highlight="./start.sh"} -->

Fill the PostgreSQL connection in `config.json`; start via `start.sh`, not `./artex` — it restarts the daemon.

See: [Prebuilt binaries](https://github.com/BaaRai/ARTEX/blob/main/README.md#option-3-prebuilt-binaries-releases)

### Verify a release download

```bash
sha256sum -c SHA256SUMS
gh attestation verify artex-0.7.2-linux-amd64.zip \
  --repo BaaRai/ARTEX
```
<!-- {: data-highlight="SHA256SUMS; attestation verify"} -->

Each release ships `SHA256SUMS`, a CycloneDX SBOM, and a build attestation; add `--ignore-missing` for partial downloads.

See: [Verifying a release](https://github.com/BaaRai/ARTEX/blob/main/README.md#verifying-a-release)

### Build from source

```bash
cd web && npm ci && npm run build:static && cd ..
cp -r web/out server/webui/dist
CGO_ENABLED=0 go build -tags embedui -o artex ./cmd/artex
```

Needs Node 20.9+ (22 LTS recommended) and Go; only `-tags embedui` embeds the frontend.

See: [Build from source](https://github.com/BaaRai/ARTEX/blob/main/README.md#option-4-build-the-single-binary-from-source)

## Maintain the stack

### Update a Docker stack

#### From a checkout

```bash
./update.sh
```
<!-- {: data-highlight="./update.sh"} -->

#### From prebuilt images

```bash
export ARTEX_IMAGE_TAG=v0.7.2
docker compose -f docker-compose.ghcr.yml \
  --profile build-only pull
docker compose -f docker-compose.ghcr.yml up -d
```
<!-- {: data-highlight="ARTEX_IMAGE_TAG; --profile build-only pull"} -->

Upgrading swaps the program only: `pgdata`, `./data` and `./keys` survive; back up first. GHCR stacks pin `ARTEX_IMAGE_TAG` and build built-in skills into the image.

See: [Updating and upgrading](https://github.com/BaaRai/ARTEX/blob/main/README.md#updating-and-upgrading)

### Back up and restore

#### Back up

```bash
scripts/backup.sh --with-data
```
<!-- {: data-highlight="backup.sh"} -->

#### Restore the database

```bash
docker compose stop artex
docker compose exec -T postgres sh -c \
  'dropdb -U $POSTGRES_USER --force $POSTGRES_DB'
docker compose exec -T postgres sh -c \
  'createdb -U $POSTGRES_USER $POSTGRES_DB'
gunzip -c backups/artex-db-<timestamp>.sql.gz \
  | docker compose exec -T postgres \
  sh -c 'exec psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```
<!-- {: data-highlight="gunzip -c"} -->

Restore only into an empty database; dumps need the whole `keys/` directory. On Docker Desktop, copy named volumes out first — see [back up and restore](./artex-backup-and-restore).

See: [Backups](https://github.com/BaaRai/ARTEX/blob/main/README.md#backups)

### Rotate the encryption key

```bash
# on the host, from a checkout, with ARTEX_PG_DSN set
scripts/rotate-secrets.sh --key-dir ./keys
docker compose restart artex
```
<!-- {: data-highlight="rotate-secrets.sh"} -->

Re-encrypts sealed DB secrets and rotates `jwt.key` and `secret.key`, invalidating sessions; needs Go or an installed `artex` binary. Plan a maintenance window.

See: [Operations](https://github.com/BaaRai/ARTEX/blob/main/docs/OPS.md)
