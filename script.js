document.write("Hii World!")
console.log("How you doing?")
console.warn("Warning")
console.error("Error")
//Variable declaration

let name1 ="Ashmy"
console.log(name1)
let salary=50000
console.log(salary)
console.log(typeof(salary))
salary=80000
console.log(salary)
const pi=3.14
console.log(pi)
//Cannot reassign a const value
//pi=3.1418
//console.log(pi)

var isValid = false
console.log(isValid)
isValid = true
console.log(isValid)

let myage
console.log(myage)
console.log(100+200)
console.log(1000-200)
console.log(65*36)
console.log(78/22)
console.log(10%5)
console.log(5**10)
let a = 20
let b = 15
let c
c = a+b
console.log(`Sum of ${a} and ${b} is ${c}`)
    c=a++
console.log(c)
let d=++a
console.log(d)
let x = 5
//x=x+5
x+=5
console.log(x)
let y =16
y*=10
console.log(y)
//LOgical operators
// OR ||
// AND &&
// NOT !
let flag1=true
let flag2=false
console.log(flag1==flag2) // value comparison
console.log(flag1===flag2) // value and type comparison 
console.log((flag1!=flag2) || (2<3))
console.log((flag1!=flag2) && (2<3))

// condition statement

if (5>3){
console.log("5 is greater than 3")
}
else if (5==3){
    console.log("5 is equalt to 3")
}
else {
    console.log(" 5 not equal to 3")
}
//let time=22
let time= new Date().getHours()
console.log(time)
 if (time<12){
    console.log("Gud mrng")
 }
 else if(time<=18){
    console.log("Gud evng")
 }
 else{
    console.log("Gud night")
 }

 //Loops
 let sum =0
 for(let i=0;i<=10;i++ ){
    sum+=i
    }
    console.log(sum)
    
let prod=1
for(let i=1;i<=10;i++){
    prod*=i
}
console.log(prod)

//reference types
//objects

let student={
    name:'Ann',
    age:25,
    hobby:'Sleeping'

}
console.log(student)
console.log(student.name)
console.log(student.age)

const icecream={
    flavour:'Chocolate',
    price:200
}
console.log(icecream)
console.log(icecream.flavour)
console.log(icecream.price)

//Functions
//func definition
function add(){
    let a = 20
let b = 15
let c
c = a+b
console.log(`Sum of ${a} and ${b} is ${c}`)


}
//func call
add()


function addnum(num1,num2){
    return num1+num2
}
let result= addnum(54,10)
console.log(result)
console.log(addnum(10,6))

//Arrays

let seasons=['winter','summer','spring',]
console.log(seasons)
//console.log(seasons[0])
//console.log(seasons[1])
//console.log(seasons[2])

for(let i=0;i<seasons.length;i++){
console.log(seasons[i])
}