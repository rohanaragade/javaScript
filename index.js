
// DOM stands for Document Object Model.

// It is a structure of the HTML page that JavaScript can access and change.

// Simple definition

// DOM allows JavaScript to read, change, add, or delete HTML elements on a webpage.

// document is a JavaScript object that represents the entire HTML webpage and allows us to access and manipulate its elements.

// dom is document object model is tree like structure and through the dom we can access the html code and change that code into document and document is subtype of object . When web pages loded then browser creates dom of that page. all tag or element in html act as nodes.

// The DOM API (Application Programming Interface) is a set of Methods and Properties that allow JavaScript to change the content, structure, and style of any HTML elements.

// An API Method is an Action that you can do on an HTML element.

// An API Property is a Value that you can access on an HTML element.


// JavaScript can change all the HTML elements in the page
// JavaScript can change all the HTML attributes in the page
// JavaScript can change all the CSS styles in the page
// JavaScript can remove existing HTML elements and attributes
// JavaScript can add new HTML elements and attributes
// JavaScript can react to all existing HTML events in the page
// JavaScript can create new HTML events in the page

let showid = document.getElementById("myid");
console.log(showid);
console.dir(showid);         // way to select id class tagname

let showclass = document.getElementsByClassName("clgname");
console.log(showclass);

let showtag = document.getElementsByTagName("h6");
console.log(showtag);

let querry = document.querySelector("p");
console.log(querry);

let querryall = document.querySelectorAll("p");
console.log(querryall);

let queryid = document.querySelector("#myid");
console.log(queryid)
console.dir(queryid);

let querryclass = document.querySelector(".clgname");
console.log(querryclass);

// ---------------------------------------------------------------

// way to returns

let id = document.querySelector("#myid").innerText;
console.log(id);                   // return the text inside of that element

let idd = document.querySelector("#myid").innerHTML;
console.log(idd);

let ids = document.querySelector("#myid").innerHTML = "Submit";
console.log(ids);

let idss = document.querySelector("#myid").innerText = "register";
console.log(idss);

// let idchange = document.querySelector("#myid").innerHTML = <i>register</i>;
// console.log(idchange);

let see = document.querySelector("h1").textContent;
console.log(see);
