---
title: How to enforce mTLS in Istio
link_title: Enforce Istio mTLS
subtitle: Require encrypted workload traffic
logo: { set: icon-park-outline, name: converging-gateway }
category: Containers
layout: snippet
parent: /istio
description: 'Apply a `PeerAuthentication` with `spec.mtls.mode: STRICT` to require mTLS for every workload in a Kubernetes namespace.'
last_verified_with: "Istio 1.32.1."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: PeerAuthentication reference
    url: https://istio.io/latest/docs/reference/config/security/peer_authentication/
  - title: Verify ambient mTLS
    url: https://istio.io/latest/docs/ambient/usage/verify-mtls-enabled/
---

## mTLS
<!-- {: .-snippets} -->

### Require mTLS in a namespace
<!-- {: .-snippet} -->

```yaml
apiVersion: security.istio.io/v1
kind: PeerAuthentication
metadata:
  name: default
  namespace: default
spec:
  mtls:
    mode: STRICT
```
<!-- {: data-highlight="mode: STRICT"} -->

**Requires mTLS for workloads.** Omitting `selector` applies the policy namespace-wide. See [PeerAuthentication reference](https://istio.io/latest/docs/reference/config/security/peer_authentication/).

### Require mTLS across the mesh
<!-- {: .-snippet} -->

```yaml
apiVersion: security.istio.io/v1
kind: PeerAuthentication
metadata:
  name: default
  namespace: istio-system
spec:
  mtls:
    mode: STRICT
```
<!-- {: data-highlight="namespace: istio-system"} -->

**Applies the policy mesh-wide.** A namespace-level policy overrides this default. See [Mutual TLS migration](https://istio.io/latest/docs/tasks/security/authentication/mtls-migration/).

### List ambient workloads
<!-- {: .-snippet} -->

```bash
istioctl ztunnel-config workloads
```
<!-- {: data-highlight="istioctl ztunnel-config"} -->

**Lists ambient workloads.** ztunnel uses mTLS even in PERMISSIVE; only STRICT rejects plaintext peers. See [Verify ambient mTLS](https://istio.io/latest/docs/ambient/usage/verify-mtls-enabled/).
