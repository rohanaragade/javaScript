let num =15;
let count = 0;
for(let i =1 ; i<=num ; i++){
    if (num % i == 0){
        count++;
    }
}

if(count == 2){
    console.log(`${num} is prime`);
}
else{
    console.log(`${num} is even`);
}