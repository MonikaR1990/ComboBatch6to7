//ES6 Features (ECMA Script) after 2015 make Javascript more powerful

//1. Feature (let, const)
var a = 10; //Declaration
a = 15; //Re-assign
var a  = 20; //Re-Declare

{
    var b = 25;
}

console.log(b);

let c = 10;
c = 25; 
//let c = 33;

console.log(c);

const d = 25;
//d = 30;
//console.log(d);

{
    let e = 44;
    console.log(e);
}
//console.log(e);

//2. Arrow Function

function add(a, b)    //Normal function
{
    return a+b;
}

console.log(add(5, 10));

 const addtion = (a, b)=> a+b;

 console.log(addtion(5, 10));


 msg=> Hello;
 

   const greets = msg=> msg;
   console.log(greets("Hello How R U?"))
 
//3. Template Literal
let name = "Bala";
let role = "Tester"
let id = 101

console.log("Hello " + name + " " +role + " " + id);

console.log(`Hello ${name} ${role} ${id}`)

//4. Destructuring
const user =
{
    name1: "Mani",
    age: 22
}

console.log(user.name1);

const{name1, age} = user;
console.log(name1);



const nums = [10, 20, 30]
console.log(nums[0])


const[x, y, z] = nums;
console.log(x);
console.log(y);

//5. Spread Operator(... copy and merge)

const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]

console.log(...arr1, ...arr2);

//6. class 

//7. Module import and export

//8. Promise

//9. Async / Await

