---
title: Spring Boot
seo_title: Spring Boot cheatsheet — starters, properties, tests
description: "Spring Boot sets up starters, properties and YAML profiles, web controllers and validation, data repositories, tests, and actuator health checks."
subtitle: Java framework for standalone apps
logo: { src: /assets/logos/spring-boot.svg }
category: Others
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Spring Boot 4.2.0, Java 21, Maven 3.9.9."
tier: t2
fragments:
  - "@SpringBootApp"
  - "starter-webmvc"
  - "spring-boot:run"
  - "application.pro"
  - "on-profile"
  - "datasource.url"
  - "@ConfigurationP"
  - "@RestController"
  - "@GetMapping"
  - "@Valid"
  - "@SpringBootTest"
  - "@WebMvcTest"
  - "starter-test"
  - "starter-actuato"
  - "/actuator/health"
  - "mvn package"
  - "java -jar targe"
  - "build-image"
keywords: [Spring Boot, Java, starters, properties, actuator]
intro: |
  Spring Boot is a Java framework for building standalone, production-ready apps with minimal configuration.
links:
  - title: Spring Boot reference
    url: https://docs.spring.io/spring-boot/reference/
  - title: Getting started guide
    url: https://spring.io/guides/gs/spring-boot/
  - title: Spring Initializr
    url: https://start.spring.io/
  - title: Maven plugin
    url: https://docs.spring.io/spring-boot/maven-plugin/
---

## Get started

### Maven

```xml
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>4.2.0</version>
</parent>
<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
  </dependency>
</dependencies>
```
<!-- {: data-highlight="spring-boot-starter-webmvc"} -->

Spring Boot 4.2 needs Java 17 or newer. Generate the full build with [Spring Initializr](https://start.spring.io/).

See: [Build systems](https://docs.spring.io/spring-boot/reference/using/build-systems.html)

### Gradle

```groovy
plugins {
  id 'java'
  id 'org.springframework.boot' version '4.2.0'
  id 'io.spring.dependency-management' version '1.1.7'
}
dependencies {
  implementation 'org.springframework.boot:spring-boot-starter-webmvc'
}
```
<!-- {: data-highlight="org.springframework.boot"} -->

The Boot plugin builds the executable jar; dependency management keeps starter versions aligned.

See: [Gradle plugin](https://docs.spring.io/spring-boot/gradle-plugin/getting-started.html)

### Main class

```java
@SpringBootApplication
public class App {
  public static void main(String[] args) {
    SpringApplication.run(App.class, args);
  }
}
```
<!-- {: data-highlight="@SpringBootApplication"} -->

Keep the main class in a parent package so component scanning reaches your controllers.

See: [Structuring your code](https://docs.spring.io/spring-boot/reference/using/structuring-your-code.html)

### Run locally

```sh
# Maven
mvn spring-boot:run
```
<!-- {: data-highlight="spring-boot:run"} -->

```sh
# Gradle
./gradlew bootRun
```
<!-- {: data-highlight="bootRun"} -->

See: [Running with Maven](https://docs.spring.io/spring-boot/maven-plugin/run.html)

## Configuration
<!-- {: .-three-column} -->

### Properties file

```properties
server.port=8081
spring.application.name=demo
```
<!-- {: data-highlight="server.port"} -->

Spring reads `application.properties` from the classpath and from `config/`.

See: [Externalized configuration](https://docs.spring.io/spring-boot/reference/features/external-config.html)

### YAML profiles

```yaml
spring:
  application:
    name: demo
---
spring:
  config:
    activate:
      on-profile: dev
server:
  port: 8081
```
<!-- {: data-highlight="on-profile"} -->

Use `---` to split documents; the second block applies only when `dev` is active.

See: [Profile-specific files](https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.files.profile-specific)

### Bind properties

```java
@ConfigurationProperties("app")
public record AppProps(
    String name, int retries) {}
```
<!-- {: data-highlight="@ConfigurationProperties"} -->

Register records with `@EnableConfigurationProperties(AppProps.class)` on the main class.

See: [Type-safe configuration](https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.typesafe-configuration-properties)

### Override values

```sh
SPRING_APPLICATION_NAME=demo-prod \
  java -jar app.jar --server.port=9000
```
<!-- {: data-highlight="SPRING_APPLICATION_NAME"} -->

Command-line arguments win over environment variables, which win over config files.

See: [Property order](https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.order)

## Web
<!-- {: .-three-column} -->

### Handle requests

```java
@RestController
class GreetingController {
  @GetMapping("/hello")
  String hello(
      @RequestParam String name) {
    return "Hello " + name;
  }
}
```
<!-- {: data-highlight="@GetMapping"} -->

`@RestController` returns the value directly as the response body.

See: [Request mappings](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html)

### Read JSON

```java
@PostMapping("/users")
User create(@RequestBody User user) {
  return users.save(user);
}
```
<!-- {: data-highlight="@RequestBody"} -->

Jackson maps the JSON body to the parameter type.

See: [Request bodies](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html#mvc-ann-requestbody)

### Validate input

```java
@PostMapping("/users")
User create(
    @Valid @RequestBody UserDto dto) {
  return service.create(dto);
}
```
<!-- {: data-highlight="@Valid"} -->

Add `spring-boot-starter-validation` and annotate fields, for example `@NotBlank String name`.

See: [Validation](https://docs.spring.io/spring-boot/reference/io/validation.html)

## Data

### Datasource

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/app
spring.datasource.username=app
spring.datasource.password=secret
```
<!-- {: data-highlight="spring.datasource.url"} -->

Starters such as `spring-boot-starter-data-jpa` configure the pool and JDBC template.

See: [SQL databases](https://docs.spring.io/spring-boot/reference/data/sql.html)

### Repository

```java
interface UserRepository
    extends JpaRepository<User, Long> {}
```
<!-- {: data-highlight="JpaRepository"} -->

Add `@Entity` to `User`; Spring Data creates the bean and common queries.

See: [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/)

## Testing

### Full context test

```java
@SpringBootTest
class AppTest {
  @Autowired AppProps props;

  @Test
  void loadsContext() {
    assertThat(props.name()).isNotBlank();
  }
}
```
<!-- {: data-highlight="@SpringBootTest"} -->

`@SpringBootTest` starts the whole application context for integration tests.

See: [Testing Spring Boot applications](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html)

### Web slice test

```java
@WebMvcTest(GreetingController.class)
class GreetingControllerTest {
  @Autowired MockMvc mvc;

  @Test
  void saysHello() throws Exception {
    mvc.perform(get("/hello").param("name", "Ana"))
      .andExpect(status().isOk());
  }
}
```
<!-- {: data-highlight="@WebMvcTest"} -->

Slice tests load controllers and MVC infrastructure. Add `spring-boot-webmvc-test` for `@WebMvcTest`.

See: [Test modules](https://docs.spring.io/spring-boot/reference/testing/test-modules.html)

### Test dependency

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-test</artifactId>
  <scope>test</scope>
</dependency>
```
<!-- {: data-highlight="spring-boot-starter-test"} -->

The starter includes JUnit, AssertJ, Mockito, and MockMvc; slices live in feature-specific `-test` modules.

See: [Test scope dependencies](https://docs.spring.io/spring-boot/reference/testing/test-scope-dependencies.html)

## Operations
<!-- {: .-three-column} -->

### Health endpoint

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info
```
<!-- {: data-highlight="include: health,info"} -->

With `spring-boot-starter-actuator`, health is available at `/actuator/health`.

See: [Actuator endpoints](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html)

### Package and run

```sh
mvn package
java -jar target/app.jar
```
<!-- {: data-highlight="mvn package; java -jar"} -->

The repackaged jar contains the embedded server and all dependencies.

See: [Packaging executable archives](https://docs.spring.io/spring-boot/maven-plugin/packaging.html)

### Container image

```sh
mvn spring-boot:build-image
```
<!-- {: data-highlight="spring-boot:build-image"} -->

Buildpacks produce an OCI image without a Dockerfile; a running Docker daemon is required.

See: [Build OCI images](https://docs.spring.io/spring-boot/maven-plugin/build-image.html)

## Also see

- [Spring Boot profiles cheatsheet](./spring-boot-profiles)
- [Spring Boot config order cheatsheet](./spring-boot-config-precedence)
- [Spring Boot Actuator cheatsheet](./spring-boot-actuator)
- [Spring Boot REST API cheatsheet](./spring-boot-rest-api)
- [Spring Boot testing cheatsheet](./spring-boot-testing)
- [Spring Boot Docker cheatsheet](./spring-boot-docker)
