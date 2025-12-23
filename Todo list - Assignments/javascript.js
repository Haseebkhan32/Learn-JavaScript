const fontlink = document.createElement("link");
const maindiv = document.createElement("div");
const h2 = document.createElement("h2");
let secdiv = document.createElement("div");
let input = document.createElement("input");
const inpBtn = document.createElement("button");
let thriddiv = document.createElement("div");
let task = document.createElement("h5");
let rightdiv = document.createElement("div");
let  editbtn = document.createElement("button");
let  deletebtn = document.createElement("button");

document.body.style.backgroundImage = "linear-gradient(90deg, #1CB5E0 0%, #000851 100%)";
document.body.style.display = "flex";
document.body.style.height = "100vh";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.fontFamily = "'Roboto', sans-serif";

fontlink.setAttribute("href", "https://fonts.googleapis.com/css2?family=Roboto&display=swap");
fontlink.setAttribute("rel", "stylesheet");

maindiv.style.width = "35%"
maindiv.style.backgroundColor = "white"
maindiv.style.borderRadius = "4px";

h2.textContent = "To-Do List"
h2.style.textAlign = "center"

secdiv.style.display = "flex";
secdiv.style.marginBottom = "40px";
secdiv.style.justifyContent = "center";

input.style.width = "65%";
input.style.height = "35px";
input.style.borderRadius = "4px 0 0 4px";
input.style.paddingLeft = "10px"
input.style.outline = "none"
input.style.border = "none"
input.style.boxShadow = "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px";
input.setAttribute("placeholder" , "Add a New Task")

inpBtn.textContent = "Add";
inpBtn.style.width = "17%";
inpBtn.style.backgroundColor = "#0C5186";
inpBtn.style.borderRadius = "0 4px 4px 0 ";
inpBtn.style.paddingInline = "10px";
inpBtn.style.color = "white";
inpBtn.style.border = "none";

thriddiv.style.display ="flex";
thriddiv.style.justifyContent = "space-between";
thriddiv.style.alignItems = "center"
thriddiv.style.width = "85%";
thriddiv.style.marginInline = "auto";
thriddiv.style.marginBlock = "40px";
thriddiv.style.border = "none"
thriddiv.style.boxShadow = "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px";
thriddiv.style.borderRadius = "4px";

task.textContent = "Learning Js and Dom";
task.style.margin = "0";
task.style.paddingInline = "9px";
task.style.paddingBlock = "11px"

editbtn.style.backgroundColor = "#0C5186"
editbtn.style.color = "white"
editbtn.textContent = "Edit";
editbtn.style.margin = "0";
editbtn.style.border = "1px solid black";
editbtn.style.paddingInline = "8px";
editbtn.style.fontSize = "14px"
editbtn.style.paddingBlock = "13px"

deletebtn.style.backgroundColor = "#0C5186"
deletebtn.style.color = "white"
deletebtn.textContent = "Delete";
deletebtn.style.border = "1px solid black";
deletebtn.style.margin = "0";
deletebtn.style.paddingInline = "4px";
deletebtn.style.fontSize = "14px"
deletebtn.style.paddingBlock = "13px"
deletebtn.style.borderRadius = "0 4px 4px 0 ";

document.head.appendChild(fontlink);
document.body.append(maindiv);
maindiv.appendChild(h2);
maindiv.appendChild(secdiv);
secdiv.appendChild(input);
secdiv.appendChild(inpBtn);
maindiv.appendChild(thriddiv);
thriddiv.appendChild(task);
thriddiv.appendChild(rightdiv);
rightdiv.appendChild(editbtn);
rightdiv.appendChild(deletebtn);

deletebtn.addEventListener("click", function(){
    thriddiv.remove();
});










function addtask() {

let thriddiv = document.createElement("div");
let task = document.createElement("h5");
let rightdiv = document.createElement("div");
let  editbtn = document.createElement("button");
let  deletebtn = document.createElement("button");


thriddiv.style.display ="flex";
thriddiv.style.justifyContent = "space-between";
thriddiv.style.alignItems = "center"
thriddiv.style.width = "85%";
thriddiv.style.marginInline = "auto";
thriddiv.style.marginBlock = "40px";
thriddiv.style.border = "none"
thriddiv.style.boxShadow = "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px";
thriddiv.style.borderRadius = "4px";

task.textContent = input.value;
task.style.margin = "0";
task.style.paddingInline = "9px";
task.style.paddingBlock = "11px"

editbtn.style.backgroundColor = "#0C5186"
editbtn.style.color = "white"
editbtn.textContent = "Edit";
editbtn.style.margin = "0";
editbtn.style.border = "1px solid black";
editbtn.style.paddingInline = "8px";
editbtn.style.fontSize = "14px"
editbtn.style.paddingBlock = "13px"

deletebtn.style.backgroundColor = "#0C5186"
deletebtn.style.color = "white"
deletebtn.textContent = "Delete";
deletebtn.style.border = "1px solid black";
deletebtn.style.margin = "0";
deletebtn.style.paddingInline = "4px";
deletebtn.style.fontSize = "14px"
deletebtn.style.paddingBlock = "13px"
deletebtn.style.borderRadius = "0 4px 4px 0 ";

maindiv.appendChild(thriddiv);
thriddiv.appendChild(task);
thriddiv.appendChild(rightdiv);
rightdiv.appendChild(editbtn);
rightdiv.appendChild(deletebtn);

input.value = "";

editbtn.addEventListener("click", function () {

    if (editbtn.textContent === "Edit") {
        task.innerHTML = "<input type='text'>";
        task.querySelector("input").focus();
        editbtn.textContent = "Save";
    } 
    else {
        const input = task.querySelector("input");
        const value = input.value;

        task.textContent = value;
        editbtn.textContent = "Edit";
    }

});


deletebtn.addEventListener("click", function () {
    thriddiv.remove();
})


}

editbtn.addEventListener("click", function () {

    if (editbtn.textContent === "Edit") {
        task.innerHTML = "<input type='text'>";
        task.querySelector("input").focus();
        editbtn.textContent = "Save";
    } 
    else {
        const input = task.querySelector("input");
        const value = input.value;

        task.textContent = value;
        editbtn.textContent = "Edit";
    }

});

inpBtn.addEventListener("click",function () {
addtask();
})
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addtask();
    }
})