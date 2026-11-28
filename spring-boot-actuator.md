---
title: How to use Spring Boot Actuator
link_title: Spring Boot Actuator
subtitle: Health, metrics, and config
logo: { src: /assets/logos/spring-boot.svg }
category: Others
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Spring Boot 4.2.0."
links:
  - title: Actuator endpoints
    url: https://docs.spring.io/spring-boot/reference/actuator/endpoints.html
---

## Actuator
<!-- {: .-snippets} -->

### Check health
<!-- {: .-snippet} -->

```sh
curl -s localhost:8080/actuator/health
```
<!-- {: data-highlight="/actuator/health"} -->

**Reads app status.** Health is the only endpoint exposed over HTTP by default. See [Endpoints](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html).

### Expose more endpoints
<!-- {: .-snippet} -->

```properties
management.endpoints.web.exposure.include=\
  health,info,metrics
```
<!-- {: data-highlight="web.exposure.include"} -->

**Choices HTTP endpoints.** Use `*` for all endpoints, but secure them before exposing them. See [Exposing endpoints](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.exposing).

### Inspect bound config
<!-- {: .-snippet} -->

```sh
curl -s localhost:8080/actuator/configprops
```
<!-- {: data-highlight="/actuator/configprops"} -->

**Lists property beans.** Values stay masked unless `show-values` allows them for authorized users. See [Sanitization](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.sanitization).

### Add custom info
<!-- {: .-snippet} -->

```properties
info.app.name=demo
info.app.version=1.0.0
```
<!-- {: data-highlight="info.app.name"} -->

**Populates the info endpoint.** Add the `info` endpoint to exposure to see these values. See [Endpoints](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html).
