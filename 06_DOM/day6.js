// ========================================
// 1. SELECTING ELEMENTS
// ========================================

// Selecting by ID
let title = document.getElementById("title");

console.log(title);

// Selecting using querySelector
let message = document.querySelector("#message");

console.log(message);

// Selecting all li elements
let students = document.querySelectorAll("#studentList li");

console.log(students);

// ========================================
// 2. CHANGE TEXT
// ========================================

let changeTextBtn = document.querySelector("#changeTextBtn");

changeTextBtn.addEventListener("click", function () {

    title.innerText = "DOM Manipulation Completed!";

    message.innerText =
        "JavaScript successfully changed the HTML.";

});

// ========================================
// 3. CHANGE CSS
// ========================================

let changeColorBtn = document.querySelector("#changeColorBtn");

changeColorBtn.addEventListener("click", function () {

    title.style.color = "red";

    message.style.color = "green";

});


// ========================================
// 4. CHANGE ONLY SECOND ELEMENT
// ========================================

let changeSecondBtn =
    document.querySelector("#changeSecondBtn");

changeSecondBtn.addEventListener("click", function () {

    students[1].style.color = "red";

    students[1].innerText = "Second Student Changed";

});


// ========================================
// 5. CHANGE ALL ELEMENTS
// ========================================

let changeAllBtn =
    document.querySelector("#changeAllBtn");

changeAllBtn.addEventListener("click", function () {

    students.forEach(function (student) {

        student.style.color = "blue";

    });

});


// ========================================
// 6. ADD NEW ELEMENT
// ========================================

let addStudentBtn =
    document.querySelector("#addStudentBtn");

let studentInput =
    document.querySelector("#studentInput");

let studentList =
    document.querySelector("#studentList");


addStudentBtn.addEventListener("click", function () {

    let name = studentInput.value;

    if (name === "") {

        alert("Please enter a student name");

        return;
    }


    // Create new li element

    let newStudent = document.createElement("li");


    // Add text to new element

    newStudent.innerText = name;


    // Add new element to ul

    studentList.appendChild(newStudent);


    // Clear input

    studentInput.value = "";

});


// ========================================
// 7. BUTTON CLICK EVENT
// ========================================

let clickBtn =
    document.querySelector("#clickBtn");

let counter =
    document.querySelector("#counter");


let count = 0;


clickBtn.addEventListener("click", function () {

    count++;

    counter.innerText =
        "Button clicked: " + count + " times";

});