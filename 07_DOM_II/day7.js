let div = document.querySelector("div");
console.log(div);


//get-set Attribute js
// div.setAttribute("id","box_id");
// let id = div.getAttribute("id");
// console.log(id);


// CSS Styling using JS
div.addEventListener("click",function(){
    div.style.backgroundColor = "green";

    div.style.fontSize = "30px";

    div.innerText = "This is updated div";
})

//Creating Button Using the Create Element
let newBtn = document.createElement("button");

newBtn.innerText = "click-me";

div.after(newBtn);

console.log(newBtn);

