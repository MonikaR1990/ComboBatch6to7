function greet()
{
    console.log("Hello");
}

greet();

function greetings(message)
{
    console.log("Hello " + message)
}

greetings("How R U?");

function add(a, b)
{
    console.log(a+b)
}

add(10, 20);

function sum(a, b)
{
    return a+b;
}

console.log(sum(10, 20)+10); //30

function salaryCalculation(basic, hra, da)
{
    let total = basic + hra + da;
    return total;
}

const salary = salaryCalculation(10000, 2000, 1000);
console.log(salary);

let bonus = 5000;
let revisedSalary = bonus + salary;
console.log(revisedSalary);

function salaryCalculations(basic, hra, da)
{
    let total = basic + hra + da;
    console.log(total)
}

salaryCalculations(10000, 2000, 1000);


function isEven(num)
{
    return num % 2 === 0;
}

console.log(isEven(12));

function findMax(a, b)
{
    return a>b ? a : b; //Ternary Operator
}

console.log(findMax(20, 50));


let empName = "Mani";  //Global Scope

function show()
{
    console.log(empName);
}

show();

function test()
{
    var x = 10; //Function Scope
    console.log(x);
}



test();
//console.log(x);

{
     var y = 10; //Function Scope
    console.log(y);
}

console.log(y);




//Lexical Scope
function outer()
{
    let name = "Bala";

    function inner()
    {
        console.log(name);
        console.log(empName);
        //console.log(x);
    }

    inner();

}

outer();

//Scope Chain

let a = 1; //Golbal Varible

function outer1()
{
    let b = 2;  //outer variable

    function inner1()
    {
        let c = 3; //local variable

        console.log(a);
        console.log(b);
        console.log(c);
    }

    console.log(b);
}

//console.log(b);
console.log(a);


function login(username, password)
{
    if(username === "admin" && password === "admin123")
    {
        return "Sucessful";
    }
    else
    {
        return "Invalid Login"
    }
}

console.log(login("admin", "admin123"));

let result = login("admin", "admin123");

if(result=="Login Successful")
{
    console.log("DashBorad Open")
}


function checkPassword(password)
{
    if(password.length>=8)
    {
        console.log("Strong Password");
    }
    else
    {
        console.log("Week Password")
    }
}

checkPassword("admin");

//Bussiness Logic 
//Test data handle
//Validation




function outer1()
{
    let message = "Hello"

    function inner1()
    {
        console.log(message)
    }

    inner1()
}

outer1();


function outer2()
{
   

    function inner2()
    {
       let message = "Hai"
    }

    inner2()
    console.log(message)
}

outer2();


function outer3()
{
    let message = "Hello"   
}

outer3()
//console.log(message)      
function addNumbers(a, b)
{
    return a + b;
}

console.log(addNumbers(10, 20));

function addThreeValues(a, b, c)
{
    return a + b + c;
}

console.log(addThreeValues(10, 20, 30));