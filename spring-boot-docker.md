---
title: How to containerize a Spring Boot app
link_title: Spring Boot Docker
subtitle: Images, Dockerfiles, and Compose
logo: { src: /assets/logos/spring-boot.svg }
category: Others
layout: snippet
parent: /spring-boot
description: "Run `mvn spring-boot:build-image` to build a container image with Buildpacks and no Dockerfile; Docker must be running."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Spring Boot 4.2.0."
links:
  - title: Container images
    url: https://docs.spring.io/spring-boot/reference/packaging/container-images/index.html
---

## Containers
<!-- {: .-snippets} -->

### Build an image
<!-- {: .-snippet} -->

```sh
mvn spring-boot:build-image
```
<!-- {: data-highlight="spring-boot:build-image"} -->

**Builds without a Dockerfile.** Cloud Native Buildpacks create the image; Docker must be running. See [Build OCI images](https://docs.spring.io/spring-boot/maven-plugin/build-image.html).

### Run the image
<!-- {: .-snippet} -->

```sh
docker run -p 8080:8080 demo:0.0.1
```
<!-- {: data-highlight="docker run"} -->

**Publishes the app port.** The image name defaults to the artifact ID and version. See [Container images](https://docs.spring.io/spring-boot/reference/packaging/container-images/index.html).

### Write a Dockerfile
<!-- {: .-snippet} -->

```dockerfile
FROM eclipse-temurin:21-jre
COPY target/app.jar app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]
```
<!-- {: data-highlight="eclipse-temurin:21-jre"} -->

**Copies the executable jar.** Use a layered jar for faster rebuilds. See [Dockerfiles](https://docs.spring.io/spring-boot/reference/packaging/container-images/dockerfiles.html).

### Add Compose support
<!-- {: .-snippet} -->

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>
    spring-boot-docker-compose
  </artifactId>
  <optional>true</optional>
</dependency>
```
<!-- {: data-highlight="spring-boot-docker-compose"} -->

**Starts services automatically.** Mark it optional so it stays a development-time dependency. See [Development-time services](https://docs.spring.io/spring-boot/reference/features/dev-services.html).
