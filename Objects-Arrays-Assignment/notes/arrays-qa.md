<!-- Section B: Arrays - Complete Deep Dive -->

## B.1 What Are Arrays?

**Arrays** are ordered collections of values stored in a single variable. They allow you to keep multiple related items together and access them using an **index** (position number).

In JavaScript, array indexes start at **0**.

---

### Example 1: Array of Numbers

```javascript
const numbers = [1, 2, 3, 4, 5];

// Characteristics of Arrays

Ordered (elements have positions)

Indexed (starting from 0)

Can store multiple values

Can hold mixed data types (in JavaScript)

// Arrays are useful for:

Storing lists of items (e.g., student names, product prices)

Looping through multiple values

Managing grouped data efficiently

## B.2 Array Creation Methods

There are multiple ways to create arrays in JavaScript.

---

### Method 1: Array Literal (Most Common)

```javascript
const arr1 = [1, 2, 3];



Method 2: Array Constructor
const arr2 = new Array(1, 2, 3);

Uses the Array constructor.

Also creates [1, 2, 3].

 Note:

If you pass a single number, it creates an empty array with that length:

const arr = new Array(3); 
// Creates an empty array with length 3: [empty × 3]
Method 3: Array.of()
const arr3 = Array.of(1, 2, 3);

Creates a new array from the arguments passed.

Always treats arguments as elements.

 Safer than new Array() when using a single number:

Array.of(3); // [3]
Method 4: Array.from()
const arr4 = Array.from("hello");
// ["h", "e", "l", "l", "o"]

Creates an array from iterable objects (like strings, sets, maps).

Example with length and mapping:

const arr5 = Array.from({ length: 3 }, (_, i) => i);
// [0, 1, 2]

Explanation:

{ length: 3 } creates an object with length 3.

The function (_, i) => i fills the array using the index.

Summary:

Method	                     Best Used For
[]	                   General array creation (most common)
new Array()             Rarely used, special cases
Array.of()              Creating arrays safely from values
Array.from()	        Converting iterables or generating arrays


## B.3 Accessing Array Elements

You can access elements in an array using their **index number**.  
Array indexes start from **0**, not 1.

---

### Example

```javascript
const fruits = ["apple", "banana", "orange"];

console.log(fruits[0]); // "apple"
console.log(fruits[1]); // "banana"
console.log(fruits[fruits.length - 1]); // "orange" (last element)

Explanation:

fruits.length gives the total number of elements (3).

Since indexing starts at 0, the last index is length - 1.

3 - 1 = 2, so it returns "orange".


## B.4 Array Properties

Arrays have built-in properties that provide useful information and control over the array.

---

### 🔹 The `length` Property

The most important array property is `length`.

```javascript
const arr = [1, 2, 3, 4, 5];

console.log(arr.length); // 5


## B.4 Array Properties

Arrays have built-in properties that provide useful information and control over the array.

---

### 🔹 The `length` Property

The most important array property is `length`.

```javascript
const arr = [1, 2, 3, 4, 5];

console.log(arr.length); // 5


// B.5 Array Methods - Complete Reference

## B.5.1 Adding/Removing Elements

JavaScript provides several built-in methods to add or remove elements from an array.

---

###  `push()` – Add to the End

Adds one or more elements to the end of an array.

```javascript
const arr = [1, 2, 3];

arr.push(4);
console.log(arr); // [1, 2, 3, 4]

###  `pop()` – Remove from the End

The `pop()` method removes the **last element** from an array and returns that removed element.

```javascript
const arr = [1, 2, 3];

arr.pop();
console.log(arr); // [1, 2]

###  `unshift()` – Add to the Beginning

The `unshift()` method adds one or more elements to the **beginning** of an array and returns the new length of the array.

```javascript
const arr = [2, 3];

arr.unshift(1);
console.log(arr); // [1, 2, 3]


###  `shift()` – Remove from the Beginning

The `shift()` method removes the **first element** from an array and returns that removed element.

```javascript
const arr = [1, 2, 3];

arr.shift();
console.log(arr); // [2, 3]

###  `splice()` – Add or Remove at Any Position

The `splice()` method can **add, remove, or replace** elements in an array at a specific index.

---

###  Syntax

```javascript
array.splice(start, deleteCount, item1, item2, ...)

start → Index where changes begin

deleteCount → Number of elements to remove

item1, item2, ... → Elements to add (optional)


## B.5.2 Searching Elements

JavaScript provides several methods to search for elements inside an array.

---

###  `indexOf()`

Returns the **first index** at which a given element is found.  
Returns `-1` if the element is not present.

```javascript
const arr = [10, 20, 30, 20];

console.log(arr.indexOf(20)); // 1
console.log(arr.indexOf(50)); // -1

###  `lastIndexOf()`

The `lastIndexOf()` method returns the **last index** at which a given element is found in an array.  
If the element is not found, it returns `-1`.

---

###  Example

```javascript
const arr = [10, 20, 30, 20];

console.log(arr.lastIndexOf(20)); // 3


###  `includes()`

The `includes()` method checks whether an array contains a specified element.  
It returns `true` if the element exists, otherwise `false`.

---

###  Example

```javascript
const arr = [10, 20, 30];

console.log(arr.includes(20)); // true
console.log(arr.includes(40)); // false

###  `find()`

The `find()` method returns the **first element** in an array that satisfies a provided testing function.  
If no element matches the condition, it returns `undefined`.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.find(x => x > 2)); 
// 3 (first element greater than 2)


Explanation

The function x => x > 2 checks each element.

find() stops when it finds the first value greater than 2.

The first matching value is 3.

###  `findIndex()`

The `findIndex()` method returns the **index** of the first element in an array that satisfies a provided testing function.  
If no element matches the condition, it returns `-1`.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.findIndex(x => x > 2)); 
// 2 (index of first element greater than 2)

Explanation

The function x => x > 2 checks each element.

The first value greater than 2 is 3.

The index of 3 is 2.

###  `some()`

The `some()` method checks whether **at least one element** in an array satisfies a provided testing function.  
It returns `true` if any element matches the condition, otherwise `false`.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.some(x => x > 3)); 
// true (at least one element is greater than 3)


Explanation

The function x => x > 3 checks each element.

The value 4 (and 5) satisfies the condition.

Since at least one match exists, it returns true.


###  `every()`

The `every()` method checks whether **all elements** in an array satisfy a provided testing function.  
It returns `true` if every element matches the condition, otherwise `false`.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.every(x => x > 0)); 
// true (all elements are greater than 0)

Explanation

The function x => x > 0 checks each element.

All values (1, 2, 3, 4, 5) are greater than 0.

Since every element satisfies the condition, it returns true.


// B.5.3 Transformation Methods


### 🔹 `map()`

The `map()` method creates a **new array** by applying a function to every element of the original array.

It does **not** modify the original array.

---

### 📌 Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(x => x * 2);

console.log(doubled); 
// [2, 4, 6, 8, 10]

###  `filter()`

The `filter()` method creates a **new array** containing only the elements that satisfy a given condition.

It does **not** modify the original array.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const evens = numbers.filter(x => x % 2 === 0);

console.log(evens); 
// [2, 4]

Explanation

The function x => x % 2 === 0 checks if a number is even.

Only elements that return true are included.

The new array contains [2, 4].

###  `reduce()`

The `reduce()` method executes a function on each element of the array to produce a **single output value**.

It does **not** modify the original array.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acc, x) => acc + x, 0);

console.log(sum); 
// 15

### `reduceRight()`

The `reduceRight()` method works like `reduce()`, but it processes the array **from right to left** (from last element to first).

It returns a **single accumulated value**.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const reversed = numbers.reduceRight((acc, x) => acc + x, '');

console.log(reversed);
// "54321"

Explanation

Starts from the last element (5).

acc → Accumulator (starts as empty string '')

x → Current element


###  `forEach()`

The `forEach()` method executes a provided function **once for each element** in an array.

It does **not** return a new array and does not modify the original array (unless you change elements manually inside the function).

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(x => console.log(x));
// logs each number

Explanation

The function x => console.log(x) runs for every element.

It prints each number one by one:


###  `forEach()`

The `forEach()` method executes a provided function **once for each element** in an array.

It is mainly used for performing actions like logging, updating values, or calling a function for each item.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(x => console.log(x)); 
// logs each number


// B.5.4 Sorting and Reversing
// sort() - Sorts array in place
//  Default: Converts elements to strings and sorts
//  For numbers: Use compare function (a, b) =&gt; a - b for ascending
//  For numbers: Use compare function (a, b) =&gt; b - a for descending
// For objects: Use compare function based on property
// reverse() - Reverses array in place

##  `sort()` and `reverse()`

---

##  `sort()`

The `sort()` method sorts the elements of an array **in place** (it modifies the original array).

###  Default Behavior

By default, `sort()` converts elements to **strings** and sorts them **lexicographically** (dictionary order).

```javascript
const numbers = [10, 5, 100, 25];

numbers.sort();
console.log(numbers); 
// [10, 100, 25, 5]

###  `reverse()`

The `reverse()` method reverses the order of the elements in an array **in place**.

This means it **modifies the original array**.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.reverse();

console.log(numbers);
// [5, 4, 3, 2, 1]


###  `sort()`

The `sort()` method sorts the elements of an array **in place** (it modifies the original array).

When sorting numbers, you should use a **compare function**.

---

###  Ascending Order

```javascript
const numbers = [5, 3, 1, 4, 2];

numbers.sort((a, b) => a - b);

console.log(numbers);
// [1, 2, 3, 4, 5]


Explanation:

If (a - b) is negative → a comes before b

If positive → b comes before a

Result: Sorted from smallest to largest

###  `reverse()`

The `reverse()` method reverses the order of the elements in an array **in place** (it modifies the original array).

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.reverse();

console.log(numbers);
// [5, 4, 3, 2, 1]

Explanation

Original array: [1, 2, 3, 4, 5]

After reverse(): [5, 4, 3, 2, 1]

The original array is directly modified

// B.5.5 Extraction and Combination
// slice() - Extracts portion of array (doesn&#39;t modify original)
// concat() - Combines arrays
// join() - Converts array to string
// flat() - Flattens nested arrays
// flatMap() - Maps then flattens (one level)

###  `slice()`

The `slice()` method extracts a portion of an array and returns a **new array**.

It does **not** modify the original array.

---

###  Syntax

```javascript
array.slice(start, end)

###  `concat()`

The `concat()` method combines two or more arrays and returns a **new array**.

It does **not** modify the original arrays.

---

###  Syntax

```javascript
array1.concat(array2, array3, ...);

###  `join()`

The `join()` method converts all elements of an array into a **string**, separated by a specified separator.

It does **not** modify the original array.

---

###  Syntax

```javascript
array.join(separator)


###  `flat()`

The `flat()` method flattens nested arrays into a single array.

It returns a **new array** and does **not** modify the original array.

---

###  Syntax

```javascript
array.flat(depth)


###  `flatMap()`

The `flatMap()` method first **maps** each element using a mapping function,  
then **flattens the result one level deep**.

It is equivalent to:

```javascript
array.map(...).flat(1)


// B.5.6 String Conversion

// toString() - Converts to comma-separated string


## B.5.6 String Conversion

###  `toString()`

The `toString()` method converts an array into a **comma-separated string**.

It does **not** modify the original array.

---

###  Syntax

```javascript
array.toString()


Example
const arr = [1, 2, 3, 4];

const result = arr.toString();

console.log(result);
// "1,2,3,4"
 Explanation

Each element is converted to a string.

Elements are joined using a comma.

Equivalent to:


// B.6 Array Destructuring
// Practice extracting values from arrays:
//  Basic destructuring
//  Skipping elements
//  Rest operator
//  Default values
//  Swapping variables


## B.6 Array Destructuring

Array destructuring allows you to extract values from arrays and assign them to variables in a clean and concise way.

---

##  1. Basic Destructuring

```javascript
const numbers = [1, 2, 3];

const [a, b, c] = numbers;

console.log(a); // 1
console.log(b); // 2
console.log(c); // 3


###  2. Skipping Elements

In array destructuring, you can skip elements by leaving empty spaces between commas.

---

###  Example

```javascript
const numbers = [10, 20, 30, 40];

const [first, , third] = numbers;

console.log(first); // 10
console.log(third); // 30

Explanation

first gets the first element → 10

The second position is skipped (, ,)

third gets the third element → 30

The second element (20) is skipped and not assigned to any variable.


###  Skipping Multiple Elements

You can skip multiple elements in array destructuring by using additional commas.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const [a, , , d] = numbers;

console.log(a); // 1
console.log(d); // 4


Explanation

Array positions:

Index:   0  1  2  3  4
Value:  [1, 2, 3, 4, 5]

a gets value at index 0 → 1

Index 1 and 2 are skipped

d gets value at index 3 → 4


###  3. Rest Operator (`...`)

The **rest operator (`...`)** collects the remaining elements of an array into a new array.

---

###  Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const [first, ...rest] = numbers;

console.log(first); // 1
console.log(rest);  // [2, 3, 4, 5]

Explanation

first gets the first element → 1

...rest collects all remaining elements into an array → [2, 3, 4, 5]

So, rest contains all elements except the first one.

###  4. Default Values

In array destructuring, you can assign **default values** to variables.  
If the array does not contain a value at a specific position, the default value is used.

---

###  Basic Example

```javascript
const numbers = [10];

const [a, b = 20] = numbers;

console.log(a); // 10
console.log(b); // 20 (default value used)


###  5. Swapping Variables

You can swap the values of two variables easily using array destructuring — without using a temporary variable.

---

###  Example

```javascript
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a); // 20
console.log(b); // 10


Explanation

Step-by-step:

Before swapping:
a = 10
b = 20
[a, b] = [b, a];

Right side creates a new array → [20, 10]

a gets 20

b gets 10

After swapping:
a = 20
b = 10


B.7 Spread Operator with Arrays
Learn to use spread operator for:
 Combining arrays
 Copying arrays
 Adding elements
 Function arguments


 ##  B.7 Spread Operator with Arrays (`...`)

The **spread operator (`...`)** expands elements of an array into individual values.  
It is very useful for combining, copying, and modifying arrays.

---

## 1️. Combining Arrays

You can merge multiple arrays into one.

```javascript
const arr1 = [1, 2];
const arr2 = [3, 4];

const combined = [...arr1, ...arr2];

console.log(combined); // [1, 2, 3, 4]


Explanation

...arr1 spreads 1, 2

...arr2 spreads 3, 4

A new combined array is created


###  Copying Arrays

You can create a **shallow copy** of an array using the spread operator (`...`).

---

###  Example

```javascript
const original = [10, 20, 30];

const copy = [...original];

console.log(copy); // [10, 20, 30]

Explanation

...original spreads each element: 10, 20, 30

A new array is created with those values

copy is a separate array from original


###  Adding Elements (Using Spread Operator)

You can add elements to an array while creating a new array using the **spread operator (`...`)**.

---

##  Add to the Beginning

```javascript
const numbers = [2, 3, 4];

const updated = [1, ...numbers];

console.log(updated); // [1, 2, 3, 4]

Explanation

1 is added first

...numbers spreads 2, 3, 4

A new array is created


###  Function Arguments (Using Spread Operator)

The **spread operator (`...`)** allows you to pass array elements as individual function arguments.

---

###  Example

```javascript
function sum(a, b, c) {
  return a + b + c;
}

const numbers = [1, 2, 3];

console.log(sum(...numbers)); // 6


Explanation

numbers is [1, 2, 3]

...numbers spreads the array into individual values

It becomes: sum(1, 2, 3)

So:

a = 1

b = 2

c = 3


B.8 Multi-dimensional Arrays
const matrix = [
[1, 2, 3],
[4, 5, 6],
[7, 8, 9]
];
console.log(matrix[0][0]); // 1
console.log(matrix[1][2]); // 6
// Iterating
for (let i = 0; i &lt; matrix.length; i++) {
for (let j = 0; j &lt; matrix[i].length; j++) {
console.log(matrix[i][j]);
}
}


##  B.8 Multi-dimensional Arrays

A **multi-dimensional array** is an array that contains other arrays as its elements.  
It is often used to represent tables, grids, or matrices.

---

###  Example: 2D Array (Matrix)

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

Accessing Elements

To access values, use multiple indices:

console.log(matrix[0][0]); // 1
console.log(matrix[1][2]); // 6
 Explanation

matrix[0] → [1, 2, 3]

matrix[0][0] → 1

matrix[1][2] → 6

First index = row
Second index = column


// B.9 Array Method Chaining
// Practice chaining methods:
//  Combine filter(), map(), reduce()
//  Order matters - think about the flow
//  Each method returns a new array (except reduce)


##  B.9 Array Method Chaining

**Method chaining** means calling multiple array methods one after another in a single statement.

Each method works on the result of the previous one.

---

##  Why It Works

- Most array methods return a **new array**
- This allows you to chain them together
- `reduce()` returns a single value (not an array)

---

##  Example: Combine `filter()`, `map()`, and `reduce()`

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const result = numbers
  .filter(n => n % 2 === 0)   // Keep even numbers → [2, 4, 6]
  .map(n => n * 2)            // Double them → [4, 8, 12]
  .reduce((sum, n) => sum + n, 0); // Add all → 24

console.log(result); // 24

Step-by-Step Flow
Original:        [1, 2, 3, 4, 5, 6]
After filter():  [2, 4, 6]
After map():     [4, 8, 12]
After reduce():  24

B.10 Array Performance Considerations
Method      Time Complexity
push()          O(1)
pop()           O(1)
shift()         O(n)
unshift()       O(n)
splice()        O(n)
indexOf()       O(n)
includes()      O(n)
find()          O(n)
map()           O(n)
filter()        O(n)
reduce()        O(n)
sort()          O(n log n)
Table 1: Array Method Time Complexity


##  B.10 Array Performance Considerations

Understanding time complexity helps you write more efficient code.

---

##  Table 1: Array Method Time Complexity

| Method       | Time Complexity | Explanation |
|-------------|----------------|-------------|
| `push()`     | **O(1)**       | Adds element to end (constant time) |
| `pop()`      | **O(1)**       | Removes last element |
| `shift()`    | **O(n)**       | Removes first element (re-indexing required) |
| `unshift()`  | **O(n)**       | Adds element at beginning (re-indexing required) |
| `splice()`   | **O(n)**       | May shift elements |
| `indexOf()`  | **O(n)**       | Linear search |
| `includes()` | **O(n)**       | Linear search |
| `find()`     | **O(n)**       | Checks each element |
| `map()`      | **O(n)**       | Iterates through all elements |
| `filter()`   | **O(n)**       | Iterates through all elements |
| `reduce()`   | **O(n)**       | Iterates through all elements |
| `sort()`     | **O(n log n)** | Efficient sorting algorithm |

---

##  Why Some Methods Are O(n)

Operations like `shift()` and `unshift()` require moving every element in the array:

```text
[1, 2, 3, 4]
shift() → remove 1
Result: [2, 3, 4]
All elements shift left → O(n)




