
// Callback Hell is a situation where many callback functions are nested inside each other, making the code difficult to read and maintain.


function getdata(dataid, nextdata) {
    setTimeout(() => {
        console.log("data " + dataid);
        if (nextdata) {
            nextdata();
        }
    }, 2000)
}
getdata(1, () => {
    getdata(2)
});



// getdata(1, () => {
//     getdata(2,()=>{     // for multipal  and this is callback hell
        // getdata(3,()=>{
        //     getdata(4);
        //  })
//     })
// });

// ----------------------------------------------------------------------------


// callback hell make difficult to understanding and manage the code hence to solve this Promise comes in picture

// using promise chain

function getdataa(dataid) {
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("data ",dataid);
            resolve("success");
        }, 2000)
    }) 
}

// getdataa(1).then((res)=>{
//     console.log(res);
//     getdataa(2).then((res)=>{
//         console.log("data 2");
//     });
// })

getdataa(1).then((res)=>{
    return getdataa(2);
}).then((res)=>{
    return getdataa(3);
})

// ----------------------------------------------------------------------------

// using async  - await

function getdat(dataid) {
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("data ",dataid);
            resolve("success");
        }, 2000)
    }) 
}

async function showdata(){
    await getdat(1);
    await getdat(2);
    await getdat(3);
}

showdata();
