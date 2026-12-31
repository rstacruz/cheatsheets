---
title: How to log in to Infisical as a machine identity
link_title: Infisical machine identity
subtitle: Token login for automation
logo: { src: /assets/logos/infisical.svg }
category: Security
layout: snippet
parent: /infisical
description: 'Log in with `infisical login --method=universal-auth`, store the token in `INFISICAL_TOKEN`, and pass the project ID to fetch secrets in CI.'
last_verified_with: "Infisical CLI 0.45.21."
created_at: 2026-12-17
updated: 2026-12-17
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

**Prints only the token.** `--plain --silent` strips notices, landing the short-lived token in `INFISICAL_TOKEN`. EU/self-hosted? Set `INFISICAL_DOMAIN` first (last card). See [Universal Auth](https://infisical.com/docs/documentation/platform/identities/universal-auth).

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

**Points at your instance.** Machine-identity logins save none, so EU/self-hosted needs `INFISICAL_DOMAIN` (or `--domain`) everywhere. See [Set the Infisical instance](https://infisical.com/docs/cli/project-config#set-the-infisical-instance).
