// An event is an action that happens on a webpage, like clicking a button or pressing a key, that can be handled using JavaScript.

// click → user clicks a button

// mouseover → mouse moves over an element

// keydown → user presses a key

// submit → form submission

// load → page loads

// event is change in state of object 
// event is notify the intresting changes that may affect code execution
// eg . button was clicked 

document.querySelector("#btn").onclick =function() {
    document.querySelector("body").style.backgroundColor="red";
}