---
title: How pnpm commands compare to npm
link_title: pnpm vs npm commands
subtitle: Command equivalents
description: 'Use `pnpm install` for `npm install`, `pnpm add -D` for `npm i -D`, and `pnpm dlx` for `npx`; pnpm links packages from a shared store.'
layout: snippet
parent: /pnpm
category: Package managers
logo: { src: /assets/logos/pnpm.svg }
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "pnpm 12.23.0, npm 12.2.3."
links:
  - title: pnpm CLI
    url: https://pnpm.io/pnpm-cli
  - title: pnpm cheatsheet
    url: /pnpm
---

## Command equivalents
<!-- {: .-snippets} -->

### Install and add
<!-- {: .-snippet} -->

#### npm

```bash
npm install
npm i -D vitest
```

#### pnpm

```bash
pnpm install
pnpm add -D vitest
```
<!-- {: data-highlight="pnpm install; pnpm add -D"} -->

**Uses the same manifest.** pnpm writes `package.json` but keeps packages in a shared store. See [pnpm add](https://pnpm.io/cli/add).

### Run scripts and binaries
<!-- {: .-snippet} -->

#### npm

```bash
npm run build
npx cowsay hi
```

#### pnpm

```bash
pnpm run build
pnpm dlx cowsay hi
```
<!-- {: data-highlight="pnpm run; pnpm dlx"} -->

**Matches npm's script model.** `pnpm dlx` replaces `npx` for one-off binaries. See [pnx](https://pnpm.io/cli/pnx).

### Work with workspaces
<!-- {: .-snippet} -->

#### npm

```bash
npm i -w app lodash
npm run build --workspaces
```

#### pnpm

```bash
pnpm --filter app add lodash
pnpm -r run build
```
<!-- {: data-highlight="--filter app"} -->

**Maps workspace flags.** `-w` becomes `--filter`; `--workspaces` becomes `-r`. pnpm reads `pnpm-workspace.yaml`, or creates it from `workspaces` in `package.json`. See [Workspace](https://pnpm.io/workspaces).
