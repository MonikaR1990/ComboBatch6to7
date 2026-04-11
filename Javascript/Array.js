//let name = "Bala";

let name = ["Bala", "Mani", "Meena"];

//Array is Based on Index
//Index starts from 0

let a = [];
//empty Array

let b = [1, 2, 3];
//Literal 

let c = new Array(1, 2, 3);
//Constructor

let arr = [10, 20, 30, 40, 50];


//Accessing Array Element

console.log(arr[2]);
console.log(arr[0]);

console.log(arr);

//Updating Array Elements

arr[1] = 25;


//Array Property - length it will returns the number of  elements

console.log(arr.length);


//Add Elements to the Array

arr.push(60); //Add at the end
arr.unshift(5); //Add at the beginning


console.log(arr);

//Remove Elements

arr.pop(); //remove last element
arr.shift(); //remove first element

console.log(arr);


//1. map() => Transforms array 
let nums = [1, 2, 3];
let doubled = nums.map(n=>n*2)


console.log(doubled);

let price = [100, 200, 300];

const finalPrice = price.map(price=>price+(price*0.18));

console.log(finalPrice);

//2. filter //reduce

let num1 = [1, 2, 3, 4, 5];
let even = num1.filter(n=>n%2===0);

console.log(even)

//forEach
let numbers = [11, 22, 33, 44, 55]

console.log(numbers);

// console.log(numbers[0]); 
// console.log(numbers[1]); 
// console.log(numbers[2]); 
// console.log(numbers[3]); 
// console.log(numbers[4]); 

// for(let i = 0; i<numbers.length; i++)
// {
//     console.log(numbers[i]);
// }

//forEach loop

numbers.forEach(num=>console.log(num))

let fruits = ["Mango", "Orange", "Apple", "Banana"]

fruits.forEach(fr=>console.log(fr));

for(let f of fruits)
{
    console.log(f)
}



//find() ==> First Match

let users = ["Gopi", "Sasi", "Mani", "Sasi", "Anitha", "Siva"];

let user = users.find(u=>u==="Sasi");

//let user = users.filer(u=>u==="Sasi");

console.log(user);

for(let u of users)
{
    console.log(u);
}


//include()

console.log(users.includes("Mani"));

//indexOf()

console.log(users.indexOf("Gopi"));

//sort()

users.sort();

console.log(users);

//reverse
users.reverse();

console.log(users);

//Slice()

let arrs= [1, 2, 3, 4, 5, 6, 7];

let newNums = arrs.slice(1, 5);

console.log(newNums);

//Slice() 
//start Index => 1 --> 2
//end Index => 4 (not include)

//Splice

arrs.splice(1, 3);

console.log(arrs);

//Spread Operator

let p = [1, 2, 3]

let q = [...p, 4, 5];

console.log(q);

let m = [
    [1, 2], 
    [3, 4]
] //2X2

let n = [ ["Bala", "Babu", "Beena"],
        ["Anbu", "Anitha", "Abinya"] ] //2X3

let matArr = [[1, 2, 3],
         [4, 5, 6],
        [7, 8, 9] ] //3X3


console.log(matArr[2][2]);

console.log(matArr.length);


for(let i = 0; i<matArr.length; i++)
{
    for(let j = 0; j<matArr[i].length; j++)
    {
        console.log(matArr[i][j]);
    }
}




