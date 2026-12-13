---
title: How to export Infisical secrets to a file
link_title: Infisical secrets export
subtitle: Write .env, JSON, or YAML
logo: { src: /assets/logos/infisical.svg }
category: Devops
layout: snippet
parent: /infisical
description: 'Run `infisical secrets-manager secrets export --output-file=./.env` to write Infisical secrets as dotenv, JSON, YAML, or CSV.'
last_verified_with: "Infisical CLI 0.45.21."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: secrets export
    url: https://infisical.com/docs/cli/reference#secrets-manager-secrets-export
  - title: Infisical cheatsheet
    url: ./infisical
---

## Export secrets
<!-- {: .-snippets} -->

### Write a .env file
<!-- {: .-snippet} -->

```bash
infisical secrets-manager secrets export \
  --output-file=./.env
```
<!-- {: data-highlight="--output-file"} -->

**Writes dotenv by default.** Defaults to the `dev` environment at `/`. The file goes stale when a secret changes, so gitignore it and regenerate it rather than editing it by hand. See [secrets export](https://infisical.com/docs/cli/reference#secrets-manager-secrets-export).

### Export as JSON
<!-- {: .-snippet} -->

```bash
infisical secrets-manager secrets export \
  --env=prod --format=json > secrets.json
```
<!-- {: data-highlight="--format=json"} -->

**Picks a structured format.** `--format` takes `dotenv`, `dotenv-export`, `dotenv-eval`, `json`, `yaml`, or `csv`; combine it with `--env` and `--path` to scope the export. See [secrets export](https://infisical.com/docs/cli/reference#secrets-manager-secrets-export).

### Load secrets into your shell
<!-- {: .-snippet} -->

```bash
eval "$(infisical secrets-manager \
  secrets export --format=dotenv-eval)"
```
<!-- {: data-highlight="dotenv-eval"} -->

**Loads eval-safe quoting.** `dotenv-eval` quotes each value so the output is safe to `eval` or `source`; plain `dotenv` does not escape quotes inside values. See [secrets export](https://infisical.com/docs/cli/reference#secrets-manager-secrets-export).

### Render a template
<!-- {: .-snippet} -->

```bash
infisical secrets-manager secrets export \
  --template=./secrets.tmpl
```
<!-- {: data-highlight="--template"} -->

**Renders your own layout.** `--template` runs a Go template using the Agent's functions (`listSecrets`, `getSecretByName`); the Agent renders secrets into files. It picks its own project, environment, and folder, ignoring other export flags. See [Infisical Agent](https://infisical.com/docs/integrations/platforms/infisical-agent).
