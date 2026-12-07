---
title: How to check Istio sidecar injection
link_title: Check Istio injection
subtitle: Verify sidecar injection
logo: { set: icon-park-outline, name: converging-gateway }
category: Containers
layout: snippet
parent: /istio
description: 'Check `kubectl get ns default -L istio-injection`, the pod `istio-proxy` container and `istioctl experimental check-inject` when injection fails.'
last_verified_with: "Istio 1.32.1."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Sidecar injection
    url: https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/
  - title: check-inject
    url: https://istio.io/latest/docs/ops/diagnostic-tools/check-inject/
---

## Injection
<!-- {: .-snippets} -->

### Check the namespace label
<!-- {: .-snippet} -->

```bash
kubectl get namespace default \
  -L istio-injection
```
<!-- {: data-highlight="istio-injection"} -->

**Shows the injection decision.** Enable it with `kubectl label namespace default istio-injection=enabled`. See [Sidecar injection](https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/).

### Confirm the sidecar container
<!-- {: .-snippet} -->

```bash
kubectl describe pod web-0 | grep istio-proxy
```
<!-- {: data-highlight="grep istio-proxy"} -->

**Finds the proxy container.** Native sidecars sit in `initContainers`; older ones in `containers`. Ambient pods have no sidecar. See [Sidecar injection](https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/).

### Diagnose a missed injection
<!-- {: .-snippet} -->

```bash
istioctl experimental check-inject \
  -n default deploy/web
```
<!-- {: data-highlight="check-inject"} -->

**Explains the injection decision.** `istioctl analyze` reports IST0102 for undecided namespaces. See [check-inject](https://istio.io/latest/docs/ops/diagnostic-tools/check-inject/).

### Preview manual injection
<!-- {: .-snippet} -->

```bash
istioctl kube-inject -f deployment.yaml |
  kubectl apply --dry-run=server -f -
```
<!-- {: data-highlight="istioctl kube-inject"} -->

**Renders the injected manifest.** `kube-inject` has no `--dry-run` flag; `kubectl` validates it. See [Sidecar injection](https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/).
