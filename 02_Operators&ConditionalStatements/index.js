// const name = "Meet";
// 'const' is used to create a constant variable.
// The value of 'name' cannot be changed later.

// console.log(name);
// Prints the value of 'name' in the console.


// a = 5;
// Stores the number 5 in variable 'a'.
// Better practice: use 'let a = 5;' or 'const a = 5;'

// b = "5";
// Stores "5" as a String in variable 'b'.
// Notice that 5 is a Number, while "5" is a String.

// console.log(a == b);
// '==' is called loose equality.
// It compares only the value, not the data type.
// 5 == "5" → true

// console.log(a === b);
// '===' is called strict equality.
// It compares both value AND data type.
// 5 === "5" → false

// console.log(a != b);
// '!=' means not equal (loose comparison).
// Since 5 and "5" have the same value,
// a != b → false


// prompt() displays a popup asking the user to enter something.
// The value returned by prompt() is initially a String.
let number = prompt("Enter your Number");


// if checks whether the entered number is 80 or more.
if (number >= 80) {

    // If the condition is true, print "A grade".
    console.log("A grade");
}


// If the first condition is false,
// this condition checks whether the number is 70 or more.
else if (number >= 70) {

    // If true, print "B grade".
    console.log("B grade");
}


// If the above conditions are false,
// this checks whether the number is 60 or more.
else if (number >= 60) {

    // If true, print "B+ grade".
    console.log("B+ grade");
}


// If none of the above conditions are true,
// this block will execute.
else {

    // Print "C Grade".
    console.log("C Grade");
}