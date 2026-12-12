// ==========================================
// LECTURE 10: LOOPS IN JAVASCRIPT
// ==========================================


// 1. FOR LOOP
// Used when we know how many times we want to execute a block of code.

// Syntax:
// for(initialization; condition; updation) {
//     code
// }

console.log("----- FOR LOOP -----");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Output: 1 2 3 4 5

// Execution:
// 1. let i = 1       -> Initialization (runs once)
// 2. i <= 5          -> Condition check
// 3. console.log(i)  -> Execute code
// 4. i++             -> Increment
// 5. Repeat until condition becomes false



// ==========================================
// 2. WHILE LOOP
// ==========================================

// Used when we want to execute code as long as a condition is true.

console.log("----- WHILE LOOP -----");

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

// Output: 1 2 3 4 5

// Important:
// Don't forget to update the variable.
// Otherwise, an infinite loop may occur.



// ==========================================
// 3. DO-WHILE LOOP
// ==========================================

// Executes the code at least ONCE,
// even if the condition is false.

console.log("----- DO WHILE LOOP -----");

let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);

// Output: 1 2 3 4 5


// Example: Condition is initially false

let k = 10;

do {
    console.log("Executed once!");
} while (k < 5);

// Output: Executed once!

// Difference:
// while     -> Checks condition first.
// do-while  -> Executes first, checks condition later.



// ==========================================
// 4. FOR-OF LOOP
// ==========================================

// Used to iterate over values of iterable objects.
// Examples: Arrays, Strings.

console.log("----- FOR OF LOOP -----");

let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
    console.log(fruit);
}

// Output:
// Apple
// Banana
// Mango


// Using for-of with String

let name = "Meet";

for (let char of name) {
    console.log(char);
}

// Output:
// M
// e
// e
// t



// ==========================================
// 5. FOR-IN LOOP
// ==========================================

// Used to iterate over the KEYS / PROPERTY NAMES of an object.

console.log("----- FOR IN LOOP -----");

let student = {
    name: "Meet",
    age: 21,
    branch: "Computer Science"
};

for (let key in student) {
    console.log(key);
}

// Output:
// name
// age
// branch


// Accessing object values using keys

for (let key in student) {
    console.log(key, ":", student[key]);
}

// Output:
// name : Meet
// age : 21
// branch : Computer Science


// Important:
// for-in -> Object keys
// for-of -> Iterable values


// ==========================================
// 6. PRACTICE: PRINT EVEN NUMBERS
// ==========================================

console.log("----- EVEN NUMBERS -----");

for(let num = 1;num<=10;num++){
    if(num%2===0){
        console.log(num);
    }
}

// Output: 2 4 6 8 10


// ==========================================
// 7. PRACTICE: SUM OF NUMBERS
// ==========================================

console.log("----- SUM OF NUMBERS -----");

let sum = 0;

for (let num = 1; num <= 5; num++) {
    sum = sum + num;
}

console.log("Sum =", sum);

// Output: 15



// ==========================================
// STRINGS IN JAVASCRIPT
// ==========================================


// 8. STRING BASICS

console.log("----- STRINGS -----");

let str = "JavaScript";

console.log(str);
console.log(str.length);  // 10

// Strings are immutable in JavaScript.
// This means individual characters cannot be changed directly.

console.log(str[0]);  // J
console.log(str[1]);  // a
console.log(str[2]);  // v


// ==========================================
// 9. TEMPLATE LITERALS
// ==========================================

// Use backticks (` `) instead of single or double quotes.
// Allows variables and expressions inside strings using ${}.

console.log("----- TEMPLATE LITERALS -----");

let firstName = "Meet";
let age = 21;

// Normal string concatenation

console.log("My name is " + firstName + " and I am " + age);

// Using template literals

console.log(`My name is ${firstName} and I am ${age}`);

// Expressions inside template literals

console.log(`Next year my age will be ${age + 1}`);

// Output: Next year my age will be 22



// ==========================================
// 10. STRING METHODS
// ==========================================

console.log("----- STRING METHODS -----");

let text = "JavaScript Programming";


// 1. toUpperCase()
// Converts string into uppercase.

console.log(text.toUpperCase());
// JAVASCRIPT PROGRAMMING


// 2. toLowerCase()
// Converts string into lowercase.

console.log(text.toLowerCase());
// javascript programming


// 3. trim()
// Removes whitespace from beginning and end.

let str2 = "   Hello World   ";

console.log(str2.trim());
// Hello World


// 4. slice(start, end)
// Extracts part of a string.
// End index is NOT included.

let word = "JavaScript";

console.log(word.slice(0, 4));
// Java


// 5. replace(search, replacement)
// Replaces the first matching occurrence.

let sentence = "I love Java";

console.log(sentence.replace("Java", "JavaScript"));
// I love JavaScript


// 6. replaceAll(search, replacement)
// Replaces all matching occurrences.

let msg = "Java is good. Java is powerful.";

console.log(msg.replaceAll("Java", "JavaScript"));


// 7. charAt(index)
// Returns character at a particular index.

let language = "JavaScript";

console.log(language.charAt(0));  // J
console.log(language.charAt(4));  // S


// 8. includes()
// Checks whether a string contains specified text.
// Returns true or false.

console.log(language.includes("Java"));  // true
console.log(language.includes("Python")); // false


// 9. indexOf()
// Returns the first index of the specified value.
// Returns -1 if not found.

console.log(language.indexOf("Script")); // 4
console.log(language.indexOf("Python")); // -1


// 10. startsWith()
// Checks whether string starts with specified text.

console.log(language.startsWith("Java")); // true


// 11. endsWith()
// Checks whether string ends with specified text.

console.log(language.endsWith("Script")); // true


// 12. concat()
// Combines two or more strings.

let a = "Hello";
let b = "World";

console.log(a.concat(" ", b));
// Hello World


// 13. repeat()
// Repeats a string specified number of times.

console.log("Hello ".repeat(3));
// Hello Hello Hello



// ==========================================
// 11. STRING PRACTICE
// ==========================================

// Reverse a string

let original = "Meet";
let reversed = "";

for (let char of original) {
    reversed = char + reversed;
}

console.log(reversed);

// Output: teeM


// Count characters

let myString = "JavaScript";
console.log(myString.length);

// Output: 10


// Convert first letter to uppercase

let city = "pune";

let capitalized = city[0].toUpperCase() + city.slice(1);

console.log(capitalized);

// Output: Pune