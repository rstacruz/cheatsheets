---
title: Istio
seo_title: Istio cheatsheet — policies, mTLS, waypoints, debugging
description: One-page Istio reference for istioctl install, AuthorizationPolicy, mTLS, waypoints and proxy diagnostics.
subtitle: Kubernetes service mesh
logo: { set: icon-park-outline, name: converging-gateway }
category: Containers
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2026-12-07
last_verified_with: "Istio 1.32.1, kubectl 1.37.2."
tier: t2
fragments:
  - "istioctl install"
  - "profile=demo"
  - "istioctl version"
  - "istioctl analyze"
  - "proxy-status"
  - "proxy-config"
  - "spec: {}"
  - "action: ALLOW"
  - "mtls:"
  - "mode: STRICT"
  - "istio-waypoint"
  - "istio-injection"
  - "dataplane-mode"
  - "use-waypoint"
  - "waypoint list"
  - "uninstall"
keywords:
  - Istio cheatsheet
  - istioctl commands
  - AuthorizationPolicy example
  - PeerAuthentication mTLS
  - ambient waypoint
intro: |
  [Istio](https://istio.io/) is a service mesh that secures and observes Kubernetes traffic. This reference covers install, policies, mTLS, waypoints and proxy debugging.
links:
  - title: Istio documentation
    url: https://istio.io/latest/docs/
  - title: istioctl command reference
    url: https://istio.io/latest/docs/reference/commands/istioctl/
  - title: kubectl cheatsheet
    url: ./kubectl
---

## Daily commands

### Install the demo profile

```bash
istioctl install --set profile=demo -y
```
<!-- {: data-highlight="istioctl install"} -->

The demo profile adds ingress and egress gateways to istiod. Use `profile=ambient` for ztunnel and CNI, or `profile=minimal` for istiod alone.

See: [Install with istioctl](https://istio.io/latest/docs/setup/install/istioctl/)

### Verify the install

```bash
istioctl version
kubectl get pods -n istio-system
```
<!-- {: data-highlight="istioctl version"} -->

`istioctl version` prints client, control-plane and data-plane versions. All control-plane pods must be Ready before workloads join the mesh.

See: [Getting started](https://istio.io/latest/docs/setup/getting-started/)

### Check proxy sync

```bash
istioctl proxy-status
istioctl proxy-status web-0.default
```
<!-- {: data-highlight="istioctl proxy-status"} -->

`SYNCED` means the proxy acknowledged its latest config; `STALE` means an update was sent but not acknowledged. A missing proxy is not currently connected to istiod.

See: [Proxy debugging](https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/)

### Analyze the configuration

```bash
istioctl analyze -A
istioctl analyze -n default --failure-threshold Warning
istioctl analyze --use-kube=false ./manifests/
```
<!-- {: data-highlight="istioctl analyze"} -->

Read-only checks report bad selectors, unenrolled namespaces and other mesh mistakes. `-A` covers every namespace; the threshold exits non-zero on warnings. `--use-kube=false` checks local manifests.

See: [istioctl analyze](https://istio.io/latest/docs/ops/diagnostic-tools/istioctl-analyze/)

### Uninstall the mesh

```bash
istioctl uninstall --purge -y
```
<!-- {: data-highlight="istioctl uninstall"} -->

`--purge` removes cluster-wide Istio resources; a plain `istioctl uninstall` removes one control plane. Delete `istio-system` only when no other revision uses it.

See: [Uninstall](https://istio.io/latest/docs/setup/install/istioctl/#uninstall-istio)

## Concepts

### Sidecar or ambient

| Piece      | What runs where                |
| ---------- | ------------------------------ |
| `Sidecar`  | `istio-proxy` inside each pod  |
| `Ambient`  | ztunnel on each node           |
| `Waypoint` | optional Envoy for L7 policy   |

Sidecar mode injects a proxy into every pod. Ambient keeps L4 policy in ztunnel and adds a waypoint only where HTTP rules are needed.

See: [Ambient overview](https://istio.io/latest/docs/ambient/overview/)

### What a waypoint does

![A client pod's ztunnel sends HBONE traffic to a waypoint for HTTP policy, then to the destination ztunnel and workload; a dashed direct path bypasses the waypoint when none is enrolled](/assets/illustrations/istio-ambient-path.svg "Without a waypoint traffic goes direct with L4 only; with one, HTTP rules run at the waypoint.")
<!-- {: .-figure } -->

| Path     | Enforced at             |
| -------- | ----------------------- |
| `L4`     | destination ztunnel     |
| `L7`     | waypoint, when enrolled |
| `Bypass` | direct, no waypoint     |
<!-- {: .-headers} -->

Without a waypoint, traffic goes direct and only L4 policy applies. With one, HTTP methods and paths are enforced at the waypoint.

See: [Waypoints](https://istio.io/latest/docs/ambient/usage/waypoint/)

## Authorization policy

### Deny all traffic

```yaml
apiVersion: security.istio.io/v1
kind: AuthorizationPolicy
metadata:
  name: deny-all
  namespace: default
spec: {}
```
<!-- {: data-highlight="spec: {}"} -->

An empty spec selects every workload in the namespace and denies every request. Put it in the root namespace (`istio-system`) to deny mesh-wide.

See: [AuthorizationPolicy reference](https://istio.io/latest/docs/reference/config/security/authorization-policy/)

### Allow a route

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
            principals: ["cluster.local/ns/default/sa/frontend"]
      to:
        - operation:
            methods: ["GET"]
            paths: ["/productpage", "/static/*"]
```
<!-- {: data-highlight="action: ALLOW"} -->

Multiple `from` and `to` entries are OR; fields inside one entry are AND. Once an ALLOW policy selects a workload, unmatched requests are denied.

See: [Policy examples](https://istio.io/latest/docs/reference/config/security/authorization-policy/)

### Attach L7 rules to a waypoint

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

In ambient mode ztunnel enforces L4 only. HTTP methods and paths need `targetRefs` pointing at a waypoint. An ALLOW policy with L7 rules and no `targetRefs` is enforced as deny-all; a DENY with only L7 fields is skipped.

See: [Ambient L7 policy](https://istio.io/latest/docs/ambient/usage/l7-features/)

### Policy actions

| Action   | Effect                                        |
| -------- | --------------------------------------------- |
| `ALLOW`  | Permit matching requests; deny the rest       |
| `DENY`   | Reject matching requests before ALLOW rules   |
| `AUDIT`  | Mark requests for audit; needs an audit plugin   |
| `CUSTOM` | Delegate the decision to an external provider |

<!-- {: .-headers} -->

`DENY` takes precedence over `ALLOW`. Scope TCP `DENY` rules with `ports`: HTTP fields cannot be evaluated on raw TCP traffic.

See: [AuthorizationPolicy reference](https://istio.io/latest/docs/reference/config/security/authorization-policy/)

## mTLS

### Require mTLS in a namespace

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

A policy with no `selector` applies STRICT to every workload in the namespace. Workload-specific policies take precedence.

See: [PeerAuthentication reference](https://istio.io/latest/docs/reference/config/security/peer_authentication/)

### Require mTLS across the mesh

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

The same policy in the root namespace applies mesh-wide; selectors there are ignored. Workload-specific policies take precedence.

See: [Mutual TLS migration](https://istio.io/latest/docs/tasks/security/authentication/mtls-migration/)

### Ambient mTLS behaviour

| Mode          | Sidecars                 | Ambient workloads                       |
| ------------- | ------------------------ | --------------------------------------- |
| `STRICT`      | mTLS required            | Rejects plaintext from outside the mesh |
| `PERMISSIVE`  | Plaintext accepted       | Mesh traffic uses HBONE mTLS            |
| `DISABLE`     | mTLS off                 | Ignored: ztunnel always tunnels         |

<!-- {: .-headers} -->

HBONE is Istio's mTLS tunnel protocol between ztunnels and waypoints. Traffic is encrypted even in PERMISSIVE; only STRICT refuses plaintext peers. `portLevelMtls` needs a workload selector and uses workload ports.

See: [Verify mTLS in ambient](https://istio.io/latest/docs/ambient/usage/verify-mtls-enabled/)

## Ambient and waypoints

### Enroll a namespace in ambient

```bash
kubectl label namespace default \
  istio.io/dataplane-mode=ambient
istioctl ztunnel-config workloads
```
<!-- {: data-highlight="istio.io/dataplane-mode=ambient"} -->

These steps need the ambient profile (`istioctl install --set profile=ambient -y`). Workloads join through ztunnel without a sidecar or pod restart. `PROTOCOL=HBONE` confirms the workload is tunneled.

See: [Add workloads](https://istio.io/latest/docs/ambient/usage/add-workloads/)

### Deploy a waypoint

#### Create

```bash
istioctl waypoint apply -n default \
  --enroll-namespace
```
<!-- {: data-highlight="istioctl waypoint apply"} -->

#### Manifest

```yaml
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: waypoint
  namespace: default
spec:
  gatewayClassName: istio-waypoint
  listeners:
    - name: mesh
      port: 15008
      protocol: HBONE
```
<!-- {: data-highlight="istio-waypoint"} -->

A waypoint is an optional Envoy proxy that enforces L7 policy. The command creates this Gateway and labels the namespace; its service account is named after the Gateway.

See: [Waypoints](https://istio.io/latest/docs/ambient/usage/waypoint/)

### Route traffic through a waypoint

```bash
kubectl label namespace default \
  istio.io/use-waypoint=waypoint
istioctl waypoint list -A
istioctl waypoint status -A
```
<!-- {: data-highlight="istio.io/use-waypoint"} -->

The label expresses intent. An L4 ALLOW policy requiring the waypoint service account prevents bypass.

See: [Waypoint usage](https://istio.io/latest/docs/ambient/usage/waypoint/)

## Sidecar injection

### Enable injection for a namespace

```bash
kubectl label namespace default \
  istio-injection=enabled
kubectl get namespace default -L istio-injection
```
<!-- {: data-highlight="istio-injection=enabled"} -->

Revision-based installs use `istio.io/rev=<revision>` instead. Namespaces in ambient mode use `istio.io/dataplane-mode` and get no sidecar.

See: [Sidecar injection](https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/)

### Confirm a pod was injected

```bash
kubectl describe pod web-0 | grep istio-proxy
kubectl get pod web-0 \
  -o jsonpath='{.metadata.annotations.sidecar\.istio\.io/status}'
```
<!-- {: data-highlight="istio-proxy"} -->

Native sidecars put `istio-proxy` in `initContainers`; older installs use `containers`. The `sidecar.istio.io/status` annotation marks injected pods. Ambient pods have neither.

See: [Injection annotations](https://istio.io/latest/docs/reference/config/annotations/)

### Diagnose a missed injection

```bash
istioctl experimental check-inject \
  -n default deploy/web
```
<!-- {: data-highlight="check-inject"} -->

`check-inject` explains which webhook or label decides injection for a workload. `istioctl analyze` reports IST0102 for undecided namespaces.

See: [check-inject](https://istio.io/latest/docs/ops/diagnostic-tools/check-inject/)

## Proxy diagnostics

### Dump the Envoy config

```bash
istioctl proxy-config cluster web-0.default
istioctl proxy-config listener web-0.default
istioctl proxy-config route web-0.default
istioctl proxy-config endpoint web-0.default
```
<!-- {: data-highlight="istioctl proxy-config"} -->

Use `pod.namespace` or `deployment/name.namespace` as the target. `proxy-config all` dumps every section at once.

See: [Proxy config command](https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/)

### Filter one config entry

```bash
istioctl proxy-config cluster web-0.default \
  --fqdn reviews.default.svc.cluster.local \
  --port 9080 -o json
```
<!-- {: data-highlight="--fqdn"} -->

Filters narrow a dump to one upstream, port or listener. `-o json` prints full entries for comparison with another proxy.

See: [Inspect Envoy configuration](https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/)

### Change log level at runtime

```bash
istioctl proxy-config log web-0.default \
  --level debug
```
<!-- {: data-highlight="--level debug"} -->

Raises Envoy's log level without restarting the proxy. Reset it with `--level warning` when the trace is captured.

See: [Proxy config log](https://istio.io/latest/docs/reference/commands/istioctl/)

### Read ambient proxy state

```bash
istioctl ztunnel-config policies
istioctl ztunnel-config connections
kubectl logs -n istio-system ds/ztunnel
```
<!-- {: data-highlight="istioctl ztunnel-config"} -->

Ambient workloads have no sidecar to dump; ztunnel's config and logs show which policies and connections are active.

See: [Ambient overview](https://istio.io/latest/docs/ambient/overview/)
