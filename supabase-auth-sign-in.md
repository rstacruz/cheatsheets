---
title: How to sign in a Supabase user
link_title: Sign in a Supabase user
subtitle: Email and password sign-in
description: "Call `supabase.auth.signInWithPassword({ email, password })` to start a session and return `data.session` on success."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "supabase-js 2.120.0."
links:
  - title: signInWithPassword reference
    url: https://supabase.com/docs/reference/javascript/auth-signinwithpassword
  - title: Supabase cheatsheet
    url: /supabase
---

## Signing in
<!-- {: .-snippets} -->

### Sign in with email
<!-- {: .-snippet} -->

```js
const { data, error } = await supabase.auth
  .signInWithPassword({ email, password })
```
<!-- {: data-highlight=".signInWithPassword("} -->

**Starts a user session.** `data.session` holds the access and refresh tokens. See [signInWithPassword](https://supabase.com/docs/reference/javascript/auth-signinwithpassword).

### Handle a failed sign-in
<!-- {: .-snippet} -->

```js
if (error) {
  console.error(error)
  return
}
```
<!-- {: data-highlight="if (error)"} -->

**Hides account existence.** The API does not distinguish a missing account from a wrong password. See [signInWithPassword](https://supabase.com/docs/reference/javascript/auth-signinwithpassword).

### Read the current session
<!-- {: .-snippet} -->

```js
const { data: { session } } = await supabase.auth
  .getSession()
```
<!-- {: data-highlight=".getSession("} -->

**Restores the saved session.** Check it on load before rendering protected content. See [getSession](https://supabase.com/docs/reference/javascript/auth-getsession).

### Sign out
<!-- {: .-snippet} -->

```js
await supabase.auth.signOut()
```
<!-- {: data-highlight=".signOut("} -->

**Clears the stored session.** The user needs to sign in again for protected requests. See [signOut](https://supabase.com/docs/reference/javascript/auth-signout).
