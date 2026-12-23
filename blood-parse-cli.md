---
title: How to parse CLI arguments in Blood
link_title: Parse CLI arguments
subtitle: Derived argv parsing
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "Derive `cli.Command` on a struct, annotate fields with `@cli.Command`, then call `cli.parse<Greet>(std.os.args())` to parse flags and positionals."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: CLI example
    url: https://github.com/anomalyco/blood/blob/dev/skills/blood/examples/cli/main.blood
  - title: Effects guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/effects.md
---

## Parse argv
<!-- {: .-snippets} -->

### Define the command
<!-- {: .-snippet} -->

```blood
@derive(cli.Command)
pub struct Greet {
    @cli.Command(short: "n", default: "1")
    count: u64,
    @cli.Command(positional: true)
    names: Vec<str>,
}
```
<!-- {: data-highlight="@derive(cli.Command)"} -->

**Derives flags and positionals.** A struct field becomes an option with `@cli.Command`, or a positional argument when marked `positional: true`. See [CLI example](https://github.com/anomalyco/blood/blob/dev/skills/blood/examples/cli/main.blood).

### Parse and print
<!-- {: .-snippet} -->

```blood
@derive(cli.Command)
pub struct Greet {
    @cli.Command(short: "n", default: "1")
    count: u64,
    @cli.Command(positional: true)
    names: Vec<str>,
}

pub fn main() -> u8
    needs { std.sys.Env, std.sys.Stdio } {
    try {
        let g = cli.parse<Greet>(
            std.os.args())?
        for name in g.names {
            for _ in 0..g.count {
                std.sys.Stdio.write_out(
                    "hello, $name\n")?
            }
        }
        0
    } catch {
        std.sys.IoError { .. } => 1,
        u => cli.report(u),
    }
}
```
<!-- {: data-highlight="cli.parse<Greet>"} -->

**Parses argv and handles usage.** `cli.parse` reads the command struct from `std.os.args()`; `cli.report` prints the generated help or error and returns an exit code. See [CLI example](https://github.com/anomalyco/blood/blob/dev/skills/blood/examples/cli/main.blood).
