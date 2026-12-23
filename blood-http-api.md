---
title: How to expose an HTTP API in Blood
link_title: Define an HTTP API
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

**Generates a router and client.** `@derive(http.Api)` turns service operations into typed routes; `@http.get` declares the method and path. See [HTTP package](https://github.com/anomalyco/blood/blob/dev/pkg/http/README.md).

### Implement the layer
<!-- {: .-snippet} -->

```blood
layer UsersLive: Users {
    fn get(id: i64) -> User {
        User { id, name: "Ada" }
    }
}
```

**Implements the service.** A `layer` supplies each operation; `Users.Client` can then call the same service signature over HTTP. See [HTTP package](https://github.com/anomalyco/blood/blob/dev/pkg/http/README.md).

### Test through loopback
<!-- {: .-snippet} -->

```blood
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

**Calls the API in-process.** `http.Call.Loopback` wires the generated client to the router without opening a socket. See [HTTP package](https://github.com/anomalyco/blood/blob/dev/pkg/http/README.md).
