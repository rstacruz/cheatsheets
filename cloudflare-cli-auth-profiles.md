---
title: How to use multiple Cloudflare accounts with the cf CLI
link_title: Use multiple Cloudflare accounts with cf
subtitle: Switch between auth profiles
category: Devops
layout: snippet
parent: /cloudflare-cli
description: 'Run `cf auth create work`, bind it with `cf auth activate work`, and select it for one command with `cf --profile work`.'
logo: { set: icon-park-outline, name: key }
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
created_at: 2026-12-10
updated: 2026-12-10
links:
  - title: Get started
    url: https://developers.cloudflare.com/cf/get-started/
  - title: Environment variables
    url: https://developers.cloudflare.com/cf/environment-variables/
---

## Auth profiles
<!-- {: .-snippets} -->

### Create a profile
<!-- {: .-snippet} -->

```sh
cf auth create work
```
<!-- {: data-highlight="cf auth create"} -->

**Signs in a second account.** Each profile keeps its own credentials. See [Use named profiles](https://developers.cloudflare.com/cf/get-started/#use-named-profiles).

### Bind a directory
<!-- {: .-snippet} -->

```sh
cf auth activate work
```
<!-- {: data-highlight="cf auth activate"} -->

**Applies to subdirectories.** Run `cf auth deactivate` to remove the binding. See [Use named profiles](https://developers.cloudflare.com/cf/get-started/#use-named-profiles).

### Use one profile once
<!-- {: .-snippet} -->

```sh
cf --profile work zones list
```
<!-- {: data-highlight="--profile work"} -->

**Overrides the bound profile.** The flag also works with API commands. See [Credential order](https://developers.cloudflare.com/cf/get-started/#credential-order).

### List profiles
<!-- {: .-snippet} -->

```sh
cf auth list
```
<!-- {: data-highlight="cf auth list"} -->

**Shows saved profiles.** `cf auth whoami` shows the active identity. See [Use named profiles](https://developers.cloudflare.com/cf/get-started/#use-named-profiles).
