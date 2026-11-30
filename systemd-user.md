---
title: How to manage systemd user services
link_title: Manage systemd user services
subtitle: Run services per user
logo: { set: icon-park-outline, name: key }
category: Linux
layout: snippet
parent: /systemd
description: "Write a unit in `~/.config/systemd/user/hello.service` with `WantedBy=default.target` to run a service per user."
tier: t3
last_verified_with: "systemd 262."
created_at: 2026-11-28
updated: 2026-11-28
links:
  - title: systemd.unit(5)
    url: https://man7.org/linux/man-pages/man5/systemd.unit.5.html
  - title: loginctl(1)
    url: https://man7.org/linux/man-pages/man1/loginctl.1.html
  - title: systemd cheatsheet
    url: /systemd
---

## Manage user services
<!-- {: .-snippets} -->

### Write a user unit
<!-- {: .-snippet} -->

#### ~/.config/systemd/user/hello.service

```ini
[Unit]
Description=Hello user service

[Service]
Type=simple
ExecStart=/usr/bin/sleep infinity

[Install]
WantedBy=default.target
```
<!-- {: data-highlight="ExecStart"} -->

**Defines a user service,** run by your own user manager. `WantedBy=default.target` lets `enable` start it at login; See [systemd.unit(5)](https://man7.org/linux/man-pages/man5/systemd.unit.5.html).

### Start and enable
<!-- {: .-snippet} -->

```bash
systemctl --user enable --now \
  hello.service
```
<!-- {: data-highlight="enable --now"} -->

**Starts and enables it,** now and at login. See [systemctl(1)](https://man7.org/linux/man-pages/man1/systemctl.1.html).

### Check state
<!-- {: .-snippet} -->

```bash
systemctl --user status hello.service --no-pager
```
<!-- {: data-highlight="status"} -->

**Shows user service state,** with `status`. See [systemctl(1)](https://man7.org/linux/man-pages/man1/systemctl.1.html).

### Read logs
<!-- {: .-snippet} -->

```bash
journalctl --user -u hello.service -n 20
```
<!-- {: data-highlight="journalctl --user"} -->

**Reads journal lines,** the last 20 for that service. See [journalctl(1)](https://man7.org/linux/man-pages/man1/journalctl.1.html).

### Keep running after logout
<!-- {: .-snippet} -->

```bash
loginctl enable-linger alice
```
<!-- {: data-highlight="enable-linger"} -->

**Keeps the user manager alive,** without an active session. See [loginctl(1)](https://man7.org/linux/man-pages/man1/loginctl.1.html).
