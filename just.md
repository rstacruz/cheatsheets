---
title: Just
subtitle: Command runner for tasks
logo: { src: /assets/logos/just.svg, mono: true }
category: Build tools
keywords:
  - justfile
  - just command runner
  - just recipes
  - just --list
created_at: 2026-12-14
updated: 2026-12-14
tier: t3
last_verified_at: 2026-12-14
last_verified_with: "just 1.59.0."
fragments:
  - "just --list"
  - "just build"
  - "just --choose"
  - "{{target}}"
  - "build target:"
  - "@echo hi"
  - "[private]"
  - "alias b := build"
  - "just --evaluate"
  - "`uname -s`"
  - "mod bar"
  - "import 'x.just'"
  - "just --fmt"
  - "*args"
  - "just --show"
intro: |
  `just` runs project commands from a `justfile`: recipes with parameters, dependencies, variables, and imports.
links:
  - title: Just Programmer's Manual
    url: https://just.systems/man/en/
  - title: Quick start
    url: https://just.systems/man/en/quick-start.html
  - title: GitHub repository
    url: https://github.com/casey/just
---

## Installing

### Install just

```bash
# with Cargo
cargo install just
```

```bash
# with Homebrew
brew install just
```

Pre-built binaries are on the releases page; `just --version` checks the install.

See: [Quick start](https://just.systems/man/en/quick-start.html)

### Start a justfile

```bash
just --init
just --list
```
<!-- {: data-highlight="just --init"} -->

`just --init` writes a starter justfile, found later from any subdirectory.

See: [Quick start](https://just.systems/man/en/quick-start.html)

## Everyday use
<!-- {: .-three-column} -->

### Run the default recipe
<!-- {: .-prime} -->

```just
[default]
default:
    @just --list
```
<!-- {: data-highlight="[default]"} -->

```bash
# no arguments
just
```

Bare `just` runs the `[default]` recipe, or the first recipe when none is marked.

See: [The default recipe](https://just.systems/man/en/the-default-recipe.html)

### Run a recipe

```bash
just build
just test build
```
<!-- {: data-highlight="just build"} -->

Dependencies run first, even when listed after the recipe needing them.

See: [Invoking multiple recipes](https://just.systems/man/en/invoking-multiple-recipes.html)

### List recipes

```bash
just --list
just --summary
```
<!-- {: data-highlight="--list; --summary"} -->

```bash
# pick with fzf
just --choose
```
<!-- {: data-highlight="--choose"} -->

`--list` shows signatures and doc comments; private recipes stay hidden.

See: [Listing available recipes](https://just.systems/man/en/listing-available-recipes.html)

### Inspect a recipe or variable

```bash
just --show build
just --evaluate os
just --variables
```
<!-- {: data-highlight="--show; --evaluate; --variables"} -->

`--show` prints a recipe with dependencies; `--evaluate NAME` prints one value. `--variables` lists names only.

See: [Variables and assignments](https://just.systems/man/en/variables-and-assignments.html)

## Recipes and dependencies

### Depend on a recipe

```just
build:
    @echo building

test: build
    @echo testing
```
<!-- {: data-highlight="test: build"} -->

A dependency after the colon runs before the recipe body, once per invocation.

See: [Quick start](https://just.systems/man/en/quick-start.html)

### Run a recipe after this one

```just
publish: test && tag
    @echo publishing
```
<!-- {: data-highlight="&& tag"} -->

Dependencies before `&&` run first; those after run after the recipe body.

See: [Recipes](https://just.systems/man/en/recipes.html)

### Pass arguments to a dependency

```just
target := "main"

build: (_build target)
    @echo done

_build version:
    @echo "building {{ version }}"
```
<!-- {: data-highlight="(_build target)"} -->

Parentheses pass values to a dependency; a plain name passes nothing.

See: [Recipe parameters](https://just.systems/man/en/recipe-parameters.html)

### Alias a recipe

```just
alias b := build

build:
    @echo building
```
<!-- {: data-highlight="alias b := build"} -->

```bash
# short name
just b
```

`just b` runs `build`; aliases can also point at module recipes (`foo::bar`).

See: [Aliases](https://just.systems/man/en/aliases.html)

## Variables

### Assign a variable

```just
os := `uname -s`
editor := env_var_or_default("EDITOR", "vim")
greeting := "hello " + "world"

show:
    @echo "{{ greeting }}"
```
<!-- {: data-highlight=":="} -->

Backticks run a shell command once; `{{ … }}` interpolates a value into a line.

See: [Variables and assignments](https://just.systems/man/en/variables-and-assignments.html)

### Call a function

```just
name := uppercase("app")
root := justfile_directory()
target := root / "dist"
```
<!-- {: data-highlight="uppercase(; justfile_directory("} -->

Functions return values like any expression; `/` joins paths, so `root / "dist"` needs no slash handling.

See: [Expressions](https://just.systems/man/en/expressions.html)

### Export variables and load `.env`

```just
set dotenv-load

export EDITOR := "vim"

show:
    @echo $EDITOR $GREETING
```
<!-- {: data-highlight="dotenv-load; export EDITOR"} -->

`export` exposes `EDITOR` as `$EDITOR` in recipe lines; `set dotenv-load` loads `.env` values the same way, hence `$GREETING`.

See: [Dotenv settings](https://just.systems/man/en/dotenv-settings.html)

### Override a variable

```bash
just --set os plan9 build
just os=plan9 build
```
<!-- {: data-highlight="--set os plan9; os=plan9"} -->

Overrides win over assignments; put `NAME=VALUE` before the recipe name.

See: [Setting variables from the command line](https://just.systems/man/en/setting-variables-from-the-command-line.html)

## Parameters

### Add a parameter

```just
build target:
    @echo "building {{ target }}"

push target: (build target)
    @echo "pushing {{ target }}"
```
<!-- {: data-highlight="build target:"} -->

```bash
# fill in the names
just build my-project
just push my-project
```

Arguments follow the recipe name; dependencies in parentheses receive their own values.

See: [Recipe parameters](https://just.systems/man/en/recipe-parameters.html)

### Give a parameter a default

```just
test target="server" tests="all":
    @echo "testing {{ target }} with {{ tests }}"
```
<!-- {: data-highlight='tests="all"'} -->

```bash
# try both forms
just test            # tests="all" is used
just test db unit
```

Omitting a trailing argument uses its default; required parameters have none.

See: [Recipe parameters](https://just.systems/man/en/recipe-parameters.html)

### Accept many values

```just
check *files:
    @echo {{ files }}

greet +names:
    @echo {{ names }}
```
<!-- {: data-highlight="*files; +names"} -->

```bash
# pass values after the recipe
just check                 # * allows zero
just greet Ada Lin         # + requires at least one
```

Prefix with `*` for zero or more values, `+` for one or more.

See: [Recipe parameters](https://just.systems/man/en/recipe-parameters.html)

### Turn parameters into flags

```just
[arg("name", long="name", short="n")]
[arg("verbose", long="verbose", value="true")]
greet $name="world" verbose="":
    @echo "hi {{ name }} {{ verbose }}"
```
<!-- {: data-highlight="[arg("} -->

```bash
# spelled as flags
just greet --name Bob --verbose
```

`$name` takes a value passed as `--name`/`-n`; `verbose` needs no `$` because `value="true"` makes `--verbose` a switch.

See: [Attributes](https://just.systems/man/en/attributes.html)

## Conditionals

### Choose a value with if

```just
x := if "hello" =~ 'hel+o' { "match" } else { "mismatch" }
```
<!-- {: data-highlight="if"} -->

```just
# chain more conditions
sound := if os == "Linux" {
  "beep"
} else if os == "macOS" {
  "boop"
} else {
  "bop"
}
```

Compares with `==`, `!=`, or `=~` (regex); only the chosen branch runs.

See: [Conditional expressions](https://just.systems/man/en/conditional-expressions.html)

### Pick a recipe per OS

```just
[linux]
hello:
    @echo hello from Linux

[macos]
hello:
    @echo hello from macOS
```
<!-- {: data-highlight="[linux]; [macos]"} -->

Only the matching recipe on this OS is defined; the others are skipped.

See: [Attributes](https://just.systems/man/en/attributes.html)

## Organising files

### Import another justfile

```just
import 'foo/bar.just'

a: b
    @echo A
```
<!-- {: data-highlight="import 'foo/bar.just'"} -->

Imported recipes join this justfile, so `just b` and `just a` both work.

See: [Imports](https://just.systems/man/en/imports.html)

### Split into modules

```just
mod bar

a:
    @echo A
```
<!-- {: data-highlight="mod bar"} -->

```bash
# run the submodule recipe
just bar b
just bar::b
```

`mod bar` loads `bar.just` as a submodule; its recipes run as `bar b` or `bar::b`.

See: [Modules](https://just.systems/man/en/modules.html)

### Hide and group recipes

```just
[group("ci")]
ci:
    @echo running ci

[private]
helper:
    @echo helper
```
<!-- {: data-highlight="[group(; [private]"} -->

`[private]` hides a helper from listings; a group heading collects related recipes.

See: [Attributes](https://just.systems/man/en/attributes.html)

### Set the shell

```just
set shell := ["bash", "-cu"]
```
<!-- {: data-highlight="set shell"} -->

`set shell` chooses the interpreter for lines and backticks; the default is `sh -cu`.

See: [Shell](https://just.systems/man/en/shell.html)

## Advanced recipes

### Run a recipe in another language

```just
py:
    #!/usr/bin/env python3
    print("hello from python")
```
<!-- {: data-highlight="#!/usr/bin/env python3"} -->

Saved to a temp file and run directly, so `cd` and variables persist across lines, unlike ordinary lines, which each get a fresh shell.

See: [Shebang recipes](https://just.systems/man/en/shebang-recipes.html)

### Confirm before running

```just
[confirm]
deploy:
    @echo deploying
```
<!-- {: data-highlight="[confirm]"} -->

Prompts before running; pass `--yes` to skip the prompt in scripts.

See: [Attributes](https://just.systems/man/en/attributes.html)

## Invoking just

### Common flags
<!-- {: .-full-width} -->

| Flag | Description |
| --- | --- |
| `-l, --list` | List recipes with signatures |
| `--summary` | List recipe names only |
| `--show RECIPE` | Show a recipe and dependencies |
| `--evaluate [NAME]` | Print variables, or one value |
| `--variables` | List variable names only |
| `--choose` | Pick recipes with fzf |
| `--fmt` | Format the justfile in place |
| `--init` | Create a starter justfile |
| --- | --- |
| `-e, --edit` | Edit the justfile in `$VISUAL` or `$EDITOR` |
| `-f, --justfile FILE` | Use FILE instead of `justfile` |
| `-d, --working-directory DIR` | Run from DIR |
| `-n, --dry-run` | Print commands without running |
| `--set NAME VALUE` | Override a variable |
| `-c, --command CMD` | Run an arbitrary command |
| `-q, --quiet` | Suppress all output |

<!-- {: .-headers} -->

See: [Command line options](https://just.systems/man/en/command-line-options.html)

### Format the justfile

```bash
just --fmt
just --fmt --check
```
<!-- {: data-highlight="--fmt; --check"} -->

`--check` exits 1 and prints a diff when formatting would change the file.

See: [Command line options](https://just.systems/man/en/command-line-options.html)

## Also see

- [Makefile cheatsheet](./makefile)
- [mise cheatsheet](./mise)
<!-- {: .-also-see} -->
