---
title: How to submit a form in React Router
link_title: React Router forms
subtitle: Mutations with actions
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Use `<Form method="post">` with an `action({ request })` function to submit data and revalidate loaders after the mutation.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Actions
    url: https://reactrouter.com/start/data/actions
  - title: React Router cheatsheet
    url: /react-router
---

## Submit a form
<!-- {: .-snippets} -->

### Read the form data
<!-- {: .-snippet} -->

```tsx
export async function action({ request }) {
  const form = await request.formData()

  return createProject({
    title: form.get('title')
  })
}
```
<!-- {: data-highlight="request.formData()"} -->

**Handles the mutation.** Route actions read `FormData` and revalidate loaders when they finish. See [Actions](https://reactrouter.com/start/data/actions).

### Render the form
<!-- {: .-snippet} -->

```tsx
<Form method='post' action='/projects'>
  <input name='title' required />
  <button>Create</button>
</Form>
```
<!-- {: data-highlight="<Form"} -->

**Posts without a reload.** `<Form>` works before JavaScript loads and adds a history entry. See [Form](https://reactrouter.com/api/components/Form).

### Show validation errors
<!-- {: .-snippet} -->

```tsx
const actionData = useActionData()

{actionData?.error && (
  <p>{actionData.error}</p>
)}
```
<!-- {: data-highlight="useActionData("} -->

**Returns errors in UI.** Return validation errors from the action instead of throwing. See [useActionData](https://reactrouter.com/api/hooks/useActionData).

### Show a pending state
<!-- {: .-snippet} -->

```tsx
const { state } = useNavigation()

state === 'submitting'
```
<!-- {: data-highlight="useNavigation("} -->

**Tracks the submission.** Compare `formAction` when several forms share one route. See [useNavigation](https://reactrouter.com/api/hooks/useNavigation).
