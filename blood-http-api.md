---
title: How to define and test a typed HTTP API in Blood
link_title: Define a typed HTTP API
subtitle: Typed HTTP services
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "Annotate a `service` with `@derive(http.Api)`, implement it in a `layer`, and test through `http.Call.Loopback` without opening a socket."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: HTTP package
    url: https://github.com/anomalyco/blood/blob/dev/pkg/http/README.md
  - title: Packages guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/packages.md
---

## Define a typed HTTP service
<!-- {: .-snippets} -->

### Add the package
<!-- {: .-snippet} -->

```sh
blood pkg add http \
  --caps Clock,Fs,Net,Process,Random,Scheduler
```
<!-- {: data-highlight="blood pkg add http"} -->

**Adds the HTTP package.** First `http` add prints `Grant` lines to paste into `package.blood`; add them, rerun the add, then `blood pkg lock`. See [Packages guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/packages.md).

### Declare the service
<!-- {: .-snippet} -->

```blood
@derive(std.Json)
pub struct User { id: i64, name: str }

@derive(http.Api)
service Users {
    @http.get(path: "/users/{id}")
    fn get(id: i64) -> User
}
```
<!-- {: data-highlight="@derive(http.Api)"} -->

**Generates a router and client.** `@derive(http.Api)` turns service operations into typed routes; `@http.get` declares the method and path. See [HTTP package](https://github.com/anomalyco/blood/blob/dev/pkg/http/README.md).

### Implement and call it
<!-- {: .-snippet} -->

#### users_tests.blood

```blood
@derive(std.Json)
pub struct User { id: i64, name: str }

@derive(http.Api)
service Users {
    @http.get(path: "/users/{id}")
    fn get(id: i64) -> User
}

layer UsersLive: Users {
    fn get(id: i64) -> User {
        User { id, name: "Ada" }
    }
}

test "get a user" {
    provide {
        UsersLive,
        Users.App,
        http.Call.Loopback,
    } {
        let c = Users.Client {
            base: "http://local",
        }
        assert c.get(42)?.name == "Ada"
    }
}
```
<!-- {: data-highlight="http.Call.Loopback"} -->

**Calls the API in-process.** A `layer` implements the service, and `http.Call.Loopback` wires `Users.Client` to the generated router without a socket. See [HTTP package](https://github.com/anomalyco/blood/blob/dev/pkg/http/README.md).
