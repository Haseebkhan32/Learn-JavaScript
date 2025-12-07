// let a  = document.getElementById("heading");

// const { createElement } = require("react");

// let b = document.getElementsByClassName("heading");
// b.innerHTML = "<h1>download start </h1>";

// let c = document.querySelector("jo sub se phele mile ga us ko catch krle ga ex:h1")
// let d = document.querySelectorAll("ye sari h1 ho catch krle ga ")  
 


// let h1  = document.createElement("h1");
// h1.innerHTML = "helodfdsfmsfslfsf";
// document.body.append(h1);

// let p = document.querySelector("p");
// p.innerHTML = "<b>updated</b>";
 


// p.addEventListener("click", function(){
//     p.style.background = "white";

// })


// let inp = document.querySelector("input");
// inp.addEventListener("input" , function(dets){
//     if (dets.data !== null) {
//        console.log(dets.data);
//     }
// })

let inp = document.querySelector("input");
let btn = document.querySelector("button");

btn.addEventListener("click",function () {
    inp.click();
})

inp.addEventListener("change",function(dets){
btn.textContent = dets.target.files[0].name;
const file = dets.target.files[0];
if (file) {
    btn.textContent = file.name;
}    
})