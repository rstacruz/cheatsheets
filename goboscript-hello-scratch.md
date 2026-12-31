---
title: How to make a Scratch project with Goboscript
link_title: Make a Scratch project
subtitle: Compile text to Scratch
logo: { src: /assets/logos/goboscript.svg }
category: C-like
layout: snippet
parent: /goboscript
description: "Run `goboscript new hello` to scaffold a project, edit `main.gs`, then run `goboscript build` to write `hello.sb3`."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_with: "goboscript 3.3.0 (6b93056)."
links:
  - title: Getting started
    url: https://aspiz.uk/goboscript/docs/getting-started/
  - title: GitHub repository
    url: https://github.com/aspizu/goboscript
---

## Create and build
<!-- {: .-snippets} -->

### Scaffold a project
<!-- {: .-snippet} -->

```sh
goboscript new hello
cd hello
```
<!-- {: data-highlight="goboscript new"} -->

**Creates a new project folder.** It writes `main.gs`, `stage.gs`, `assets/blank.svg`, and `goboscript.toml`. See [Getting started](https://aspiz.uk/goboscript/docs/getting-started/).

### Edit the sprite
<!-- {: .-snippet} -->

```goboscript
costumes "assets/blank.svg";

onflag {
    say "Hello, Scratch!";
}
```
<!-- {: data-highlight="onflag"} -->

**Adds a green-flag script.** Put it in `main.gs`; each top-level `.gs` file other than `stage.gs` is a sprite. See [Sprites](https://aspiz.uk/goboscript/docs/language/sprites.html).

### Build the project
<!-- {: .-snippet} -->

```sh
goboscript build
# writes hello.sb3
```
<!-- {: data-highlight="goboscript build"} -->

**Compiles the project.** Open the `.sb3` in Scratch or TurboWarp; `goboscript b` is the short form. See [Getting started](https://aspiz.uk/goboscript/docs/getting-started/).
