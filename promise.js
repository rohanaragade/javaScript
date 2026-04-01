const printdata = () => {
    return new Promise((resolve, reject) => {
        console.log("hee rohan");
        // resolve("success");
        reject("error");
    })
}

let promise = printdata();
console.log(promise);
// promise.then((res)=>{
//     console.log("promise fulfilled",res);
// })

promise.catch((err)=>{
    console.log("rejected",err);
})

// ---------------------------------------------------------------------------------

function asynchronous(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data 1");
            resolve("succcess");
        },2000)
    })
}

let p1 = asynchronous();
p1.then((res)=>{
    console.log(res);
})
