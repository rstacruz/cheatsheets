---
title: How to inspect an Istio proxy's config
link_title: Inspect Istio proxy config
subtitle: Read Envoy state from pods
logo: { set: icon-park-outline, name: converging-gateway }
category: Containers
layout: snippet
parent: /istio
description: 'Run `istioctl proxy-config cluster <pod>.<ns>` to inspect Envoy clusters, then use `listener`, `route` and `endpoint` views.'
last_verified_with: "Istio 1.32.1."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Proxy debugging
    url: https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/
  - title: Verify ambient mTLS
    url: https://istio.io/latest/docs/ambient/usage/verify-mtls-enabled/
---

## Proxy config
<!-- {: .-snippets} -->

### Dump clusters and listeners
<!-- {: .-snippet} -->

```bash
istioctl proxy-config cluster web-0.default
istioctl proxy-config listener web-0.default
```
<!-- {: data-highlight="cluster; listener"} -->

**Shows clusters and listeners.** The dump reflects what the proxy sees. Use `pod.namespace` or `deployment/name.namespace`. See [Proxy debugging](https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/).

### Check sync status
<!-- {: .-snippet} -->

```bash
istioctl proxy-status
```
<!-- {: data-highlight="istioctl proxy-status"} -->

**Lists proxy sync state.** `STALE` proxies missed an update. A missing proxy is not currently connected to istiod. See [Proxy debugging](https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/).

### Dump routes and endpoints
<!-- {: .-snippet} -->

```bash
istioctl proxy-config route web-0.default
istioctl proxy-config endpoint web-0.default
```
<!-- {: data-highlight="route; endpoint"} -->

**Shows routes and endpoints.** Both come from the same proxy. See [Proxy debugging](https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/).

### Filter one cluster
<!-- {: .-snippet} -->

```bash
istioctl proxy-config cluster web-0.default \
  --fqdn reviews.default.svc.cluster.local \
  --port 9080 -o json
```
<!-- {: data-highlight="--fqdn"} -->

**Narrows one upstream.** Full JSON makes comparison easy. See [Proxy debugging](https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/).

### Check ambient workloads
<!-- {: .-snippet} -->

```bash
istioctl ztunnel-config workloads
```
<!-- {: data-highlight="istioctl ztunnel-config"} -->

**Lists ambient workloads.** The PROTOCOL column shows HBONE or TCP. Ambient pods have no sidecar config to dump. See [Verify ambient mTLS](https://istio.io/latest/docs/ambient/usage/verify-mtls-enabled/).
