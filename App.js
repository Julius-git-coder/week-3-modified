// Simple function without parameters
function sayHello() {
  console.log("Hello, World!");
}
sayHello(); // Output: "Hello, World!"

// Function with parameters
function greet(name) {
  console.log(`Hello, ${name}!`);
}
greet("Alice"); // Output: "Hello, Alice!"

// Function with return value
function add(a, b) {
  return a + b;
}
let result = add(5, 3);
console.log(result); // Output: 8

function square(x) {
  return x * x;
}

// Arrow function equivalent
const squareArrow = (x) => {
  return x * x;
};

// Shortened arrow function (single expression)
const squareShort = x => x * x;

console.log(square(4)); // 16
console.log(squareArrow(4)); // 16
console.log(squareShort(4)); // 16

// Empty object
const emptyObj = {};

// Object with properties
const person = {
  name: "John Doe",
  age: 30,
  city: "New York",
  isEmployed: true
};

console.log(person); // {name: "John Doe", age: 30, city: "New York", isEmployed: true}