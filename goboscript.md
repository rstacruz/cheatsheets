---
title: Goboscript
subtitle: Text language for Scratch
logo: { src: /assets/logos/goboscript.svg }
category: C-like
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "goboscript 3.3.0 (6b93056)."
tier: t2
fragments:
  - "goboscript new"
  - "goboscript build"
  - "onflag {"
  - "onkey \"space\""
  - "onclone {"
  - "switch_costume"
  - "say \"Ready!\""
  - "var score = 0;"
  - "repeat 10 {"
  - "if ready {"
  - "proc greet"
  - "func plus(a, b)"
  - "$name"
  - "struct Point"
  - "list items"
  - "say items[2];"
  - "broadcast \"go\";"
  - "stop_this_script"
  - "%include std/"
keywords:
  - goboscript
  - Scratch compiler
  - Scratch text language
  - Scratch blocks
  - goboscript syntax
  - .sb3
intro: |
  [Goboscript](https://github.com/aspizu/goboscript) is a text-based language that compiles to Scratch 3.0 projects (`.sb3`). This reference covers the CLI, syntax, blocks, and common patterns.
links:
  - title: Goboscript documentation
    url: https://aspiz.uk/goboscript/docs/
  - title: GitHub repository
    url: https://github.com/aspizu/goboscript
  - title: Standard library
    url: https://github.com/goboscript/std
---

## Quick start

### Install

```sh
cargo install --git https://github.com/aspizu/goboscript --locked
```

Requires Git and Rust. Build from source for the current version.

See: [Install](https://aspiz.uk/goboscript/docs/install.html)

### Create a project

```sh
goboscript new hello
cd hello
```
<!-- {: data-highlight="goboscript new"} -->

Scaffolds `main.gs`, `stage.gs`, `assets/blank.svg`, and `goboscript.toml`. Add `--no-git` to skip initializing a repository.

See: [Getting started](https://aspiz.uk/goboscript/docs/getting-started/)

### Build a project

```sh
goboscript build
# writes hello.sb3
```
<!-- {: data-highlight="goboscript build"} -->

Compiles the project into one `.sb3` file named after its folder. `goboscript b` is the short form; `-o` sets the path.

See: [Getting started](https://aspiz.uk/goboscript/docs/getting-started/)

## Core syntax
<!-- {: .-three-column} -->

### Green flag

```goboscript
onflag {
    say "Ready!";
}
```
<!-- {: data-highlight="onflag"} -->

`onflag` runs on green flag. Other event blocks (hats): `onkey`, `onclick`, `onclone`, `onbackdrop`, `onloudness > 100`, `ontimer > 100`, and `on "name"`.

See: [Hat blocks](https://aspiz.uk/goboscript/docs/language/hat-blocks.html)

### Variables and locals

```goboscript
var score = 0;

proc add_score amount {
    local bonus = 10;
    score += $amount + bonus;
}
```
<!-- {: data-highlight="var; local"} -->

`var` declares a variable; assign it in `stage.gs` to share it across sprites. `local` stays inside its procedure.

See: [Variables](https://aspiz.uk/goboscript/docs/language/variables.html)

### Control flow

```goboscript
onflag {
    repeat 10 {
        if key_pressed("space") {
            stop_this_script;
        }
    }
}
```
<!-- {: data-highlight="repeat; if"} -->

Use `repeat` for a fixed count; `until` stops on a condition and `forever` loops indefinitely. `if`/`elif`/`else` branch; `stop_this_script` ends only this script.

See: [Control flow](https://aspiz.uk/goboscript/docs/language/control-flow.html)

### Procedures

```goboscript
proc greet name {
    say "Hello, " & $name;
}

onflag {
    greet "Scratch";
}
```
<!-- {: data-highlight="proc"} -->

Custom blocks take arguments without parentheses and read them with `$name`. Procedures run without screen refresh (one frame) unless prefixed with `nowarp`.

See: [Custom blocks](https://aspiz.uk/goboscript/docs/language/custom-blocks.html)

### Functions

```goboscript
func plus(a, b) {
    return $a + $b;
}

proc show_sum {
    say plus(5, 3);
}

onflag {
    show_sum;
}
```
<!-- {: data-highlight="func; return"} -->

`func` returns a value and must end with `return`. Call it from a `proc` without `nowarp` or another function; functions run without screen refresh.

See: [Functions](https://aspiz.uk/goboscript/docs/language/functions.html)

## Data and macros
<!-- {: .-three-column} -->

### Lists

```goboscript
list items = ["a", "b"];

onflag {
    add "c" to items;
    say items[2];
}
```
<!-- {: data-highlight="list; add"} -->

Lists are 1-based: `items[2]` is the second item. `delete items[1]`, `insert "x" at items[1]`, `length items`, and `items["random"]` work directly.

See: [Lists](https://aspiz.uk/goboscript/docs/language/lists.html)

### Structs and enums

```goboscript
struct Point {
    x,
    y
}

enum Mode { Idle, Run }

onflag {
    Point p = Point { x: 1, y: 2 };
    mode = Mode.Run;
    say p.x;
    say mode;
}
```
<!-- {: data-highlight="struct; enum"} -->

Structs group named fields; enums assign values from 0. Read fields with `p.x` and variants with `Mode.Run`.

See: [Structs](https://aspiz.uk/goboscript/docs/language/structs.html), [Enums](https://aspiz.uk/goboscript/docs/language/enums.html)

### Operators

```goboscript
onflag {
    half = 7 // 2;
    name = "Ada" & " Lovelace";
    ok = half > 2 and not (half == 0);
    say length name;
    say random(1, 6);
    say contains(name, "Ada");
}
```
<!-- {: data-highlight="//; &; and; not"} -->

`//` is floor division and `&` joins strings. `and`, `or`, `not`, `length`, `random`, and `contains` map to Scratch operators.

See: [Operators](https://aspiz.uk/goboscript/docs/language/operators.html)

### Macros and includes

```goboscript
%include std/math

%define double(x) ((x) * 2)

onflag {
    say double(MAX(2, 5));
}
```
<!-- {: data-highlight="%include; %define"} -->

Directives start at column 0. `%include` loads a header such as `std/math`; `%define` adds local macros.

See: [Macros](https://aspiz.uk/goboscript/docs/language/macros.html), [Standard library](https://aspiz.uk/goboscript/docs/standard-library.html)

## Block reference

### Events

| Goboscript | Scratch block |
| --- | --- |
| `onflag { ... }` | When green flag clicked |
| `onkey "space" { ... }` | When key pressed |
| `onclick { ... }` | When sprite clicked |
| `onbackdrop "day" { ... }` | When backdrop switches |
| --- | --- |
| `onclone { ... }` | When I start as a clone |
| `on "go" { ... }` | When I receive message |
| `onloudness > 100 { ... }` | When loudness > 100 |
| `ontimer > 100 { ... }` | When timer > 100 |
| --- | --- |
| `broadcast "go";` | Broadcast message |
| `broadcast_and_wait "go";` | Broadcast and wait |
<!-- {: .-headers} -->

See: [Hat blocks](https://aspiz.uk/goboscript/docs/language/hat-blocks.html), [Events blocks](https://aspiz.uk/goboscript/docs/language/blocks/events.html)

### Motion

| Goboscript | Scratch block |
| --- | --- |
| `move 10;` | Move steps |
| `turn_right 90;` | Turn right degrees |
| `turn_left 90;` | Turn left degrees |
| `goto x, y;` | Go to x and y |
| `glide x, y, 1;` | Glide to x and y |
| `point_in_direction 90;` | Point in direction |
| --- | --- |
| `change_x 10;` | Change x by |
| `change_y 10;` | Change y by |
| `set_x 0;` | Set x to |
| `set_y 0;` | Set y to |
| `point_towards "Sprite2";` | Point towards sprite |
| `if_on_edge_bounce;` | If on edge, bounce |
| --- | --- |
| `goto_mouse_pointer;` | Go to mouse-pointer |
| `x_position()` | X position |
| `y_position()` | Y position |
| `direction()` | Direction |
<!-- {: .-headers} -->

See: [Motion blocks](https://aspiz.uk/goboscript/docs/language/blocks/motion.html), [Motion reporters](https://aspiz.uk/goboscript/docs/language/reporters/motion.html)

### Looks

| Goboscript | Scratch block |
| --- | --- |
| `say "Hi!";` | Say message |
| `say "Hi!", 2;` | Say message for seconds |
| `think "Hmm";` | Think message |
| `switch_costume "walk1";` | Switch costume |
| `next_costume;` | Next costume |
| `switch_backdrop "day";` | Switch backdrop |
| --- | --- |
| `next_backdrop;` | Next backdrop |
| `set_size 100;` | Set size percent |
| `change_size 10;` | Change size by |
| `set_ghost_effect 50;` | Set ghost effect |
| `clear_graphic_effects;` | Clear graphic effects |
| `show;` | Show sprite |
| `hide;` | Hide sprite |
| --- | --- |
| `goto_front;` | Go to front layer |
| `goto_back;` | Go to back layer |
| `costume_number();` | Costume number |
| `costume_name();` | Costume name |
<!-- {: .-headers} -->

See: [Looks blocks](https://aspiz.uk/goboscript/docs/language/blocks/looks.html), [Looks reporters](https://aspiz.uk/goboscript/docs/language/reporters/looks.html)

### Control

| Goboscript | Scratch block |
| --- | --- |
| `wait 1;` | Wait seconds |
| `repeat 10 { ... }` | Repeat times |
| `until done { ... }` | Repeat until condition |
| `forever { ... }` | Forever loop |
| `if ready { ... }` | If condition |
| `if ready { ... } else { ... }` | If else |
| --- | --- |
| `stop_all;` | Stop all |
| `stop_this_script;` | Stop this script |
| `stop_other_scripts;` | Stop other scripts in sprite |
| `clone;` | Create clone of myself |
| `clone "Bullet";` | Create clone of sprite |
| `delete_this_clone;` | Delete this clone |
<!-- {: .-headers} -->

See: [Control blocks](https://aspiz.uk/goboscript/docs/language/blocks/control.html)

### Sensing

| Goboscript | Scratch block |
| --- | --- |
| `key_pressed("space")` | Key pressed? |
| `touching("Sprite2")` | Touching sprite? |
| `touching_edge()` | Touching edge? |
| `touching_mouse_pointer()` | Touching mouse-pointer? |
| `mouse_down()` | Mouse down? |
| `mouse_x()` | Mouse x |
| --- | --- |
| `mouse_y()` | Mouse y |
| `timer()` | Timer |
| `reset_timer;` | Reset timer |
| `ask "Name?";` | Ask and wait |
| `answer()` | Answer |
| `loudness()` | Loudness |
| --- | --- |
| `current_year()` | Current year |
| `days_since_2000()` | Days since 2000 |
| `username()` | Username |
| `distance_to("Sprite2")` | Distance to sprite |
<!-- {: .-headers} -->

See: [Sensing blocks](https://aspiz.uk/goboscript/docs/language/blocks/sensing.html), [Sensing reporters](https://aspiz.uk/goboscript/docs/language/reporters/sensing.html)

### Pen

| Goboscript | Scratch block |
| --- | --- |
| `erase_all;` | Erase all |
| `pen_down;` | Pen down |
| `pen_up;` | Pen up |
| `set_pen_color "#ff0000";` | Set pen color |
| `set_pen_size 4;` | Set pen size |
| --- | --- |
| `change_pen_size 2;` | Change pen size |
| `set_pen_hue 120;` | Set pen color effect |
| `change_pen_hue 10;` | Change pen color effect |
| `stamp;` | Stamp |
<!-- {: .-headers} -->

See: [Pen blocks](https://aspiz.uk/goboscript/docs/language/blocks/pen.html)

### Sound

| Goboscript | Scratch block |
| --- | --- |
| `start_sound "pop";` | Start sound |
| `play_sound_until_done "pop";` | Play sound until done |
| `stop_all_sounds;` | Stop all sounds |
| `change_volume -10;` | Change volume by |
| --- | --- |
| `set_volume 100;` | Set volume percent |
| `set_pitch_effect 10;` | Set pitch effect |
| `change_pitch_effect 5;` | Change pitch effect |
| `clear_sound_effects;` | Clear sound effects |
<!-- {: .-headers} -->

See: [Sound blocks](https://aspiz.uk/goboscript/docs/language/blocks/sound.html)

## Examples
<!-- {: .-three-column} -->

### Keyboard movement

```goboscript
onkey "right arrow" {
    change_x 5;
}

onkey "left arrow" {
    change_x -5;
}
```
<!-- {: data-highlight="onkey; change_x"} -->

`onkey` listens for an arrow key; `change_x` nudges the sprite left or right.

See: [Hat blocks](https://aspiz.uk/goboscript/docs/language/hat-blocks.html), [Motion blocks](https://aspiz.uk/goboscript/docs/language/blocks/motion.html)

### Ask for input

```goboscript
onflag {
    ask "What is your name?";
    say "Hello, " & answer();
}
```
<!-- {: data-highlight="ask; answer"} -->

`ask` waits for input; `answer()` returns what the player typed.

See: [Sensing reporters](https://aspiz.uk/goboscript/docs/language/reporters/sensing.html), [Sensing blocks](https://aspiz.uk/goboscript/docs/language/blocks/sensing.html)

### Draw a square

```goboscript
onflag {
    erase_all;
    pen_down;
    repeat 4 {
        move 100;
        turn_right 90;
    }
    pen_up;
}
```

`pen_down` draws as the sprite moves; `pen_up` stops. `erase_all` clears the stage first.

See: [Pen blocks](https://aspiz.uk/goboscript/docs/language/blocks/pen.html)

### Spawn clones

```goboscript
onflag {
    repeat 5 {
        clone;
        wait 0.2;
    }
}

onclone {
    set_x random(-200, 200);
    show;
}
```
<!-- {: data-highlight="clone; onclone"} -->

`clone` copies the sprite; each clone runs `onclone`. Use `delete_this_clone` to remove a clone.

See: [Control blocks](https://aspiz.uk/goboscript/docs/language/blocks/control.html), [Hat blocks](https://aspiz.uk/goboscript/docs/language/hat-blocks.html)

## Project files

### Project layout

| Path | Role |
| --- | --- |
| `main.gs` | Main sprite code and costumes |
| `stage.gs` | Stage code and global variables |
| `assets/` | Costumes, sounds, and blank SVG |
| `goboscript.toml` | Project and TurboWarp options |
<!-- {: .-headers} -->

Top-level `.gs` files other than `stage.gs` become sprites; subfolders hold shared headers included with `%include`.

See: [Sprites](https://aspiz.uk/goboscript/docs/language/sprites.html)

### Configuration

```toml
std = "2.1.0"
frame_rate = 60
max_clones = 300
bitmap_resolution = 2
```
<!-- {: data-highlight="std; frame_rate; max_clones; bitmap_resolution"} -->

`std` picks the standard library version. `frame_rate`, `max_clones`, and `bitmap_resolution` override timing, limits, and bitmap scaling.

See: [Configuration](https://aspiz.uk/goboscript/docs/configuration.html)
