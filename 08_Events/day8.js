//Events = Change in the state of an object is known as an Event 

let btn1 = document.querySelector("#btn1");
let btn2 = document.querySelector("#btn2");
let btn3mod = document.querySelector("#btn3");
let currMod = "light";

// btn1.onclick = (e) => {
//             console.log("Button was Clicked");
//             console.log(e);
//             console.log(e.type);
//         }


//Event Listener

// btn1.addEventListener("click",()=>{
//     console.log("Button 1 clicked")
// })
// btn2.addEventListener("click",()=>{
//     console.log("Button 2 clicked")
// })

btn3mod.addEventListener("click",()=>{
    if(currMod==="light"){
        
        currMod = "dark";
        document.querySelector("body").classList.add("dark");
    }else{
        currMod="light"
        document.querySelector("body").classList.add("white");
    }
})