// Q1

let newbtn = document.createElement("button");
newbtn.innerText = "click me";
newbtn.style.backgroundColor = "red";
newbtn.style.color= "white";

document.querySelector("body").prepend(newbtn);

// Q2.
// document.querySelector("p").setAttribute("class","newclass");//setatt not append to pre 

document.querySelector("p").classList.add("newclass"); //add 1
document.querySelector("p").classList.add("new","hii"); // add 2 cls
// classlist is used to add new classes as you want in class