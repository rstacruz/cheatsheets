---
title: How to upload a file to Supabase Storage
link_title: Upload to Supabase Storage
subtitle: Store files in a bucket
description: "Call `supabase.storage.from('avatars').upload(path, file)` to add a file to an existing bucket; `upsert` replaces it."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "supabase-js 2.120.0."
links:
  - title: Storage upload reference
    url: https://supabase.com/docs/reference/javascript/file-buckets-upload
  - title: Supabase cheatsheet
    url: /supabase
---

## Uploading files
<!-- {: .-snippets} -->

### Upload a file
<!-- {: .-snippet} -->

```js
const { data, error } = await supabase
  .storage
  .from('avatars')
  .upload('public/avatar1.png', file)
```
<!-- {: data-highlight=".upload("} -->

**Uploads to a bucket.** The bucket must exist, and the path includes the file name. See [upload](https://supabase.com/docs/reference/javascript/file-buckets-upload).

### Replace an existing file
<!-- {: .-snippet} -->

```js
await supabase.storage
  .from('avatars')
  .upload('avatar1.png', file, { upsert: true })
```
<!-- {: data-highlight="upsert: true"} -->

**Overwrites the same path.** Without `upsert`, a duplicate path returns an error. See [upload](https://supabase.com/docs/reference/javascript/file-buckets-upload).

### Get a public URL
<!-- {: .-snippet} -->

```js
const { data } = supabase.storage
  .from('avatars')
  .getPublicUrl('public/avatar1.png')
```
<!-- {: data-highlight=".getPublicUrl("} -->

**Builds the download URL.** The bucket needs to be public for the link to work without a token. See [getPublicUrl](https://supabase.com/docs/reference/javascript/storage-from-getpublicurl).
