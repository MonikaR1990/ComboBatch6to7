// Typescript = Javascript + Type

let name1 = "Bala";

name1 = "Mani";

console.log(name1)

let b = 10;

//let b = 24;

//TS - Compile Time Error comes

//Variable Declaration

let vegitable: string = "onion"

let data: number = 10;

let isActive: boolean = true;

//function 

function sum(a: number, b: number)
{
    console.log(a+b)
}

sum(10, 5);

//Object

let user:{name: string; age: number} =
{
    name:"Meena",
    age: 12
}



let user1 =
{
    name:"Meena",
    age: 12
}

//user1.age = "twelve"


//operators
//1. Arithmetic Operators (+, -, *, /)
//2. Assignment Operators (=, +=, -=,)
//3. Comparision Operators (==, ===, !=, !==, <=, >=,<, >)
//4. Logical Operators (&&, ||)
//5. Unary Operators (+, -, ++, --, !)
//6. Ternary Operators (? :)
//7. Type Operators (typeof)


console.log(typeof user1.age);

//Array

let datas = [10, 20, 30]

//datas.push("Banu")

datas.push(40);

console.log(datas)


let status1 = "Pass"

if(status1 = "Pass")
{
    console.log("No Class")
}
else{
    console.log("Yes Class")
}

class Student
{   
    name: string; //Instance Variable
    
    constructor(name: string)  //local Variable
    {
        this.name = name; //Bala
    }
    display()
    {
        console.log(`Hello ${this.name}`);
    }
    
}

let s1 = new Student("Bala");
s1.display();


//Interface
// Object Structure Define it will use

interface Employee
{
    id: number;
    name: string;
    age: number;
    city: string;
    display?: string; //optional 
}

let emp1: Employee =
{
    id: 10,
    name: "Bala",
    age: 10,
    city: "Trichy"
}

let emp2: Employee =
{
    id: 11,
    name: "Meena",
    age: 12,
    city: "Madurai",
    display: "Yes"
}

interface AddFunction
{
    (a: number, b: number): number;
}

let add: AddFunction = (a, b) =>
{
    return a+b;
}

console.log(add(10, 2));


interface printMessage
{
    (msg: string): void
}

const p: printMessage = (msg)=>{
    console.log(msg)
}

p("TechNG");



//Multiple Inheritance 

interface A
{
    propA: string
}

interface B
{
    propB: number
}

interface C
{
    propC: boolean
}

interface D extends A, B, C
{
    propD: string
} 

let d1: D = 
{
    propA: "Bala",
    propB: 121,
    propC: true,
    propD: "Yes"

}




// Union and Intersection

let id: string | number | boolean //(Union Type)

id = "Ram00"
id = 101
id = true