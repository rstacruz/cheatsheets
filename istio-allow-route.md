---
title: How to allow a route with Istio AuthorizationPolicy
link_title: Allow an Istio route
subtitle: Permit selected HTTP requests
logo: { set: icon-park-outline, name: converging-gateway }
category: Containers
layout: snippet
parent: /istio
description: 'Apply an `AuthorizationPolicy` with `action: ALLOW`, `methods: ["GET"]` and `paths: ["/public/*"]` to permit a route in Istio.'
last_verified_with: "Istio 1.32.1."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: AuthorizationPolicy reference
    url: https://istio.io/latest/docs/reference/config/security/authorization-policy/
  - title: Ambient L7 features
    url: https://istio.io/latest/docs/ambient/usage/l7-features/
---

## Allow traffic
<!-- {: .-snippets} -->

### Allow a GET path
<!-- {: .-snippet} -->

```yaml
apiVersion: security.istio.io/v1
kind: AuthorizationPolicy
metadata:
  name: allow-frontend
  namespace: default
spec:
  selector:
    matchLabels:
      app: productpage
  action: ALLOW
  rules:
    - from:
        - source:
            serviceAccounts:
              - "default/sa/frontend"
      to:
        - operation:
            methods: ["GET"]
            paths: ["/public/*"]
```
<!-- {: data-highlight="action: ALLOW"} -->

**Permits named callers.** Unmatched requests on the selected workload are denied. Multiple `from` and `to` entries are OR. See [AuthorizationPolicy reference](https://istio.io/latest/docs/reference/config/security/authorization-policy/).

### Apply the policy
<!-- {: .-snippet} -->

```bash
kubectl apply -f allow-frontend.yaml
```
<!-- {: data-highlight="kubectl apply"} -->

**Creates the policy.** It lands in the namespace named in its metadata. See [AuthorizationPolicy examples](https://istio.io/latest/docs/reference/config/security/authorization-policy/).

### Attach L7 rules to a waypoint
<!-- {: .-snippet} -->

```yaml
apiVersion: security.istio.io/v1
kind: AuthorizationPolicy
metadata:
  name: view-only
  namespace: default
spec:
  targetRefs:
    - kind: Gateway
      group: gateway.networking.k8s.io
      name: waypoint
  action: ALLOW
  rules:
    - to:
        - operation:
            methods: ["GET"]
```
<!-- {: data-highlight="targetRefs"} -->

**Targets the waypoint.** ztunnel enforces L4 only: ALLOW with L7 fields fails closed, but DENY with only L7 fields is skipped. See [Ambient L7 features](https://istio.io/latest/docs/ambient/usage/l7-features/).

### Deny everything
<!-- {: .-snippet} -->

```yaml
apiVersion: security.istio.io/v1
kind: AuthorizationPolicy
metadata:
  name: deny-all
  namespace: default
spec: {}
```
<!-- {: data-highlight="spec: {}"} -->

**Denies every request.** An empty rule (`rules: [{}]`) does the opposite. See [Policy behaviour](https://istio.io/latest/docs/reference/config/security/authorization-policy/).
