// ==========================================
// 1. ARRAY BASICS
// ==========================================

let marks = [97, 23, 5, 45, 66];

// Print complete array
console.log(marks);

// Access array elements using index
console.log(marks[3]);  // 45
console.log(marks[0]);  // 97

// Modify an existing array element
marks[2] = 45678;

console.log(marks[2]);  // 45678


// ==========================================
// 2. TRAVERSING AN ARRAY USING FOR LOOP
// ==========================================

// Traditional for loop

for (let index = 0; index < marks.length; index++) {

    const element = marks[index];

    // console.log(element);
}


// ==========================================
// 3. TRAVERSING AN ARRAY USING FOR-OF
// ==========================================

// for-of directly gives us the values of an array.

for (let value of marks) {

    // console.log(value);
}


// ==========================================
// 4. SUM OF ARRAY ELEMENTS
// ==========================================

let sum = 0;

for (let value of marks) {

    sum = sum + value;

}

console.log("Total Marks:", sum);


// ==========================================
// 5. ARRAY METHODS: PUSH, POP, UNSHIFT, SHIFT
// ==========================================

let price = [300, 450, 200, 250, 600];

// push() -> Adds element at the END of array.
price.push(400);

// pop() -> Removes element from the END of array.
// Also returns the removed element.
price.pop();

// unshift() -> Adds element at the BEGINNING of array.
price.unshift(100);

// shift() -> Removes element from the BEGINNING of array.
// Also returns the removed element.
price.shift();

console.log(price);


// ==========================================
// 6. APPLY 10% DISCOUNT ON EVERY PRICE
// ==========================================

for (let i = 0; i < price.length; i++) {

    // 10% discount = price / 10
    // Final price = Original price - Discount

    price[i] = price[i] - (price[i] / 10);

}

console.log("Discounted Prices:", price);


// ==========================================
// 7. ARRAY TO STRING
// ==========================================

// toString() converts array elements into a string
// separated by commas.

console.log(price.toString());


// ==========================================
// 8. CONCAT() METHOD
// ==========================================

// concat() combines two or more arrays.
// It returns a NEW array.
// Original arrays remain unchanged.

let concat = price.concat(marks);

console.log("Combined Array:", concat);


// ==========================================
// 9. SLICE() METHOD
// ==========================================

// slice(startIndex, endIndex)
//
// Extracts a portion of an array.
// End index is EXCLUDED.
// Does NOT modify the original array.

let numbers = [10, 20, 30, 40, 50];

let slicedArray = numbers.slice(1, 4);

console.log(slicedArray); // [20, 30, 40]
console.log(numbers);     // [10, 20, 30, 40, 50]


// ==========================================
// 10. SPLICE() METHOD
// ==========================================

// splice(startIndex, deleteCount, newElement1, newElement2...)
//
// Adds, removes or replaces elements.
// MODIFIES the original array.

let arr = [10, 20, 30, 40, 50];

// Example 1: Delete elements

arr.splice(1, 2);

console.log(arr); // [10, 40, 50]


// Example 2: Add elements

let arr2 = [10, 20, 30, 40];

arr2.splice(2, 0, 100, 200);

console.log(arr2); // [10, 20, 100, 200, 30, 40]


// Example 3: Replace elements

let arr3 = [10, 20, 30, 40];

arr3.splice(1, 2, 100, 200);

console.log(arr3); // [10, 100, 200, 40]