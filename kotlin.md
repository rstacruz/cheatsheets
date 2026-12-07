---
title: Kotlin
subtitle: JVM programming language
logo: { src: /assets/logos/kotlin.svg }
category: C-like
created_at: 2018-12-06
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Kotlin 2.5.0."
tier: t3
fragments:
  - "val"
  - "var"
  - "fun"
  - "data class"
  - "when"
  - "?."
  - "?:"
  - "!!"
  - "listOf"
  - "mapOf"
  - "filter"
  - "map"
  - "forEach"
  - "companion object"
keywords:
  - Variables
  - Null safety
  - Collections
  - Functions
  - Classes
  - Lambdas
prism_languages: [kotlin]
intro: |
  [Kotlin](https://kotlinlang.org/) is a statically typed language targeting the JVM, Android, and multiplatform projects. This reference covers the essentials.
links:
  - title: Kotlin documentation
    url: https://kotlinlang.org/docs/home.html
  - title: Kotlin playground
    url: https://play.kotlinlang.org/
---

## Variables

<!-- {: .-three-column} -->

### Mutability

```kotlin
var mutableString: String = "Adam"
val immutableString: String = "Adam"
val inferredString = "Adam"
```
<!-- {: data-highlight="var; val"} -->

Use `var` for values that change, `val` for read-only ones. Types are inferred unless annotated.

See: [Variables](https://kotlinlang.org/docs/basic-syntax.html#variables)

### Strings

#### Templates

```kotlin
val name = "Adam"
val greeting = "Hello, " + name
val template = "Hello, $name"
val upper = "Hi, ${name.uppercase()}"
```
<!-- {: data-highlight="$name"} -->

#### Multiline

```kotlin
val raw = """
  Hi, $name
""".trimIndent()
```
<!-- {: data-highlight="trimIndent()"} -->

#### Multi-dollar

```kotlin
val json = $$"""{ "id": $${id} }"""
```
<!-- {: data-highlight="$$"} -->

String templates interpolate values with `$name` or `${expression}`.

Triple-quoted strings keep escapes and layout literal; `trimIndent()` strips shared indentation.

`$$` sets how many dollars start an interpolation, for text like JSON.

See: [String templates](https://kotlinlang.org/docs/strings.html#string-templates), [Multiline strings](https://kotlinlang.org/docs/strings.html#multiline-strings), [Multi-dollar interpolation](https://kotlinlang.org/docs/strings.html#multi-dollar-string-interpolation)

### Numbers

```kotlin
val intNum = 10
val doubleNum = 10.0
val longNum = 10L
val floatNum = 10.0F
```
<!-- {: data-highlight="10L; 10.0F"} -->

See: [Numbers](https://kotlinlang.org/docs/numbers.html)

### Booleans

```kotlin
val isReady = true
val isBusy = false
val andCondition = isReady && isBusy
val orCondition = isReady || isBusy
```
<!-- {: data-highlight="&&; ||"} -->

See: [Booleans](https://kotlinlang.org/docs/booleans.html)

### Companion objects

```kotlin
class Person {
    companion object {
        const val NAME_KEY = "name_key"
    }
}

val key = Person.NAME_KEY
```

<!-- {: data-highlight="Person.NAME_KEY"} -->

Members are accessed through the class name, like statics in Java. Use `const val` for compile-time constants; Kotlin 2.5.0 also allows `.trim()` and `.uppercase()` in initializers.

See: [Companion objects](https://kotlinlang.org/docs/object-declarations.html#companion-objects), [Compile-time constants](https://kotlinlang.org/docs/properties.html#compile-time-constants)

## Null safety

### Nullable types

```kotlin
val cannotBeNull: String = null  // compile error
val canBeNull: String? = null    // ok
```
<!-- {: data-highlight="String?"} -->

A `?` after the type marks it as nullable; non-nullable types reject `null`.

See: [Null safety](https://kotlinlang.org/docs/null-safety.html)

### Checking for null

```kotlin
val name: String? = "Adam"

if (name != null) {
    print("Length: ${name.length}")
} else {
    print("String is null")
}
```

<!-- {: data-highlight='"Length: ${name.length}"'} -->

After the null check, `name` is smart-cast to a non-nullable `String`.

See: [Checking for null](https://kotlinlang.org/docs/null-safety.html#check-for-null-with-the-if-conditional)

### Safe call operator

```kotlin
val length: Int? = name?.length
val head: String? = person?.department?.head?.name
```
<!-- {: data-highlight="?."} -->

`?.` returns `null` instead of throwing when the receiver is null.

See: [Safe calls](https://kotlinlang.org/docs/null-safety.html#safe-call-operator)

### Elvis operator

```kotlin
val length: Int = name?.length ?: 0
val head: String = person?.department?.head?.name ?: ""
val upper: String = name?.uppercase().orEmpty()  // "" if null
```
<!-- {: data-highlight="?:"} -->

`?:` returns the left side when it isn't null, the right side otherwise. `orEmpty()` is shorthand for `?: ""`.

See: [Elvis operator](https://kotlinlang.org/docs/null-safety.html#elvis-operator)

### Not-null assertion

```kotlin
val length: Int = name!!.length
```
<!-- {: data-highlight="!!"} -->

`!!` throws a `NullPointerException` when the value is null. Prefer `?.`, `?:`, or `requireNotNull()`.

See: [Not-null assertion](https://kotlinlang.org/docs/null-safety.html#not-null-assertion-operator)

### Safe casts

```kotlin
// Returns null instead of throwing ClassCastException
val car: Car? = input as? Car
```
<!-- {: data-highlight="as?"} -->

See: [Safe casts](https://kotlinlang.org/docs/null-safety.html#safe-casts)

## Collections

### Creation

```kotlin
val numArray = arrayOf(1, 2, 3)
val numList = listOf(1, 2, 3)
val numSet = setOf(1, 2, 3)
val mutableNumList = mutableListOf(1, 2, 3)
```
<!-- {: data-highlight="arrayOf; listOf; setOf; mutableListOf"} -->

See: [Constructing collections](https://kotlinlang.org/docs/constructing-collections.html)

### Accessing

```kotlin
val byIndex = numList[0]                 // throws if empty
val first = numList.first()              // throws if empty
val firstOrNull = numList.firstOrNull()  // null if empty
val last = numList.last()
```
<!-- {: data-highlight="first; firstOrNull"} -->

See: [Retrieving elements](https://kotlinlang.org/docs/collection-elements.html)

### Maps

```kotlin
val faceCards = mutableMapOf("Jack" to 11, "Queen" to 12)
val jackValue = faceCards["Jack"]  // 11, or null if missing
faceCards["Ace"] = 1

val immutableMap = mapOf("Jack" to 11, "Queen" to 12)
```
<!-- {: data-highlight="mutableMapOf; mapOf"} -->

Reads return `null` for missing keys; `getValue()` throws instead.

See: [Map operations](https://kotlinlang.org/docs/map-operations.html)

### Collection mutability

```kotlin
val immutableList = listOf(1, 2, 3)
val mutableList = immutableList.toMutableList()

val immutableMap = mapOf("Jack" to 11, "Queen" to 12)
val mutableMap = immutableMap.toMutableMap()
```
<!-- {: data-highlight="toMutableList(); toMutableMap()"} -->

`listOf()` and `mapOf()` are read-only; use the `mutable*` builders to add, set, or remove.

See: [Read-only and mutable collections](https://kotlinlang.org/docs/collections-overview.html#read-only-and-mutable-collections)

### Iterating

```kotlin
for (item in myList) {
    print(item)
}

myList.forEach {
    print(it)
}

myList.forEachIndexed { index, item ->
    print("Item at $index is: $item")
}
```
<!-- {: data-highlight="forEach; forEachIndexed"} -->

See: [Iterators](https://kotlinlang.org/docs/iterators.html)

### Filtering & searching

```kotlin
val evens = numList.filter { it % 2 == 0 }
val hasEven = numList.any { it % 2 == 0 }
val allOdd = numList.all { it % 2 != 0 }
val noEvens = numList.none { it % 2 == 0 }
val firstEven = numList.first { it % 2 == 0 }  // throws if none
val firstEvenOrNull = numList.firstOrNull { it % 2 == 0 }
```
<!-- {: data-highlight="filter; any; all; none"} -->

`it` is the implicit name of a lambda's single parameter.

See: [Filtering collections](https://kotlinlang.org/docs/collection-filtering.html)

### Transforming & grouping

```kotlin
data class Item(val name: String, val price: Int)

val items = listOf(Item("Coffee", 3), Item("Tea", 2))

val menu = items.map { "${it.name} - ${it.price}" }
val byName = items.groupBy { it.name }
val sorted = items.sortedByDescending { it.price }
val total = items.sumOf { it.price }
```
<!-- {: data-highlight="map; groupBy; sortedByDescending; sumOf"} -->

See: [Transformations](https://kotlinlang.org/docs/collection-transformations.html), [Grouping](https://kotlinlang.org/docs/collection-grouping.html), [Ordering](https://kotlinlang.org/docs/collection-ordering.html)

## Functions

### Parameters & return types

#### Block body

```kotlin
fun printName(name: String) {
    print(name)
}

fun getGreeting(person: Person): String {
    return "Hello, ${person.name}"
}
```

#### Expression body

```kotlin
fun getGreeting(person: Person) = "Hello, ${person.name}"
```

Block bodies only need a return type when they return a value; expression bodies infer it.

See: [Functions](https://kotlinlang.org/docs/functions.html)

### Higher-order functions

```kotlin
fun callbackIfTrue(condition: Boolean, callback: () -> Unit) {
    if (condition) {
        callback()
    }
}

callbackIfTrue(someBoolean) {
    print("Condition was true")
}
```
<!-- {: data-highlight="() -> Unit"} -->

Functions are values: `() -> Unit` is a function type that callback parameters accept.

See: [Higher-order functions](https://kotlinlang.org/docs/lambdas.html#higher-order-functions)

### Extension functions

```kotlin
fun Int.timesTwo(): Int {
    return this * 2
}

val four = 2.timesTwo()
```
<!-- {: data-highlight="Int.timesTwo()"} -->

Extensions add method-like call syntax without modifying the type; calls are resolved statically.

See: [Extensions](https://kotlinlang.org/docs/extensions.html)

### Default parameters

```kotlin
fun getGreeting(person: Person, intro: String = "Hello,"): String {
    return "$intro ${person.name}"
}

// Returns "Hello, Adam"
val hello = getGreeting(Person("Adam"))

// Returns "Welcome, Adam"
val welcome = getGreeting(Person("Adam"), "Welcome,")
```
<!-- {: data-highlight='= "Hello,"'} -->

See: [Default arguments](https://kotlinlang.org/docs/functions.html#parameters-with-default-values)

### Named parameters

```kotlin
class Person(val name: String = "", val age: Int = 0)

// All valid
val a = Person()
val b = Person("Adam", 100)
val c = Person(name = "Adam", age = 100)
val d = Person(age = 100)
val e = Person(age = 100, name = "Adam")
```
<!-- {: data-highlight="name =; age ="} -->

See: [Named arguments](https://kotlinlang.org/docs/functions.html#named-arguments)

### Companion functions

```kotlin
class Logger(val tag: String) {
    companion object {
        fun create(tag: String): Logger {
            return Logger(tag)
        }
    }
}

val log = Logger.create("app")
```
<!-- {: data-highlight="Logger.create"} -->

`Logger.create()` is called on the class, like a static factory method in Java. Add `@JvmStatic` so Java can call it as `Logger.create("app")`.

See: [Companion objects](https://kotlinlang.org/docs/object-declarations.html#companion-objects)

## Classes

### Primary constructor

```kotlin
class Person(val name: String, val age: Int)

val adam = Person("Adam", 100)
```
<!-- {: data-highlight="val name: String"} -->

Constructor parameters marked `val` or `var` become properties.

See: [Primary constructor](https://kotlinlang.org/docs/classes.html#primary-constructor)

### Secondary constructors

#### Delegating constructor

```kotlin
class Person(val name: String) {
    private var age: Int? = null

    constructor(name: String, age: Int) : this(name) {
        this.age = age
    }
}
```

<!-- {: data-highlight="constructor"} -->

#### Default parameters

```kotlin
class Person(val name: String, val age: Int? = null)
```
<!-- {: data-highlight="Int? = null"} -->

Secondary constructors delegate to the primary one with `: this(...)`; default parameters often replace them.

See: [Secondary constructors](https://kotlinlang.org/docs/classes.html#secondary-constructors)

### Inheritance & implementation

```kotlin
open class Vehicle
class Car : Vehicle()

interface Runner {
    fun run()
}

class Machine : Runner {
    override fun run() {
        print("Running")
    }
}
```

<!-- {: data-highlight="override"} -->

Classes are final by default; mark them `open` to allow subclassing. Interfaces are implemented with `:`.

See: [Inheritance](https://kotlinlang.org/docs/inheritance.html), [Interfaces](https://kotlinlang.org/docs/interfaces.html)

## Control flow

### If statements

```kotlin
if (isDone) {
    print("Done")
} else {
    print("Pending")
}

val label = if (isDone) "Done" else "Pending"
```
<!-- {: data-highlight="if (isDone)"} -->

`if` is an expression: it returns the value of the taken branch.

See: [If expression](https://kotlinlang.org/docs/control-flow.html#if-expression)

### For loops

```kotlin
for (i in 0..10) { }              // 0 to 10, inclusive
for (i in 0 until 10) { }         // 0 to 9
for (i in 0..<10) { }             // 0 to 9, same as until
for (i in 10 downTo 0 step 2) { }  // 10, 8, 6, ...
(0..10).forEach { }
```
<!-- {: data-highlight="until; ..<; downTo; step"} -->

See: [For loops](https://kotlinlang.org/docs/control-flow.html#for-loops)

### When statements

#### With a subject

```kotlin
enum class Direction { NORTH, SOUTH, EAST, WEST }

when (direction) {
    Direction.NORTH -> print("North")
    Direction.SOUTH -> print("South")
    Direction.EAST, Direction.WEST -> print("East or West")
}
```
<!-- {: data-highlight="when (direction)"} -->

#### Without a subject

```kotlin
when {
    x > 0 -> print("Positive")
    x < 0 -> print("Negative")
    else -> print("Zero")
}
```
<!-- {: data-highlight="when {"} -->

#### With guards

```kotlin
fun label(value: Any): String = when (value) {
    is String if value.isNotBlank() -> value
    is Int if value > 0 -> "positive"
    else -> "other"
}
```
<!-- {: data-highlight="if value.isNotBlank()"} -->

A guard adds an `if` condition to a branch; it requires a subject.

`when` matches by value, type, or condition. With no argument it acts like if/else-if; as an expression it must be exhaustive.

See: [When expressions](https://kotlinlang.org/docs/control-flow.html#when-expressions-and-statements)

### While loops

```kotlin
while (x > 0) {
    x--
}

do {
    x--
} while (x > 0)
```
<!-- {: data-highlight="while; do"} -->

See: [While loops](https://kotlinlang.org/docs/control-flow.html#while-loops)

## Destructuring declarations

### Objects & lists

#### Data classes

```kotlin
data class Person(val name: String, val age: Int)

val person = Person("Adam", 100)
val (name, age) = person
```
<!-- {: data-highlight="data class"} -->

#### Pairs & arrays

```kotlin
val pair = Pair(1, 2)
val (first, second) = pair

val coordinates = arrayOf(1, 2, 3)
val (x, y, z) = coordinates
```
<!-- {: data-highlight="val (first, second); val (x, y, z)"} -->

#### Maps

```kotlin
val scores = mapOf("Adam" to 100)
for ((key, value) in scores) {
    print("$key = $value")
}
```
<!-- {: data-highlight="for ((key, value) in scores)"} -->

Position-based destructuring reads `componentN()` functions, so it works with data classes, pairs, arrays, and map entries.

Kotlin 2.5.0 supports `(val name, val age) = person`, which binds by property name; `val (name, age) = person` stays positional.

See: [Destructuring declarations](https://kotlinlang.org/docs/destructuring-declarations.html), [Name-based destructuring](https://kotlinlang.org/docs/destructuring-declarations.html#name-based-destructuring)

### ComponentN functions

```kotlin
class Person(val name: String, val age: Int) {
    operator fun component1(): String {
        return name
    }

    operator fun component2(): Int {
        return age
    }
}
```
<!-- {: data-highlight="component1; component2"} -->

Declare `operator fun componentN()` to make a class destructurable. `data class` generates them for you.

See: [Destructuring declarations](https://kotlinlang.org/docs/destructuring-declarations.html)

## Also see

<!-- {: .-one-column} -->

- [Kotlin documentation](https://kotlinlang.org/docs/home.html) _(kotlinlang.org)_
- [Kotlin API reference](https://kotlinlang.org/api/core/kotlin-stdlib/) _(kotlinlang.org)_
- [Idioms](https://kotlinlang.org/docs/idioms.html) _(kotlinlang.org)_
- [Kotlin playground](https://play.kotlinlang.org/) _(play.kotlinlang.org)_
- [Kotlin GitHub repository](https://github.com/JetBrains/kotlin) _(github.com)_
