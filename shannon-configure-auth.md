---
title: How to configure an authenticated Shannon scan
link_title: Configure Shannon auth
subtitle: Configure form login and TOTP
description: 'Add an `authentication` block with `login_type`, `credentials` and `login_flow` to test behind a login; add `totp_secret` for 2FA.'
layout: snippet
category: Security
parent: /shannon
last_verified_with: "Shannon CLI 3.7.0."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Configuration
    url: https://keygraph.io/docs/how-to/configuration/
  - title: Check your login
    url: https://keygraph.io/docs/how-to/check-login/
---

## Configuring authentication
<!-- {: .-snippets} -->

### Add credentials
<!-- {: .-snippet} -->

```yaml
authentication:
  login_type: form
  login_url: "https://example.com/login"
  credentials:
    username: "test@example.com"
    password: "yourpassword"
    totp_secret: "LB2E2RX7XFHSTGCK"
```
<!-- {: data-highlight="credentials:"} -->

**Supports 2FA and email login.** Nest `email_login` under `credentials` for magic-link flows; one account per config. See [Configuration](https://keygraph.io/docs/how-to/configuration/).

### Write each login step
<!-- {: .-snippet} -->

```yaml
authentication:
  login_flow:
    - "Type $username in the email field"
    - "Click Sign In"
    - "Type $password in the password field"
    - "Click Sign In"
    - "If prompted, type $totp in the code field"
```
<!-- {: data-highlight="login_flow:"} -->

**Uses exact labels.** Placeholders `$username`, `$password`, and `$totp` are replaced from credentials at runtime. See [Configuration](https://keygraph.io/docs/how-to/configuration/).

