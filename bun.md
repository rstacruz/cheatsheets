---
title: Bun
subtitle: JavaScript runtime and toolkit
logo: { src: /assets/logos/bun-v2.svg }
category: Node.js
created_at: 2026-12-03
updated: 2026-12-15
last_verified_at: 2026-12-15
last_verified_with: "Bun 1.4.5."
tier: t1
fragments:
  - "bun install"
  - "bun run dev"
  - "bun index.ts"
  - "bunx --bun"
  - "bun add -d"
  - "--frozen-lock"
  - "bun test"
  - "bun test --watch"
  - "bun build"
  - "--outdir ./dist"
  - "--compile"
  - "Bun.serve("
  - "Bun.file("
  - "bun:sqlite"
  - "mock("
  - "Bun.spawn("
keywords: [bun runtime, bun install, bun run, bun test, bun build, Bun.serve, bun:sqlite]
intro: |
  [Bun](https://bun.com/) is a JavaScript runtime with a package manager, test runner, bundler, and server built in.
links:
  - title: Bun documentation
    url: https://bun.com/docs
  - title: Bun runtime
    url: https://bun.com/docs/runtime
---

## Get started
<!-- {: .-three-column} -->

### Install
<!-- {: .-prime} -->

```bash
# Linux and macOS
curl -fsSL https://bun.com/install | bash
```

```bash
# macOS with Homebrew
brew install oven-sh/bun/bun
```

See: [Installation](https://bun.com/docs/installation)

### Scaffold a project

```bash
# create files in the current directory
bun init -y
```
<!-- {: data-highlight="bun init"} -->

```bash
# start from a template
bun create vite my-app
```
<!-- {: data-highlight="bun create"} -->

See: [bun init](https://bun.com/docs/runtime/templating/init), [bun create](https://bun.com/docs/runtime/templating/create)

### Check the version

```bash
bun --version
```
<!-- {: data-highlight="--version"} -->

See: [Installation](https://bun.com/docs/installation)

### Upgrade Bun

```bash
bun upgrade
```
<!-- {: data-highlight="bun upgrade"} -->

See: [bun upgrade](https://bun.com/guides/util/upgrade)

## Run code

### Run a file

```bash
bun index.ts
bun run index.ts
```
<!-- {: data-highlight="bun index.ts"} -->

`run` is optional. TypeScript and JSX work without a transpiler config.

See: [bun run](https://bun.com/docs/runtime)

### Run a package.json script

```bash
bun run dev
bun run build
```
<!-- {: data-highlight="bun run"} -->

Scripts come from the `scripts` field in `package.json`.

See: [package.json scripts](https://bun.com/docs/runtime)

### Watch for changes

```bash
bun --watch run dev
bun --hot index.ts
```
<!-- {: data-highlight="--watch; --hot"} -->

`--watch` restarts the process; `--hot` reloads modules in place.

See: [Watch mode](https://bun.com/docs/runtime/watch-mode)

### Run a CLI package

```bash
bunx cowsay "Hello!"
bunx --bun vite
```
<!-- {: data-highlight="bunx"} -->

`bunx --bun` forces a Node-targeted tool to run on Bun.

See: [bunx](https://bun.com/docs/pm/bunx)

### Load an env file

```bash
bun --env-file=.env.local run dev
```
<!-- {: data-highlight="--env-file=.env.local"} -->

Bun loads `.env` files by default; `--env-file` names a specific one.

See: [Environment variables](https://bun.com/docs/runtime/environment-variables)

## Manage packages

### Install dependencies

```bash
bun install
bun install --frozen-lockfile
bun install --production
```
<!-- {: data-highlight="bun install"} -->

Installs write a text-based `bun.lock`; `--frozen-lockfile` rejects drift in CI. `--production` skips devDependencies and implies `--frozen-lockfile`.

See: [bun install](https://bun.com/docs/pm/cli/install)

### Add a dependency

```bash
bun add express
bun add -d typescript
```
<!-- {: data-highlight="bun add"} -->

`-d` saves to `devDependencies`; versions get a caret range by default.

See: [bun add](https://bun.com/docs/pm/cli/add)

### Remove or update

```bash
bun remove express
bun update
```
<!-- {: data-highlight="bun remove; bun update"} -->

See: [bun remove](https://bun.com/docs/pm/cli/remove)

### Use workspaces

```json
{
  "workspaces": ["packages/*"]
}
```
<!-- {: data-highlight="workspaces"} -->

Add the field to the root `package.json`, then run `bun install`.

See: [Workspaces](https://bun.com/docs/pm/workspaces)

### Install a global tool

```bash
bun add -g cowsay
cowsay "Bun!"
```
<!-- {: data-highlight="-g"} -->

See: [Global packages](https://bun.com/docs/pm/cli/add)

### Configure installs

```toml
[install]
exact = true
```
<!-- {: data-highlight="[install]"} -->

Settings in the project `bunfig.toml` win over `~/.bunfig.toml`.

See: [bunfig.toml](https://bun.com/docs/runtime/bunfig)

## Serve HTTP

### Start a server

```ts
Bun.serve({
  port: 3000,
  fetch(req) {
    return new Response('Hello!')
  }
})
```
<!-- {: data-highlight="Bun.serve("} -->

See: [Bun.serve](https://bun.com/docs/runtime/http/server)

### Add routes

```ts
Bun.serve({
  routes: {
    '/': new Response('Hello!'),
    '/users/:id': (req) =>
      Response.json({ id: req.params.id })
  },
  fetch: () => new Response('Not found', {
    status: 404
  })
})
```
<!-- {: data-highlight="routes"} -->

Routes with `:name` segments expose the value on `req.params`.

See: [Routing](https://bun.com/docs/runtime/http/routing)

### Route by method

```ts
Bun.serve({
  routes: {
    '/api/posts': {
      GET: () => Response.json([]),
      POST: async (req) =>
        Response.json(await req.json(), {
          status: 201
        })
    }
  }
})
```
<!-- {: data-highlight="GET; POST"} -->

Each key names an HTTP method; Bun calls the matching handler for that path.

See: [Route handlers](https://bun.com/docs/runtime/http/server)

### Upgrade to WebSockets

```ts
Bun.serve({
  fetch(req, server) {
    if (server.upgrade(req)) return
    return new Response('No socket', { status: 400 })
  },
  websocket: {
    open(ws) { ws.send('Hello!') },
    message(ws, msg) { ws.send(String(msg)) }
  }
})
```
<!-- {: data-highlight="server.upgrade(req)"} -->

See: [WebSockets](https://bun.com/docs/runtime/http/websockets)

### Serve a static file

```ts
Bun.serve({
  fetch: () => new Response(Bun.file('index.html'))
})
```
<!-- {: data-highlight="index.html"} -->

`Bun.file()` reads lazily when the response is sent.

See: [Bun.file](https://bun.com/docs/runtime/file-io)

## Files and SQLite

### Read a file

```ts
const file = Bun.file('data.json')
const text = await file.text()
const json = await file.json()
```
<!-- {: data-highlight="Bun.file("} -->

See: [Bun.file](https://bun.com/docs/runtime/file-io)

### Write a file

```ts
await Bun.write('out.txt', 'Hello!')
await Bun.write('data.json',
  JSON.stringify({ ok: true }))
```
<!-- {: data-highlight="Bun.write("} -->

See: [Bun.write](https://bun.com/docs/runtime/file-io)

### Open a database

```ts
import { Database } from 'bun:sqlite'

const db = new Database('app.db')
db.query('SELECT * FROM users').all()
```
<!-- {: data-highlight="new Database("} -->

`bun:sqlite` is built in; no package install is needed.

See: [bun:sqlite](https://bun.com/docs/runtime/sqlite)

### Prepare a statement

```ts
const insert = db.prepare(
  'INSERT INTO users (name) VALUES (?)'
)
insert.run('Ada')
```
<!-- {: data-highlight=".prepare("} -->

Use `?` or `$name` placeholders for values from users.

See: [Prepared statements](https://bun.com/docs/runtime/sqlite)

### Wrap writes in a transaction

```ts
const insert = db.prepare('INSERT INTO users (name) VALUES (?)')

const addAll = db.transaction((names: string[]) => {
  for (const name of names) insert.run(name)
})
addAll(['Ada', 'Lin'])
```
<!-- {: data-highlight=".transaction("} -->

See: [Transactions](https://bun.com/docs/runtime/sqlite)

## Test code

### Run tests

```bash
bun test
bun test ./math.test.ts
```
<!-- {: data-highlight="bun test"} -->

Bun finds `*.test.*`, `*_test.*`, `*.spec.*` and `*_spec.*` files.

See: [Test runner](https://bun.com/docs/test)

### Configure tests

```toml
[test]
coverage = true
```
<!-- {: data-highlight="[test]"} -->

```bash
# or pass the flag
bun test --coverage
```
<!-- {: data-highlight="--coverage"} -->

`[test] coverage = true` or `bun test --coverage` turns on coverage.

See: [Test configuration](https://bun.com/docs/test/configuration)

### Filter test names

```bash
bun test -t adds
```
<!-- {: data-highlight="-t"} -->

`-t` runs only tests whose name matches; the rest are skipped.

See: [Run tests](https://bun.com/docs/test#run-tests)

### Write a test

```ts
import { test, expect } from 'bun:test'

test('adds', () => {
  expect(2 + 2).toBe(4)
})
```
<!-- {: data-highlight="test("} -->

See: [Writing tests](https://bun.com/docs/test/writing-tests)

### Skip and defer

```ts
import { describe, test } from 'bun:test'

describe.skip('wip', () => {
  test('later', () => {})
})
test.todo('fill this in')
```
<!-- {: data-highlight="describe.skip; test.todo"} -->

See: [Writing tests](https://bun.com/docs/test/writing-tests)

### Mock calls

```ts
import { expect, mock } from 'bun:test'

const fn = mock(() => 42)
fn()
expect(fn).toHaveBeenCalledTimes(1)
```
<!-- {: data-highlight="mock("} -->

`spyOn(obj, 'method')` wraps an existing method instead.

See: [Mocks](https://bun.com/docs/test/mocks)

### Snapshots

#### Create

```ts
expect({ ok: true }).toMatchSnapshot()
```
<!-- {: data-highlight="toMatchSnapshot"} -->

#### Rewrite

```bash
bun test --update-snapshots
```
<!-- {: data-highlight="--update-snapshots"} -->

In CI, a new snapshot is written only when this flag is passed.

See: [Snapshots](https://bun.com/docs/test/snapshots)

## Bundle code

### Bundle an entry point

```bash
bun build ./src/index.ts --outdir ./dist
```
<!-- {: data-highlight="bun build"} -->

See: [Bundler](https://bun.com/docs/bundler)

### Target the browser

```bash
bun build ./src/index.ts \
  --target browser --minify
```
<!-- {: data-highlight="--target browser"} -->

`--target` accepts `browser`, `bun`, and `node`.

See: [Bundler CLI](https://bun.com/docs/bundler)

### Build an executable

```bash
bun build ./cli.ts \
  --compile --outfile ./cli
```
<!-- {: data-highlight="--compile"} -->

The output runs on machines without a Bun install.

See: [Executables](https://bun.com/docs/compiler/executables)

### Split shared chunks

```bash
bun build ./src/a.ts ./src/b.ts \
  --outdir ./dist --splitting \
  --target browser
```
<!-- {: data-highlight="--splitting"} -->

See: [Code splitting](https://bun.com/docs/bundler)

### Build from JavaScript

```ts
const result = await Bun.build({
  entrypoints: ['./src/index.ts'],
  outdir: './dist',
  minify: true,
  throw: false
})

if (!result.success) {
  console.error(result.logs)
}
```
<!-- {: data-highlight="Bun.build("} -->

With `throw: false`, failures set `success` to `false`; `result.outputs` lists artifacts with `path`, `size` and `hash`.

See: [Bun.build](https://bun.com/docs/bundler)

## Shell and processes

### Run a command

```ts
import { $ } from 'bun'

await $`echo Hello!`
```
<!-- {: data-highlight="await $"} -->

Interpolated values are escaped before the shell sees them.

See: [Bun Shell](https://bun.com/docs/runtime/shell)

### Capture output

```ts
const text = await $`git status --short`.text()
```
<!-- {: data-highlight=".text()"} -->

Chain `.json()` or `.lines()` to parse command output.

See: [Bun Shell](https://bun.com/docs/runtime/shell)

### Ignore a failure

```ts
const proc = await $`false`.nothrow()
console.log(proc.exitCode)
```
<!-- {: data-highlight=".nothrow()"} -->

Without `.nothrow()`, a non-zero exit code throws.

See: [Bun Shell](https://bun.com/docs/runtime/shell)

### Spawn a process

```ts
const proc = Bun.spawn(['git', 'status'], {
  stdout: 'pipe'
})
const out = await new Response(proc.stdout).text()
```
<!-- {: data-highlight="Bun.spawn("} -->

`Bun.spawn()` takes an argument array, so no shell is involved.

See: [Bun.spawn](https://bun.com/docs/runtime/child-process)

## Environment and utilities

### Read env vars

```ts
const port = Bun.env.PORT ?? '3000'
const key = process.env.API_KEY
```
<!-- {: data-highlight="Bun.env"} -->

`Bun.env` and `process.env` see the same values.

See: [Environment variables](https://bun.com/docs/runtime/environment-variables)

### Hash a password

```ts
const hash = await Bun.password.hash('secret')
const ok = await Bun.password.verify(
  'secret', hash
)
```
<!-- {: data-highlight="Bun.password.hash"} -->

argon2id is the default algorithm.

See: [Bun.password](https://bun.com/docs/runtime/hashing)

### Hash for cache keys

```ts
Bun.hash('cache-key')
```
<!-- {: data-highlight="Bun.hash("} -->

`Bun.hash()` is fast and non-cryptographic.

See: [Bun.hash](https://bun.com/docs/runtime/hashing)

### Pause execution

```ts
await Bun.sleep(1000)
```
<!-- {: data-highlight="Bun.sleep("} -->

See: [Bun.sleep](https://bun.com/docs/runtime/utils)

### Run a worker

```ts
const worker = new Worker('./worker.ts')
worker.postMessage({ data: [1, 2, 3] })
```
<!-- {: data-highlight="new Worker("} -->

Workers load TypeScript directly, with no separate build step.

See: [Web Workers](https://bun.com/docs/runtime/workers)
