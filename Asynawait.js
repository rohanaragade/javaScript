// async -await are keywords in js
// they are used to make asynchronous programming simple
// async fun always return a promise
// async used before function 
// await pauses the execution of its surrounding async func until the promises is settled
// await use inside the aync function

function getdata(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("hee Rohan");
            resolve(7);
        },2000);
    });
}

(async function putdata(){
    await getdata();
    await getdata();
})();
