<!-- D.2 Array Interview Questions (60 Questions) -->

<!-- Basic Level (1-20) -->

### 1. What Is an Array in JavaScript?

An **array** in JavaScript is a special type of object used to store a collection of elements.

- Each element is identified by an **index**
- Indexes start at **0**
- Arrays are **ordered**, meaning each element has a specific position

---

###  Example:

```js
const arr = [10, 20, 30];

console.log(arr[0]); // 10
console.log(arr[1]); // 20
console.log(arr[2]); // 30



### 2. How Do You Create an Array?

There are two common ways to create an array in JavaScript:

---

###  1. Using Array Literal (Recommended)

```js
const arr = [1, 2, 3];

2. Using the Array Constructor
const arr = new Array(1, 2, 3);

This creates the same array:

[1, 2, 3]

### 3. How Do You Access Array Elements?

You can access array elements using their **index**.

- Indexes start from **0**
- Use square bracket notation: `array[index]`

---

###  Example:

```js
const arr = [1, 2, 3];

console.log(arr[0]); // 1
console.log(arr[1]); // 2
console.log(arr[2]); // 3


### 4. What Is the `length` Property of an Array?

The `length` property returns the **number of elements** in an array.

---

###  Example:

```js
const arr = [1, 2, 3];

console.log(arr.length); 
// 3

### 5. What Is the Difference Between `push()` and `unshift()`?

Both methods add elements to an array, but at different positions.

---

###  `push()`

- Adds element(s) to the **end** of the array
- Returns the new length of the array

```js
const arr = [1, 2];

arr.push(3);
console.log(arr); 
// [1, 2, 3]

### 6. What Is the Difference Between `pop()` and `shift()`?

Both methods remove elements from an array, but from different positions.

---

###   `pop()`

- Removes the **last** element of the array  
- Returns the removed element  

```js
const arr = [1, 2, 3];

arr.pop();
console.log(arr); 
// [1, 2]

### 7. What Does `splice()` Do?

`splice()` is used to **remove, replace, or add elements** in an array.

It **modifies the original array** and returns the removed elements.

---

###  Syntax

```js
array.splice(start, deleteCount, item1, item2, ...)

### 8. What Is the Difference Between `slice()` and `splice()`?

Both methods work with portions of arrays, but they behave very differently.

---

### ✅`slice()`

- Returns a **shallow copy** of a portion of an array  
- **Does NOT modify** the original array  

```js
const arr = [1, 2, 3, 4];

const sliced = arr.slice(1, 3); 
// [2, 3]

console.log(arr); 
// [1, 2, 3, 4]

### 9. What Does `concat()` Do?

`concat()` is used to **merge two or more arrays**.

It returns a **new array** and does **not modify** the original arrays.

---

###  Example:

```js
const arr1 = [1, 2];
const arr2 = [3, 4];

const merged = arr1.concat(arr2);

console.log(merged); 
// [1, 2, 3, 4]

### 10. What Does `join()` Do?

`join()` converts all elements of an array into a **string**, separated by a specified separator.

---

###  Syntax

```js
array.join(separator)


## 11. What Is `indexOf()`?

`indexOf()` returns the **index of the first occurrence** of a specified value in an array.

If the value is not found, it returns:

```js
-1

Example
const arr = [1, 2, 3, 2];

console.log(arr.indexOf(2)); 
// 1

### 12. What Is `includes()`?

`includes()` checks whether an array contains a specified value.

It returns:

- `true` → if the value is found  
- `false` → if the value is not found  

---

###  Example

```js
const arr = [1, 2, 3];

console.log(arr.includes(2)); 
// true

### 13. What Is the Difference Between `indexOf()` and `includes()`?

Both methods check if a value exists in an array, but they return different results.

---

###  `indexOf()`

- Returns the **index** of the first occurrence  
- Returns `-1` if not found  

```js
const arr = [1, 2, 3];

console.log(arr.indexOf(2)); 
// 1

console.log(arr.indexOf(5)); 
// -1

### 14. What Does `reverse()` Do? Does It Modify the Original Array?

`reverse()` reverses the order of elements in an array.

 **Yes, it modifies the original array.**

---

###  Example

```js
const arr = [1, 2, 3];

arr.reverse();

console.log(arr); 
// [3, 2, 1]

### 15. What Does `sort()` Do? Does It Modify the Original Array?

`sort()` sorts the elements of an array.

 **Yes, it modifies the original array (in place).**

---

###  Example

```js
const arr = [3, 1, 2];

arr.sort();

console.log(arr);
// [1, 2, 3]

### 16. What Is Array Destructuring?

Array destructuring is a JavaScript syntax that allows you to **extract values from an array** and assign them to variables.

---

###  Basic Example

```js
const arr = [1, 2, 3];

const [a, b, c] = arr;

console.log(a); // 1
console.log(b); // 2
console.log(c); // 3


### 17. How Do You Swap Two Variables Using Array Destructuring?

You can swap two variables in JavaScript using array destructuring without needing a temporary variable.

---

###  Example

```js
let a = 1;
let b = 2;

[a, b] = [b, a];

console.log(a); // 2
console.log(b); // 1


18. What is the spread operator for arrays?The spread operator (...) unpacks elements from an array into a new array or function call.

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4]   


### 19. How Do You Copy an Array?

You can create a **shallow copy** of an array using:

- The **spread operator (`...`)**
- The **`slice()`** method

---

###  1. Using the Spread Operator (Recommended)

```js
const original = [1, 2];

const copy = [...original];

console.log(copy);
// [1, 2]


### 20. What Are Multi-Dimensional Arrays?

Multi-dimensional arrays are arrays that contain **other arrays** as their elements.

They are commonly used to represent:

- Matrices
- Grids
- Tables
- Game boards

---

###  Example (2D Array)

```js
const matrix = [[1, 2], [3, 4]];

console.log(matrix[0][1]); 
// 2


// INTERMEDIATE-LEVEL


### 21. What Is `map()` and How Does It Work?

`map()` is an array method that creates a **new array** by applying a function to each element of the original array.

It does **not modify** the original array.

---

###  Syntax

```js
array.map(callback(element, index, array))

### 22. What Is `filter()` and How Does It Work?

`filter()` is an array method that creates a **new array** containing only the elements that pass a test provided by a function.

It does **not modify** the original array.

---

###  Syntax

```js
array.filter(callback(element, index, array))


### 23. What Is `reduce()` and How Does It Work?

`reduce()` is an array method that applies a function to each element of the array and **reduces it to a single value**.

It accumulates a result as it iterates through the array.

---

###  Syntax

```js
array.reduce((accumulator, currentValue, index, array) => {
  // return updated accumulator
}, initialValue);   


### 24. What Is `forEach()`? How Is It Different from `map()`?

###  `forEach()`

`forEach()` executes a function once for each element in an array.

- It **does not return a new array**
- It is mainly used for **side effects** (like logging, updating variables, etc.)

---

###  Example

```js
const numbers = [1, 2, 3];

numbers.forEach(x => console.log(x));
// 1
// 2
// 3

### 25. What Does `find()` Return?

`find()` returns the **first element** in an array that satisfies a provided testing function.

If no element matches, it returns:

```js
undefined

indIndex() returns the index of the first element in an array that satisfies a provided testing function.

If no element matches, it returns:

-1
 Example
const numbers = [1, 2, 3];

const index = numbers.findIndex(x => x > 1);

console.log(index);
// 1
 If No Match Is Found
const result = numbers.findIndex(x => x > 5);

console.log(result);
// -1

### 27. What Is the Difference Between `find()` and `filter()`?

- **`find()`** → Returns the **first matching element** (or `undefined` if none found).
- **`filter()`** → Returns a **new array containing all matching elements** (or an empty array if none found).

---

###  Example

```js
const numbers = [1, 2, 3, 4];

// find()
const firstEven = numbers.find(x => x % 2 === 0);
console.log(firstEven);
// 2

// filter()
const allEvens = numbers.filter(x => x % 2 === 0);
console.log(allEvens);
// [2, 4]


### 28. What Does `some()` Do?

`some()` checks whether **at least one element** in an array satisfies a provided testing function.

It returns:

- `true` → If **at least one** element passes the test  
- `false` → If **no elements** pass the test  

---

###  Example

```js
const numbers = [1, 2, 3];

const hasEven = numbers.some(x => x % 2 === 0);

console.log(hasEven);
// true


### 29. What Does `every()` Do?

`every()` checks whether **all elements** in an array satisfy a provided testing function.

It returns:

- `true` → If **all elements** pass the test  
- `false` → If **at least one element** fails the test  

---

###  Example

```js
const numbers = [2, 4, 6];

const allEven = numbers.every(x => x % 2 === 0);

console.log(allEven);
// true


### Difference Between `some()` and `every()` in JavaScript

- **`some()`**
  - Checks if **at least one** element in the array passes the test (returns `true`).
  - Returns `false` if **no elements** pass the test.
  - Stops checking as soon as it finds one matching element.

- **`every()`**
  - Checks if **all elements** in the array pass the test (returns `true`).
  - Returns `false` if **any element** fails the test.
  - Stops checking as soon as it finds a failing element.

  INTERMEDIATE-LEVEL

  
### 31. How does `sort()` work for numbers?

By default, `sort()` converts elements to **strings** and sorts them lexicographically:

```js
[10, 2, 5].sort(); // [10, 2, 5] (wrong for numbers)

To sort numbers correctly, you must provide a compare function:

[10, 2, 5].sort((a, b) => a - b); // Ascending → [2, 5, 10]
[10, 2, 5].sort((a, b) => b - a); // Descending → [10, 5, 2]


### 32. How do you sort an array of objects?

You sort an array of objects by using the `sort()` method with a **compare function**, typically based on a specific object property.

#### Example:

```js
const users = [
  { name: "John", age: 30 },
  { name: "Alice", age: 25 }
];

// Sort by age (ascending)
users.sort((a, b) => a.age - b.age);

// Sort by name (alphabetically)
users.sort((a, b) => a.name.localeCompare(b.name));


### 33. What is `flat()` and what does it do?

`flat()` creates a new array by **flattening nested sub-arrays** into a single array up to a specified depth.

#### Syntax:
```js
array.flat(depth)

const arr = [1, [2, [3]]];

const flat = arr.flat();     // [1, 2, [3]]  (default depth = 1)
const deepFlat = arr.flat(2); // [1, 2, 3]


### 34. What is `flatMap()`?

`flatMap()` is an array method that **combines `map()` and `flat(1)` into a single step**.  
It first maps each element using a callback function, then flattens the result by **one level**.

#### Syntax:
```js
array.flatMap(callback)


const arr = [1, 2, 3];

const result = arr.flatMap(x => [x, x * 2]);
// [1, 2, 2, 4, 3, 6]


### 35. What’s the difference between `flat()` and `flatMap()`?

- **`flat()`**
  - Flattens an existing nested array.
  - Does **not** modify the values.
  - Can flatten to a specified depth.
  - Example:
    ```js
    const arr = [1, [2, 3]];
    arr.flat(); // [1, 2, 3]
    ```

- **`flatMap()`**
  - First **maps (transforms)** each element.
  - Then **flattens the result by one level**.
  - Always flattens only **1 level**.
  - Example:
    ```js
    const arr = [1, 2, 3];
    arr.flatMap(x => [x, x * 2]);
    // [1, 2, 2, 4, 3, 6]
    ```

### Key Difference:
- `flat()` → Only flattens.
- `flatMap()` → Maps first, then flattens.

### 36. How do you remove duplicates from an array?

The most common and efficient way is using a `Set`, since a `Set` automatically stores **unique values**.

#### Example:

```js
const arr = [1, 2, 2, 3];

const unique = [...new Set(arr)];
// [1, 2, 3]

### 37. How do you merge two arrays?

The most common way is using the **spread operator (`...`)**.

#### Example:

```js
const arr1 = [1, 2];
const arr2 = [3, 4];

const merged = [...arr1, ...arr2];
// [1, 2, 3, 4]

### 38. What is `Array.from()`?

`Array.from()` creates a **new array from an iterable or array-like object**.

#### Example (from a string):

```js
const str = 'hello';

const arr = Array.from(str);
// ['h', 'e', 'l', 'l', 'o']


### 39. What is `Array.of()`?

`Array.of()` creates a **new array from the arguments passed to it**.

#### Example:

```js
const arr = Array.of(1, 2, 3);
// [1, 2, 3]

### 40. How do you create an array with default values?

You can use the `fill()` method to create an array with a specific length and default values.

#### Example:

```js
const arr = new Array(3).fill(0);
// [0, 0, 0]


Advanced Level - Output Based (41-60)

### 41. Output-based: What will be the output?

```js
const arr = [1, 2, 3];
arr.push(4);
console.log(arr);

output:
[1, 2, 3, 4]

Explanation:

push(4) adds the value 4 to the end of the array.

push() modifies the original array.

Therefore, console.log(arr) prints the updated array.

### 42. Output-based: What will be the output?

```js
const arr = [1, 2, 3, 4, 5];

const result = arr.map(x => x * 2);

console.log(result);
console.log(arr);

[2, 4, 6, 8, 10]
[1, 2, 3, 4, 5]

### 43. Output-based: What will be the output?

```js
const arr = [1, 2, 3, 4, 5];
const result = arr.filter(x => x % 2 === 0);
console.log(result);

Output:
[2, 4]

### 44. Output-based: What will be the output?

```js
const arr = [1, 2, 3, 4, 5];

const result = arr.reduce((acc, curr) => acc + curr, 0);

console.log(result);

output:
15

Explanation:

reduce() executes the callback for each element.

acc (accumulator) starts at 0 (initial value).

It keeps adding each curr value to acc.


### 45. Output-based: What will be the output?

```js
const arr = [1, 2, 3];
arr[10] = 10;

console.log(arr.length);
console.log(arr[5]);

output:
11
undefined


When you assign arr[10] = 10, JavaScript creates empty slots from index 3 to 9.

The array length becomes last index + 1, which is 11.

arr[5] was never assigned a value, so it returns undefined.

These unassigned positions are called empty slots (sparse array elements).


### 46. Output-based: What will be the output?

```js
const arr = [10, 5, 40, 25, 100];
arr.sort();
console.log(arr);
 Output:
[10, 100, 25, 40, 5]


Explanation:

By default, sort() converts elements to strings.

It sorts them lexicographically (dictionary order).

So it compares "10", "100", "25", "40", "5" as strings.

### 47. Output-based: What will be the output?

```js
const arr = [1, 2, 3, 4, 5];

const result = arr
  .map(x => x * 2)
  .filter(x => x > 5)
  .reduce((acc, curr) => acc + curr, 0);

console.log(result);

Output:
24



Explanation:

Step 1: map(x => x * 2)
→ [2, 4, 6, 8, 10]

Step 2: filter(x => x > 5)
→ [6, 8, 10]

Step 3: reduce((acc, curr) => acc + curr, 0)
→ 6 + 8 + 10 = 24

Final result → 24



### 48. Output-based: What will be the output?

```js
const arr1 = [1, 2, 3];
const arr2 = arr1;

arr2.push(4);

console.log(arr1);

Output:
[1, 2, 3, 4]
Explanation:

Arrays are reference types in JavaScript.

arr2 = arr1 does not create a copy.

Both arr1 and arr2 point to the same array in memory.

When arr2.push(4) is executed, it modifies the original array.

Therefore, arr1 also reflects the change.

### 49. Output-based: What will be the output?

```js
const arr = [1, [2, [3, [4]]]];

console.log(arr.flat());
console.log(arr.flat(2));


output:

[1, 2, [3, [4]]]
[1, 2, 3, [4]]

Explanation:

flat() defaults to depth = 1, so it flattens only one level.

Result → [1, 2, [3, [4]]]

flat(2) flattens two levels.

Result → [1, 2, 3, [4]]

The deeper nested array [4] remains because it would require flat(3) (or flat(Infinity)) to completely flatten it.

### 50. Output-based: What will be the output?

```js
const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 30 }
];

const result = users.reduce((acc, curr) => {
  acc[curr.age] = curr.name;
  return acc;
}, {});

console.log(result);


Output:
{ 25: "John", 30: "Jane" }


Explanation:

reduce() starts with an empty object {} as the accumulator.

For each user:

It sets the key as curr.age.

It sets the value as curr.name.

Step-by-step:

After first iteration → { 25: "John" }

After second iteration → { 25: "John", 30: "Jane" }

Final result is an object where:

Keys = user ages

Values = user names


### 51. Write a polyfill for `map()`

A simple polyfill for `Array.prototype.map()`:

```js
Array.prototype.myMap = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }

  return result;
};


Explanation:

this refers to the array on which myMap() is called.

callback(this[i], i, this) passes:

Current element

Current index

The original array

A new array result is returned.

The original array is not modified.


### 52. Write a polyfill for `filter()`

A simple polyfill for `Array.prototype.filter()`:

```js
Array.prototype.myFilter = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }

  return result;
};


Explanation:

this refers to the array on which myFilter() is called.

callback(this[i], i, this) receives:

Current element

Current index

The original array

If the callback returns true, the element is added to result.

Returns a new filtered array.

Does not modify the original array.

### 53. Write a polyfill for `reduce()`

Basic polyfill:

```js
Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator = initialValue;

  for (let i = 0; i < this.length; i++) {
    accumulator =
      accumulator === undefined
        ? this[i]
        : callback(accumulator, this[i], i, this);
  }

  return accumulator;
};

### 54. What is the time complexity of array methods like `map`, `filter`, `reduce`?

- **`map()` → O(n)**
- **`filter()` → O(n)**
- **`reduce()` → O(n)**

### Explanation:
- All three methods **iterate through the array once**.
- `n` represents the number of elements in the array.
- Each element is processed exactly one time.

### Why O(n)?
- If the array size doubles, the number of operations also roughly doubles.
- There are no nested loops in their standard usage.

### Note:
- If you use nested array methods (e.g., `map()` inside `map()`), the complexity can increase (e.g., O(n²)).


### 55. How do you flatten a deeply nested array without using `flat()`?

You can use **recursion** to flatten a nested array of any depth.

#### Example:

```js
function flatten(arr) {
  return arr.reduce((acc, val) =>
    Array.isArray(val)
      ? acc.concat(flatten(val))
      : acc.concat(val),
    []
  );
}


reduce() iterates through each element.

If the element is an array → recursively call flatten() on it.

Otherwise → add the value directly to the accumulator.

Returns a completely flattened array.



### 56. How do you find the maximum value in an array of numbers?

You can use `Math.max()` with the **spread operator (`...`)**.

#### Example:

```js
const numbers = [1, 2, 3];

const max = Math.max(...numbers);
// 3

The spread operator expands the array into individual arguments.

Math.max(1, 2, 3) returns the largest value.

### 57. How do you find the minimum value in an array of numbers?

You can use `Math.min()` with the **spread operator (`...`)**.

#### Example:

```js
const numbers = [1, 2, 3];

const min = Math.min(...numbers);
// 1

### 57. How do you find the minimum value in an array of numbers?

You can use `Math.min()` with the **spread operator (`...`)**.

#### Example:

```js
const numbers = [1, 2, 3];

const min = Math.min(...numbers);
// 1

The spread operator expands the array into individual arguments.

Math.min(1, 2, 3) returns the smallest value.


### 58. How do you sum all numbers in an array using `reduce()`?

You can use the `reduce()` method to accumulate all values into a single sum.

#### Example:

```js
const numbers = [1, 2, 3];

const sum = numbers.reduce((acc, val) => acc + val, 0);
// 6

Explanation:

acc → accumulator (stores the running total).

val → current array value.

0 → initial value of the accumulator.

Step-by-step:

0 + 1 = 1

1 + 2 = 3

3 + 3 = 6

Final result → 6


### 59. How do you count occurrences of each element in an array?

You can use `reduce()` to build an object that keeps track of element counts.

#### Example:

```js
const arr = [1, 2, 2, 3];

const counts = arr.reduce((acc, val) => {
  acc[val] = (acc[val] || 0) + 1;
  return acc;
}, {});

// { 1: 1, 2: 2, 3: 1 }

Start with an empty object {}.

For each element:

If it already exists in the object → increment it.

Otherwise → initialize it to 1.

Returns an object where:

Keys → array values

Values → number of occurrences

Time Complexity:

O(n) → The array is traversed once.

### 60. How do you remove falsy values from an array?

You can use `filter()` with `Boolean` to remove all falsy values.

#### Example:

```js
const arr = [0, 1, false, 2, '', 3];

const truthy = arr.filter(Boolean);
// [1, 2, 3]

Boolean converts each value to true or false.

filter() keeps only values that return true.

Falsy Values in JavaScript:

false

0

'' (empty string)

null

undefined

NaN

Time Complexity:

O(n) → Iterates through the array once