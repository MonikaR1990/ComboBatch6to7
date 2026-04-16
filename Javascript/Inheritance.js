//Inheritance

// Single Inheritance
// Multilevel Inheritance
// Heirarchical Inheritance
// Hybrid Inheritance
// Multiple Inheritance


class Animal //Parent Class, Base Class, Super Class
{
    eat()
    {
        console.log("Eating")
    }
    sleep()
    {
        console.log("Sleeping")
    }
}

class Dog extends Animal//Child Class, Derived Class
{
    bark()
    {
        console.log("Barking")
    }
}    


let d = new Dog()
d.eat()
d.sleep()
d.bark()