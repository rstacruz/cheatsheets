---
title: How to log in to Infisical as a machine identity
link_title: Infisical machine identity
subtitle: Token login for automation
logo: { src: /assets/logos/infisical.svg }
category: Devops
layout: snippet
parent: /infisical
description: 'Log in with `infisical login --method=universal-auth`, store the token in `INFISICAL_TOKEN`, and pass the project ID to fetch secrets in CI.'
last_verified_with: "Infisical CLI 0.45.21."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Universal Auth
    url: https://infisical.com/docs/documentation/platform/identities/universal-auth
  - title: Infisical cheatsheet
    url: ./infisical
---

## Authenticate without a user
<!-- {: .-snippets} -->

### Exchange credentials for a token
<!-- {: .-snippet} -->

```bash
export INFISICAL_TOKEN=$(infisical login \
  --method=universal-auth \
  --client-id=<client-id> \
  --client-secret=<client-secret> \
  --plain --silent)
```
<!-- {: data-highlight="--method=universal-auth"} -->

**Prints only the token.** `--plain --silent` strips all CLI notices, so the short-lived access token lands in `INFISICAL_TOKEN` for later commands. On EU/self-hosted, set `INFISICAL_DOMAIN` first — see the last card. See [Universal Auth](https://infisical.com/docs/documentation/platform/identities/universal-auth).

### Fetch secrets with the token
<!-- {: .-snippet} -->

```bash
infisical secrets-manager run \
  --projectId=<project-id> --env=prod \
  -- npm start
```
<!-- {: data-highlight="--projectId"} -->

**Pass the project explicitly.** Machine identities don't read the project from `.infisical.yaml` for `run`/`secrets`/`export`, so add `--projectId` (or set `INFISICAL_PROJECT_ID`) on every fetch. See [secrets-manager run](https://infisical.com/docs/cli/reference#secrets-manager-run).

### Target EU or self-hosted
<!-- {: .-snippet} -->

```bash
export INFISICAL_DOMAIN=https://eu.infisical.com
```
<!-- {: data-highlight="INFISICAL_DOMAIN"} -->

**Points at your instance.** A machine-identity login saves no instance, so EU Cloud and self-hosted deployments need `INFISICAL_DOMAIN` (or `--domain`) set on every machine. See [Set the Infisical instance](https://infisical.com/docs/cli/project-config#set-the-infisical-instance).
