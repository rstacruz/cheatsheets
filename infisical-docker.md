---
title: How to inject Infisical secrets into Docker
link_title: Infisical Docker secrets
subtitle: Fetch secrets at startup
logo: { src: /assets/logos/infisical.svg }
category: Devops
layout: snippet
parent: /infisical
description: 'Use `infisical sm run --projectId=<project-id> -- npm start` as the Dockerfile CMD to fetch secrets at container startup, not at build time.'
last_verified_with: "Infisical CLI 0.45.21."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Inject secrets into a Docker container
    url: https://infisical.com/docs/integrations/platforms/docker
  - title: Infisical cheatsheet
    url: ./infisical
---

## Deliver secrets to containers
<!-- {: .-snippets} -->

### Fetch secrets at startup
<!-- {: .-snippet} -->

```dockerfile
# install CLI in image first; --env=dev below
CMD ["infisical", "sm", "run", \
  "--projectId=<project-id>", "--env=dev", \
  "--", "npm", "start"]
```
<!-- {: data-highlight='"infisical", "sm", "run"'} -->

**Fetches at container start.** Install the CLI in the image and wrap the start command (`sm` is the `secrets-manager` alias); the app reads ordinary environment variables. See [Docker](https://infisical.com/docs/integrations/platforms/docker).

### Run the container
<!-- {: .-snippet} -->

```bash
# exchange machine-identity credentials
export INFISICAL_TOKEN=$(infisical login \
  --method=universal-auth \
  --client-id=<client-id> \
  --client-secret=<client-secret> \
  --plain --silent)
```
<!-- {: data-highlight="--method=universal-auth"} -->

```bash
# pass the token at runtime
docker run --rm --env INFISICAL_TOKEN \
  orders-service
```
<!-- {: data-highlight="--env INFISICAL_TOKEN"} -->

**Passes the token at runtime.** Store the client ID and secret in your deploy platform's secret store and log in right before `docker run`; the image never holds them. See [Docker](https://infisical.com/docs/integrations/platforms/docker).

### Export from the host instead
<!-- {: .-snippet} -->

```bash
# bash or zsh (process substitution)
docker run --rm \
  --env-file <(infisical secrets-manager \
    secrets export --env=dev) \
  orders-service
```
<!-- {: data-highlight="--env-file"} -->

**Exports without rebuilding.** For an existing image, stream dotenv from the host CLI via process substitution (bash or zsh) — but `--env-file` cannot carry multiline values. See [Docker](https://infisical.com/docs/integrations/platforms/docker).
