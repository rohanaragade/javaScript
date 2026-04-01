document.querySelector("#btn").addEventListener("click",()=>{
    console.log("add event listener 1");
})


document.querySelector("#btn").addEventListener("click",()=>{
    console.log("add event listener 2");
})


// advantge of addevent lisner is for one event we can call two function st same time

const listner3 = ()=>{
    console.log("add event listener 3"); // to remove event lisner
}
document.querySelector("#btn").addEventListener("click",listner3)

// document.querySelector("#btn").removeEventListener("click",listner3);



document.querySelector("#btn").addEventListener("click",(e)=>{
    console.log("add event listener succesfully");
    console.log(e);
    console.log(e.type);
})