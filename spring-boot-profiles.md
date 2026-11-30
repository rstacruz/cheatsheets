---
title: How to activate Spring Boot profiles
link_title: Spring Boot profiles
subtitle: Environment-specific configuration
logo: { src: /assets/logos/spring-boot.svg }
category: Others
layout: snippet
parent: /spring-boot
description: "Set `spring.profiles.active=dev,local` to activate profiles; the last profile wins when values overlap."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Spring Boot 4.2.0."
links:
  - title: Profiles reference
    url: https://docs.spring.io/spring-boot/reference/features/profiles.html
  - title: Spring Boot cheatsheet
    url: /spring-boot
---

## Profiles
<!-- {: .-snippets} -->

### Activate a profile
<!-- {: .-snippet} -->

```properties
spring.profiles.active=dev,local
```
<!-- {: data-highlight="spring.profiles.active"} -->

**Sets the active profiles.** The last profile wins for overlapping values. See [Profiles](https://docs.spring.io/spring-boot/reference/features/profiles.html).

### Activate from the shell
<!-- {: .-snippet} -->

```sh
java -jar app.jar --spring.profiles.active=prod
```
<!-- {: data-highlight="--spring.profiles.active"} -->

**Overrides the config file.** Command-line arguments take precedence over file values. See [Profiles](https://docs.spring.io/spring-boot/reference/features/profiles.html).

### Load profile-specific config
<!-- {: .-snippet} -->

```yaml
spring:
  config:
    activate:
      on-profile: dev
server:
  port: 8081
```
<!-- {: data-highlight="on-profile"} -->

**Scopes a YAML document.** The block applies only when `dev` is active. See [Profile-specific files](https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.files.profile-specific).

### Group profiles
<!-- {: .-snippet} -->

```properties
spring.profiles.group.production=proddb,prodmq
```
<!-- {: data-highlight="spring.profiles.group"} -->

**Activates several at once.** Selecting `production` enables both members. See [Profile groups](https://docs.spring.io/spring-boot/reference/features/profiles.html#features.profiles.groups).
