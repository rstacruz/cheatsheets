---
title: CIDR
seo_title: CIDR cheatsheet — ranges, prefixes, IPv4
description: "CIDR notation groups IPv4 addresses into ranges with prefix lengths, first and last addresses, and a calculator link for network planning."
subtitle: IP address range notation
logo: { set: icon-park-outline, name: globe }
category: Networking
last_verified_with: "RFC 4632."
created_at: 2017-02-20
updated: 2018-05-14
tier: t3
intro: |
  CIDR notation reference with IPv4 range examples, prefix sizes, and a calculator resource.
links:
  - title: CIDR notation (RFC 4632)
    url: https://www.rfc-editor.org/rfc/rfc4632.html#section-3.1
  - title: CIDR range calculator
    url: http://ipaddressguide.com/cidr#range
---

### CIDR ranges

| Range           | First IP | Last IP        |
| ---             | ---      | ---            |
| **10.0.0.0/24** | 10.0.0.0 | 10.0.0.255     |
| **10.0.0.0/16** | 10.0.0.0 | 10.0.255.255   |
| **10.0.0.0/8**  | 10.0.0.0 | 10.255.255.255 |
| **0.0.0.0/0**   | (all)    | (all)          |

See: [CIDR notation](https://www.rfc-editor.org/rfc/rfc4632.html#section-3.1)

### Resources

- [CIDR range calculator](http://ipaddressguide.com/cidr#range) _(ipaddressguide.com)_
