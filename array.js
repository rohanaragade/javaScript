let marks = [10, 20, 30, 40];
let sum = 0;
function dosum() {
    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }
    console.log("sum of all array element is: " + sum);
}
dosum();

function doavrage() {
    let avg = sum / marks.length;
    console.log("avg of all array element is: " + avg);
}
doavrage();

// function greatnum(){
//     let max = Math.max(...marks)
//     console.log(max);
// }
// greatnum()

let max = marks[0];
function greatnum() {
    for (let i = 0; i < marks.length; i++) {
        if (marks[i] > max) {
            max = marks[i];
        }
    }
    console.log(max);
}
greatnum();