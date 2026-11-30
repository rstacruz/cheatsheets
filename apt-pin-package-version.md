---
title: How to pin an apt package version
link_title: APT pin version
subtitle: Set a package priority
category: Package managers
layout: snippet
parent: /apt
description: "Add `Pin: version 3.3.0-4build1` with `Pin-Priority: 1001` in /etc/apt/preferences.d/htop to choose that version; a priority above 1000 allows downgrades."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04)."
links:
  - title: apt_preferences(5) manual
    url: https://manpages.debian.org/stable/apt/apt_preferences.5.en.html
  - title: apt-cache(8) manual
    url: https://manpages.debian.org/stable/apt/apt-cache.8.en.html
  - title: APT cheatsheet
    url: /apt
---

## Pin a version
<!-- {: .-snippets} -->

### Write a preference
<!-- {: .-snippet} -->

#### /etc/apt/preferences.d/htop

```yaml
Package: htop
Pin: version 3.3.0-4build1
Pin-Priority: 1001
```
<!-- {: data-highlight="Pin-Priority"} -->

**Chooses that version.** A priority above 1000 also allows a downgrade. See [apt_preferences(5)](https://manpages.debian.org/stable/apt/apt_preferences.5.en.html).

### Check the priority
<!-- {: .-snippet} -->

#### Command

```sh
apt-cache policy htop
```
<!-- {: data-highlight="apt-cache policy"} -->

#### Output

```
htop:
  Installed: 3.3.0-4build1
  Candidate: 3.3.0-4build1
  Version table:
 *** 3.3.0-4build1 1001
```

**Shows the winning priority.** The installed version is marked with `***`. See [apt-cache(8)](https://manpages.debian.org/stable/apt/apt-cache.8.en.html).

### Remove the pin
<!-- {: .-snippet} -->

```sh
sudo rm /etc/apt/preferences.d/htop
```
<!-- {: data-highlight="rm /etc/apt/preferences.d/htop"} -->

**Drops the override.** The next apt command uses the default priority again. See [apt_preferences(5)](https://manpages.debian.org/stable/apt/apt_preferences.5.en.html).
