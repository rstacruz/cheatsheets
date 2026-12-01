---
title: Laravel
subtitle: PHP web application framework
logo: { src: /assets/logos/laravel.svg, mono: true }
category: C-like
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
last_verified_with: "Laravel 12.x."
tier: t2
fragments:
  - "php artisan"
  - "Route::get("
  - "Route::resource("
  - "view("
  - "{{ $name }}"
  - "@foreach"
  - "@csrf"
  - "findOrFail("
  - "where("
  - "with("
  - "Schema::create("
  - "$table->id()"
  - "make:migration"
  - "migrate:fresh"
  - "queue:work"
  - "RefreshDatabase"
keywords: [Laravel 12, Eloquent, Artisan, Blade, migrations]
intro: |
  [Laravel](https://laravel.com/) is a PHP web framework built around routing, Eloquent models, Blade templates, and Artisan commands.
links:
  - title: Laravel documentation
    url: https://laravel.com/docs/12.x
  - title: API documentation
    url: https://laravel.com/api/12.x
  - title: GitHub repository
    url: https://github.com/laravel/framework
---

## Get started
<!-- {: .-three-column} -->

### Create a project

```sh
composer create-project \
  laravel/laravel blog
cd blog
php artisan serve
```
<!-- {: data-highlight="composer create-project"} -->

The dev server listens on `http://127.0.0.1:8000`.

See: [Installation](https://laravel.com/docs/12.x/installation)

### Display a view

#### routes/web.php

```php
Route::view('/', 'welcome',
    ['name' => 'Taylor']);
```
<!-- {: data-highlight="Route::view("} -->

Browser-facing routes live in `routes/web.php`.

See: [View routes](https://laravel.com/docs/12.x/routing#view-routes)

### Make a model

```sh
php artisan make:model Post -m
php artisan migrate
```
<!-- {: data-highlight="make:model Post"} -->

The `-m` flag also generates a migration for the model.

See: [Generating model classes](https://laravel.com/docs/12.x/eloquent#generating-model-classes)

## Routing
<!-- {: .-three-column} -->

### HTTP verbs

```php
Route::get('/posts', fn () => 'list');
Route::post('/posts', fn () => 'saved');
Route::put('/posts/1',
    fn () => 'updated');
Route::delete('/posts/1',
    fn () => 'deleted');
```
<!-- {: data-highlight="Route::get; Route::post; Route::put; Route::delete"} -->

Closures are handy for small routes; controllers handle the rest.

See: [Available router methods](https://laravel.com/docs/12.x/routing#available-router-methods)

### Route parameters

```php
Route::get('/p/{id}',
    fn (string $id) => $id)
    ->whereNumber('id');
```
<!-- {: data-highlight="whereNumber("} -->

Parameters are passed by position; `whereNumber()` restricts them to digits.

See: [Regular expression constraints](https://laravel.com/docs/12.x/routing#parameters-regular-expression-constraints)

### Resource routes

```php
Route::resource('posts',
    PostController::class);
```
<!-- {: data-highlight="Route::resource("} -->

Maps the seven CRUD routes to one controller.

See: [Resource controllers](https://laravel.com/docs/12.x/controllers#resource-controllers)

### Named routes

#### Define

```php
Route::get('/posts', fn () => 'list')
    ->name('posts.index');
```
<!-- {: data-highlight="->name("} -->

#### Generate

```php
route('posts.index')
```
<!-- {: data-highlight="route("} -->

Named URLs keep links stable when paths change.

See: [Named routes](https://laravel.com/docs/12.x/routing#named-routes)

### Route groups

```php
Route::prefix('admin')
    ->middleware('auth')
    ->group(function () {
        Route::get('/p',
            fn () => 'admin');
    });
```
<!-- {: data-highlight="Route::prefix("} -->

Groups share prefixes, middleware, and name prefixes.

See: [Route groups](https://laravel.com/docs/12.x/routing#route-groups)

## Controllers
<!-- {: .-three-column} -->

### Generate controllers

```sh
php artisan make:controller \
  PostController --resource
php artisan make:controller \
  ContactController --invokable
```
<!-- {: data-highlight="--resource; --invokable"} -->

`--resource` creates CRUD methods; `--invokable` creates one `__invoke()`.

See: [Controllers](https://laravel.com/docs/12.x/controllers)

### Return a view

```php
public function index()
{
    return view('posts.index', [
        'posts' => Post::latest()->get(),
    ]);
}
```
<!-- {: data-highlight="view("} -->

The array becomes variables in the Blade template.

See: [Passing data to views](https://laravel.com/docs/12.x/views#passing-data-to-views)

### Implicit binding

```php
public function show(Post $post)
{
    return view('posts.show',
        compact('post'));
}
```
<!-- {: data-highlight="Post $post"} -->

A matching `{post}` route segment loads the model or returns 404.

See: [Implicit binding](https://laravel.com/docs/12.x/routing#implicit-binding)

### Inject a request

```php
public function store(Request $request)
{
    $title = $request->input('title');
}
```
<!-- {: data-highlight="$request->input("} -->

Laravel resolves type-hinted dependencies from the service container.

See: [Dependency injection](https://laravel.com/docs/12.x/controllers#dependency-injection-and-controllers)

## Eloquent
<!-- {: .-three-column} -->

### Query models

```php
Post::where('published', true)
    ->orderByDesc('created_at')
    ->limit(10)
    ->get();
```
<!-- {: data-highlight="where("} -->

Chained calls return a `Collection`, not an array.

See: [Retrieving models](https://laravel.com/docs/12.x/eloquent#retrieving-models)

### Find one record

```php
$post = Post::findOrFail($id);

$post = Post::firstWhere('slug', $slug);
```
<!-- {: data-highlight="findOrFail(; firstWhere("} -->

`findOrFail()` throws a 404 when the row is missing.

See: [Retrieving single models](https://laravel.com/docs/12.x/eloquent#retrieving-single-models)

### Create and update

```php
$post = Post::create(['title' => 'Hi']);

$post->update(['title' => 'Updated']);
```
<!-- {: data-highlight="create(; update("} -->

Mass assignment needs `$fillable` or `$guarded` on the model.

See: [Inserting and updating](https://laravel.com/docs/12.x/eloquent#inserting-and-updating-models)

### Relationships

#### app/Models/Post.php

```php
public function comments(): HasMany
{
    return $this->hasMany(Comment::class);
}
```
<!-- {: data-highlight="hasMany("} -->

#### app/Models/Comment.php

```php
public function post(): BelongsTo
{
    return $this->belongsTo(Post::class);
}
```
<!-- {: data-highlight="belongsTo("} -->

Define relationships as methods on the models.

See: [One to many](https://laravel.com/docs/12.x/eloquent-relationships#one-to-many)

### Eager loading

```php
$posts = Post::with('comments')->get();
```
<!-- {: data-highlight="with("} -->

Preloads related rows to avoid N+1 queries.

See: [Eager loading](https://laravel.com/docs/12.x/eloquent-relationships#eager-loading)

## Migrations

### Create a migration

```sh
php artisan make:migration create_posts_table
php artisan migrate
```
<!-- {: data-highlight="make:migration"} -->

Migrations run in filename order and track batches.

See: [Generating migrations](https://laravel.com/docs/12.x/migrations#generating-migrations)

### Define a table

```php
Schema::create('posts', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->foreignId('user_id')->constrained();
    $table->timestamps();
});
```
<!-- {: data-highlight="Schema::create("} -->

`constrained()` infers the referenced `users` table.

See: [Creating tables](https://laravel.com/docs/12.x/migrations#creating-tables)

### Add columns

```php
Schema::table('posts', function (Blueprint $table) {
    $table->text('body')->nullable();
    $table->index('title');
});
```
<!-- {: data-highlight="Schema::table("} -->

See: [Updating tables](https://laravel.com/docs/12.x/migrations#updating-tables)

### Roll back

#### Undo one migration

```sh
php artisan migrate:rollback --step=1
```
<!-- {: data-highlight="migrate:rollback"} -->

#### Rebuild everything

```sh
php artisan migrate:fresh --seed
```
<!-- {: data-highlight="migrate:fresh"} -->

`--seed` repopulates the tables after dropping them.

See: [Rolling back migrations](https://laravel.com/docs/12.x/migrations#rolling-back-migrations)

### Column types

#### Keys and strings

| Method                    | Column             |
| ------------------------- | ------------------ |
| `$table->id()`            | BIGINT primary key |
| `$table->string('title')` | VARCHAR            |
| `$table->text('body')`    | TEXT               |
<!-- {: .-headers} -->

#### Numbers and JSON

| Method                     | Column  |
| -------------------------- | ------- |
| `$table->integer('votes')` | INT     |
| `$table->boolean('flag')`  | BOOLEAN |
| `$table->json('data')`     | JSON    |
<!-- {: .-headers} -->

#### Dates

| Method                   | Column                |
| ------------------------ | --------------------- |
| `$table->timestamp('at')` | TIMESTAMP             |
| `$table->softDeletes()`   | nullable `deleted_at` |
<!-- {: .-headers} -->

See: [Available column types](https://laravel.com/docs/12.x/migrations#available-column-types)

## Blade
<!-- {: .-three-column} -->

### Echo data

```html
<h1>{{ $name }}</h1>
<div>{!! $body !!}</div>
```
<!-- {: data-highlight="{{ $name }}; {!! $body !!}"} -->

`{{ }}` escapes HTML; `{!! !!}` does not.

See: [Displaying data](https://laravel.com/docs/12.x/blade#displaying-data)

### Conditions and loops

```html
@if ($posts->isNotEmpty())
    @foreach ($posts as $post)
        <li>{{ $post->title }}</li>
    @endforeach
@endif
```
<!-- {: data-highlight="@if; @foreach"} -->

Blade directives compile to plain PHP and are cached.

See: [If statements](https://laravel.com/docs/12.x/blade#if-statements)

### Layouts

#### resources/views/layouts/app.blade.php

```html
<body>
    @yield('content')
</body>
```
<!-- {: data-highlight="@yield("} -->

#### resources/views/posts/index.blade.php

```html
@extends('layouts.app')

@section('content')
    <h1>Posts</h1>
@endsection
```
<!-- {: data-highlight="@extends("} -->

Child views fill sections defined by the layout.

See: [Template inheritance](https://laravel.com/docs/12.x/blade#layouts-using-template-inheritance)

### Components

#### resources/views/components/alert.blade.php

```html
<div {{ $attributes }}>{{ $slot }}</div>
```
<!-- {: data-highlight="{{ $attributes }}"} -->

#### Usage

```html
<x-alert class="p-4">Saved!</x-alert>
```
<!-- {: data-highlight="<x-alert"} -->

Components in `components/` are rendered with an `x-` prefix.

See: [Components](https://laravel.com/docs/12.x/blade#components)

### Forms

```html
<form method="POST" action="/posts">
    @csrf
    @method('PUT')
    <input name="title">
</form>
```
<!-- {: data-highlight="@csrf; @method("} -->

`@method()` spoofs PUT, PATCH, or DELETE in HTML forms.

See: [Method field](https://laravel.com/docs/12.x/blade#method-field)

## Artisan
<!-- {: .-three-column} -->

### Discover commands

```sh
php artisan list
php artisan help make:model
```
<!-- {: data-highlight="php artisan list"} -->

Every command has a `help` screen with its options.

See: [Artisan console](https://laravel.com/docs/12.x/artisan)

### Generate code

```sh
php artisan make:controller \
  PostController --resource
php artisan make:request StorePostRequest
```
<!-- {: data-highlight="make:controller; make:request"} -->

Generators write class stubs into `app/`.

See: [Generating controllers](https://laravel.com/docs/12.x/controllers)

### Inspect routes

```sh
php artisan route:list --path=posts
```
<!-- {: data-highlight="route:list"} -->

Add `-v` to show the middleware on each route.

See: [Listing routes](https://laravel.com/docs/12.x/routing#listing-your-routes)

### Clear caches

```sh
php artisan optimize:clear
php artisan config:clear
php artisan route:clear
```
<!-- {: data-highlight="optimize:clear; config:clear; route:clear"} -->

`optimize:clear` clears every framework cache at once.

See: [Optimization](https://laravel.com/docs/12.x/deployment#optimization)

### Tinker

```sh
php artisan tinker
```
<!-- {: data-highlight="tinker"} -->

A REPL with access to models, jobs, and the container.

See: [Tinker](https://laravel.com/docs/12.x/artisan#tinker)

## Validation

### Validate input

```php
$validated = $request->validate([
    'title' => 'required|max:255',
    'body' => 'required',
]);
```
<!-- {: data-highlight="->validate("} -->

Failed validation redirects back with errors and old input.

See: [Validation quickstart](https://laravel.com/docs/12.x/validation#validation-quickstart)

### Form requests

```php
public function rules(): array
{
    return ['title' => ['required', 'string']];
}
```
<!-- {: data-highlight="rules(): array"} -->

Type-hint the request in a controller to validate input automatically.

See: [Form request validation](https://laravel.com/docs/12.x/validation#form-request-validation)

### Common rules

#### Presence

| Rule        | Effect                  |
| ----------- | ----------------------- |
| `required`  | Field must be present   |
| `nullable`  | Allow `null` values     |
| `sometimes` | Validate only if present |
| `bail`      | Stop on first failure   |
<!-- {: .-headers} -->

#### Format

| Rule                | Effect                  |
| ------------------- | ----------------------- |
| `email`             | Valid email address     |
| `integer`           | Whole number            |
| `min:3`             | Minimum length or value |
| `max:255`           | Maximum length or value |
| `unique:posts,slug` | No duplicate in a table |
| `exists:users,id`   | Row must exist          |
<!-- {: .-headers} -->

Rules may be pipe-separated strings or arrays.

See: [Available validation rules](https://laravel.com/docs/12.x/validation#available-validation-rules)

## Queues

### Define a job

#### Generate

```sh
php artisan make:job SendEmail
```
<!-- {: data-highlight="make:job"} -->

#### Handle

```php
class SendEmail implements ShouldQueue
{
    public function handle(): void
    {
    }
}
```
<!-- {: data-highlight="implements ShouldQueue"} -->

`ShouldQueue` makes the job run asynchronously.

See: [Creating jobs](https://laravel.com/docs/12.x/queues#creating-jobs)

### Dispatch a job

```php
SendEmail::dispatch($user);
```
<!-- {: data-highlight="::dispatch("} -->

Dispatching writes the job to the configured queue driver.

See: [Dispatching jobs](https://laravel.com/docs/12.x/queues#dispatching-jobs)

### Run a worker
![A dispatched job moves through a queue store to a worker, with exhausted jobs going to a failed-jobs store](/assets/illustrations/laravel-queue-job.svg "Dispatch, queue store, worker, and failures at a glance.")
<!-- {: .-figure } -->

```sh
php artisan queue:work --tries=3
```
<!-- {: data-highlight="queue:work"} -->

A worker keeps polling the queue until it is stopped.

See: [Running the queue worker](https://laravel.com/docs/12.x/queues#running-the-queue-worker)

### Retry failures

#### List

```sh
php artisan queue:failed
```
<!-- {: data-highlight="queue:failed"} -->

#### Retry all

```sh
php artisan queue:retry all
```
<!-- {: data-highlight="queue:retry"} -->

Exhausted jobs land in `failed_jobs` until retried.

See: [Dealing with failed jobs](https://laravel.com/docs/12.x/queues#dealing-with-failed-jobs)

## Testing

### Run tests

```sh
php artisan test
```
<!-- {: data-highlight="php artisan test"} -->

Runs the Pest or PHPUnit suite with Laravel's test helpers.

See: [Running tests](https://laravel.com/docs/12.x/testing#running-tests)

### HTTP assertions

```php
$this->get('/posts')
    ->assertOk()
    ->assertSee('Posts');
```
<!-- {: data-highlight="assertOk(; assertSee("} -->

Responses expose status, header, and content assertions.

See: [HTTP tests](https://laravel.com/docs/12.x/http-tests#available-assertions)

### Database state

```php
use Illuminate\Foundation\Testing\RefreshDatabase;

pest()->use(RefreshDatabase::class);

test('a post is stored', function () {
    Post::create(['title' => 'Hello']);

    $this->assertDatabaseHas('posts', [
        'title' => 'Hello',
    ]);
});
```
<!-- {: data-highlight="RefreshDatabase"} -->

`RefreshDatabase` keeps each test's database changes isolated.

See: [Resetting the database](https://laravel.com/docs/12.x/database-testing#resetting-the-database-after-each-test)

### Authenticate

```php
$this->actingAs($user)
    ->get('/dashboard')
    ->assertOk();
```
<!-- {: data-highlight="actingAs("} -->

`actingAs()` authenticates a user for the request.

See: [Authenticating](https://laravel.com/docs/12.x/http-tests#session-and-authentication)

## Also see

[PHP cheatsheet](./php)
<!-- {: .-crosslink} -->

[SQL cheatsheet](./sql)
<!-- {: .-crosslink} -->

[Laravel Blade cheatsheet](./laravel-blade)
<!-- {: .-crosslink} -->
