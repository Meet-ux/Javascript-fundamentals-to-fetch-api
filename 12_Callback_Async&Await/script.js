// ============================================================
// JAVASCRIPT ASYNCHRONOUS PROGRAMMING
// Topics: setTimeout, Callbacks, Callback Hell, Promises,
// Promise Chaining, Async/Await and IIFE
// ============================================================


// ------------------------------------------------------------
// 1. SYNCHRONOUS VS ASYNCHRONOUS JAVASCRIPT
// ------------------------------------------------------------

// Synchronous JavaScript executes code line by line.

// console.log("One");
// console.log("Two");

// setTimeout() executes a function after the specified delay.
// It does not stop the execution of the remaining code.

// setTimeout(() => {
//     console.log("Hello");
// }, 4000);

// console.log("Three");
// console.log("Four");


// ------------------------------------------------------------
// 2. CALLBACK FUNCTIONS
// ------------------------------------------------------------

// A callback is a function passed as an argument
// to another function.

// Example 1: Basic Callback

// function sum(a, b) {
//     console.log(a + b);
// }

// function calculator(a, b, sumCallback) {
//     sumCallback(a, b);
// }

// calculator(1, 2, sum);


// Example 2: Callback with setTimeout()

// const hello = () => {
//     console.log("Hello World");
// };

// setTimeout(hello, 3000);


// ------------------------------------------------------------
// 3. CALLBACK HELL (PYRAMID OF DOOM)
// ------------------------------------------------------------

// Callback Hell occurs when multiple callbacks are nested
// inside one another, making code difficult to understand.

// function getData(dataId, getNextData) {

//     setTimeout(() => {

//         console.log("Data:- ", dataId);

//         if (getNextData) {
//             getNextData();
//         }

//     }, 2000);

// }

// Nested callbacks.

// getData(1, () => {
//     getData(2, () => {
//         getData(3);
//     });
// });


// ------------------------------------------------------------
// 4. PROMISES
// ------------------------------------------------------------

// Promises are used to handle asynchronous operations
// and help solve the problem of Callback Hell.
//
// Promise States:
// 1. Pending
// 2. Fulfilled
// 3. Rejected
//
// resolve = Successful completion
// reject  = Failed completion


// Example 1: Creating a Promise

// let promise = new Promise((resolve, reject) => {

//     console.log("I am a promise");

// });


// Example 2: Resolve and Reject

// const getPromise = () => {

//     return new Promise((resolve, reject) => {

//         console.log("I am a promise");

//         // resolve("Success");
//         reject("Having some error");

//     });

// };

// let promise = getPromise();

// promise.then((res) => {
//     console.log("Promise Fulfilled", res);
// });

// promise.catch((err) => {
//     console.log("Promise Rejected > ", err);
// });


// ------------------------------------------------------------
// 5. PROMISE CHAINING
// ------------------------------------------------------------

// Promise Chaining connects multiple asynchronous operations
// using multiple .then() methods.

// function getData(dataId) {

//     return new Promise((resolve, reject) => {

//         setTimeout(() => {

//             console.log("Data:- ", dataId);

//             resolve("Success");

//         }, 2000);

//     });

// }

// getData(1)
//     .then((res) => {
//         return getData(2);
//     })

//     .then((res) => {
//         return getData(3);
//     })

//     .then((res) => {
//         console.log(res);
//     });


// ------------------------------------------------------------
// 6. MULTIPLE ASYNCHRONOUS OPERATIONS
// ------------------------------------------------------------

// function asyncFunc1() {

//     return new Promise((resolve, reject) => {

//         setTimeout(() => {

//             console.log("Data 1 is returned");
//             resolve("Success");

//         }, 2000);

//     });

// }

// function asyncFunc2() {

//     return new Promise((resolve, reject) => {

//         setTimeout(() => {

//             console.log("Data 2 is returned");
//             resolve("Success");

//         }, 2000);

//     });

// }

// console.log("Fetching Data 1");

// asyncFunc1()
//     .then((res) => {

//         console.log(res);
//         console.log("Fetching Data 2");

//         return asyncFunc2();

//     })

//     .then((res) => {

//         console.log(res);

//     });


// ------------------------------------------------------------
// 7. ASYNC AND AWAIT
// ------------------------------------------------------------

// async declares an asynchronous function.
// await waits for a Promise to settle.
//
// An async function always returns a Promise.


// Example 1: Async Function

// async function hello() {
//     console.log("Hello");
// }

// hello();


// Example 2: Async/Await with API Calls

function api() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            console.log("Weather Data");

            resolve("Success");

        }, 2000);

    });

}


async function getWeatherData() {

    // First API Call
    await api();

    // Second API Call
    await api();

    // Third API Call
    await api();

}

// Calling the async function.
getWeatherData();


// ------------------------------------------------------------
// 8. IIFE (IMMEDIATELY INVOKED FUNCTION EXPRESSION)
// ------------------------------------------------------------

// IIFE is a function that executes immediately
// after it is defined.
//
// No separate function call is required.


// Example 1: Normal Function IIFE

// (function () {
//     console.log("Hello World");
// })();


// Example 2: Arrow Function IIFE

// (() => {
//     console.log("I am an IIFE");
// })();


// Example 3: IIFE with Parameters

// (function (name) {
//     console.log("Hello " + name);
// })("Meet");


// IIFE Syntax:
//
// (function () {
//     // Code
// })();


// First () groups the function expression.
// Second () immediately invokes the function.


// ============================================================
// END OF JAVASCRIPT ASYNCHRONOUS PROGRAMMING
// ============================================================