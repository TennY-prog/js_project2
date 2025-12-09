// String Manipulation Functions

// *Reverse a string
function reverseString(str) {
    return str.split("").reverse().join("");
}

// *Count characters
function countCharacters(str) {
    return str.length;
}

// *Capitalize words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}


// Array Functions

// *Find minimum and maximum
function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

// *Sum of array
function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

// *Filter array
function filterArray(arr, condition) {
    return arr.filter(condition);
}

// Mathematical Functions

// *Factorial
function factorial(n) {
    if (n < 0) return undefined; // Factorial not defined for negative numbers
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// *Prime number
function isPrime(n) {
    if (n <= 1) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

// *Fibonacci sequence
function fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    
    const seq = [0, 1];
    for (let i = 2; i < n; i++) {
        seq.push(seq[i-1] + seq[i-2]);
    }
    return seq;
}