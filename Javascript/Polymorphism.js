//Polymorphism

//1. Method Overloading. It doensn't support tradional method overloading //Compile time ploymorphism
//2. Method Overriding // Run Time Polymorphism

// class Addition
// {
//     add(a, b)
//     {

//     }
//     add(a, b, c)
//     {

//     }
//     add(a, b, c, d)
//     {

//     }
// }

// let add1 = new Addition()
// add1.add(1, 2)
// add1.add(1,2,3);


class Animal
{
    sound()
    {
        console.log("Animal makes sound");
    }
}

class Dog extends Animal
{
    sound()
    {
        console.log("Bark")
    }
}

class Cat extends Animal
{
    sound()
    {
        console.log("Meow")
    }
}

let a;

a = new Dog();
a = new Cat();


a.sound();



class Payment
{
    pay(amount)
    {
        console.log("Processing Payment of " + amount)
    }
}

class UPI extends Payment
{
    pay(amount, name)
    {
        console.log("Paying amount Rs. " + amount + " using UPI" + "from account " + name )
    }
}

class Card extends Payment
{
    pay(amount)
    {
        console.log("Paying amount Rs. " + amount + " using Card")
    }
}
let p;

p = new UPI();
p.pay(500, "Ram");
