const myinfo ={
    name:"rohan",
    age:21,
    city:"kolhapur",
    hobby : function(){
        // console.log("love cricket");
        return "age is "+this.age;
    }
}
console.log(myinfo);
console.log(myinfo.name);
console.log(myinfo["name"]);
console.log(myinfo.hobby());
myinfo.clg = "dypcet";
console.log(myinfo);


const prsnlinfo =[{
    key:1,
    name:"rohan",
    age:21,
    city:"kolhapur"
},
{
    key:2,
    name:"dogesh",
    age:20,
    city:"sangli"
},
{
    key:3,
    name:"karn",
    age:22,
    city:"mumbai"
}]
console.log(prsnlinfo[1].name);
console.log(prsnlinfo);
console.log(prsnlinfo[2].name);
for(let i=0;i<prsnlinfo.length;i++){
    console.log(prsnlinfo[i].key);
    console.log(prsnlinfo[i].name);
    console.log(prsnlinfo[i].age);
    console.log(prsnlinfo[i].city);
}