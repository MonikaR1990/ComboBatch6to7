//Class
//Object
//Inheritance
//Polymorphism
//Abstraction
//Encapsulation

//class
class Hotel
{
    tea = 10;
    coffee = 15;
    tiffin = "pongal"

    constructor()
    {

    }

    displayRate()
    {
        consolze.log("Tea Price: " + this.tea);
        console.log("Coffee Price: " + this.coffee);
        console.log("Tiffin: " + this.tiffin);
    }
}

let server1 = new Hotel();
server1.displayRate();

class Person
{
    constructor(name, age)
    {
        this.name = name;
        this.age = age;
    }
    showDetails()
    {
        console.log("Person's Name: " + this.name)
        console.log("Person's Age: " + this.age)
    }
}

let p1 = new Person("Bala", 34);
p1.showDetails();

let p2 = new Person("Meena", 23);
p2.showDetails();


class User
{
    constructor()
    {

    }

    setDetails(name, id)
    {
        this.name = name;
        this.id = id;
    }
    showUserDetails()
    {
        console.log("User Name: " + this.name)
        console.log("User Id: " + this.id)
    }
}

let user1 = new User();
user1.setDetails("Raj", 101);
user1.showUserDetails();










