// =====================================================
// 1. PROTOTYPES IN JAVASCRIPT
// =====================================================

// Every JavaScript object has an internal prototype.
// A prototype is an object from which other objects
// can inherit properties and methods.

// Example: toString() is an inherited method.

const student = {
    fullName: "Steve Rogers",
    marks: 94.69,

    printMarks: function () {
        console.log("Marks =", this.marks);
    }
};

// Calling the object's method
student.printMarks();


// =====================================================
// 2. ARRAY METHODS AND PROTOTYPES
// =====================================================

// Arrays are also objects in JavaScript.
// Methods like push(), pop(), shift() and unshift()
// are available through Array.prototype.

let numbers = [10, 20, 30];

numbers.push(40);     // Adds element at the end
numbers.pop();        // Removes last element
numbers.unshift(5);   // Adds element at the beginning
numbers.shift();      // Removes first element

console.log(numbers);


// =====================================================
// 3. PROTOTYPE INHERITANCE
// =====================================================

// We can create an object containing common methods
// and allow other objects to inherit those methods.

const employee = {

    calcTax() {
        console.log("Tax rate is 10%");
    }
};

// Employee objects

const TonySteve1 = {
    salary: 450000,

    // This method overrides the inherited calcTax()
    calcTax() {
        console.log("Tax rate is 30%");
    }
};

const TonySteve2 = {
    salary: 350000
};

const TonySteve3 = {
    salary: 560000
};

// Establishing prototype inheritance

TonySteve1.__proto__ = employee;
TonySteve2.__proto__ = employee;
TonySteve3.__proto__ = employee;

// Calling methods

TonySteve1.calcTax(); // Own method: 30%
TonySteve2.calcTax(); // Inherited method: 10%
TonySteve3.calcTax(); // Inherited method: 10%


// =====================================================
// 4. CLASSES AND OBJECTS
// =====================================================

// A class is a blueprint for creating objects.
// The constructor executes automatically when
// an object is created using the new keyword.

class ToyotaCar {

    constructor(brand, mileage) {

        // Initializing object properties
        this.brand = brand;
        this.mileage = mileage;
    }

    // Instance methods

    start() {
        console.log("Starting the car");
    }

    stop() {
        console.log("Stopping the car");
    }

    // setBrand(brand) {
    //     this.brand = brand;
    // }
}

// Creating objects (Constructor Invocation)

let fortuner = new ToyotaCar("Fortuner", 10);
let lexus = new ToyotaCar("Toyota", 15);

// Calling methods

fortuner.start();
fortuner.stop();

console.log(fortuner.brand);
console.log(fortuner.mileage);


// =====================================================
// 5. INHERITANCE USING EXTENDS
// =====================================================

// Inheritance allows a child class to access
// properties and methods of its parent class.

class Parent {

    hello() {
        console.log("Hello");
    }
}

class Child extends Parent {

    // Child inherits hello() from Parent.
}

let obj = new Child();

obj.hello();


// =====================================================
// 6. PARENT AND CHILD CONSTRUCTORS
// =====================================================

// Parent class

class Person {

    constructor(name) {

        console.log("Enter Parent Constructor");

        this.species = "HomoSapiens";
        this.name = name;
    }

    eat() {
        console.log("Eating");
    }

    sleep() {
        console.log("Sleeping");
    }
}


// Child class: Engineer

class Engineer extends Person {

    constructor(branch) {

        console.log("Enter Child Constructor");

        // super() calls the parent constructor.
        // It initializes the inherited properties.

        super();

        this.branch = branch;

        console.log("Exiting Child Constructor");
    }

    works() {
        console.log("He knows how to code");
    }
}


// Child class: Doctor

class Doctor extends Person {

    constructor(name) {

        // Passing name to the parent constructor
        super(name);
    }

    works() {

        // Calling the parent class method using super
        super.eat();

        console.log("He knows how to cure patients");
    }
}


// =====================================================
// 7. CREATING CHILD CLASS OBJECTS
// =====================================================

// Creating Engineer object

let TonyStark = new Engineer("Computer");

// Creating Doctor object

let DrBanner = new Doctor("Hulk");


// =====================================================
// 8. ACCESSING INHERITED PROPERTIES AND METHODS
// =====================================================

// Engineer object

console.log(TonyStark.branch);
console.log(TonyStark.species);
TonyStark.eat();
TonyStark.sleep();
TonyStark.works();


// Doctor object

console.log(DrBanner.name);
console.log(DrBanner.species);
DrBanner.eat();
DrBanner.sleep();
DrBanner.works();


//Exception Handling 

 let a =5;
 let b =10;

console.log("a+b = ",a+b);
console.log("a+b = ",a+b);
console.log("a-b = ",a-b);

try{
    console.log("a/b = ",a/c);
}
catch(err){
    console.log(err);
}

console.log("a/b = ",a/b);
console.log("a%b = ",a%b);

