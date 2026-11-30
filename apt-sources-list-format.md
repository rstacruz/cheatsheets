---
title: How to add an apt source
link_title: APT add source
subtitle: Configure a deb822 repository
category: Package managers
layout: snippet
parent: /apt
description: "Write `URIs: https://example.com/debian` and `Signed-By: /etc/apt/keyrings/example.gpg` in a .sources file, then run `sudo apt update` to fetch indexes."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04)."
links:
  - title: sources.list(5) manual
    url: https://manpages.debian.org/stable/apt/sources.list.5.en.html
  - title: apt(8) manual
    url: https://manpages.debian.org/stable/apt/apt.8.en.html
  - title: APT cheatsheet
    url: /apt
---

## Add a source
<!-- {: .-snippets} -->

### Write a .sources file
<!-- {: .-snippet} -->

#### /etc/apt/sources.list.d/example.sources

```yaml
Types: deb deb-src
URIs: https://example.com/debian
Suites: trixie
Components: main
Signed-By: /etc/apt/keyrings/example.gpg
```
<!-- {: data-highlight="Signed-By"} -->

**Defines one repository.** `Signed-By` limits the signing key apt trusts. See [sources.list(5)](https://manpages.debian.org/stable/apt/sources.list.5.en.html).

### Inspect current sources
<!-- {: .-snippet} -->

#### Command

```sh
grep -rhE '^deb(-src)? |^URIs:' \
  /etc/apt/sources.list \
  /etc/apt/sources.list.d/
```
<!-- {: data-highlight="grep -rhE"} -->

#### Output

```
URIs: http://archive.ubuntu.com/ubuntu/
URIs: http://security.ubuntu.com/ubuntu/
deb http://archive.ubuntu.com/ubuntu jammy main
```

**Lists configured repositories.** The last line comes from a one-line `.list` file. See [sources.list(5)](https://manpages.debian.org/stable/apt/sources.list.5.en.html).

### Refresh package lists
<!-- {: .-snippet} -->

```sh
sudo apt update
```
<!-- {: data-highlight="apt update"} -->

**Fetches the new indexes.** apt reports each repository it contacts. See [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html).
