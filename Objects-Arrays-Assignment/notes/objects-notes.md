Section A: Objects - Complete Deep Dive

A.1 What Are Objects?
Objects are collections of key-value pairs where keys are strings (or Symbols) and values can
be any data type including other objects, arrays, or functions.

Basic Object Syntax:
const person = {
name: &quot;John&quot;,
age: 30,
city: &quot;Bangalore&quot;
};

## A.2 Object Creation Methods

### Method 1: Object Literal (Most Common)

```js
const student = {
  name: "Alice",
  age: 22,
  course: "MERN Stack"
};

Explanation:

The object literal syntax is the simplest and most commonly used way to create objects in JavaScript.

🔹 How it works:

Curly braces {} are used to define an object.

Data is stored in key–value pairs.

Each property consists of:

A key (e.g., name)

A value (e.g., "Alice")

## Method 2: Object Constructor

```js
const person = new Object();

person.name = "Bob";
person.age = 25;

Explanation:

This method creates an object using the built-in Object constructor.

 How it works:

new Object() creates an empty object.

Properties are then added using dot notation.


Method 3: Object.create()

## Method 3: Object.create() (Using Prototype)

```js
const prototype = {
  greet: function() {
    console.log("Hello!");
  }
};

const obj = Object.create(prototype);
obj.name = "Charlie";


Explanation:

Object.create() creates a new object and sets its prototype to the object you pass as an argument.

🔹 How it works:

prototype contains shared properties or methods.

Object.create(prototype) creates a new object.

The new object inherits from prototype.

obj.name = "Charlie" adds its own property.

Method 4: Constructor Function

## Method 4: Constructor Function

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person1 = new Person("David", 28);

Explanation:

A constructor function is used to create multiple objects with the same structure.

 How it works:

Person is a function intended to be used with the new keyword.

When new Person("David", 28) is called:

A new empty object is created.

this refers to that new object.

Properties (name, age) are assigned.

The object is returned automatically.

Method 5: ES6 Class Syntax

## Method 5: ES6 Class

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const person2 = new Person("Eve", 30);

Explanation:

ES6 class syntax provides a clean and modern way to create objects and implement object-oriented programming in JavaScript.

🔹 How it works:

class Person defines a blueprint.

The constructor() method runs when a new object is created.

this refers to the new instance.

new Person("Eve", 30) creates a new object.




// A.3 Accessing Object Properties

## Dot Notation

```js
const user = { name: "John", age: 30 };

console.log(user.name); // "John"

## Dot Notation

```js
const user = { name: "John", age: 30 };

console.log(user.name); // "John"

// When to Use Dot Notation:

When the property name is known and fixed.

When the property name is a valid JavaScript identifier (no spaces or special characters).


## Bracket Notation

```js
const user = { name: "John", age: 30 };

console.log(user["name"]); // "John"

// Useful for dynamic property access
const prop = "age";
console.log(user[prop]); // 30

Explanation:

Bracket notation is used to access object properties using square brackets [].

🔹 How it works:

The property name is passed as a string inside brackets.

user["name"] returns "John".

## When to Use Bracket Notation

Use **bracket notation (`[]`)** in the following cases:

### 1️. Property Name Has Spaces or Special Characters

```js
const user = { "full name": "John Doe" };

console.log(user["full name"]); // "John Doe"


## Property Name is Stored in a Variable

When the property name is stored inside a variable, you must use **bracket notation**.

### Example:

```js
const user = { name: "John", age: 30 };

const key = "age";

console.log(user[key]); // 30

Explanation:

key stores the string "age".

user[key] accesses the property dynamically.

JavaScript evaluates the value inside the brackets.

## Property Name is a Number

When an object property name is a **number**, you must use **bracket notation** to access it.

### Example:

```js
const obj = {
  1: "One",
  2: "Two"
};

console.log(obj[1]); // "One"
console.log(obj[2]); // "Two"

Explanation:

In JavaScript, numeric property names are automatically converted to strings.

So 1 becomes "1" internally.

Bracket notation correctly accesses these properties.


// A.4 Adding, Modifying, and Deleting Properties

## Explanation: Adding, Modifying, and Deleting Object Properties

```js
const person = { name: "John" };

// Adding
person.age = 30;
person["city"] = "Mumbai";

// Modifying
person.name = "Jane";

// Deleting
delete person.age;

1. Adding Properties

Objects in JavaScript are dynamic, meaning new properties can be added at any time.

person.age = 30 adds a new property using dot notation.

person["city"] = "Mumbai" adds a new property using bracket notation.

After adding:

{
  name: "John",
  age: 30,
  city: "Mumbai"
}

2. Modifying Properties

If a property already exists, assigning a new value updates it.

person.name = "Jane" changes "John" to "Jane".

After modifying:

{
  name: "Jane",
  age: 30,
  city: "Mumbai"
}

3. Deleting Properties

The delete keyword removes a property from the object.

delete person.age removes the age property completely.

After deleting:

{
  name: "Jane",
  city: "Mumbai"
}


// A.5 Object Methods

## Objects with Methods (Functions as Properties)

```js
const calculator = {
  add: function(a, b) {
    return a + b;
  },

  subtract(a, b) { // ES6 shorthand
    return a - b;
  }
};

console.log(calculator.add(5, 3)); // 8

Explanation:

Objects in JavaScript can store functions as properties.
When a function is inside an object, it is called a method.

Method 1: Traditional Function Syntax
add: function(a, b) {
  return a + b;
}

add is the method name.

It takes parameters a and b.

Returns their sum.

 Method 2: ES6 Shorthand Method Syntax
subtract(a, b) {
  return a - b;
}

Shorter syntax introduced in ES6.

Function keyword is not required.

Works the same as the traditional method syntax.

 Calling a Method
calculator.add(5, 3); // 8

Use dot notation to access the method.

Pass arguments inside parentheses.

The method executes and returns the result.


// A.6 The this Keyword in Objects

## The `this` Keyword in Objects

The `this` keyword refers to the **object that is executing the current function**.

---

###  Example (Regular Function)

```js
const person = {
  name: "John",
  greet: function() {
    console.log("Hello, I am " + this.name);
  }
};

person.greet(); // "Hello, I am John"

Explanation:

greet() is a method of person.

When person.greet() is called:

this refers to the person object.

So this.name becomes "John".


// A.7 Object Built-in Methods

## `Object.keys()`

`Object.keys()` returns an **array of an object's own property names (keys)**.

---

### Example:

```js
const person = { name: "John", age: 30, city: "Delhi" };

console.log(Object.keys(person));
// ["name", "age", "city"]

Explanation:

Object.keys(person) extracts all enumerable own properties from the object.

It returns them as an array of strings.

Only the object's own properties are included (not inherited ones).

1.Looping Through Object Properties

Object.keys(person).forEach(key => {
  console.log(key, person[key]);
});
2️. Counting Properties

console.log(Object.keys(person).length); // 3


## `Object.values()`

`Object.values()` returns an **array of an object's own property values**.

---

### Example:

```js
const person = { name: "John", age: 30, city: "Delhi" };

console.log(Object.values(person));
// ["John", 30, "Delhi"]

Explanation:

Object.values(person) extracts all enumerable own property values.

The values are returned in the same order as the keys.

It does not include properties from the prototype chain


## `Object.entries()`

`Object.entries()` returns an **array of key–value pairs** from an object.

Each element in the returned array is itself an array:


---

### Example:

```js
const person = { name: "John", age: 30 };

console.log(Object.entries(person));
// [["name", "John"], ["age", 30]]

Explanation:

Converts an object into an array of [key, value] pairs.

Only includes the object's own enumerable properties.

The order follows the same order as Object.keys().


## `Object.assign()`

`Object.assign()` is used to **copy properties from one or more source objects into a target object**.

---

### Example:

```js
const target = { a: 1 };
const source = { b: 2, c: 3 };

Object.assign(target, source);

console.log(target);
// { a: 1, b: 2, c: 3 }

## `Object.assign()`

`Object.assign()` is used to **copy properties from one or more source objects into a target object**.

---

### Example:

```js
const target = { a: 1 };
const source = { b: 2, c: 3 };

Object.assign(target, source);

console.log(target);
// { a: 1, b: 2, c: 3 }

## `Object.freeze()`

`Object.freeze()` is used to **prevent any modifications to an object**.

Once an object is frozen:
-  You cannot add new properties  
-  You cannot delete properties  
-  You cannot modify existing properties  

---

### Example:

```js
const obj = { name: "John" };

Object.freeze(obj);

obj.name = "Jane"; // No effect
console.log(obj.name); 
// "John"


## `Object.seal()`

`Object.seal()` prevents adding or deleting properties from an object,  
but **allows modification of existing properties**.

---

### Example:

```js
const obj = { name: "John" };

Object.seal(obj);

obj.name = "Jane"; //  Works (modification allowed)
obj.age = 30;      //  Not added
delete obj.name;   //  Not deleted

console.log(obj);
// { name: "Jane" }


## `Object.seal()`

`Object.seal()` prevents adding or deleting properties from an object,  
but **allows modification of existing properties**.

---

### Example:

```js
const obj = { name: "John" };

Object.seal(obj);

obj.name = "Jane"; //  Works (modification allowed)
obj.age = 30;      //  Not added
delete obj.name;   //  Not deleted

console.log(obj);
// { name: "Jane" }

## `hasOwnProperty()`

`hasOwnProperty()` checks whether an object contains a **specific property as its own property**  
(not inherited from its prototype).

---

### Example:

```js
const person = { name: "John" };

console.log(person.hasOwnProperty("name")); // true
console.log(person.hasOwnProperty("age"));  // false

Explanation:

Returns true if the property exists directly on the object.

Returns false if:

The property does not exist

The property exists but is inherited from the prototype


## `Object.getOwnPropertyNames()`

`Object.getOwnPropertyNames()` returns an array of **all own property names** of an object,  
including **non-enumerable properties**.

---

### Example:

```js
const obj = { a: 1, b: 2 };

console.log(Object.getOwnPropertyNames(obj));
// ["a", "b"]

Explanation:

Returns all own properties (not inherited).

Includes:

 Enumerable properties

 Non-enumerable properties

Does not include properties from the prototype chain.


// A.8 Checking Property Existence

## Ways to Check if a Property Exists in an Object

```js
const person = { name: "John", age: 30 };

// Method 1: hasOwnProperty
console.log(person.hasOwnProperty("name")); // true

// Method 2: in operator
console.log("name" in person); // true

// Method 3: undefined check
console.log(person.name !== undefined); // true

hasOwnProperty()

Checks only own properties.

Does NOT check prototype properties.

person.hasOwnProperty("name"); // true

✔ Best when you want to ensure the property belongs directly to the object.

 2️. in Operator

Checks both own properties and inherited properties.

"name" in person; // true

Example with prototype:

console.log("toString" in person); // true (inherited)
console.log(person.hasOwnProperty("toString")); // false

✔ Useful when you just need to know if the property exists anywhere in the object chain.

3. undefined Check
person.name !== undefined; // true

⚠ Problem:
If a property exists but its value is actually undefined, this method fails.

const obj = { value: undefined };

console.log(obj.value !== undefined); // false 
console.log("value" in obj); // true 


// A.9 Object Destructuring


## Object Destructuring

Destructuring allows you to **extract properties from objects into variables** in a clean and readable way.

---

### Example Object

```js
const person = { name: "John", age: 30, city: "Mumbai" };


Basic Destructuring
const { name, age } = person;

console.log(name); // "John"
console.log(age);  // 30

 Creates variables with the same names as the object properties.
 Cleaner than writing:

const name = person.name;
const age = person.age;
 2️. Renaming During Destructuring
const { name: fullName, age: years } = person;

console.log(fullName); // "John"
console.log(years);    // 30

 Allows you to rename variables while extracting.
 name → fullName
 age → years

 3️. Default Values
const { name, country = "India" } = person;

console.log(country); // "India"

 If the property does not exist, the default value is used.
 If the property exists, the original value is used.

 4️. Rest Operator (...)
const { name, ...rest } = person;

console.log(rest);
// { age: 30, city: "Mumbai" }

 Extracts specific properties (name).
 Collects remaining properties into a new object (rest).

//  A.10 Nested Objects

## Nested Objects & Nested Destructuring

Objects can contain other objects as property values.  
These are called **nested objects**.

---

### Example Object

```js
const user = {
  name: "John",
  address: {
    street: "123 Main St",
    city: "Bangalore",
    pincode: 560001
  }
};

Accessing Nested Properties

You can access nested values using dot notation:

console.log(user.address.city);
// "Bangalore"

Here:

user → main object

address → nested object

city → property inside nested object

Nested Destructuring

You can extract nested properties directly:

const { address: { city, pincode } } = user;

console.log(city);     // "Bangalore"
console.log(pincode);  // 560001


# Shallow Copy vs Deep Copy

## 🔹 Shallow Copy

A **shallow copy** copies only the first level of properties.  
If the object contains nested objects, their references are copied — not the actual nested objects.

---

### Example:

```js
// Method 1: Object.assign()
const original = { a: 1, b: { c: 2 } };
const copy1 = Object.assign({}, original);

// Method 2: Spread operator
const copy2 = { ...original };

// Both are shallow copies
copy1.b.c = 3;

console.log(original.b.c); // 3 (affected!)


# Deep Copy

A **deep copy** creates a completely independent copy of an object,  
including all nested objects and arrays.

Unlike shallow copy, nested objects are fully duplicated —  
so changes in the copy do NOT affect the original.

---

##  Method 1: Using JSON

```js
const original = { a: 1, b: { c: 2 } };

const deepCopy = JSON.parse(JSON.stringify(original));

deepCopy.b.c = 5;

console.log(original.b.c); // 2  (not affected)


Example problem:

const obj = { date: new Date() };
const copy = JSON.parse(JSON.stringify(obj));

console.log(typeof copy.date); // "string" 
 Method 2: Manual Recursive Function
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj; // primitive value
  }

  const clone = Array.isArray(obj) ? [] : {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }

  return clone;
}
Usage:
const original = { a: 1, b: { c: 2 } };

const deepCopy = deepClone(original);

deepCopy.b.c = 10;

console.log(original.b.c); // 2  (not affected)
 Modern Best Way (Recommended)
const deepCopy = structuredClone(original);

 Handles most complex types
 Cleaner and safer than JSON method



 ## A.12 Computed Property Names

**Computed property names** allow you to use expressions inside square brackets `[]`  
to dynamically set property names in an object.

---

### Example:

```js
const propName = "age";

const person = {
  name: "John",
  [propName]: 30,
  ["full" + "Name"]: "John Doe"
};

console.log(person.age);       // 30
console.log(person.fullName);  // "John Doe"


Explanation:

1️. Using a Variable as Property Name
[propName]: 30

propName contains "age".

So the property becomes:

age: 30
2️. Using an Expression
["full" + "Name"]: "John Doe"

The expression "full" + "Name" evaluates to "fullName".

So the property becomes:

fullName: "John Doe"

## A.13 `Object.defineProperty()`

`Object.defineProperty()` is used to define a property on an object  
with **custom configuration options (property descriptors)**.

---

### Example:

```js
const obj = {};

Object.defineProperty(obj, "name", {
  value: "John",
  writable: false,     // Cannot be changed
  enumerable: true,    // Shows in loops
  configurable: false  // Cannot be deleted or reconfigured
});

obj.name = "Jane"; // No effect
console.log(obj.name); // "John"


## A.14 Iterating Over Objects

### 🔹 `for...in` Loop

The `for...in` loop is used to **iterate over the keys (property names)** of an object.

---

### Example:

```js
const person = { name: "John", age: 30, city: "Delhi" };

for (let key in person) {
  console.log(key + ": " + person[key]);
}


How It Works

On each iteration:

key stores the property name.

person[key] accesses the corresponding value.

It loops through all enumerable properties of the object.


## Iterating Over Objects  
### 🔹 `Object.keys()` with `forEach`

Another clean way to iterate over an object is by using  
`Object.keys()` combined with `forEach()`.

---

### Example:

```js
const person = { name: "John", age: 30, city: "Delhi" };

Object.keys(person).forEach(key => {
  console.log(key + ": " + person[key]);
});


How It Works

1️. Object.keys(person)
→ Returns an array of the object's own enumerable keys:

["name", "age", "city"]

2️.forEach()
→ Loops through each key in that array.

3️. person[key]
→ Accesses the corresponding value.

## Iterating Over Objects  
### 🔹 `Object.entries()` with `for...of`

A modern and clean way to iterate over both keys and values  
is using `Object.entries()` with a `for...of` loop.

---

### Example:

```js
const person = { name: "John", age: 30, city: "Delhi" };

for (let [key, value] of Object.entries(person)) {
  console.log(key + ": " + value);
}


How It Works

1️. Object.entries(person)
Returns an array of key-value pairs:

[
  ["name", "John"],
  ["age", 30],
  ["city", "Delhi"]
]

2️. for...of
Iterates over each pair in the array.

3️. [key, value]
Array destructuring extracts the key and value directly.

 Why This Is Recommended

 Cleaner syntax
 No need for person[key]
 Only iterates over own enumerable properties
 Modern ES6 approach