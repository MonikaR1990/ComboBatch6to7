let Person = 
{
    name: "Meena",
    age: 21,
    city: "Madurai",
    state: "TN",
}

console.log(Person);



//Object = Key + Value
//keys => name, age, city
//values => "Meena", 21, "Madurai"

let phone =
{
    brand: "vivo",
    price: 20000,
    storage: "8 GB RAM, 256GB Internal Storage"
}



//Object Access

//1. Dot Notation 
console.log(Person.name);
console.log(Person.city);
console.log(phone.price);

//Bracket Notation
console.log(Person["state"]); //dynamic key

//Add

Person.phone = "8878767563"
Person.email = "meena123@gmail.com"


//Update
Person.city = "Trichy"

//Delete
delete Person.state;

console.log(Person);

//Nested Objects
let user =
{
    name: "John",
    age: 25,
    address:
    {
        city: "Trichy",
        pincode: 620001
    }
    
}
console.log(user.address.city);
console.log(user.address.pincode);

//Object inside a method
let newUser =
{
    name: "John",
    age: 25,
    address:
    {
        city: "Trichy",
        pincode: 620001
    },
    greet: function () 
    {
        console.log("Hello " + this.name);
    } 
};

newUser.greet();

//Person.dispaly();


let employees =
{
    company: "TCS",
    data:
    [
        {id: 101, name: "Balu"},
        {id: 102, name: "Mani"}
    ]
}

console.log(employees.data[0].name);
console.log(employees.data[1].id);

//Looping through objects

for(let key in Person)
{
    console.log(key); //for key //name , age, email
    console.log(Person[key]); // meena, 21
}

for(let key in phone)
{
    console.log(phone[key]);
}

//Objects Build in Methods
//Object.keys()
console.log(Object.keys(phone));

//Object.values()
console.log(Object.values(phone));

//Object.entries()
console.log(Object.entries(phone));

//Spread Operator

let student = 
{
    name: "Ram",
    id: 101
}

let updateStudent =
{
    ...student,
    dept: "CSE",
    college: "ABC College"
}

console.log(updateStudent);

//Destructing Objects //Extract the values from the objects 
let laptop =
{
    brand: "Dell",
    storage: "8 GB",
    model: "Inspiron",
    price: 45000,
    os: "windows"
}

console.log(laptop.price); //45000

let {brand, price} = laptop;

let {model} = laptop;

console.log(price);

console.log(model);

let testData = 
{
    username: "testuser",
    password: "test123"
}

let {username, password} = testData;
