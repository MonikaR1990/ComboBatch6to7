class Employee
{
    constructor(name)
    {
        this.name = name;
    }

    login()
    {
        console.log(this.name + " is Logged In")
    }
}

class Developer extends Employee
{
    
    writeCode()
    {
        console.log(this.name + " is writing code")
    }
}

class TeamLeader extends Developer
{
    reviewCode()
    {
        console.log(this.name + " is reviewing Code")
    }
}

let tl = new TeamLeader("Bala");
tl.login();
tl.writeCode();
tl.reviewCode();

class Product
{
    constructor(name)
    {
        this.name = name;
    }
    showProduct()
    {
        console.log("Product: " + this.name)
    }
}
class Electronics extends Product
{
    warranty()
    {
        console.log(this.name + " has 1 year of warranty")
    }
}

class Clothing extends Product
{
    size()
    {
        console.log(this.name + " available in all sizes")
    }
}

let e = new Electronics("Fan")
e.showProduct();
e.warranty();

let c = new Clothing("Luna")
c.showProduct();
c.size();


let count = 5;

while (count > 0) {
    console.log("Countdown:", count);
    count--;
}

console.log("Time's up!");