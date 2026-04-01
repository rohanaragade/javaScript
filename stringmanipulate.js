
let namee = "kolhapur"
console.log(namee)
console.log (typeof namee)
console.log(namee[5])

// template litrals

let team = "bharat"
let player = "rohit"
let sentencee =`${player} is captain of team ${team}`
console.log(sentencee)

let name = "rohan"
console.log(name.length)
console.log(name.charAt(3))
console.log(name.indexOf('a'))

console.log(name.toUpperCase())
console.log(name.toLowerCase())
console.log(name.slice(2,5))
console.log(name.slice(1))
console.log(name.replace("an","it"))

let clg = "dypcet" 
console.log(name.concat(clg).concat("ro"))
console.log(name.concat(" studing in the ",clg))

let a = "dypcet" + "kolhapur" 
console.log(a)

let sentence = "there is tiger in jungle"
let word = "tiger"
console.log(sentence.includes(word))
console.log(`the word ${word} ${sentence.includes(word)? "is" : "is not "} present in sentence`)

let bb = '     rohan   '
console.log(bb)
console.log(bb.trim())

let kd = 'shivika'
console.log(kd[0])

for(let j=0;j<kd.length;j++){
  console.log(kd[j])
}

for(let j in kd){
  console.log(kd[j])
}

let str = 'please give rs 1000'
console.log(str.length)
console.log(str.slice(15))
console.log(str.slice(15))

console.log(typeof str.slice(15) )
let v=Number(str.slice(15))
console.log(typeof v)


let username = 'rohan';

let letter = username.charAt(0).toUpperCase();
console.log(letter);
