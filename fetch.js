const url = "https://cat-fact.heherokuppa.com/facts";


// let Promise = fetch(url);
// console.log(Promise);

const ro = async ()=>{
    let promise = await fetch(url);
    console.log(promise);
}