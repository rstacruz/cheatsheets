---
title: How to test a Spring Boot app
link_title: Spring Boot testing
subtitle: Slices, mocks, containers
logo: { src: /assets/logos/spring-boot.svg }
category: Others
layout: snippet
parent: /spring-boot
description: "Add `@SpringBootTest` to load the full application context in a test; set `properties` to override config."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Spring Boot 4.2.0."
links:
  - title: Testing reference
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
  - title: Spring Boot cheatsheet
    url: /spring-boot
---

## Testing
<!-- {: .-snippets} -->

### Start the full context
<!-- {: .-snippet} -->

```java
@SpringBootTest
class AppTest {
  @Autowired UserService service;
}
```
<!-- {: data-highlight="@SpringBootTest"} -->

**Loads the application.** Use `properties` on the annotation to override config for the test. See [Testing Spring Boot applications](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html).

### Test one controller
<!-- {: .-snippet} -->

```java
@WebMvcTest(UserController.class)
class UserControllerTest {
  @Autowired MockMvc mvc;

  @MockitoBean UserService service;
}
```
<!-- {: data-highlight="@WebMvcTest; @MockitoBean"} -->

**Loads MVC only.** Add `spring-boot-webmvc-test` for the slice; `@MockitoBean` supplies stand-ins. See [Test modules](https://docs.spring.io/spring-boot/reference/testing/test-modules.html).

### Assert a response
<!-- {: .-snippet} -->

```java
mvc.perform(get("/users/1"))
  .andExpect(status().isOk());
```
<!-- {: data-highlight="mvc.perform("} -->

**Checks the status.** MockMvc runs requests against the slice without a server. See [Testing Spring Boot applications](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html).

### Start a Testcontainer
<!-- {: .-snippet} -->

#### Dependencies

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>
    spring-boot-testcontainers
  </artifactId>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>org.testcontainers</groupId>
  <artifactId>
    testcontainers-postgresql
  </artifactId>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>org.testcontainers</groupId>
  <artifactId>
    testcontainers-junit-jupiter
  </artifactId>
  <scope>test</scope>
</dependency>
```
<!-- {: data-highlight="spring-boot-testcontainers"} -->

#### Test

```java
@Testcontainers
@SpringBootTest
class IntegrationTests {
  @Container
  @ServiceConnection
  static PostgreSQLContainer<?> postgres =
      new PostgreSQLContainer<>("postgres:17");
}
```
<!-- {: data-highlight="@Testcontainers; @ServiceConnection"} -->

**Wires container settings.** JUnit starts the container and Boot configures the datasource from it. See [Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html).
