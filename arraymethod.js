let fruits = ['mango' , 'banana' , 'guava' , 'apple'];
console.log(fruits);
console.log(typeof fruits);
for(let frut of fruits){
    console.log(frut);
}

console.log(fruits[1]);
console.log(fruits[3]);

fruits[2] = 'greps';
console.log(fruits);

fruits.push("orange");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.unshift("strawbery");
console.log(fruits);

fruits.shift();
console.log(fruits);

console.log(fruits.length)
console.log(fruits.indexOf("greps"));
console.log(fruits.indexOf("stone"));
console.log(fruits.slice(1,3));                  // slicing

// ----------------------------------------------------------------------------------------

let cars = ['mustang' , 'bugati' , 'g-wagon' , 'amg'];
console.log(cars);
let car =cars.sort();
console.log(car);
car =cars.reverse();
console.log(car);
 cars.splice(2,1);
console.log(cars);
