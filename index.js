// Problem 1: Reverse a String

function reverseString(str) {
  return str.split("").reverse().join("");
}

// Example
console.log(reverseString("hello")); // Output: "olleh"

// Problem 2: Count Vowels in a String

function countVowels(str) {
  let count = 0;
  const vowels = "aeiou";

  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// Example
console.log(countVowels("programming")); // Output: 3

// Problem 3: Check for Palindrome
function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

// Examples
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false

// Problem 4: Find the Maximum Number

function findMax(arr) {
  return Math.max(...arr);
}

// Example
console.log(findMax([5, 1, 9, 3])); // Output: 9

// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// Example
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));
// Output: [1, 2, 3, 4]

// Problem 6: Sum of All Numbers in an Array

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Example
console.log(sumArray([1, 2, 3, 4])); // Output: 10

// Problem 7: Find Even Numbers in an Array

function findEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

// Example
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));
// Output: [2, 4, 6]

// Problem 8: Capitalize First Letter of Each Word

function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

// Example
console.log(capitalizeWords("hello world"));
// Output: "Hello World"

// Problem 9: Find the Factorial of a Number
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}

// Example
console.log(factorial(5)); // Output: 120

// Problem 10: PingPong Challenge

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

// Run
pingPong();
