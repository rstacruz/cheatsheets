---
title: How to install Istio with the demo profile
link_title: Install Istio demo profile
subtitle: Install and verify Istio
logo: { set: icon-park-outline, name: converging-gateway }
category: Containers
layout: snippet
parent: /istio
description: 'Run `istioctl install --set profile=demo -y` to install Istio with gateways, then check `istioctl version` and `kubectl get pods -n istio-system`.'
last_verified_with: "Istio 1.32.1."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Install with istioctl
    url: https://istio.io/latest/docs/setup/install/istioctl/
  - title: Config profiles
    url: https://istio.io/latest/docs/setup/additional-setup/config-profiles/
---

## Install
<!-- {: .-snippets} -->

### Install the demo profile
<!-- {: .-snippet} -->

```bash
istioctl install --set profile=demo -y
```
<!-- {: data-highlight="istioctl install"} -->

**Installs Istio with gateways.** The demo profile includes ingress and egress. Use `profile=minimal` for istiod only. See [Install with istioctl](https://istio.io/latest/docs/setup/install/istioctl/).

### Check the control plane
<!-- {: .-snippet} -->

```bash
kubectl get pods -n istio-system
```
<!-- {: data-highlight="istio-system"} -->

**Confirms istiod is running.** Both demo gateways appear here. Workloads join only after every pod is Ready. See [Getting started](https://istio.io/latest/docs/setup/getting-started/).

### Check the versions
<!-- {: .-snippet} -->

```bash
istioctl version
```
<!-- {: data-highlight="istioctl version"} -->

**Prints client and mesh versions.** Data-plane proxies appear once connected. See [Getting started](https://istio.io/latest/docs/setup/getting-started/).

### Preview a different profile
<!-- {: .-snippet} -->

```bash
istioctl manifest generate --set profile=ambient
```
<!-- {: data-highlight="manifest generate"} -->

**Renders the ambient manifests.** It makes no cluster changes. See [Config profiles](https://istio.io/latest/docs/setup/additional-setup/config-profiles/).

### Remove the mesh
<!-- {: .-snippet} -->

```bash
istioctl uninstall --purge -y
```
<!-- {: data-highlight="istioctl uninstall"} -->

**Removes cluster-wide Istio resources.** A plain uninstall removes one control plane. Delete `istio-system` only when no revision remains. See [Uninstall](https://istio.io/latest/docs/setup/install/istioctl/#uninstall-istio).
