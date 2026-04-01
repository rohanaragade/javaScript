// promise is for eventual completon of task. its an object in js. ans its sol^n to callback hell. 
//resolve and reject are callback functions provided by js
// js promises have state/object 1.pending 2.resolved(fulfilled) 3.rejected
// if promise resolveed then .then(res) is fun is execute and .catch(err) is execute when its rejected



//  Promise is an js object that handle asynchronous operation/ tasks like API calls, file loading, etc.

// Task → Waiting → Result
// 3 States of Promise

// 1️⃣ Pending
// Task is still running.

// 2️⃣ Fulfilled (Resolved)
// Task completed successfully.

// 3️⃣ Rejected
// Task failed.


// Think like food order 🍕

// Order placed → Pending
// Food delivered → Fulfilled
// Order cancelled → Rejected

// ✅ One-line interview definition

// A Promise in JavaScript is an object used to handle asynchronous operations and represents a future value.



let promise = new Promise((resolve,reject)=>{
    console.log("hii js");
    resolve(1);
    reject("error occured");
});
console.log(promise);

console.log("-------------");

function getdata(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data",dataid);
            resolve("succes");
        },5000);
    });
}
getdata(2);
