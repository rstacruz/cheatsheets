---
title: How to add an apt source
link_title: APT add source
subtitle: Configure a deb822 repository
category: Package managers
layout: snippet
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

### Inspect current sources
<!-- {: .-snippet} -->

```sh
grep -rh '^URIs:' /etc/apt/sources.list.d/
```
<!-- {: data-highlight="URIs:"} -->

**Lists deb822 repository URLs.** One-line `.list` files use `deb` instead. See [sources.list(5)](https://manpages.debian.org/stable/apt/sources.list.5.en.html).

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

### Refresh package lists
<!-- {: .-snippet} -->

```sh
sudo apt update
```
<!-- {: data-highlight="apt update"} -->

**Fetches the new indexes.** A successful run ends with `Reading package lists... Done`. See [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html).
