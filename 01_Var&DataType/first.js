// console.log("MYSELF MEET PRAJAPAT");
// Prints the text "MYSELF MEET PRAJAPAT" in the console.

// var name = "TonyStark";
// 'var' has function-level/global scope.
// This variable can be accessed outside the block.

// {
//     const PI = 3.14;
//     let age = 24;
// }
// 'const' and 'let' have block-level scope.
// PI and age can only be accessed inside this block.

// {
//     const PI = 3.1444;
//     let age = 44;
// }
// This is another separate block.
// We can declare PI and age again because they belong to a different block.

// console.log(name);
// Prints the value stored in the 'name' variable in chrome's console.

// x = null;
// 'x' is assigned the value null.
// Better practice: use 'let x = null;' or 'const x = null;'

// isfollow = false;
// Stores a Boolean value (true/false).
// Better practice: use 'let isfollow = false;'

// console.log(x);
// Prints null.

// console.log(isfollow);
// Prints false.


const student = {
    // Creating an object named 'student'.

    fullName: "Jeet",
    // Property: student's full name.

    age: 20,
    // Property: student's age.

    cgpa: 5.0,
    // Property: student's CGPA.

    isPass: true,
    // Property: tells whether the student has passed.
};


// Adding a new property called 'name' to the student object.
student["name"] = "Shorya";


// Creating another object called 'product'.
const product = {

    productName: "Pen",
    // Property: name of the product.

    price: "270",
    // Property: price of the product.
    // Here 270 is stored as a String because it is inside quotes.

    rating: 4,
    // Property: product rating.

    dealofDay: false,
    // Property: tells whether the product is today's deal.
};


// This sets the student's rating to 1.
student["rating"] = +1;

// If you want to INCREASE the existing rating by 1,
// use:
// student["rating"] += 1;