const d = new Date();
console.log(d);
console.log(d.getFullYear());
console.log(d.getMonth());
console.log(d.getDay());
console.log(d.getDate());

const a = new Date("2022-03-25");
console.log(a);
console.log(a.getDay());
console.log(a.getDate());

const b = new Date("2021-03-25");
console.log(b.getFullYear());

let r = new Date();
r.setFullYear(2023);
console.log(r);

let mybirthdate = new Date("2002-11-26");
console.log(mybirthdate.getDay());
console.log(mybirthdate.getFullYear());

let todaydate = new Date();
console.log(todaydate);
console.log(todaydate.getHours());