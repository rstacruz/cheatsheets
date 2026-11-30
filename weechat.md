---
title: Weechat
seo_title: Weechat cheatsheet — keys, buffers, commands
description: >-
  WeeChat IRC client keyboard shortcuts, buffer navigation, window commands, and
  searching within buffers.
subtitle: Terminal IRC client
logo: { src: /assets/logos/weechat.svg, mono: true }
category: Apps
intro: |
  WeeChat is a terminal IRC client.
links:
  - title: WeeChat user guide
    url: https://weechat.org/files/doc/stable/weechat_user.en.html
  - title: Key bindings for buffers
    url: https://weechat.org/files/doc/stable/weechat_user.en.html#key_bindings_buffers
tier: t3
last_verified_with: "WeeChat 4.10.4."
created_at: 2013-08-24
updated: 2026-11-26
---

## Keys

<!-- {: .-three-column} -->

### Buffers

| Shortcut         | Description                      |
| ---              | ---                              |
| `A-S-U`          | Set unread marker on all buffers |
| ---              | ---                              |
| `^p, A-left`     | Switch buffer left               |
| `^n, A-right`    | Switch buffer right              |
| `A-a`            | Next buffer with activity        |
| `A-0...9`        | Switch buffers                   |
| ---              | ---                              |
| `F9` / `F10`     | Scroll buffer title              |
| `F11` / `F12`    | Scroll nick list                 |
| ---              | ---                              |
| `A-w A-Left`     | Switch windows                   |
| `A-w A-b`        | Balance windows                  |

<!-- {: .-shortcuts} -->

(`A-` is alt, `S-` is shift.)

See: [Buffers](https://weechat.org/files/doc/stable/weechat_user.en.html#key_bindings_buffers)

### Window commands

| Shortcut         | Description                      |
| ---              | ---                              |
| `/window splith` | Split horizontal                 |
| `/window splitv` | Split vertical                   |
| `/window zoom`   | Zoom                             |

See: [`/window` command](https://weechat.org/files/doc/stable/weechat_user.en.html#command_weechat_window)

### Search

| Shortcut | Description |
| --- | --- |
| `^s`              | Search      |
| `Enter` `^j` `^m` | Stop search |

<!-- {: .-shortcuts} -->

See: [Search context](https://weechat.org/files/doc/stable/weechat_user.en.html#key_bindings_search_context)
