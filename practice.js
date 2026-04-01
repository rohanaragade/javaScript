// document.querySelector("h2").innerText= document.querySelector("h2").innerText + "from apna clg";

let head = document.querySelector("h2").innerText;
head = head +" from apna clg"
console.log(head);

let divs = document.querySelectorAll(".box");
console.log(divs[0]);
divs[2].innerText = "dypcet";
divs[5].innerText="cognizant";

let index = 0;
for(let div of divs){
    // console.log(div.innerText=`div ${index}`);
    div.innerText = `container ${index}`;    
    index++;
}