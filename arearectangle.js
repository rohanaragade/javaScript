let area;
let height = 6;
let width = 8;

function calculateArea(){
    area = height * width;
    return area;
}

let getarea = calculateArea();
console.log("The area of the rectangle is " + getarea);