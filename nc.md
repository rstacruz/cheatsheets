---
title: Netcat (nc)
subtitle: TCP/UDP socket tool
logo: { set: icon-park-outline, name: network-tree }
category: Networking
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
last_verified_with: "OpenBSD nc (LibreSSL 4.4.1)."
tier: t2
fragments:
  - "nc -zv"
  - "nc -l 1234"
  - "nc -lk"
  - "-w 2"
  - "-u"
  - "-v"
  - "-N"
  - "-n"
  - "-4"
  - "-p 31337"
  - "-s addr"
  - "20-30"
  - "-x proxy"
  - "nc -c"
keywords:
  - nc test port
  - netcat port scan
  - netcat listen
  - netcat file transfer
intro: |
  [OpenBSD netcat](https://man.openbsd.org/nc.1) opens arbitrary TCP and UDP connections and listens for incoming ones. This reference covers connecting, listening, scanning, and file transfer.
links:
  - title: nc man page
    url: https://man.openbsd.org/nc.1
  - title: Ncat user guide
    url: https://nmap.org/ncat/guide/
---

## Getting started

### Test a port
<!-- {: .-prime} -->

```bash
nc -zv -w 2 example.com 443
```
<!-- {: data-highlight="-zv"} -->

#### Output

```text
Connection to example.com 443 port [tcp/https] succeeded!
```

`-z` sends nothing and `-v` reports the outcome. Exit 0 means open; 1 means refused or timed out.

See: [nc man page](https://man.openbsd.org/nc.1)

### Connect to a server

```bash
nc -w 5 example.com 80
```
<!-- {: data-highlight="nc"} -->

Typing sends lines and replies print until EOF (Ctrl+D). Add `-N` when a server waits for EOF; it half-closes your side so the server can still reply.

See: [nc man page](https://man.openbsd.org/nc.1)

## Talking to servers

### Read a banner

```bash
nc -w 2 example.com 25
```
<!-- {: data-highlight="-w 2"} -->

Many services greet first (SMTP, SSH). Connect and read the greeting; `-w` bounds the wait when a service stays silent.

See: [nc man page](https://man.openbsd.org/nc.1)

### Send a raw request

```bash
printf "GET / HTTP/1.0\r\n\r\n" | nc -N example.com 80
```
<!-- {: data-highlight="GET / HTTP/1.0"} -->

Headers print with the body. `-N` half-closes after stdin ends so the server knows the request is complete.

See: [nc man page](https://man.openbsd.org/nc.1)

## Listening
<!-- {: .-three-column} -->

### Listen for a connection

```bash
nc -lv 1234
```
<!-- {: data-highlight="-lv"} -->

#### Output

```text
Listening on 0.0.0.0 1234
```

Incoming text prints here and stdin goes back. `-v` reports the bind and each connection on standard error.

See: [nc man page](https://man.openbsd.org/nc.1)

### Keep listening

```bash
nc -lkv 1234
```
<!-- {: data-highlight="-lk"} -->

Without `-k` the listener exits after one connection. With it, `nc` accepts the next connection on the same port.

See: [nc man page](https://man.openbsd.org/nc.1)

### Listen over UDP

```bash
nc -lukv 1234
```
<!-- {: data-highlight="-luk"} -->

UDP has no handshake; without `-k` it stays connected to the first sender. With `-k` it stays unconnected, so datagrams from any sender print as they arrive.

See: [nc man page](https://man.openbsd.org/nc.1)

## Scanning

### Scan a port range

```bash
nc -zvn -w 1 127.0.0.1 20-30
```
<!-- {: data-highlight="20-30"} -->

#### Output

```text
Connection to 127.0.0.1 22 port [tcp/*] succeeded!
```

`-n` skips DNS so names print as `*`. Refusals go to standard error; only successes print this line, and the scan exits 0 if any port answered.

See: [nc man page](https://man.openbsd.org/nc.1)

### Scan individual ports

```bash
for port in 22 80 443; do
  nc -z -w 1 example.com $port
done
```
<!-- {: data-highlight="for port in 22 80 443"} -->

#### Output

```text
Connection to example.com 22 port [tcp/ssh] succeeded!
```

OpenBSD `nc` takes one port or one range, so loop over individual ports. Each run exits 0 only when its port answers.

See: [nc man page](https://man.openbsd.org/nc.1)

## Transferring files

### Transfer a file

#### Receiver

```bash
nc -l 1234 > file.out
```
<!-- {: data-highlight="-l 1234"} -->

#### Sender

```bash
nc -N example.com 1234 < file.in
```
<!-- {: data-highlight="-N"} -->

Start the receiver first; the sender connects to it. `-N` half-closes the socket at end of file so the receiver exits.

See: [nc man page](https://man.openbsd.org/nc.1)

### Transfer a directory

#### Receiver

```bash
nc -l 1234 | tar -xvf -
```

#### Sender

```bash
tar -cf - mydir | nc -N example.com 1234
```

`tar` streams the tree over the socket; no temporary file is created on either side. Run the receiver first.

See: [nc man page](https://man.openbsd.org/nc.1)

## Options and variants

### Common options
<!-- {: .-full-width} -->

| Flag | Description |
| --- | --- |
| `-v` | Verbose reporting on standard error |
| `-z` | Scan only: connect, report, send nothing |
| `-l` | Listen for inbound connections |
| `-k` | Keep listening after each connection |
| `-u` | Use UDP instead of TCP |
| `-w timeout` | Connect and idle timeout; listener wait untimed |
| `-N` | Half-close the socket after EOF on stdin |
| --- | --- |
| `-n` | Skip DNS resolution (IP addresses only) |
| `-4` | Use IPv4 only |
| `-6` | Use IPv6 only |
| `-s addr` | Bind to a local source address |
| `-p port` | Bind to a local source port |
| --- | --- |
| `-i sec` | Pause between scanned ports or lines |
| `-r` | Randomize port order in a range |
| `-x addr` | Proxy address (SOCKS5 unless `-X` selects HTTP) |
| `-c` | Negotiate TLS (OpenBSD builds) |
<!-- {: .-headers} -->

Every flag here is OpenBSD `nc`; Traditional netcat and Ncat reuse some letters with different meanings.

See: [nc man page](https://man.openbsd.org/nc.1)

### Variants

- **OpenBSD nc** macOS, BSDs, and Debian/Ubuntu `netcat-openbsd`: `-l` takes the port directly (`nc -l 1234`), and `-e` checks a TLS peer name.
- **Traditional netcat** Hobbit's `nc` (Debian `netcat-traditional`): `-lp port` listens, `-e` runs a program, and `-q` waits after EOF instead of closing.
- **Ncat** Ships with Nmap: `--ssl` encrypts, `--exec` runs a program, and `--chat` brokers clients that cannot reach each other.
<!-- {: .-term-tiles} -->

Same name, different flags: `nc -e /bin/bash` runs a shell on Traditional nc and Ncat but fails on OpenBSD. Check `nc -h` first.

See: [Ncat guide](https://nmap.org/ncat/guide/), [nc man page](https://man.openbsd.org/nc.1)

## Also see

### Related tools

[nc test port cheatsheet](./nc-test-port)
<!-- {: .-crosslink} -->

- [Netstat cheatsheet](./netstat)
- [SSH cheatsheet](./ssh)
- [SCP cheatsheet](./scp)
