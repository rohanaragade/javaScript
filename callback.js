

// Callback is function passed as argument to another function




 tocalculate(4,3,(value)=>{
    console.log(value);
 });

//  tocalculate(4,3,sum);    
// //callback is synchronous but using settimeout its asynchronous

function tocalculate(a,b,callback){
    let store = a+b;
    callback(store);
}

// function sum(value){
//     console.log("The sum is : "+value);
// }





let display = ()=>{
    console.log("Usuing Settimeout"); // using settimeout its asynchronous
}
setTimeout(display,2000);

// ro(5,2,sub);

// function ro(a,b,calls){
//     let st=a-b;
//     calls(st);
// }
// function sub(val){
//     console.log(val);
// }

console.log("------------------------");

function lern(val){
    console.log("hii rohan","=",val);
}

function final(l,m,lern){
    let r = l+m;
   lern(r);
}

final(5,7,lern);

console.log("------------------------");

function calcc(a,b,message){
    console.log(a+b);
    message();
}

calcc(4,3,()=>{
    console.log("Helloo Rohan");
})

console.log("------------------------");

setTimeout(()=>{
    console.log("SElf Collable");
},4000);

console.log("------------------------");