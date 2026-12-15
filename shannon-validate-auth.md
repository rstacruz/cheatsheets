---
title: How to check a Shannon login before a scan
link_title: Check a Shannon login
subtitle: Validate the login flow
description: 'Run `npx @keygraph/shannon@latest start -u URL -r /path/to/repo -c config.yaml --validate-auth` to test the login and stop.'
layout: snippet
category: Security
parent: /shannon
last_verified_with: "Shannon CLI 3.7.0."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Check your login
    url: https://keygraph.io/docs/how-to/check-login/
  - title: Configuration
    url: https://keygraph.io/docs/how-to/configuration/
---

## Checking a login
<!-- {: .-snippets} -->

### Validate the login
<!-- {: .-snippet} -->

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo -c config.yaml \
  --validate-auth
```
<!-- {: data-highlight="--validate-auth"} -->

**Runs a real login.** Requires the `authentication` block below; add the `$totp` step for 2FA accounts. See [Check your login](https://keygraph.io/docs/how-to/check-login/).

### Describe the login flow
<!-- {: .-snippet} -->

```yaml
authentication:
  login_flow:
    - "Type $username in the email field"
    - "Click Sign In"
    - "Type $password in the password field"
    - "If prompted, type $totp in the code field"
```
<!-- {: data-highlight="login_flow:"} -->

**Names fields exactly.** Reference labels and button text as they appear; placeholders fill from credentials. See [Configuration](https://keygraph.io/docs/how-to/configuration/).

### Confirm success
<!-- {: .-snippet} -->

```yaml
authentication:
  success_condition:
    type: url_contains
    value: "/dashboard"
```
<!-- {: data-highlight="success_condition:"} -->

**Checks the landing page.** Shannon treats the matching URL as proof that the login worked. See [Configuration](https://keygraph.io/docs/how-to/configuration/).
