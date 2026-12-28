---
title: How to see a Kubernetes pod's previous logs
link_title: Kubernetes previous logs
subtitle: Logs from a crashed container
logo: { src: /assets/logos/kubernetes.svg }
category: Containers
layout: snippet
parent: /kubectl
description: "Run `kubectl logs --previous web-0` to read a crashed container's last logs before the restart cleared the current ones."
last_verified_at: 2026-12-28
last_verified_with: "kubectl 1.38.0, Kubernetes 1.38."
created_at: 2026-11-27
updated: 2026-12-28
links:
  - title: kubectl logs
    url: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/
---

## Reading old logs
<!-- {: .-snippets} -->

### Previous container
<!-- {: .-snippet} -->

```bash
kubectl logs --previous web-0
```
<!-- {: data-highlight="--previous"} -->

**Reads the previous log.** Use it when a container crashes and restarts: the current logs start empty, so the error only survives with `--previous`. See [kubectl logs](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/).

### Choose a container
<!-- {: .-snippet} -->

```bash
kubectl logs --previous -c api web-0
```
<!-- {: data-highlight="-c api"} -->

**Picks one container.** Without `-c`, kubectl uses the `kubectl.kubernetes.io/default-container` annotation if set, otherwise the first container, printing `Defaulted container ...` when it falls back. See [kubectl logs](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/).

### Whole deployment
<!-- {: .-snippet} -->

```bash
kubectl logs --previous -l app=web
```
<!-- {: data-highlight="-l app=web"} -->

**Reads a whole deployment.** It shows previous logs for every matching pod; a pod that never restarted has none, which stops the run, so add `--ignore-errors` to skip it. See [kubectl logs](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/).

### Stream the current log
<!-- {: .-snippet} -->

```bash
kubectl logs -f web-0
```
<!-- {: data-highlight="-f"} -->

**Streams the current container's output.** A restart ends the stream, so run `--previous` afterwards to read what the crashed instance printed. See [kubectl logs](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/).
