// ==========================================
// 1. NORMAL FUNCTIONS
// ==========================================

// A function is a reusable block of code.
// We define it once and call it whenever required.

function myFunction(msg) {

    console.log("Hello Welcome to my world");
    console.log(msg);

}

// Function calling
myFunction("Learning JS");
myFunction("Developing JS");


// ==========================================
// 2. FUNCTION WITH PARAMETERS AND RETURN
// ==========================================

function sum(a, b) {

    let result = a + b;

    return result;

    // Anything written after return will NOT execute.
    // console.log("Hello");

}

let val = sum(3, 4);

console.log(val); // 7


// ==========================================
// 3. ARROW FUNCTIONS
// ==========================================

// Arrow functions provide a shorter syntax for writing functions.

// Syntax:
// const functionName = (parameters) => {
//     function body
// };


// Arrow function without return

const arrSum = (a, b) => {

    console.log("Arrow Function Executed");

};

arrSum(2, 3);


// Arrow function with explicit return

const arrRSum = (a, b) => {

    return a + b;

};

const returnSum = arrRSum(2, 4);

console.log(returnSum); // 6


// Arrow function with implicit return
// When there is only one expression, {} and return can be omitted.

const multiply = (a, b) => a * b;

console.log(multiply(3, 4)); // 12


// Arrow function without parameters

const printHello = () => {
    console.log("Hello");
};

printHello();


// ==========================================
// 4. COUNT VOWELS IN A STRING
// ==========================================

function countVowels(str) {

    let count = 0;

    for (const char of str) {

        if (
            char === "a" ||
            char === "e" ||
            char === "i" ||
            char === "o" ||
            char === "u" ||
            char === "A" ||
            char === "E" ||
            char === "I" ||
            char === "O" ||
            char === "U"
        ) {
            count++;
        }

    }

    return count;

}

let nameA = "KingMeet";

console.log(countVowels(nameA)); // 3


// ==========================================
// 5. CALLBACK FUNCTIONS
// ==========================================

// A callback is a function passed as an argument
// to another function.

// Here, forEach accepts a callback function.

let arr = ["Pune", "Mumbai", "Delhi"];

arr.forEach((val, idx, arr) => {

    console.log(val, idx, arr);

});

// forEach callback parameters:
// val -> Current element
// idx -> Current index
// arr -> Original array


// ==========================================
// 6. HIGHER-ORDER FUNCTIONS
// ==========================================

// A Higher-Order Function (HOF) is a function that:
// 1. Accepts another function as an argument OR
// 2. Returns another function.

// forEach(), map(), filter(), reduce() are commonly
// used as higher-order array methods.

// Example:

function calculate(a, b, operation) {

    return operation(a, b);

}

const addition = (x, y) => x + y;

console.log(calculate(10, 20, addition)); // 30


// ==========================================
// 7. MAP() ARRAY METHOD
// ==========================================

/*
map() creates a NEW array by applying a function
to every element of the original array.

Original array remains unchanged.
*/

let nums1 = [67, 45, 63, 32, 16, 8, 124];

let newArr = nums1.map((val) => {

    return val * 2;

});

console.log(newArr);

// Output:
// [134, 90, 126, 64, 32, 16, 248]


// ==========================================
// 8. FILTER() ARRAY METHOD
// ==========================================

/*
filter() creates a NEW array containing only
those elements that satisfy a condition.

It returns elements for which the condition is true.
*/

let newArr2 = nums1.filter((val) => {

    return val % 2 === 0;

});

console.log(newArr2);

// Output:
// [32, 16, 8, 124]


// ==========================================
// 9. REDUCE() ARRAY METHOD
// ==========================================

/*
reduce() reduces an array into a SINGLE value.

Syntax:
array.reduce((accumulator, currentValue) => {
    return updatedAccumulator;
}, initialValue);

accumulator -> Stores the accumulated result.
currentValue -> Current array element.
*/

let sum = nums1.reduce((prev, curr) => {

    return prev + curr;

}, 0);

console.log(sum); // 355


// ==========================================
// 10. FIND LARGEST ELEMENT USING REDUCE()
// ==========================================

let max = nums1.reduce((prev, curr) => {

    if (prev < curr) {
        return curr;
    } 
    else {
        return prev;
    }

});

console.log(max); // 124


// Shorter approach:

let maximum = nums1.reduce((prev, curr) => {

    return Math.max(prev, curr);

});

console.log(maximum); // 124


// ==========================================
// 11. DYNAMIC ARRAY USING USER INPUT
// ==========================================

// Generate an array from 1 to n.
// Calculate its sum and product.

let nums3 = [];

let n = Number(prompt("Enter a number:"));

for (let i = 0; i < n; i++) {

    nums3[i] = i + 1;

}

console.log("Generated Array:", nums3);


// Calculate sum using reduce()

let sum1 = nums3.reduce((prev, curr) => {

    return prev + curr;

}, 0);

console.log("Sum:", sum1);


// Calculate product using reduce()

let product = nums3.reduce((prev, curr) => {

    return prev * curr;

}, 1);

console.log("Product:", product);


// Example:
// Input: 5
// Array: [1, 2, 3, 4, 5]
// Sum: 15
// Product: 120