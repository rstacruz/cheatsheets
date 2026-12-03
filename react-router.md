---
title: React Router
subtitle: Routing and data loading
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
created_at: 2015-08-05
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "React Router 8.5.3."
tier: t2
fragments:
  - "createBrowserRou"
  - "RouterProvider"
  - "react-router/dom"
  - "index: true"
  - "path: ':teamId'"
  - "path: '*'"
  - "<Outlet />"
  - "<NavLink"
  - "isActive"
  - "navigate(-1)"
  - "useLoaderData()"
  - "formData()"
  - "useFetcher()"
  - "redirect('/')"
  - "errorElement"
  - "isRouteErrorResp"
  - "shouldRevalidate"
keywords:
  - React Router
  - createBrowserRouter
  - loader
  - action
  - fetcher
  - Outlet
  - NavLink
  - errorElement
intro: |
  [React Router](https://reactrouter.com/) maps URLs to React components and loads data for them. This reference covers Data, Declarative and Framework modes in version 8.
links:
  - title: Documentation
    url: https://reactrouter.com/
  - title: Picking a mode
    url: https://reactrouter.com/start/modes
  - title: API reference
    url: https://api.reactrouter.com/v8/
---

## Set up a router

### Data mode

#### Configure

```tsx
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

const router = createBrowserRouter([
  { path: '/', Component: Home },
  { path: 'about', Component: About }
])
```
<!-- {: data-highlight="createBrowserRouter("} -->

#### Mount

```tsx
createRoot(document.getElementById('root'))
  .render(<RouterProvider router={router} />)
```

`createBrowserRouter()` enables loaders, actions and fetchers. See [Data mode](https://reactrouter.com/start/data/custom).

### Declarative mode

```tsx
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router'

<BrowserRouter>
  <Routes>
    <Route path='/' element={<Home />} />
    <Route path='about' element={<About />} />
  </Routes>
</BrowserRouter>
```
<!-- {: data-highlight="<BrowserRouter>"} -->

Use `BrowserRouter` when a separate data layer handles fetching. See [Declarative mode](https://reactrouter.com/start/declarative/installation).

### Framework mode

#### Create a project

```sh
npx create-react-router@latest my-app
```
<!-- {: data-highlight="create-react-router"} -->

#### Define routes

```ts
import { index, route } from '@react-router/dev/routes'

export default [
  index('./home.tsx'),
  route('about', './about.tsx')
]
```
<!-- {: data-highlight="@react-router/dev/routes"} -->

Framework mode adds route modules, typed params and SSR. Templates hydrate with `HydratedRouter` from `react-router/dom`. See [Framework mode](https://reactrouter.com/start/framework/installation).

## Define routes

### Nested routes

#### Route config

```ts
createBrowserRouter([
  {
    path: 'dashboard',
    Component: Dashboard,
    children: [
      { path: 'settings', Component: Settings }
    ]
  }
])
```
<!-- {: data-highlight="children"} -->

#### Parent layout

```tsx
export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet />
    </div>
  )
}
```
<!-- {: data-highlight="<Outlet />"} -->

Child paths extend the parent path; children render into `<Outlet />`. See [Nested routes](https://reactrouter.com/start/data/routing#nested-routes).

### Index and layout routes

#### Data mode

```ts
createBrowserRouter([
  {
    Component: MarketingLayout,
    children: [
      { index: true, Component: Home },
      { path: 'contact', Component: Contact }
    ]
  }
])
```
<!-- {: data-highlight="index: true"} -->

#### Framework mode

```ts
import {
  index,
  layout,
  route
} from '@react-router/dev/routes'

export default [
  layout('./marketing.tsx', [
    index('./home.tsx'),
    route('contact', './contact.tsx')
  ])
]
```
<!-- {: data-highlight="layout("} -->

An index route renders at its parent's URL. A pathless layout nests children without adding a segment. See [Index routes](https://reactrouter.com/start/framework/routing#index-routes).

### Dynamic segments

#### Patterns

```ts
createBrowserRouter([
  { path: 'teams/:teamId', Component: Team },
  { path: ':lang?/docs', Component: Docs },
  { path: 'files/*', Component: Files }
])
```
<!-- {: data-highlight=":teamId; :lang?; *"} -->

#### Read params

```tsx
const { teamId } = useParams()
```
<!-- {: data-highlight="useParams("} -->

`?` makes a segment optional; `*` is read as `params['*']`. See [Dynamic segments](https://reactrouter.com/start/data/routing#dynamic-segments).

### Lazy routes

```ts
createBrowserRouter([
  {
    path: 'dashboard',
    lazy: async () => ({
      Component: (await import('./dashboard')).Dashboard,
      loader: (await import('./dashboard')).loader
    })
  }
])
```
<!-- {: data-highlight="lazy: async"} -->

Framework mode code-splits route modules without a `lazy` field. See [Custom framework](https://reactrouter.com/start/data/custom#3-lazy-loading).

## Navigate

### Links

#### Plain link

```tsx
<Link to='/teams/42'>Team 42</Link>
```
<!-- {: data-highlight="<Link"} -->

#### Active link

```tsx
<NavLink
  to='/teams'
  end
  className={({ isActive }) => (
    isActive ? 'active' : ''
  )}
>
  Teams
</NavLink>
```
<!-- {: data-highlight="isActive"} -->

`end` matches the exact URL; omit it to match descendants. Framework mode also accepts `prefetch`. See [Navigating](https://reactrouter.com/start/framework/navigating#navlink).

### Programmatic navigation

```tsx
const navigate = useNavigate()

navigate('/dashboard')
navigate('/login', { replace: true })

navigate(-1)
```
<!-- {: data-highlight="navigate("} -->

`replace` skips a history entry; `navigate(-1)` goes back. Read `state` with `useLocation()`. See [useNavigate](https://reactrouter.com/api/hooks/useNavigate).

### Search params

```tsx
const [params, setParams] = useSearchParams()

params.get('q')

setParams({ q: 'shoes' })
```
<!-- {: data-highlight="useSearchParams("} -->

Updates the query string without a document reload. See [useSearchParams](https://reactrouter.com/api/hooks/useSearchParams).

## Load data

### Loaders

#### Route

```ts
createBrowserRouter([
  {
    path: 'teams/:teamId',
    loader: ({ params }) => getTeam(params.teamId),
    Component: Team
  }
])
```
<!-- {: data-highlight="loader:"} -->

#### Component

```tsx
const team = useLoaderData()
```
<!-- {: data-highlight="useLoaderData("} -->

Loaders run before the route renders; return plain values. See [Data loading](https://reactrouter.com/start/data/data-loading).

### Framework loaders

```tsx
import type { Route } from './+types/team'

export async function loader({
  params
}: Route.LoaderArgs) {
  return getTeam(params.teamId)
}

export default function Team({
  loaderData
}: Route.ComponentProps) {
  return <h1>{loaderData.name}</h1>
}
```
<!-- {: data-highlight="Route.LoaderArgs"} -->

Generated `Route` types infer params and data; `clientLoader` runs only in the browser. See [Route modules](https://reactrouter.com/start/framework/route-module#loader).

### Throw errors and redirects

```ts
import { data, redirect } from 'react-router'

if (!team) throw data('Not Found', { status: 404 })

return redirect('/login')
```
<!-- {: data-highlight="data(; redirect("} -->

Thrown responses render the nearest error boundary; `redirect()` returns a 302. See [redirect](https://reactrouter.com/api/utils/redirect).

### Stream slow data

#### Loader

```ts
export async function loader() {
  const slow = fetchReviews()

  return {
    title: await fetchTitle(),
    slow
  }
}
```
<!-- {: data-highlight="const slow"} -->

#### Component

```tsx
<Suspense fallback={<p>Loading…</p>}>
  <Await resolve={loaderData.slow}>
    {(reviews) => <Reviews items={reviews} />}
  </Await>
</Suspense>
```
<!-- {: data-highlight="<Await"} -->

Return unawaited promises inside an object; `<Await>` reads them in `<Suspense>`. See [Streaming with Suspense](https://reactrouter.com/how-to/suspense).

## Submit forms

### Actions

#### Data mode

```ts
createBrowserRouter([
  {
    path: 'projects',
    action: async ({ request }) => {
      const form = await request.formData()

      return createProject({
        title: form.get('title')
      })
    },
    Component: NewProject
  }
])
```
<!-- {: data-highlight="request.formData()"} -->

#### Framework mode

```ts
import type { Route } from './+types/projects'

export async function action({
  request
}: Route.ActionArgs) {
  const form = await request.formData()

  return createProject({
    title: form.get('title')
  })
}
```

#### Form

```tsx
<Form method='post' action='/projects'>
  <input name='title' />
  <button>Create</button>
</Form>
```
<!-- {: data-highlight="<Form"} -->

`<Form>` posts `FormData` and revalidates loaders after a successful action. See [Actions](https://reactrouter.com/start/data/actions).

### Show action results

#### Data mode

```tsx
const actionData = useActionData()

{actionData?.error && <p>{actionData.error}</p>}
```
<!-- {: data-highlight="useActionData("} -->

#### Framework mode

```tsx
export default function NewProject({
  actionData
}: Route.ComponentProps) {
  return <p>{actionData?.error}</p>
}
```
<!-- {: data-highlight="actionData"} -->

Return validation errors from the action instead of throwing. See [useActionData](https://reactrouter.com/api/hooks/useActionData).

### Pending states

```tsx
const navigation = useNavigation()

navigation.state === 'submitting'
```
<!-- {: data-highlight="useNavigation("} -->

Check `navigation.formAction` when several forms share a page. See [useNavigation](https://reactrouter.com/api/hooks/useNavigation).

### Fetchers

#### Form

```tsx
const fetcher = useFetcher()

<fetcher.Form method='post' action='/tasks/1'>
  <input name='title' />
  <button>{fetcher.state === 'idle'
    ? 'Save'
    : 'Saving…'}</button>
</fetcher.Form>
```
<!-- {: data-highlight="<fetcher.Form"} -->

#### Imperative calls

```tsx
fetcher.load('/tasks/1')

fetcher.submit(
  { title: 'New' },
  { method: 'post' }
)
```
<!-- {: data-highlight="fetcher.submit("} -->

Fetchers mutate or load data without changing the URL or adding history entries. See [Fetchers](https://reactrouter.com/how-to/fetchers).

## Revalidate and handle errors

### Revalidate data

#### Manual

```tsx
const revalidator = useRevalidator()

revalidator.revalidate()
```
<!-- {: data-highlight="useRevalidator("} -->

#### Framework module

```ts
import type { ShouldRevalidateFunctionArgs } from 'react-router'

export function shouldRevalidate({
  formMethod,
  formAction,
  defaultShouldRevalidate
}: ShouldRevalidateFunctionArgs) {
  if (formMethod === 'POST' &&
      formAction?.endsWith('/analytics')) return false

  return defaultShouldRevalidate
}
```
<!-- {: data-highlight="shouldRevalidate("} -->

`shouldRevalidate` overrides defaults for one route; parent loaders still run. See [Revalidation](https://reactrouter.com/how-to/optimize-revalidation).

### Error boundaries

#### Route

```tsx
createBrowserRouter([
  {
    path: 'teams/:id',
    loader: teamLoader,
    errorElement: <TeamError />
  }
])
```
<!-- {: data-highlight="errorElement"} -->

#### Read the error

```tsx
const error = useRouteError()

if (isRouteErrorResponse(error)) {
  return <p>{error.status}</p>
}
```
<!-- {: data-highlight="isRouteErrorResponse("} -->

Errors bubble to the nearest `errorElement`. See [Route object](https://reactrouter.com/start/data/route-object).

### Route module boundaries

```tsx
export function ErrorBoundary() {
  const error = useRouteError()

  if (isRouteErrorResponse(error)) {
    return <p>{error.status} {error.data}</p>
  }

  throw error
}
```
<!-- {: data-highlight="ErrorBoundary"} -->

Framework route modules export `ErrorBoundary` instead of setting `errorElement`. See [Route module](https://reactrouter.com/start/framework/route-module#errorboundary).

## Also see

- [Load route data](./react-router-loader)
- [Submit a form](./react-router-form)
- [Update data without navigating](./react-router-fetcher)
- [Navigate from code](./react-router-navigate)
- [Handle route errors](./react-router-error-boundary)
- [Nest routes](./react-router-nested-routes)
- [Style active links](./react-router-navlink)
- [Redirect](./react-router-redirect)
- [Revalidate data](./react-router-revalidate)
