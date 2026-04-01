function asynchronous(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data 1");
            resolve("succcess");
        },2000)
    })
}

function asynchronous1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data2");
            resolve("succcess");
        },2000)
    })
}

console.log("data fetching......");
asynchronous().then((res)=>{
    console.log("fetch data 2.....");
    asynchronous1().then((res)=>{});
})