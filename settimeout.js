console.log("rohan");
console.log("thapi");

function hello(){           // a fun run parrael with other fun is asynchronus.eg- setout()
      console.log("Hello World");
}

setTimeout(hello,3000); // settimeout function execute after given interval of time

setTimeout(()=>{
    console.log('I am an arrow function');
},2000)

console.log("dogesh");
console.log("goli");