<!-- Section D: Interview Questions (120+)
D.1 Object Interview Questions (60 Questions)
Basic Level (1-20) -->


# JavaScript Objects – Questions & Answers

## 1. What is an object in JavaScript?

An **object** is a collection of key-value pairs used to store related data and functionality.

- Keys (also called properties) are strings (or Symbols).
- Values can be any data type (string, number, array, function, another object, etc.).

Example:

```javascript
const person = {
  name: "John",
  age: 25
};


#2. Different Ways to Create Objects in JavaScript

## 1️. Object Literal (Most Common & Recommended)

```javascript
const person = {
  name: "John",
  age: 25
};

Using new Object():

const person = new Object();
person.name = "John";
person.age = 25;

Constructor Function:

function Person(name, age) {
  this.name = name;
  this.age = age;
}

const p1 = new Person("John", 25);

Using Object.create():

const prototypeObj = {
  greet() {
    return "Hello";
  }
};

const person = Object.create(prototypeObj);
person.name = "John";

ES6 Class (Modern Approach):

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const p1 = new Person("John", 25);

Factory Function:

function createPerson(name, age) {
  return {
    name,
    age
  };
}

const p1 = createPerson("John", 25);


/3. What is the difference between dot notation and bracket notation?

# Difference Between Dot Notation and Bracket Notation in JavaScript

In JavaScript, object properties can be accessed in two ways:

- **Dot Notation**
- **Bracket Notation**

---

##  1. Dot Notation

### Syntax:
```javascript
obj.property

const person = {
  name: "John",
  age: 25
};

console.log(person.name); // John


// Bracket Notation
const person = {
  name: "John",
  age: 25
};

console.log(person["name"]); // John


#4. How to Add a Property to an Object in JavaScript

You can add properties to an object at any time using **dot notation** or **bracket notation**.

---

##  1. Using Dot Notation

### Syntax:
```javascript
object.propertyName = value;

const person = {
  name: "John"
};

person.age = 25;

console.log(person);
// { name: "John", age: 25 }

// Using Bracket Notation

const person = {
  name: "John"
};

person["age"] = 25;

console.log(person);
// { name: "John", age: 25 }


// Adding Property Using a Variable

const person = {};
const key = "city";

person[key] = "New York";

console.log(person);
// { city: "New York" }

// Using Object.assign()
const person = { name: "John" };

Object.assign(person, { age: 25 });

console.log(person);
// { name: "John", age: 25 }

# JavaScript Object – Questions 5 to 10

---


## 5️. How do you delete a property from an object?

You can delete a property from an object using the **`delete` operator**.

### Example:

```javascript
let obj = { name: 'John', age: 30 };

delete obj.age;

console.log(obj); 
// { name: 'John' }


## 6️. What does the `delete` operator return?

The `delete` operator returns:

- **`true`** → If the property is deleted successfully.
- **`false`** → If the property cannot be deleted.
- If the property **does not exist**, it still returns **`true`**.

### Example:

```javascript
let obj = { name: 'John', age: 30 };

console.log(delete obj.age);         // true
console.log(delete obj.nonExistent); // true


## 7️. What is the difference between `obj.property` and `obj["property"]`?

`obj.property` and `obj["property"]` are two ways to access object properties in JavaScript.  
They are mostly equivalent, but **bracket notation is more flexible**.

### 🔹 Key Difference

- **Dot notation (`obj.property`)**
  - Simple and cleaner syntax
  - Property name must be a valid identifier
  - Cannot use variables
  - Cannot access properties with special characters or spaces

- **Bracket notation (`obj["property"]`)**
  - More flexible
  - Allows variables as property names
  - Allows special characters or spaces in property names

---

### Example:

```javascript
let obj = { 
  name: 'John', 
  'full-name': 'John Doe' 
};

console.log(obj.name);           // John
console.log(obj['full-name']);   // John Doe

## 8️. Can object keys be numbers? If yes, how do you access them?

Yes, object keys can be numbers.  

However, in JavaScript, numeric keys are automatically converted into **strings**.

You should access them using **bracket notation**.

---

### Example:

```javascript
let obj = { 1: 'one', 2: 'two' };

console.log(obj[1]);     // one
console.log(obj['2']);   // two


## 9️. What are object methods?

Object methods are **functions that are stored as properties of an object**.

They allow objects to perform actions.

---

### Example:

```javascript
let obj = {
  name: 'John',
  greet: function() {
    console.log(`Hello, my name is ${this.name}!`);
  }
};

obj.greet(); 
// Hello, my name is John!


## 10. What is the `this` keyword in object methods?

The `this` keyword in object methods refers to the **object that is calling the method**.  
It allows you to access the object's properties and other methods.

---

### Example:

```javascript
let obj = {
  name: 'John',
  greet: function() {
    console.log(`Hello, my name is ${this.name}!`);
  }
};

obj.greet(); 
// Hello, my name is John!

// Object Methods and Property Handling

## 11. What is `Object.keys()`? What does it return?

`Object.keys()` is a built-in JavaScript method that returns an array of a given object's **own enumerable property names (keys)**.

---

### Syntax:

```javascript
Object.keys(object);

const user = { name: "Aarti", age: 25, city: "Surat" };

console.log(Object.keys(user)); 
// ["name", "age", "city"]

## 1️2️. What is `Object.values()`? What does it return?

`Object.values()` is a built-in JavaScript method that returns an array of a given object's **own enumerable property values**.

---

### Syntax:

```javascript
Object.values(object);

const user = { name: "Aarti", age: 25, city: "Surat" };

console.log(Object.values(user)); 
// ["Aarti", 25, "Surat"]

## 1️3️. What is `Object.entries()`? What does it return?

`Object.entries()` is a built-in JavaScript method that returns an array of a given object's **own enumerable property `[key, value]` pairs**.

---

### Syntax:

```javascript
Object.entries(object);

const user = { name: "Aarti", age: 25, city: "Surat" };

console.log(Object.entries(user)); 
// [["name", "Aarti"], ["age", 25], ["city", "Surat"]]


## 1️4️. How do you check if a property exists in an object?

You can check if a property exists in an object using:

- The **`in` operator**
- The **`hasOwnProperty()`** method

---

### 🔹 1. Using the `in` Operator

The `in` operator checks whether a property exists in the object **(including inherited properties)**.

```javascript
const user = { name: "Sourav", age: 23 };

console.log('age' in user); // true


const user = { name: "Sourav", age: 23 };

console.log(user.hasOwnProperty('age')); // true


## 1️5️. What is the difference between `in` operator and `hasOwnProperty()`?

The **`in` operator** and **`hasOwnProperty()`** are both used to check if a property exists in an object, but they behave differently.

---

### 🔹 `in` Operator

- Checks if a property exists in the object **or its prototype chain**.
- Returns `true` if found anywhere in the object hierarchy.

```javascript
const obj = { name: "John" };

console.log("name" in obj);        // true
console.log("toString" in obj);    // true (inherited from Object prototype)

## 1️6️. What are Computed Property Names?

**Computed property names** allow you to use an **expression** as a property name inside an object.

They are written using **square brackets `[]`** in object literals.

---

### 🔹 Syntax:

```javascript
const obj = {
  [expression]: value
};

const LAST_NAME = "lastname";

const fullname = {
  firstname: "Steve",
  [LAST_NAME]: "Jobs"
};

console.log(fullname.lastname); 
// Jobs


## 1️7️. What is Object Destructuring?

**Object destructuring** is a JavaScript syntax that allows you to extract values from an object and assign them to variables in a clean and concise way.

---

### 🔹 Example:

```javascript
const user = { name: "John", age: 30 };

const { name, age } = user;

console.log(name); // John
console.log(age);  // 30


## 1️8️. How do you rename variables during object destructuring?

You can rename variables during object destructuring using the syntax:

```javascript
propertyName: newVariableName

const user = { name: "John", age: 30 };

const { name: fullName, age: userAge } = user;

console.log(fullName); // John
console.log(userAge);  // 30


## 1️9️. What are Default Values in Object Destructuring?

**Default values** allow you to assign a fallback value to a variable during object destructuring if the property does not exist or is `undefined`.

---

### 🔹 Syntax:

```javascript
const { propertyName = defaultValue } = object;

const user = { name: "John" };

const { name, age = 30 } = user;

console.log(name); // John
console.log(age);  // 30


## 2️0️. What is the Rest Operator in Object Destructuring?

The **rest operator (`...`)** in object destructuring is used to collect the remaining properties of an object into a new object.

---

### 🔹 Syntax:

```javascript
const { property1, ...rest } = object;

const user = { name: "John", age: 30, city: "New York" };

const { name, ...rest } = user;

console.log(rest); 
// { age: 30, city: "New York" }

INTERMEDIATE - LEVEL

## 2️1️. Difference Between Shallow Copy and Deep Copy

### 🔹 Shallow Copy

A **shallow copy** creates a new object but copies only the references of nested objects from the original object.

- Primitive values are copied normally.
- Nested objects/arrays are copied by reference.
- Changes in nested objects affect both copies.

### Example:

```javascript
const original = {
  name: "John",
  address: { city: "New York" }
};

const shallowCopy = { ...original };

shallowCopy.address.city = "Los Angeles";

console.log(original.address.city); 
// Los Angeles (affected)

## 2️2. Creating a Shallow Copy of an Object

A **shallow copy** creates a new object and copies the top-level properties from the original object.  
However, nested objects are still copied by reference.

---

## 🔹 1. Using the Spread Operator (`...`)

```javascript
const original = { name: "John", age: 30 };

const copy = { ...original };

console.log(copy);
// { name: "John", age: 30 }

const original = { name: "John", age: 30 };

const copy = Object.assign({}, original);

console.log(copy);
// { name: "John", age: 30 }


## 2️3️. Creating a Deep Copy of an Object

A **deep copy** creates a completely new object and recursively copies all properties, including nested objects.  
This ensures that changes in the copied object do **not** affect the original object.

---

## 🔹 Using `structuredClone()`

```javascript
const original = {
  name: "John",
  address: { city: "New York" }
};

const copy = structuredClone(original);

copy.address.city = "Los Angeles";

console.log(original.address.city);
// New York (not affected)


## 2️4️. `Object.assign()`

`Object.assign()` is a built-in JavaScript method that copies all **enumerable own properties** from one or more source objects to a target object.

It **returns the target object**, which allows further modification or chaining.

---

### 🔹 Syntax:

```javascript
Object.assign(target, ...sources);

const target = { a: 1 };
const source = { b: 2 };

const result = Object.assign(target, source);

console.log(result); // { a: 1, b: 2 }
console.log(target); // { a: 1, b: 2 }


## Example of `Object.assign()` with Overlapping Properties

```javascript
const target = { a: 1, b: 2 };
const source = { b: 3, c: 4 };

const result = Object.assign(target, source);

console.log(result); 
// { a: 1, b: 3, c: 4 }

## 2️5️. Spread Operator (`...`) for Objects

The **spread operator (`...`)** is used to unpack properties from an existing object into a new object.

It is commonly used to:
- Create copies of objects
- Merge objects
- Add or override properties

---

### 🔹 Example:

```javascript
const original = { a: 1, b: 2 };

const copy = { ...original, c: 3 };

console.log(copy); 
// { a: 1, b: 2, c: 3 }


## 2️6️. `Object.freeze()`

`Object.freeze()` is a built-in JavaScript method that **freezes an object**, preventing:

-  Adding new properties  
-  Removing existing properties  
-  Modifying existing properties  

---

### 🔹 Syntax:

```javascript
Object.freeze(object);

const obj = { a: 1 };

Object.freeze(obj);

obj.b = 2;      // silently fails (in non-strict mode)
obj.a = 5;      // silently fails
delete obj.a;   // silently fails

console.log(obj); 
// { a: 1 }


## 2️7️. `Object.seal()`

`Object.seal()` is a built-in JavaScript method that **seals an object**, which means:

-  New properties cannot be added  
-  Existing properties cannot be deleted  
-  Existing properties become non-configurable  
-  Property values can still be changed  

---

### 🔹 Syntax:

```javascript
Object.seal(object);


const obj = { a: 1 };

Object.seal(obj);

obj.b = 2;   // silently fails (cannot add new property)
delete obj.a; // silently fails (cannot delete)

obj.a = 5;   // ✅ allowed (value can be modified)

console.log(obj); 
// { a: 5 }


## 2️8️. `Object.isFrozen()` and `Object.isSealed()`

These methods are used to check whether an object has been frozen or sealed.

---

## 🔹 `Object.isFrozen()`

Checks if an object is **frozen**.

- Returns `true` if the object is frozen.
- Returns `false` otherwise.

### Example:

```javascript
const obj = { a: 1 };

Object.freeze(obj);

console.log(Object.isFrozen(obj)); 
// true


## 2️9️. Property Descriptors

**Property descriptors** define the behavior and characteristics of an object’s property.

They control how a property behaves, including:

- `value` → The property's value  
- `writable` → Whether the value can be changed  
- `enumerable` → Whether the property appears in loops (`for...in`, `Object.keys()`)  
- `configurable` → Whether the property can be deleted or reconfigured  

---

## 🔹 Defining Property Descriptors

You can define property descriptors using `Object.defineProperty()`.

### Example:

```javascript
const obj = {};

Object.defineProperty(obj, "name", {
  value: "John",
  writable: false,
  enumerable: true,
  configurable: false
});

console.log(obj.name); // John


## 3️0️. `Object.defineProperty()`

`Object.defineProperty()` is a built-in JavaScript method used to **define a new property** on an object or **modify an existing one**, with precise control over how the property behaves.

---

### 🔹 Syntax:

```javascript
Object.defineProperty(object, propertyName, descriptor);

const obj = {};

Object.defineProperty(obj, 'a', {
  value: 1,
  writable: false
});

console.log(obj.a); // 1

obj.a = 2; // silently fails (in non-strict mode)

console.log(obj.a); // 1


## 3️1️. What are Enumerable Properties?

**Enumerable properties** are object properties that can be iterated over using:

- `for...in` loop  
- `Object.keys()`  
- `Object.values()`  
- `Object.entries()`  

By default, properties created using object literals are **enumerable**.

---

### 🔹 Example:

```javascript
const user = {
  name: "John",
  age: 30
};

for (let key in user) {
  console.log(key);
}
// name
// age

console.log(Object.keys(user));
// ["name", "age"]


## 3️2️. What are Writable Properties?

**Writable properties** are object properties whose values can be changed after they are created.

The writability of a property is controlled using the **`writable`** attribute in a property descriptor.

---

## 🔹 Default Behavior

Properties created using object literals are **writable by default**.

```javascript
const user = { name: "John" };

user.name = "Steve";

console.log(user.name); 
// Steve

// Controlling Writability with Object.defineProperty()

const obj = {};

Object.defineProperty(obj, "a", {
  value: 10,
  writable: false
});

obj.a = 20;  // silently fails (in non-strict mode)

console.log(obj.a); 
// 10

## 3️3️. What are Configurable Properties?

**Configurable properties** are object properties that can:

- Be **deleted** from the object  
- Have their **property descriptors modified** (e.g., writable, enumerable)

The configurability of a property is controlled using the **`configurable`** attribute in a property descriptor.

---

## 🔹 Default Behavior

Properties created using object literals are **configurable by default**.

```javascript
const user = { name: "John" };

delete user.name;

console.log(user); 
// {}

const obj = {};

Object.defineProperty(obj, "a", {
  value: 10,
  configurable: false
});

delete obj.a; // silently fails (in non-strict mode)

console.log(obj.a);
// 10



## 3️4️. How do you iterate over object properties?

You can iterate over object properties using several methods:

---

## 🔹 1. `for...in` Loop

Iterates over **enumerable properties**, including those in the prototype chain.

```javascript
const user = { name: "John", age: 30 };

for (let key in user) {
  console.log(key, user[key]);
}

for (let key in user) {
  if (user.hasOwnProperty(key)) {
    console.log(key, user[key]);
  }
}

// Object.entries()

const user = { name: "John", age: 30 };

Object.entries(user).forEach(([key, value]) => {
  console.log(key, value);
});

## 3️5️. What is `for...in` loop for objects?

The **`for...in` loop** is used to iterate over all **enumerable properties** of an object, including properties inherited from its prototype chain.

---

## 🔹 Basic Syntax

```javascript
for (let key in obj) {
  console.log(key);
}

const user = { name: "John", age: 30 };

for (let key in user) {
  console.log(key, user[key]);
}


## 3️6️. How do you get only own properties (not inherited)?

To get **only an object’s own properties** (excluding inherited ones), you can use:

- `Object.keys()`
- `Object.getOwnPropertyNames()`

---

## 🔹 1. `Object.keys()`

Returns an array of **own enumerable property names**.

```javascript
const obj = { a: 1, b: 2 };

Object.keys(obj); 
// ["a", "b"]

Object.getOwnPropertyNames()

Returns an array of all own properties, including non-enumerable ones.

const obj = {};

Object.defineProperty(obj, "a", {
  value: 1,
  enumerable: false
});

Object.getOwnPropertyNames(obj);
// ["a"]

Object.hasOwn(obj, "a");

## 3️7️. What is `Object.getOwnPropertyNames()`?

`Object.getOwnPropertyNames()` is a method that returns an array of **all own property names** of an object, including **non-enumerable properties**.

---

## 🔹 Syntax

```javascript
Object.getOwnPropertyNames(obj)

const obj = {
  a: 1
};

Object.defineProperty(obj, "b", {
  value: 2,
  enumerable: false
});

console.log(Object.getOwnPropertyNames(obj));
// ["a", "b"]

Object.keys(obj);
// ["a"]

## 3️8️. What is `Object.getOwnPropertyDescriptor()`?

`Object.getOwnPropertyDescriptor()` returns a **property descriptor object** that describes a specific property of an object, including its attributes.

---

## 🔹 Syntax

```javascript
Object.getOwnPropertyDescriptor(obj, propertyName)

const user = { name: "John" };

const descriptor = Object.getOwnPropertyDescriptor(user, "name");

console.log(descriptor);

{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}



## 3️9️. What is the Prototype Chain in Objects?

The **prototype chain** is a sequence of objects linked through their internal `[[Prototype]]` property.  

When you try to access a property on an object, JavaScript searches:

1. The object itself  
2. Its prototype  
3. The prototype’s prototype  
4. And so on... until `null`

This lookup process is called **prototype chaining**.

---

## 🔹 How It Works

```javascript
const obj = { a: 1 };

console.log(obj.toString()); 

const parent = { greet() { return "Hello"; } };

const child = Object.create(parent);
child.name = "John";

console.log(child.greet()); 
// Hello

## 4️0. What is `Object.create()` and how does it work?

`Object.create()` is a method that creates a **new object** with a specified prototype.

It allows you to set up **inheritance** by linking the new object to an existing object.

---

## 🔹 Syntax

```javascript
Object.create(prototype, propertiesObject)

const parent = { foo: "bar" };

const child = Object.create(parent);

console.log(child.foo); 
// "bar"


// Advanced Level - Output Based (41-60)

41. Output-based: What will be the output?
const obj = { a: 1,
                 b: 2 };
delete obj.a;   //The delete operator removes the property a from the object:
console.log(obj);

###  Output:

```js
{ b: 2 }//So the object now only contains:
 
 
 42. Output-based: What will be the output?
const a = {};
const b = { key: &quot;b&quot; };
const c = { key: &quot;c&quot; };
a[b] = 123;
a[c] = 456;
console.log(a[b]);


Explanation:
const a = {};
const b = { key: "b" };
const c = { key: "c" };

a[b] = 123;
a[c] = 456;

console.log(a[b]);

In JavaScript, object keys are automatically converted to strings.

When using objects (b and c) as keys, they are converted to the same string:

"[object Object]"

So internally, this happens:

a["[object Object]"] = 123;
a["[object Object]"] = 456;

The second assignment overwrites the first one.

 Final Object Structure:
{
  "[object Object]": 456
}

Therefore:

console.log(a[b]); // 456


###  Output:

```js
456

43. Output-based: What will be the output?
const obj = { x: 1, y: 2, x: 3 };
console.log(obj);


Explanation:
const obj = { x: 1, y: 2, x: 3 };

In JavaScript object literals, if a property name appears more than once,
the last value overwrites the previous one.

Here:

x: 1 is defined first

x: 3 appears later and replaces it

So the final object becomes:

{ x: 3, y: 2 }
🔎 Therefore:
console.log(obj); // { x: 3, y: 2 }

###  Output:

```js
{ x: 3, y: 2 }


 44. Output-based: What will be the output?
const person = {
name: &quot;John&quot;,
greet: function() {
console.log(this.name);
}
};
const greet = person.greet;
greet();

Explanation:
const person = {
  name: "John",
  greet: function() {
    console.log(this.name);
  }
};

const greet = person.greet;
greet();

When greet is called as person.greet(), this would refer to person.

But here, the function is assigned to a variable and called as a regular function:

greet();

In this case, this does not refer to person.

In non-strict mode (browser), this refers to the global object (window), which does not have a name property → undefined.

In strict mode, this would be undefined, and accessing this.name would throw an error.

 Therefore:
console.log(this.name); // undefined

###  Output:

```js
undefined


45. Output-based: What will be the output?
const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { ...obj1 };
obj2.b.c = 3;
console.log(obj1.b.c);

Explanation:
const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { ...obj1 };

obj2.b.c = 3;
console.log(obj1.b.c);

The spread operator (...) creates a shallow copy of obj1.

This means:

Primitive values (a: 1) are copied.

Nested objects (b) are copied by reference, not deeply cloned.

So both obj1.b and obj2.b point to the same inner object.

When you do:

obj2.b.c = 3;

You are modifying the shared nested object.

🔎 Internally:
obj1.b === obj2.b // true

Therefore:

console.log(obj1.b.c); // 3

### Output:

```js
3


46. Output-based: What will be the output?
const obj = { a: 1 };
Object.freeze(obj);
obj.a = 2;
obj.b = 3;
console.log(obj);


Explanation:
const obj = { a: 1 };
Object.freeze(obj);

obj.a = 2;   // ❌ Ignored
obj.b = 3;   // ❌ Ignored

console.log(obj);

Object.freeze(obj) makes the object immutable:

 You cannot modify existing properties.

 You cannot add new properties.

 You cannot delete properties.

In non-strict mode, these changes fail silently.

In strict mode, they would throw an error.

Since the modifications are ignored, the object remains unchanged:

{ a: 1 }

###  Output:

```js
{ a: 1 }

47. Output-based: What will be the output?
const obj = { a: 1, b: 2, c: 3 };
const { a, ...rest } = obj;
console.log(rest);

###  Output:

```js
{ b: 2, c: 3 }

 Explanation:
const obj = { a: 1, b: 2, c: 3 };

const { a, ...rest } = obj;

console.log(rest);

This uses object destructuring.

a is extracted from obj.

The ...rest operator collects the remaining properties into a new object.

So:

a → 1

rest → { b: 2, c: 3 }

 Therefore:
console.log(rest); // { b: 2, c: 3 }

48. Output-based: What will be the output?
const obj = {};
Object.defineProperty(obj, &quot;name&quot;, {
value: &quot;John&quot;,
writable: false
});
obj.name = &quot;Jane&quot;;
console.log(obj.name);

Explanation:
const obj = {};

Object.defineProperty(obj, "name", {
  value: "John",
  writable: false
});

obj.name = "Jane";
console.log(obj.name);

Object.defineProperty() creates a property with writable: false.

This means the value cannot be changed.

Attempting obj.name = "Jane":

 Fails silently in non-strict mode

 Throws an error in strict mode

Since the property is not writable, the value remains:

John

##  Output:

```js
John




49. Output-based: What will be the output?
const obj = { 1: &quot;a&quot;, 2: &quot;b&quot; };
console.log(obj[1]);
console.log(obj[&quot;1&quot;]);


Explanation:
const obj = { 1: "a", 2: "b" };

console.log(obj[1]);
console.log(obj["1"]);

In JavaScript, object keys are always stored as strings.

So this object is internally treated as:

{
  "1": "a",
  "2": "b"
}

obj[1] → 1 is converted to "1"

obj["1"] → already a string

Both access the same property.

 Therefore:
a
a

Output:
a
a


50. Output-based: What will be the output?

const person = {
name: &quot;John&quot;,
getName: () =&gt; {
return this.name;
}
};

Explanation:
const person = {
  name: "John",
  getName: () => {
    return this.name;
  }
};

getName is defined as an arrow function.

Arrow functions do not have their own this.

Instead, they inherit this from the surrounding (lexical) scope.

In this case:

this does not refer to person.

In a browser (non-strict mode), this refers to the global object (window).

Since window.name is not "John" here, it returns undefined.

In strict mode or Node.js modules, this is undefined, so it still results in undefined.

🔎 Therefore (if called like this):
person.getName(); // undefined

###  Output:

```js
undefined


51. What happens when you try to access a non-existent property?When you try to access a non-existent property, JavaScript returns undefined [1][2][3].

###  Accessing a Non-Existent Property

When you try to access a non-existent property in JavaScript, it returns:


Example:
const obj = { a: 1 };

console.log(obj.b); // undefined


Explanation:

JavaScript objects return undefined when a property does not exist.

It does not throw an error.

This behavior allows safe property access without crashing the program.

```js
undefined


### 52. How to Clone an Object with Nested Objects Correctly

To properly clone an object that contains nested objects, you need a **deep clone**.

A deep clone ensures that nested objects are copied by value, not by reference.

---

###  Option 1: Using `structuredClone()` (Modern JavaScript)

```js
const original = { a: 1, b: { c: 2 } };

const clone = structuredClone(original);

clone.b.c = 3;

console.log(original.b.c); // 2 (unchanged)

### 53. Difference Between `Object.keys()` and `for...in`

Both are used to iterate over object properties, but they behave differently.

---

###  `Object.keys()`

- Returns an **array** of the object's **own enumerable property names**
- Does **not** include inherited properties
- Does **not** include non-enumerable properties

```js
const obj = { a: 1, b: 2 };

console.log(Object.keys(obj)); 
// ["a", "b"]


### 54. How to Convert an Object to an Array

You can convert an object to an array using:

- `Object.keys()`
- `Object.values()`
- `Object.entries()`

---

###  1. Using `Object.keys()`

Returns an array of property names (keys).

```js
const obj = { a: 1, b: 2 };

const keys = Object.keys(obj);

console.log(keys); 
// ["a", "b"]

2. Using Object.values()

Returns an array of property values.

const obj = { a: 1, b: 2 };

const values = Object.values(obj);

console.log(values); 
// [1, 2]

3. Using Object.entries()

Returns an array of [key, value] pairs.

const obj = { a: 1, b: 2 };

const arr = Object.entries(obj);

console.log(arr);
// [["a", 1], ["b", 2]]


### 55. How to Convert an Array to an Object

You can use `Object.fromEntries()` to convert an array of key-value pairs into an object.

---

###  Using `Object.fromEntries()`

```js
const arr = [['a', 1], ['b', 2]];

const obj = Object.fromEntries(arr);

console.log(obj);
// { a: 1, b: 2 }


### 56. What Are Getters and Setters in Objects?

Getters and setters are **special methods** that allow you to control how an object's properties are accessed and modified.

They look like properties when used, but behave like functions internally.

---

###  Example:

```js
const obj = {
  get foo() {
    return "bar";
  },
  set foo(value) {
    console.log(value);
  }
};

### 57. How to Make a Property Non-Enumerable

You can make a property non-enumerable using `Object.defineProperty()` with `enumerable: false`.

---

###  Example:

```js
const obj = {};

Object.defineProperty(obj, "foo", {
  value: "bar",
  enumerable: false
});


### 58. Difference Between `obj.prop` and `obj['prop']` (Performance)

In modern JavaScript engines, there is **no significant performance difference** between:

```js
obj.prop



### 59. How to Check if an Object Is Empty

You can check if an object has no own properties using:

- `Object.keys(obj).length === 0`
- `Object.entries(obj).length === 0`

---

###  Example Using `Object.keys()`

```js
const obj = {};

console.log(Object.keys(obj).length === 0); 
// true


### 60. What is `Object.is()` and How Is It Different from `===`?

`Object.is()` is a method that compares two values for **strict equality**, similar to `===`, but it handles some edge cases differently.

---

###  Basic Syntax

```js
Object.is(value1, value2);




