const URL = "https://catfact.ninja/fact";
const factPara = document.querySelector("#fact");
const btn1 = document.querySelector("#btn1");

// let promise = fetch(URL);
// console.log(promise);


const getFacts = async () =>{
     console.log("Getting Facts.....");
    let response = await fetch(URL);
    console.log(response.status);//JSON OBJECT FORMAT But not actually Javascript object 
    let data = await response.json();
    console.log(data.fact);
    factPara.innerText = data.fact;
}

btn1.addEventListener("click",getFacts);
