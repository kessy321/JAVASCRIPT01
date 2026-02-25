// reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}
// count characters
function countCharacters(str) {
  return str.length;
}
// capitalize words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}
// find maximum value
function findMax(arr) {
  return Math.max(...arr);
}
// find minimum value
function findMin(arr) {
  return Math.min(...arr);
}
// sum of array
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}
// filter array
function filterArray(arr, callback) {
  return arr.filter(callback);
}
// example usage
filterArray([1, 2, 3, 4], x => x > 2); // ➞ [3, 4]

// factorial
function factorial(n) {
  if (n < 0) return "Not defined for negative numbers";
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
// prime number check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
// fibonnaci sequence
function fibonacci(n) {
  const sequence = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    sequence.push(a);
    const next = a + b;
    a = b;
    b = next;
  }

  return sequence;
}
// example outputs
reverseString("hello"); // "olleh"
countCharacters("hello"); // 5
capitalizeWords("hello world"); // "Hello World"

findMax([5, 3, 9, 1]); // 9
findMin([5, 3, 9, 1]); // 1
sumArray([5, 3, 9, 1]); // 18
filterArray([10, 20, 30, 40], x => x < 30); // [10, 20]

factorial(5); // 120
isPrime(11); // true
fibonacci(6); // [0, 1, 1, 2, 3, 5]