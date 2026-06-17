//Arithemetic Operators (+, -, *, /, %)
//Assignmnet Operators (=, +=, -=, *=, */)
//Comparision Operators (==, ===, !=, !==, <, >, <=, >=)
//Logical Opertors (&&, ||)
//Unary Opertors ( +, -, ++, --)
//Ternary Operator
//Type Operator

let a = 10;
let b = 20;

a = "Bala";



//a = a + 5;
//a+=5;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);

let x = 20;

x+=5; //x = x + 5

console.log(x); //25

x-=5; x = x - 5

console.log(x); //20

x*=2; //x = x * 2

console.log(x);

let y = 100;
let z = 101;

console.log(y==z);

console.log(5=="5"); //datatype not consider here

console.log(5==="5"); //Strict Equal  it consider the datatype

console.log(5!=5); //False
 
console.log(5!=6); // True

console.log(y>z); //false

let age = 25;
let hasVoterId = true;

if(age>=18 && hasVoterId)
{
    console.log("Eligible for Vote")
}
else
{
    console.log("Not Eligible for vote")
}



console.log(5<6 && 5!=5);


console.log(5>6 || 5!=5);

let p = 5;

console.log(p++); //post increment

console.log(p) //6

console.log(p--);

console.log(p); 

console.log(++p);

console.log(--p)


let s = 1
console.log(-s); //unary minus, plus

//Logical Not(!) : It is used to reverse the boolean value

let isPresent = true;
console.log(!isPresent);

//Ternary

const isEligibleCheck = (age>=18 && hasVoterId) ? "Eligible for Vote" : "Not Elible for Vote"

console.log(isEligibleCheck);

let light = "Green";

const signal = (light == "red") ? "Go" : "STOP";

console.log(signal);

//Type Operator

let m;

console.log(typeof light);
console.log(typeof age);
console.log(typeof hasVoterId);
console.log(typeof m);


console.log(1 + 2 + 3); //6
console.log(1 + "2" + 3); //123 

console.log(-3 + "3" + 3);










