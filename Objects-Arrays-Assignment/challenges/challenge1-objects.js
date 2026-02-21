// Section C: Practical Coding Challenges

// Section C: Practical Coding Challenges

// Task 1.1: Create a function mergeObjects(obj1, obj2) that merges two objects. If both
// have the same key, the value from obj2 should override obj1.

function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// How it works:

// ...obj1 copies all properties from obj1.

// ...obj2 copies all properties from obj2.

// If both objects have the same key, the value from obj2 replaces the one from obj1 because it comes later.

// Example:

const obj1 = { name: "John", age: 25 };
const obj2 = { age: 30, city: "New York" };

const result = mergeObjects(obj1, obj2);
console.log(result);

// Output:

// { name: "John", age: 30, city: "New York" }

// Here:

// age is overridden by obj2.

// city is added.

// name remains unchanged.

// Alternative solution using Object.assign():

function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}


// Task 1.2: Create a function deepEqual(obj1, obj2) that checks if two objects are deeply
// equal (including nested objects).

function deepEqual(obj1, obj2) {
  // Check if both are strictly equal
  if (obj1 === obj2) {
    return true;
  }

  // Check if either is null or not an object
  if (
    obj1 === null || 
    obj2 === null || 
    typeof obj1 !== "object" || 
    typeof obj2 !== "object"
  ) {
    return false;
  }

  // Get keys of both objects
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  // If number of keys is different, not equal
  if (keys1.length !== keys2.length) {
    return false;
  }

  // Compare each key recursively
  for (let key of keys1) {
    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
}


const obj3 = {
  name: "John",
  address: {
    city: "New York",
    zip: 10001
  }
};

const obj4 = {
  name: "John",
  address: {
    city: "New York",
    zip: 10001
  }
};

console.log(deepEqual(obj1, obj2)); // true

// If both values are strictly equal (===), return true.

// If either value is not an object (or is null), return false.

// Compare the number of keys.

// Recursively compare each property.

// If all checks pass, the objects are deeply equal.

// Task 1.3: Create a function flattenObject(obj) that flattens a nested object.
// // Example:
// const nested = {
// a: 1,
// b: {
// c: 2,
// d: {
// e: 3
// }
// }
// };
// Result: { a: 1, &quot;b.c&quot;: 2, &quot;b.d.e&quot;: 3 }


function flattenObject(obj, parentKey = "", result = {}) {
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = parentKey ? `${parentKey}.${key}` : key;

      if (
        typeof obj[key] === "object" &&
        obj[key] !== null &&
        !Array.isArray(obj[key])
      ) {
        // Recursively flatten nested object
        flattenObject(obj[key], newKey, result);
      } else {
        result[newKey] = obj[key];
      }
    }
  }

  return result;
}

const flattened = flattenObject(nested);
console.log(flattened);

// output:
// {
//   a: 1,
//   "b.c": 2,
//   "b.d.e": 3
// }

// It loops through each key in the object.

// Builds a new key using dot notation (parent.child).

// If the value is another object, it recursively calls flattenObject.

// If the value is not an object, it adds it directly to the result.

// Returns the fully flattened object.



// Task 1.4: Create a function groupBy(array, key) that groups an array of objects by a
// specific key.
// const users = [
// { name: &quot;John&quot;, age: 25 },
// { name: &quot;Jane&quot;, age: 30 },
// { name: &quot;Bob&quot;, age: 25 }
// ];
// groupBy(users, &quot;age&quot;) should return:
// {
// 25: [{ name: &quot;John&quot;, age: 25 }, { name: &quot;Bob&quot;, age: 25 }],
// 30: [{ name: &quot;Jane&quot;, age: 30 }]
// }


function groupBy(array, key) {
  const result = {};

  for (let item of array) {
    const groupKey = item[key];

    if (!result[groupKey]) {
      result[groupKey] = [];
    }

    result[groupKey].push(item);
  }

  return result;
}

const grouped = groupBy(users, "age");
console.log(grouped);


// Create an empty object result.

// Loop through each object in the array.

// Get the value of the specified key (item[key]).

// If that key doesn’t exist in result, create an empty array.

// Push the current item into the corresponding array.

// Return the grouped object.



// Task 1.5: Create a function objectDiff(obj1, obj2) that returns an object with only the
// properties that differ between two objects. 

function objectDiff(obj1, obj2) {
  const result = {};

  const allKeys = new Set([
    ...Object.keys(obj1),
    ...Object.keys(obj2)
  ]);

  for (let key of allKeys) {
    if (obj1[key] !== obj2[key]) {
      result[key] = obj2[key];
    }
  }

  return result;
}

// Compare both objects

// Return only the keys where values are different

// Include values from obj2 (commonly expected behavior)




// Challenge 3: Array Methods - Polyfill
// Implementation

// Task 3.1: Implement your own
 Array.prototype.myMap()
Array.prototype.myMap = function(callback) {
// Your implementation
};


Array.prototype.myMap = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
 
    if (i in this) {
      result.push(callback(this[i], i, this));
    }
  }

  return result;
};


// Task 3.2: Implement your own Array.prototype.myFilter()
Array.prototype.myFilter = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    // Handle sparse arrays
    if (i in this) {
      if (callback(this[i], i, this)) {
        result.push(this[i]);
      }
    }
  }

  return result;
};

// Task 3.3: Implement your own Array.prototype.myReduce()

Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator;
  let startIndex = 0;

  // If initialValue is provided
  if (initialValue !== undefined) {
    accumulator = initialValue;
  } else {
    // If no initialValue, use first element
    if (this.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) { // Handle sparse arrays
      accumulator = callback(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};


// Task 3.4: Implement your own Array.prototype.myForEach()

Array.prototype.myForEach = function(callback, thisArg) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  for (let i = 0; i < this.length; i++) {
    if (i in this) { // Handle sparse arrays
      callback.call(thisArg, this[i], i, this);
    }
  }
};

// Task 3.5: Implement your own Array.prototype.myFind()

Array.prototype.myFind = function(callback, thisArg) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  for (let i = 0; i < this.length; i++) {
    if (i in this) { // Handle sparse arrays
      if (callback.call(thisArg, this[i], i, this)) {
        return this[i]; // Return first match
      }
    }
  }

  return undefined; // If no match found
};




