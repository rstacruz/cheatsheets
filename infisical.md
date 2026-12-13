---
title: Infisical
subtitle: Secrets and certificate platform
logo: { src: /assets/logos/infisical.svg }
category: Devops
tier: t2
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Infisical CLI 0.45.21, @infisical/sdk 5.3.1."
fragments:
  - "infisical login"
  - "infisical init"
  - "infisical run"
  - "--env=prod"
  - "--path=/backend"
  - "infisical scan"
  - "--projectId="
  - "INFISICAL_TOKEN"
  - "secrets export"
  - "--format=json"
  - ".infisical.yaml"
  - "--watch"
  - "listSecrets({"
  - "--plain --silent"
  - "universal-auth"
  - "folders create"
keywords:
  - Infisical CLI
  - secrets-manager run
  - INFISICAL_TOKEN
  - universal auth
  - secret scanning
intro: |
  [Infisical](https://infisical.com) is an open-source platform for secrets, certificates, and access. This reference covers the CLI and SDKs.
links:
  - title: CLI documentation
    url: https://infisical.com/docs/cli/overview
  - title: CLI reference
    url: https://infisical.com/docs/cli/reference
  - title: GitHub repository
    url: https://github.com/Infisical/infisical
  - title: SDKs
    url: https://infisical.com/docs/sdks/overview
---

## Quick start
<!-- {: .-three-column} -->

### Install

```bash
# macOS (Homebrew)
brew install infisical/get-cli/infisical
```

```bash
# any platform, via npm
npm install -g @infisical/cli
```

Check with `infisical --version`. Pin a release in production images; the install page lists apt, rpm, winget, and Scoop.

See: [Install the CLI](https://infisical.com/docs/cli/install)

### Log in

```bash
infisical login
```
<!-- {: data-highlight="infisical login"} -->

```bash
# check the session
infisical login status
```
<!-- {: data-highlight="login status"} -->

Opens a browser sign-in; `-i` prompts in the terminal on headless machines. EU and self-hosted instances take `--domain=https://eu.infisical.com`; CI uses a machine identity instead (see [machine identity login](./infisical-machine-identity)).

See: [CLI quickstart](https://infisical.com/docs/cli/usage)

### Link a directory

```bash
infisical init
```
<!-- {: data-highlight="infisical init"} -->

Writes `.infisical.yaml` with the project ID only — safe to commit, and found by walking up directories, so subdirectories inherit it. Non-interactive: `infisical init --project-id=<project-id>`.

See: [CLI project configuration](https://infisical.com/docs/cli/project-config)

### Run with secrets
<!-- {: .-prime} -->

```bash
infisical secrets-manager run \
  --env=prod --path=/backend \
  -- npm run dev
```
<!-- {: data-highlight="secrets-manager run"} -->

Injects secrets as environment variables and starts the command — nothing hits disk. `--env`/`--path` pick the scope (defaults `dev` and `/`); `infisical run` and `infisical sm run` are short aliases. `--prefer-local-env` keeps shell values; `PATH`-like names are never injected.

See: [secrets-manager run](https://infisical.com/docs/cli/reference#secrets-manager-run), [run a command](./infisical-run), [Docker](./infisical-docker)

### List secrets

```bash
infisical secrets-manager secrets
```
<!-- {: data-highlight="secrets-manager secrets"} -->

```bash
# read one value into a variable
API_KEY=$(infisical secrets-manager \
  secrets get API_KEY --plain --silent)
```
<!-- {: data-highlight="secrets get"} -->

Lists the linked project's `dev` environment at `/`, values masked in the table. `--output=json|yaml|dotenv` prints machine-readable output; `--plain --silent` prints only the value.

See: [secrets-manager secrets](https://infisical.com/docs/cli/reference#secrets-manager-secrets)

### Log in as a machine identity

```bash
export INFISICAL_TOKEN=$(infisical \
  login --method=universal-auth \
  --client-id=<client-id> \
  --client-secret=<client-secret> \
  --plain --silent)
```
<!-- {: data-highlight="--method=universal-auth"} -->

For CI, containers, and scripts, `--plain --silent` prints only the short-lived token, stored in `INFISICAL_TOKEN`. Machine-identity `run`/`secrets`/`export` ignore `.infisical.yaml`'s project — pass `--projectId` there; EU/self-hosted also needs `INFISICAL_DOMAIN`.

See: [Universal Auth](https://infisical.com/docs/documentation/platform/identities/universal-auth), [run in CI](./infisical-machine-identity)

## Managing secrets

### Create secrets

```bash
infisical secrets-manager secrets create \
  DOMAIN=example.com PORT=443
```
<!-- {: data-highlight="secrets create"} -->

```bash
# import a .env file; values stay out of shell history
infisical secrets-manager secrets create --file=./.env
```

Fails without writing anything if a name already exists (`secret_exists`) — use `update` for existing secrets. `NAME=@path` reads the value from a file. `--type=personal` overrides a shared secret only for you; `--tag=backend` attaches a tag.

See: [secrets create](https://infisical.com/docs/cli/reference#secrets-manager-secrets-create)

### Update and delete secrets

```bash
infisical secrets-manager secrets update \
  API_URL=https://api.example.com --env=prod
```
<!-- {: data-highlight="secrets update"} -->

```bash
# delete shared secrets (asks first; --yes skips)
infisical secrets-manager secrets delete \
  OLD_API_KEY --type=shared
```
<!-- {: data-highlight="secrets delete"} -->

`update` fails if a name is missing; `create` adds it. `delete` defaults to your personal override, so pass `--type=shared` for the shared secret. Result tables mask values unless `--show-values` is passed.

See: [secrets update](https://infisical.com/docs/cli/reference#secrets-manager-secrets-update), [secrets delete](https://infisical.com/docs/cli/reference#secrets-manager-secrets-delete)

### Export secrets

```bash
infisical secrets-manager secrets export \
  --env=prod --format=json > secrets.json
```
<!-- {: data-highlight="secrets export"} -->

```bash
# write a .env file (gitignore it)
infisical secrets-manager secrets export --output-file=./.env
```

#### Formats

| Format | Writes |
| --- | --- |
| `dotenv` | `KEY='value'` lines |
| `dotenv-export` | `export KEY='value'` lines |
| `dotenv-eval` | quoted, `eval`-safe lines |
| `json`, `yaml`, `csv` | structured documents |

Regenerate exported files as values change; prefer `run` when the process can take environment variables. `--template=./secrets.tmpl` renders a Go template; it picks its own project and environment, and other export flags are ignored.

See: [secrets export](https://infisical.com/docs/cli/reference#secrets-manager-secrets-export), [export secrets](./infisical-export-secrets)

### Organize with folders

```bash
infisical secrets-manager folders create api \
  --env=prod --path=/backend
```
<!-- {: data-highlight="folders create"} -->

```bash
# list the folders at the root
infisical secrets-manager folders get
```

`--path` names the parent folder; missing parents are created. Fetch with `--path=/backend` on `run`/`secrets`, plus `--recursive` to include subfolders.

See: [secrets-manager folders](https://infisical.com/docs/cli/reference#secrets-manager-folders)

### Reference other secrets

```bash
# .env, imported with --file
DATABASE_URL=postgres://${DB_HOST}:5432/app
```
<!-- {: data-highlight="${DB_HOST}"} -->

`${...}` references resolve at fetch time (`${DB_HOST}` in the same environment, `${dev.DB_HOST}` across environments), as do shell expansions. Pass `--expand=false` to inject values exactly as stored.

See: [Secret referencing](https://infisical.com/docs/documentation/platform/secret-reference)

## Projects and environments

### List and create projects

```bash
infisical secrets-manager projects get
```
<!-- {: data-highlight="projects get"} -->

```bash
# create a project, then link this directory
infisical secrets-manager projects create --name=my-app
```

`projects get <slug-or-id>` also shows the project's environments. Creating makes `dev`, `staging`, and `prod` environments and prints the `infisical init` command that links the directory. The project ID is what `--projectId` takes in CI.

See: [projects get](https://infisical.com/docs/cli/reference#secrets-manager-projects-get), [projects create](https://infisical.com/docs/cli/reference#secrets-manager-projects-create)

### Manage environments

```bash
infisical secrets-manager environments get
```
<!-- {: data-highlight="environments get"} -->

```bash
# add an environment; its slug is what --env takes
infisical secrets-manager environments create qa \
  --name="Quality Assurance"
```

Every secrets command takes `--env=<slug>`, defaulting to `dev`. Deleting an environment waits 14 days before permanent removal; `--force` deletes immediately.

See: [environments](https://infisical.com/docs/cli/reference#secrets-manager-environments)

### Set defaults in .infisical.yaml

```yaml
version: 1
general:
  domain: https://eu.infisical.com
secrets-management:
  project-id: <project-id>
  environment: staging
  secret-path: /backend
  overrides:
    git-branch:
      - branch: main
        environment: prod
```

The committed pointer file holds no secret values. Precedence for environment: `--env` flag, then `INFISICAL_ENVIRONMENT`, then a Git-branch mapping (`overrides.git-branch`, such as `main` → `prod`), then this file, then `dev`.

See: [CLI project configuration](https://infisical.com/docs/cli/project-config)

### Target EU or a self-hosted instance

```bash
infisical login --domain=https://your-instance.example.com
```
<!-- {: data-highlight="--domain=https://your-instance.example.com"} -->

`--domain` also works on any command; `INFISICAL_DOMAIN` or `general.domain` in `.infisical.yaml` set it permanently. Self-host with Docker Compose from the upstream guide.

See: [Self-hosting](https://infisical.com/docs/self-hosting/overview), [Set the Infisical instance](https://infisical.com/docs/cli/project-config#set-the-infisical-instance)

## Flags and variables

### Run flags
<!-- {: .-full-width} -->

```bash
infisical secrets-manager run --env=prod --path=/backend \
  --path=/shared -- node server.js
```

#### Options

| Flag | Description |
| --- | --- |
| `--env, -e` | Environment slug; default `dev` |
| `--path` | Folder to fetch; repeat for several |
| `--projectId` | Project ID; required for machine identities |
| `--expand` | Resolve `${…}` references (default on) |
| --- | --- |
| `--watch` | Restart the command when secrets change |
| `--prefer-local-env` | Keep shell values over injected ones |
| `--command, -c` | Shell command instead of args after `--` |
| `--recursive` | Include subfolders of `--path` |
| `--tags, -t` | Only secrets with these tag slugs |
| `--secret-overriding` | Personal secrets win over shared (default on) |

In CI, add `--projectId=<project-id>` with a machine-identity token; the linked-directory project is not read.

See: [secrets-manager run](https://infisical.com/docs/cli/reference#secrets-manager-run)

### Environment variables

```bash
export INFISICAL_ENVIRONMENT=staging
export INFISICAL_SECRET_PATH=/backend
```
<!-- {: data-highlight="INFISICAL_ENVIRONMENT; INFISICAL_SECRET_PATH"} -->

#### Variables

| Variable | Sets |
| --- | --- |
| `INFISICAL_TOKEN` | Machine-identity access token |
| `INFISICAL_DOMAIN` | Instance URL (EU or self-hosted) |
| `INFISICAL_PROJECT_ID` | Default `--projectId` |
| `INFISICAL_ENVIRONMENT` | Default `--env` |
| `INFISICAL_SECRET_PATH` | Default `--path` |
| `INFISICAL_PROFILE` | Login profile to use |
| `INFISICAL_ORG` | Organization override |

Flags beat variables, which beat `.infisical.yaml` defaults.

See: [CLI reference](https://infisical.com/docs/cli/reference)

## Scan for leaked secrets

### Scan history and changes

```bash
# all branches, full git history
infisical scan --verbose
```
<!-- {: data-highlight="infisical scan"} -->

```bash
# staged changes only
infisical scan git-changes --staged --verbose
```
<!-- {: data-highlight="git-changes"} -->

Runs locally with no login, and exits non-zero when it finds leaks. `--report-path=findings.json` writes a `json`, `csv`, `sarif`, or `junit` report; `.infisical-scan.toml` tunes rules and `--baseline-path` skips known findings.

See: [Scan code locally](https://infisical.com/docs/documentation/platform/secret-scanning/scan-locally), [scan a repo](./infisical-scan)

### Block commits with a hook

```bash
infisical scan install --pre-commit-hook
```
<!-- {: data-highlight="scan install"} -->

The hook runs `infisical scan git-changes --staged` before each commit and blocks it on findings. Turn it off in one repository with `git config hooks.infisical-scan false`.

See: [scan install](https://infisical.com/docs/cli/reference#scan-install)

## SDKs

### Fetch secrets in Node.js

#### Universal Auth login

```ts
import { InfisicalSDK } from "@infisical/sdk";

const client = new InfisicalSDK();

await client.auth().universalAuth.login({
  clientId: process.env.INFISICAL_UNIVERSAL_AUTH_CLIENT_ID!,
  clientSecret: process.env.INFISICAL_UNIVERSAL_AUTH_CLIENT_SECRET!,
});
```
<!-- {: data-highlight="universalAuth.login("} -->

#### Fetch secrets

```ts
const { secrets } = await client.secrets().listSecrets({
  projectId: "<project-id>",
  environment: "dev",
  attachToProcessEnv: true,
});
```
<!-- {: data-highlight="listSecrets("} -->

`attachToProcessEnv: true` also sets `process.env`, as shown here. Tokens are not auto-renewed: call `universalAuth.renew()` before the access-token TTL expires.

See: [List secrets](https://infisical.com/docs/sdks/languages/node/secrets/list-secrets), [Client and authentication](https://infisical.com/docs/sdks/languages/node/client)

### SDKs for other languages

| Package | SDK |
| --- | --- |
| `@infisical/sdk` | Node.js |
| `infisicalsdk` | Python |
| `github.com/infisical/go-sdk` | Go |
| `Infisical.Sdk` | .NET |
| `infisical` | Rust |
| --- | --- |
| `com.infisical:sdk` | Java |
| `infisical-sdk` | Ruby |
| `infisical/php-sdk` | PHP |
| `infisical-cpp-sdk` | C++ |
| `Infisical::SDK` | Perl |

Every SDK logs in as a machine identity and fetches secrets at runtime; with no SDK, call the API instead. Use `run` or the Infisical Agent, which writes secrets to files, when the app needs variables only at startup.

See: [SDKs](https://infisical.com/docs/sdks/overview)

## Dynamic secrets and certificates

### Lease short-lived credentials

```bash
infisical secrets-manager dynamic-secrets lease create \
  postgres-app --env=prod --ttl=1h
```
<!-- {: data-highlight="lease create"} -->

Prints expiring credentials from a dynamic secret — a database user, an SSH certificate — instead of a stored password. Keep the lease ID to renew it or revoke early with `lease delete`; `--output=json` suits scripts.

See: [dynamic-secrets lease create](https://infisical.com/docs/cli/reference#secrets-manager-dynamic-secrets-lease-create)

### Issue a certificate

```bash
infisical cert-manager certificates issue \
  --application=my-app --common-name=app.example.com \
  --output-certificate-file=./cert.pem \
  --output-chain-file=./chain.pem \
  --output-private-key-file=./key.pem --force
```
<!-- {: data-highlight="certificates issue"} -->

Issues from a certificate profile in a PKI application, writing PEM files with `--output-certificate-file` and `--output-chain-file`; `--force` overwrites existing files. With `--csr=./request.pem`, Infisical issues for your key and returns no private key.

See: [certificates issue](https://infisical.com/docs/cli/reference#cert-manager-certificates-issue)
