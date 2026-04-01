var a=10;
console.log(a)
a=5;
console.log(a);
var a='rohan'                   // var can be recreted and updated
console.log(a);                 // let can be updated but not recreted
                                // constatnt cant be recreated and updated
let b=90;
console.log(b)
b=30;
console.log(b); 
// let b = 'ro'
// console.log(b)    gives error 

const  c= 'rakesh'
console.log(c)
console.log(typeof c)
// c=6
// console.log(c)      givees error

let z;
console.log(z)
console.log(typeof(z))

let j = null;
console.log(typeof j)
console.log(j)

// boolen

let student = true;
console.log(student)
console.log(typeof student)

// cons


const pi = 3.14159;
let radius =5;
let circumferance;
// pi=9;            cannt  reassign the value to const  

circumferance=2 * pi * radius;
console.log("circumferance is :"+circumferance);

// from user input radius

// radius = window.prompt("enter the radius: ");
// radius = Number(radius);