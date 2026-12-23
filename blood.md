---
title: Blood
subtitle: Systems language with effects
logo: { src: /assets/logos/blood.svg }
category: C-like
created_at: 2026-12-23
updated: 2026-12-23
last_verified_at: 2026-12-23
last_verified_with: "Blood 0.0.19."
tier: t1
fragments:
  - "blood new hello"
  - "blood test"
  - "blood run"
  - "blood check"
  - "blood lint --fix"
  - "blood build"
  - "blood guide"
  - "blood pkg add"
  - "fn main() -> u8"
  - "std.sys.Fs"
  - "TooBig"
  - "let n: u64 = 0"
  - ".Some(v)"
  - "std.sys.MemFs"
  - "scope {"
  - "race {"
  - "std.Json"
  - "cli.Command"
  - "http.Api"
  - "sql.Row"
keywords:
  - blood programming language
  - blood lang
  - systems programming
  - ownership
  - effects
  - structured concurrency
  - webassembly
intro: |
  [Blood](https://github.com/anomalyco/blood) is a systems language with compile-time ownership, typed effects, and structured concurrency. It compiles to native code and WebAssembly.
links:
  - title: GitHub repository
    url: https://github.com/anomalyco/blood
  - title: Language guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/README.md
  - title: Website
    url: https://blood-lang.org/
  - title: Examples
    url: https://github.com/anomalyco/blood/tree/dev/examples
---

## Getting started

### Install

```sh
curl -fsSLO \
  https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh
sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

Installs `blood` and its bundled standard-library store into `~/.blood`; native builds need Clang 16+ on Linux x86-64/arm64 or macOS 15+ arm64. Windows is experimental.

See: [Get started](https://github.com/anomalyco/blood#get-started)

### First project
<!-- {: .-prime} -->

#### Create

```sh
blood new hello && cd hello
```
<!-- {: data-highlight="blood new"} -->

#### Test and run

```sh
blood test
blood run
```
<!-- {: data-highlight="blood test; blood run"} -->

`blood new` writes `package.blood` and `main.blood`; `blood test` skips tests whose inputs cannot change, and `blood run` builds and runs `main`.

See: [Get started](https://github.com/anomalyco/blood#get-started)

### Daily commands

| Command | What it does |
| --- | --- |
| `blood test` | Run tests; skips unchanged ones |
| `blood check` | Type and ownership checks |
| `blood lint` | Lint; `--fix` applies fixes |
| `blood run` | Build and run `main` |
| --- | --- |
| `blood build` | Build a native binary |
| `blood guide` | Offline reference cards |
| `blood map --sig` | Print matching signatures |
| `blood show --sig` | Inspect one symbol |
| `blood pkg add` | Add a package dependency |

`blood test` is the inner loop; finish with `blood check` and `blood lint`. Tests can run on Blood's VM (interpreter) with `--engine vm`.

See: [CLI guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/README.md)

## Syntax
<!-- {: .-three-column} -->

### Bindings and strings

```blood
let count: u64 = 3
let ratio: f64 = 0.5
let name = "Ada"
let text = "hi $name (${count + 1})"
let xs: Vec<u64> = [1, 2, 3]
let found: Option<u64> = .Some(7)
```
<!-- {: data-highlight="$name; ${count + 1}"} -->

`let` is mutable; annotate a type only when nothing else fixes it. Strings interpolate `$name` and `${expr}`.

See: [Language](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)

### Functions and methods

```blood
pub struct Point { x: i64, y: i64 }

pub fn Point.norm2(p: Point) -> i64 {
    p.x * p.x + p.y * p.y
}

let p = Point { x: 3, y: 4 }
p.norm2()
```
<!-- {: data-highlight="Point.norm2"} -->

`Type.method` with a `Type` first parameter defines a method, called as `p.norm2()`. `pub` exports items and fields; `priv` hides them.

See: [Language](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)

### Structs and enums

```blood
@derive(Copy, Eq, Show)
pub struct Point { x: i64, y: i64 }

@derive(Copy, Eq)
pub enum Shape {
    Circle { r: u64 },
    Rect { w: u64, h: u64 },
    Empty,
}

let p = Point { x: 3, y: 4 }
let moved = Point { x: 10, ..p }
```
<!-- {: data-highlight="pub struct Point; pub enum Shape"} -->

Fields may have defaults; `..p` copies the remaining fields. `@derive` asks the compiler to generate method implementations; here `==` and `Show` (add `Ord` for comparisons).

See: [Language](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)

### Pattern matching

#### Match on a value

```blood
pub enum Shape {
    Circle { r: u64 },
    Rect { w: u64, h: u64 },
    Empty,
}

pub fn area(s: Shape) -> u64 {
    match s {
        .Circle(r) => 3 * r * r,
        .Rect { w, h } => w * h,
        .Empty => 0,
    }
}
```
<!-- {: data-highlight="match s"} -->

#### Bind or default

```blood
pub fn first(x: Option<u64>) -> u64 {
    let .Some(v) = x else { return 0 }
    v
}
```
<!-- {: data-highlight="let .Some(v)"} -->

`Option<T>` holds a value or `.None`. `match` is exhaustive and supports guards. Write `.Some(v)` where the type is known, or `Option.Some(v)` otherwise.

See: [Language](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)

## Control flow

### Conditionals

```blood
let n: u64 = 0
let label = if n == 0 { "zero" } else { "no" }
```
<!-- {: data-highlight="if n == 0"} -->

**`if` returns a value.** Both branches produce the same type, and `else` is required when the value is used.

See: [Language](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)

### Loops

#### Collect

```blood
let squares = [x * x for x in 1..=5]
```
<!-- {: data-highlight="for x in 1..=5"} -->

#### Edit in place

```blood
let xs: Vec<u64> = [1, 2, 3]
for x in mut xs { x *= 2 }
```
<!-- {: data-highlight="for x in mut xs"} -->

**Borrow or edit.** `for x in xs` borrows to read, `mut xs` edits in place, `move xs` consumes; `1..=5` includes 5.

See: [Language](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)

### Stateful loops

![Starting at (i, s) = (0, 0), each pass checks i > 4: yes breaks with s, no feeds (i + 1, s + i) back into the loop state.](/assets/illustrations/blood-loop.svg "continue carries the next state into another pass; break returns a value.")
<!-- {: .-figure } -->

```blood
let total = loop (i: u64 = 0, s: u64 = 0) {
    if i > 4 { break s }
    continue(i + 1, s + i)
}
```
<!-- {: data-highlight="loop (; continue(; break s"} -->

**State rides on the loop.** The header holds `(i, s)`; each pass calls `continue(...)` with the next state or `break value` to exit.

See: [Language](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)

### Failures and defaults

```blood
pub enum TooBig { Limit { n: u64 } }

fn check(n: u64) -> u64 fails { TooBig } {
    if n > 100 {
        fail TooBig.Limit(n)
    } else {
        n
    }
}

let ok = try { check(50)? } catch {
    TooBig.Limit(n) => n,
}
let bad = check(500) ?? 0
```
<!-- {: data-highlight="fail TooBig.Limit(n)"} -->

**Failures are typed.** Declare them in `fails`; `?` passes the failure to `catch`, `??` supplies a default, and `catch` matches named variants.

See: [Effects](https://github.com/anomalyco/blood/blob/dev/docs/guide/effects.md)

## Memory and effects

### Copy values

```blood
@derive(Copy)
pub struct Point { x: i64, y: i64 }

let p = Point { x: 3, y: 4 }
let q = p
```
<!-- {: data-highlight="@derive(Copy)"} -->

**Copyable structs.** `@derive(Copy)` marks a struct whose fields are numbers, booleans, or other Copy structs; `let q = p` duplicates the bits, so both stay usable.

See: [Ownership](https://github.com/anomalyco/blood/blob/dev/docs/guide/ownership.md)

### Move and clone

![Calling greet(move name) empties the caller's slot and transfers the string storage to greet, while name.clone() gives copy its own owner.](/assets/illustrations/blood-ownership.svg "move transfers ownership; .clone() creates a second owner.")
<!-- {: .-figure } -->

```blood
pub fn greet(move name: str) -> str {
    "hi $name"
}

let name = "Ada"
let copy = name.clone()
name.push("!")
let msg = greet(move name)
```
<!-- {: data-highlight="greet(move name); .clone()"} -->

**One owner.** An owner holds a value's storage; a parameter borrows it (`mut` writes, `move` transfers; repeat `mut`/`move` at call sites), and `.clone()` makes a separate copy.

See: [Ownership](https://github.com/anomalyco/blood/blob/dev/docs/guide/ownership.md)

### Read with a view

![A view str borrows a read-only window into text's bytes; the owner keeps the storage alive and no copy is made.](/assets/illustrations/blood-views.svg "A view is a window into its owner's storage; text keeps hello alive for part.")
<!-- {: .-figure } -->

```blood
let text = "hello"
let part: view str = text[0..3]
```
<!-- {: data-highlight="view str"} -->

**A view borrows.** `view str` is a read-only window into `text`'s bytes; no copy is made, and `text` must outlive `part`.

See: [Ownership](https://github.com/anomalyco/blood/blob/dev/docs/guide/ownership.md)

### Defer cleanup

```blood
fn save(p: str) needs { std.sys.Fs } fails { std.sys.IoError } {
    let fd = std.sys.Fs.open(p, std.sys.OpenHow.Truncate)?
    defer std.sys.Fs.close_quiet(move fd)
    std.sys.Fs.write_all(fd, "note\n")?
}
```
<!-- {: data-highlight="defer std.sys.Fs.close_quiet(move fd)"} -->

`defer` runs in reverse on return, `?`, `fail`, `break`, or `continue`; `errdefer` runs only on failure. A trap (an unrecoverable runtime abort) skips both.

See: [Effects](https://github.com/anomalyco/blood/blob/dev/docs/guide/effects.md)

### Services and needs

![A config function exposes one Fs requirement; main wires it to the host file system while a test provides a fresh in-memory file system.](/assets/illustrations/blood-services.svg "The same needs { Fs } port connects to host disk in main or fresh memory in a test.")
<!-- {: .-figure } -->

```blood
fn config() -> str needs { std.sys.Fs } {
    std.sys.Fs.read_text("config.txt")
        ?? "default"
}
```
<!-- {: data-highlight="needs { std.sys.Fs }"} -->

**Effects are host needs and failures.** A function lists services in `needs` and failure types in `fails`; `main` wires host layers, while tests supply them with `provide`.

See: [Effects](https://github.com/anomalyco/blood/blob/dev/docs/guide/effects.md)

## Testing

### Write tests

#### double_tests.blood

```blood
pub fn double(n: u64) -> u64 { n * 2 }

test "doubles" {
    assert double(21) == 42
}
```
<!-- {: data-highlight='test "doubles"'} -->

Tests live in `*_tests.blood` files or inline `test` blocks; `?` in a test body turns a failure into a test failure.

See: [Testing](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md)

### Mock services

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

`provide` swaps a service for an in-memory layer; each block starts with fresh state, so `MemFs` writes never touch disk.

See: [Testing](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md)

### Test flags

| Flag | Effect |
| --- | --- |
| `-k TEXT` | Filter tests by name |
| `--list` | List matching tests |
| `--seed S` | Run one property seed |
| `--seeds N` | Sweep a range of seeds |
| `--fuzz N` | Search new generated inputs |
| `--replay TOKEN` | Replay a shrunk failure |
| --- | --- |
| `--engine vm` | Run on the VM |
| `--release` | Optimised test build |

`--replay` takes the token printed by a failed property test. Property tests need VM execution, which is the default for seeded tests.

See: [Testing](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md)

### Property tests

#### page_count_tests.blood

```blood
fn page_count(rows: u64) -> u64 {
    (rows + 24) / 25
}

test "fits" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert page_count(rows) * 25 >= rows
}
```
<!-- {: data-highlight="(seed: u64, mut random: std.Tape)"} -->

`std.Tape` is a deterministic stream; a test taking `(seed, mut random)` checks a property. `blood test` sweeps seeds, shrinks failures, and `--replay` reruns the token.

See: [Testing](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md)

## Concurrency

### Scoped tasks

#### tasks_tests.blood

```blood
test "scope joins tasks" {
    provide { std.tasks.Tasks.Deterministic } {
        scope {
            let t = fork { 20u64 }
            assert std.tasks.Task.join_ok(move t) == 20
        }
    }
}
```
<!-- {: data-highlight="scope {; fork"} -->

`scope` waits for all children. `fork` starts a child and returns a linear `Task`, which must be joined or cancelled, with `Task.join` or `Task.join_ok`.

See: [Concurrency](https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md)

### All and race

![Inside one scope, all joins every arm into a tuple while race returns the fastest arm and cancels the slower arm before the scope exits.](/assets/illustrations/blood-scopes.svg "The scope cannot exit until every arm has joined or been cancelled.")
<!-- {: .-figure } -->

#### all_race_tests.blood

```blood
test "all and race" {
    provide { std.tasks.Tasks.Deterministic } {
        let (a, b) = all { 2u64 * 3, 4u64 + 5 }
        assert a + b == 15
        let w = race {
            { std.tasks.sleep(std.time.millis(40))?; "slow" },
            { std.tasks.sleep(std.time.millis(10))?; "fast" },
        }
        assert w == "fast"
    }
}
```
<!-- {: data-highlight="all {; race {"} -->

`all` joins its arms (each branch) into a tuple; `race` takes the first result and cancels siblings; `race_ok` takes the first success.

See: [Concurrency](https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md)

### Timeouts

```blood
fn quick() -> u64 needs { std.tasks.Tasks } {
    try {
        with_timeout(std.time.seconds(1)) {
            std.tasks.sleep(std.time.millis(10))?
            42u64
        }
    } catch {
        std.tasks.Timeout {} => 0,
        std.tasks.Cancelled {} => 0,
    }
}
```
<!-- {: data-highlight="with_timeout(std.time.seconds(1))"} -->

`with_timeout` cancels and joins its block, then fails `std.tasks.Timeout`; `Cancelled` comes from a parent scope. `std.tasks.Tasks.Deterministic` runs lightweight cooperative fibers, while `std.tasks.SimClock` makes time virtual.

See: [Concurrency](https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md)

### Channels

![A Channel FIFO queue buffers one value from send until recv; any sender and receiver can share it, while new(0) is unbounded.](/assets/illustrations/blood-channels.svg "Any sender and receiver share a FIFO queue; one slot buffers until recv.")
<!-- {: .-figure } -->

```blood
let ch: std.sync.Channel<u64> = std.sync.Channel.new(1)
match ch.send(7) { .Ok(_) => (), .Err(_) => () }
assert (ch.recv() ?? 0) == 7
std.sync.Channel.release(move ch)
```
<!-- {: data-highlight="std.sync.Channel.new(1)"} -->

`Channel` is a multi-producer, multi-consumer FIFO queue (`new(0)` is unbounded); call `release` to consume the handle when done.

See: [Concurrency](https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md)

### Mutexes

```blood
let m = std.sync.Mutex.new(0u64)
m.with { mut v => v += 1 }
assert m.into_inner() == 1
```
<!-- {: data-highlight="std.sync.Mutex.new(0u64); m.with"} -->

`Mutex` is an inline lock stored without heap allocation; `with` mutates through a borrow and releases on exit. `Atomic` covers scalar counters.

See: [Concurrency](https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md)

## Packages and libraries

### Manifest

```blood
Package {
    name: "app"
    entry: "app.main"
    deps: [Dep { name: "regex", source: .Blood }]
}
```
<!-- {: data-highlight="Package {"} -->

`package.blood` names the package, entry, and dependencies. `.Blood` fetches one of Blood's own packages at the compiler's version.

See: [Packages](https://github.com/anomalyco/blood/blob/dev/docs/guide/packages.md)

### Add packages

```sh
# add a first-party package
blood pkg add regex
```
<!-- {: data-highlight="blood pkg add"} -->

```sh
# lock the manifest
blood pkg lock
```

Capabilities let a package use host services (files, clocks, network); `--caps` narrows them. `blood pkg add` prints `Dep`/`Grant` lines to paste; rerun, then lock.

See: [Packages](https://github.com/anomalyco/blood/blob/dev/docs/guide/packages.md)

### Files and tests

| Path | Purpose |
| --- | --- |
| `package.blood` | Package manifest |
| `main.blood` | Program entry file |
| `*_tests.blood` | Test batch |
| `workspace.blood` | Workspace members |

Namespaces run to the next `namespace`; there are no imports. Test files live beside the code they cover.

See: [Packages](https://github.com/anomalyco/blood/blob/dev/docs/guide/packages.md)

### Standard library

```blood
let parts = "a,b".split(",")
let joined = std.text.join(parts, "-")
let n = std.num.parse_u64("42") ?? 0
let b = std.bytes.Bytes.new()
b.push_str("hi")
```

`std.sys` holds host services; `std.text`, `std.bytes`, `std.num`, `std.json`, and `std.tasks` cover everyday types.

See: [Standard library](https://github.com/anomalyco/blood/tree/dev/std)

### First-party libraries

- **Web** `http`, `grpc`, `jsonrpc`, `tls`
- **Data** `sql`, `bsqlite`, `pg`, `redis`, `kv`
- **Formats** `csv`, `toml`, `yaml`, `cbor`, `msgpack`
- **UI** `ui`, `tui`, `terminal`, `vt`
- **Text** `regex`, `diff`, `md`, `syntax`
- **Math** `math`, `blas`, `decimal`, `rational`
- **Compression** `std.compress`, `lz4`, `xz`, `zip`, `tar`
<!-- {: .-term-tiles} -->

Packages live in the same repository as the compiler; `blood guide packages` lists them and `blood pkg add` wires capabilities.

See: [Packages](https://github.com/anomalyco/blood/tree/dev/pkg)

## Code generation and builds

### Derive JSON

#### encode_tests.blood

```blood
@derive(std.Json)
pub struct User { id: i64, name: str = "Ada" }

test "encodes a user" {
    let u = User { id: 42 }
    let text = std.json.encode(u)
    assert text == "{\"id\":42,\"name\":\"Ada\"}"
}
```
<!-- {: data-highlight="@derive(std.Json)"} -->

`@derive(std.Json)` writes an encoder and decoder; field names are verbatim unless `rename` or `rename_all` is set. Unknown keys are skipped, and missing fields use declared defaults.

See: [std/json.blood](https://github.com/anomalyco/blood/blob/dev/std/json.blood)

### Derive CLI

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
<!-- {: data-highlight="@derive(cli.Command)"} -->

`@derive(cli.Command)` turns struct fields into flags and positionals; `cli.report` prints usage and returns an exit code, and `u => cli.report(u)` handles usage errors.

See: [CLI example](https://github.com/anomalyco/blood/blob/dev/skills/blood/examples/cli/main.blood)

### Derive HTTP

```blood
@derive(std.Json)
pub struct User { id: i64, name: str }

@derive(http.Api)
service Users {
    @http.get(path: "/users/{id}")
    fn get(id: i64) -> User
}

layer UsersLive: Users {
    fn get(id: i64) -> User {
        User { id, name: "Ada" }
    }
}
```
<!-- {: data-highlight="@derive(http.Api)"} -->

`service` declares typed operations; `@derive(http.Api)` generates a router and client. A `layer` implements it; tests drive `http.Call.Loopback` without sockets. Add the `http` package first.

See: [HTTP package](https://github.com/anomalyco/blood/blob/dev/pkg/http/README.md)

### Query SQL

#### orders_tests.blood

```blood
@derive(sql.Row)
pub struct Order { customer: str, total: i64 }

test "orders over 100" {
    provide { std.sys.Clock.Live, sql.sqlite.Memory } {
        let ddl = "CREATE TABLE orders("
        ddl.push("customer TEXT, total INT)")
        sql.exec_script(ddl)?
        let insert = "INSERT INTO orders"
        insert.push(" VALUES(?, ?), (?, ?)")
        let _ = sql.exec(
            insert,
            [sql.text("Acme"), sql.int(45),
             sql.text("Beacon"), sql.int(180)],
        )?
        let q = "SELECT customer, total"
        q.push(" FROM orders WHERE total > ?")
        let rows = sql.query_as<Order>(
            q, [sql.int(100)],
        )?
        assert rows.len() == 1
        assert rows[0].customer == "Beacon"
    }
}
```
<!-- {: data-highlight="sql.exec_script(; sql.exec(; sql.query_as<Order>("} -->

`@derive(sql.Row)` maps columns by field name; swap `sql.sqlite.Memory` for `sql.sqlite.Open(path, options)` or `sql.pg.Open(config)`. Add `sql` and `sql.sqlite` first.

See: [SQL package](https://github.com/anomalyco/blood/blob/dev/pkg/sql/README.md)

### Build targets

#### Native

```sh
blood build app.main -o app
```
<!-- {: data-highlight="blood build app.main"} -->

#### WebAssembly

```sh
blood build app.main \
  --target wasm32-unknown-unknown \
  -o app.wasm
```
<!-- {: data-highlight="--target wasm32-unknown-unknown"} -->

`blood build` defaults to a native executable from the `<package>.<function>` entry, such as `hello.main`. `--emit cdylib` or `--emit staticlib` builds a library; WebAssembly needs `wasm-ld`.

See: [FFI and WebAssembly](https://github.com/anomalyco/blood/blob/dev/docs/guide/ffi.md)
