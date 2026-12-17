---
title: lsof
subtitle: List open files and sockets
logo: { set: icon-park-outline, name: folder-open }
category: Shell
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
last_verified_with: "lsof 4.91."
tier: t3
fragments:
  - "lsof"
  - "-i :3000"
  - "-nP"
  - "-t"
  - "+L1"
  - "-p 1234"
  - "-iTCP"
  - "-sTCP:LISTEN"
  - "-u $USER"
  - "-c python3"
  - "-a"
  - "-F pc"
  - "lsof +D /var/log"
keywords:
  - open files
  - listening ports
  - deleted files
  - PID
intro: |
  `lsof` lists the files, sockets, and pipes open by each process. Use it to find who holds a file, a port, or deleted space.
links:
  - title: lsof manual page
    url: https://man7.org/linux/man-pages/man8/lsof.8.html
  - title: lsof source code
    url: https://github.com/lsof-org/lsof
---

## List open files

<!-- {: .-three-column} -->

### List everything

<!-- {: .-prime} -->

```bash
lsof
```
<!-- {: data-highlight="lsof"} -->

Lists every open file from processes you can see. Other users' files need `sudo` on Linux.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### By process

```bash
lsof -p 1234
lsof -c python3
```
<!-- {: data-highlight="-p 1234; -c python3"} -->

`-p` selects by PID; `-c` matches a command name. Both list that process's files, sockets, and pipes.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### By user

```bash
lsof -u "$USER"
lsof -u ana
```
<!-- {: data-highlight="-u"} -->

Lists everything one user holds open. Prefix the name with `^` to exclude that user instead.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

## Find a file or port

<!-- {: .-three-column} -->

### Who holds a file

```bash
lsof /tmp/app.log
```
<!-- {: data-highlight="lsof /tmp/app.log"} -->

Names every process with that path open: the first check when disk space will not free after deleting a file.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### Process on a port

```bash
lsof -i :3000
lsof -i :3000 -nP
```
<!-- {: data-highlight="-i :3000"} -->

`-n` skips host lookups and `-P` keeps port numbers; add `-nP` when output must stay fast, numeric, and script-friendly.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### Listening ports

```bash
lsof -iTCP -sTCP:LISTEN -nP
```
<!-- {: data-highlight="-sTCP:LISTEN"} -->

Lists only TCP sockets waiting for connections. UDP has no listening state, so `-iUDP` lists every UDP endpoint.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### PID only

```bash
lsof -t -i :3000
```
<!-- {: data-highlight="-t -i :3000"} -->

#### Output

```text
2481
```

`-t` prints PIDs only, one per line. Pipe it to `kill` or `xargs` instead of parsing columns.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### Search a directory tree

```bash
lsof +D /var/log
```
<!-- {: data-highlight="+D /var/log"} -->

Searches the whole tree under the path. It is slow on large trees; name an exact file when you can.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

## Deleted files

### Deleted but still open

```bash
lsof +L1
```
<!-- {: data-highlight="+L1"} -->

#### Output

```text
COMMAND PID USER FD TYPE DEVICE SIZE/OFF NLINK NODE NAME
python3 2481 rsc 5u REG 0,43 7 0 5277930 /tmp/gone.log (deleted)
```

Shows unlinked files still held open, with `NLINK` 0. Their space frees only when the holder closes them.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### Check one process

```bash
lsof -p 2481 | grep deleted
```
<!-- {: data-highlight="-p 2481"} -->

`(deleted)` at the end of `NAME` marks files opened before unlinking. Space frees when they close.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

## Read the output

### Output columns

| Column   | Meaning                      |
| -------- | ---------------------------- |
| `COMMAND` | Command name, truncated     |
| `PID`     | Process ID                  |
| `USER`    | Owning user                 |
| ---       | ---                         |
| `FD`      | Descriptor number or code   |
| `TYPE`    | File, pipe, or socket kind  |
| `DEVICE`  | Device or socket inode      |
| ---       | ---                         |
| `SIZE/OFF` | File size or offset        |
| `NLINK`   | Hard link count, with `+L`  |
| `NODE`    | Inode or protocol name      |
| `NAME`    | Path or socket address      |

`NAME` is last and can contain spaces. Split rows from the left, or switch to `-F` fields below.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### File descriptor codes

| FD         | Meaning                        |
| ---------- | ------------------------------ |
| `0`, `1`, `2` | Standard in, out, error     |
| `3u`       | Descriptor 3, read/write       |
| `cwd`      | Working directory              |
| `txt`      | Running program file           |
| `mem`      | Memory-mapped file             |

The trailing letter is access: `r` read, `w` write, `u` both. `cwd`, `txt`, and `mem` name special descriptors instead of numbers.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### File type codes

| TYPE          | Meaning            |
| ------------- | ------------------ |
| `REG`         | Regular file       |
| `DIR`         | Directory          |
| `FIFO`        | Named pipe         |
| `CHR`         | Character device   |
| `IPv4`, `IPv6` | Internet socket   |
| `unix`        | Unix domain socket |

`TYPE` says what `NAME` is: a path for files and named pipes, `address:port` for sockets, `pipe` for an anonymous pipe.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

## Narrow the results

### All options

<!-- {: .-full-width} -->

| Flag          | Description                          |
| ------------- | ------------------------------------ |
| `-a`          | AND selections (default OR)          |
| `-c name`     | Match by command name                |
| `-d fds`      | Only these descriptors               |
| `-F fields`   | Named fields, machine-readable       |
| `-i [addr]`   | By address, protocol, or port        |
| `-p pids`     | Only these PIDs                      |
| `-u user`     | By user name or UID                  |
| ---           | ---                                  |
| `-n`          | No host name lookups                 |
| `-P`          | No port name lookups                 |
| `-s state`    | TCP state filter, with `-i`          |
| `-t`          | PIDs only, one per line              |
| ---           | ---                                  |
| `+D path`     | Search directory tree                |
| `+L1`         | Link count under 1, still open       |

Most selections combine with OR: any match passes. `-a` below requires every selection at once.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### Combine selections

```bash
lsof -a -i :3000 -u "$USER" -nP
```
<!-- {: data-highlight="-a"} -->

`-a` ANDs the criteria: port 3000 and your user. Without it, port matches and user matches each pass on their own.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### Machine-readable fields

```bash
lsof -Fpcn -nP -i :3000
```
<!-- {: data-highlight="-Fpcn"} -->

#### Output

```text
p2481
cpython3
f3
n127.0.0.1:3000
```

Each line is a field letter plus its value. Pick only the fields you need — `p`, `c`, `n` — skipping the other columns.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

## Also see

- [Netstat cheatsheet](./netstat)
- [Bash scripting cheatsheet](./bash)
- [bat cheatsheet](./bat)
- [ripgrep cheatsheet](./ripgrep)
- [xargs cheatsheet](./xargs)
<!-- {: .-also-see} -->
