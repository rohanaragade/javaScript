let divs = document.querySelector("div");
console.log(divs);

let ids = divs.getAttribute("id");
console.log(ids);

let show = divs.getAttribute("name");
console.log(show);

let paragraph = document.querySelector("p");
console.log(paragraph.getAttribute("class"));

console.log(divs.setAttribute("name","room"));

console.log(paragraph.setAttribute("class","newclass"));

// ---------------------------------------------------------------------

// style access

let seestyle = document.querySelector("div");
console.log(seestyle.style)
seestyle.style.backgroundColor="green";
seestyle.style.fontSize="40px";
// seestyle.innerText = "hello";

// -----------------------------------------------------------

// insert or delete element

let btn = document.createElement("button");
btn.innerHTML = "click mee"
console.log(btn);

let div = document.querySelector("div")

div.append(btn);

let heading = document.createElement("h1").innerHTML= "Dypcet";
document.querySelector("div").prepend(heading);

document.querySelector("div").after(btn);

document.querySelector("div").before(btn);

document.querySelector("p").after(btn);
document.querySelector("p").before(btn);
document.querySelector(".para").prepend(btn);


// btn.remove();
// heading.remove();
// btn.remove();
// heading.remove();



