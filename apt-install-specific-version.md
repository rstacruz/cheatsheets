---
title: How to install a specific version with apt
link_title: APT install version
subtitle: Choose a package version
category: Package managers
layout: snippet
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04)."
links:
  - title: apt(8) manual
    url: https://manpages.debian.org/stable/apt/apt.8.en.html
  - title: apt-cache(8) manual
    url: https://manpages.debian.org/stable/apt/apt-cache.8.en.html
  - title: APT cheatsheet
    url: /apt
---

## Install a version
<!-- {: .-snippets} -->

### Install that version
<!-- {: .-snippet} -->

```sh
sudo apt install htop=3.3.0-4build1
```
<!-- {: data-highlight="htop=3.3.0-4build1"} -->

**Selects an exact version.** Append `=` and a version listed by `apt-cache policy`. See [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html).

### Check available versions
<!-- {: .-snippet} -->

```sh
apt-cache policy htop
```
<!-- {: data-highlight="apt-cache policy"} -->

**Shows candidate version.** `Candidate:` is what a plain `apt install` picks. See [apt-cache(8)](https://manpages.debian.org/stable/apt/apt-cache.8.en.html).

### Verify the result
<!-- {: .-snippet} -->

```sh
dpkg-query --showformat='${Version}\n' \
  --show htop
```
<!-- {: data-highlight="dpkg-query"} -->

**Prints the installed version.** The result here is `3.3.0-4build1`. See [dpkg-query(1)](https://manpages.debian.org/stable/dpkg/dpkg-query.1.en.html).
