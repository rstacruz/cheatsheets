---
title: How to mock files and clocks in a Blood test
link_title: Mock services in tests
subtitle: Provide test layers
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "Wrap a test in `provide { std.sys.MemFs }` to swap the file system for memory, or provide `std.sys.Clock.Fixed` to pin time to zero."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: Testing guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md
  - title: Effects guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/effects.md
---

## Mock host services
<!-- {: .-snippets} -->

### Use an in-memory file system
<!-- {: .-snippet} -->

#### config_tests.blood

```blood
fn config() -> str needs { std.sys.Fs } {
    std.sys.Fs.read_text(
        "config.txt") ?? "default"
}

test "reads config" {
    provide { std.sys.MemFs } {
        std.sys.write_text("config.txt", "dark")?
        assert config() == "dark"
    }
}
```
<!-- {: data-highlight="provide { std.sys.MemFs }"} -->

**Replaces the file system.** `needs` declares the `std.sys.Fs` service; `provide` swaps in a fresh `std.sys.MemFs` layer per block (`?` propagates, `??` defaults). See [Testing guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md).

### Pin the clock
<!-- {: .-snippet} -->

#### clock_tests.blood

```blood
test "fixed clock starts at zero" {
    provide { std.sys.Clock.Fixed } {
        assert std.sys.Clock.now() == 0
    }
}
```
<!-- {: data-highlight="std.sys.Clock.Fixed"} -->

**Pins time to zero.** `Clock.Fixed` answers `std.sys.Clock.now()` without host calls, so time-dependent tests run deterministically. See [Testing guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md).
