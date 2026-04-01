
// An event listener is a function that waits for an event (like click or key press) and runs code when the event happens in JavaScript.


let btn = document.getElementById("btn");
btn.onclick = function(){
    console.log("button was clicked");
}

// document.getElementById("store").onmouseover =()=>{
//     console.log("inside");
// }


document.querySelector(".container").onmouseover =(evt)=>{
    console.log("inside the div");
    console.log(evt);        // here evt is event
    console.log(evt.type);  // event object is special object that has details about events
    console.log(evt.target);
    console.log(evt.clientX, evt.clientY);
}

// document.querySelector(".container").onmouseover =(evt)=>{
//     console.log("inside");

// }

// event with same eventlistner can override the event