//Normal Function
function add(a, b)
{
    console.log(a+b)
}

//Arrow Function

//const add = (a, b)=>console.log(a+b);

//add(4,6);

 const sqaureRoot = (num) =>  num * num


console.log(sqaureRoot(2));

 const greet = () => console.log("Hello");

 greet();

 
const login = (password)=> {
    if(password.length>=8)
    {
        console.log("Strong Password");
    }
    else
    {
        console.log("Week Password")
    }
}

login("admin");

const max = (a, b) => a>b ? a : b

console.log(max(6, 10));

  const priceCalculation = (price, qty) => price * qty;
  console.log(priceCalculation(10, 2));



const passwordCheck = password => (password.length>=8) ? "Strong" : "Week";

console.log(passwordCheck("test12345"))

const isAdmin = role => role === "Admin"

console.log(isAdmin("User"));

const toggle = status => !status

console.log(toggle(true));




