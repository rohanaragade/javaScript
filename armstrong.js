let number = 153;
let sum = 0;
let temp = number;

while(temp>0){
    let remender = temp%10;
    sum+=remender*remender*remender;
    temp=Math.floor(temp/10); 
}
if(number == sum){
    console.log(`The given number ${number} is an Armstrong number`);
}
else{
    console.log(`The given number ${number} is not  an Armstrong number`);
}

