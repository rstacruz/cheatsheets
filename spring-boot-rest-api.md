---
title: How to build a REST API with Spring Boot
link_title: Spring Boot REST API
subtitle: Controllers, bodies, and errors
logo: { src: /assets/logos/spring-boot.svg }
category: Others
layout: snippet
parent: /spring-boot
description: "Add `@RestController` to a controller class so Spring serializes return values to JSON with Jackson."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Spring Boot 4.2.0."
links:
  - title: Spring MVC reference
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
  - title: Spring Boot cheatsheet
    url: /spring-boot
---

## REST API
<!-- {: .-snippets} -->

### Return JSON
<!-- {: .-snippet} -->

```java
@RestController
class UserController {
  @GetMapping("/users/{id}")
  User get(@PathVariable Long id) {
    return service.find(id);
  }
}
```
<!-- {: data-highlight="@RestController"} -->

**Serializes the return value.** Jackson writes the object as JSON. See [Request mappings](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html).

### Accept a JSON body
<!-- {: .-snippet} -->

```java
@PostMapping("/users")
User create(@RequestBody UserDto dto) {
  return service.create(dto);
}
```
<!-- {: data-highlight="@RequestBody"} -->

**Deserializes the request.** Jackson maps the JSON body to the parameter type. See [@RequestBody](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html#mvc-ann-requestbody).

### Validate input
<!-- {: .-snippet} -->

```java
@PostMapping("/users")
User create(@Valid @RequestBody UserDto dto) {
  return service.create(dto);
}
```
<!-- {: data-highlight="@Valid"} -->

**Rejects invalid bodies.** Add `spring-boot-starter-validation` and constraints such as `@NotBlank`. See [Validation](https://docs.spring.io/spring-boot/reference/io/validation.html).

### Handle errors centrally
<!-- {: .-snippet} -->

```java
@RestControllerAdvice
class ApiErrors {
  @ExceptionHandler(NoSuchElementException.class)
  ResponseEntity<?> notFound() {
    return ResponseEntity.notFound().build();
  }
}
```
<!-- {: data-highlight="@RestControllerAdvice"} -->

**Maps exceptions to responses.** Advice applies to every controller in the app. See [@ControllerAdvice](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-advice.html).
