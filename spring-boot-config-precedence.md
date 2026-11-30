---
title: How to override Spring Boot configuration
link_title: Spring Boot config order
subtitle: Property sources and overrides
logo: { src: /assets/logos/spring-boot.svg }
category: Others
layout: snippet
parent: /spring-boot
description: "Run `java -jar app.jar --server.port=9000` to override config from the command line, which outranks files and env vars."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Spring Boot 4.2.0."
links:
  - title: Externalized configuration
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
  - title: Spring Boot cheatsheet
    url: /spring-boot
---

## Override config
<!-- {: .-snippets} -->

### Pass a command-line value
<!-- {: .-snippet} -->

```sh
java -jar app.jar --server.port=9000
```
<!-- {: data-highlight="--server.port"} -->

**Wins over files.** Command-line arguments rank above environment variables and config files. See [Property order](https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.order).

### Use an environment variable
<!-- {: .-snippet} -->

```sh
SPRING_DATASOURCE_URL=jdbc:h2:mem:app
```
<!-- {: data-highlight="SPRING_DATASOURCE_URL"} -->

**Maps dots to underscores.** Uppercase names bind to properties such as `spring.datasource.url`. See [Environment variables](https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.typesafe-configuration-properties.relaxed-binding.environment-variables).

### Import another file
<!-- {: .-snippet} -->

```properties
spring.config.import=\
  optional:file:./local.properties
```
<!-- {: data-highlight="spring.config.import"} -->

**Layers external config.** Imported values override the declaring file; `optional:` allows a missing file. See [Importing data](https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.files.importing).

### Trace a resolved value
<!-- {: .-snippet} -->

#### Expose

```properties
management.endpoints.web.exposure.include=env
```
<!-- {: data-highlight="web.exposure.include"} -->

#### Query

```sh
curl -s localhost:8080/actuator/env
```
<!-- {: data-highlight="/actuator/env"} -->

**Shows the source.** Expose `env` to inspect property sources; values are masked by default. See [Endpoints](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html).
