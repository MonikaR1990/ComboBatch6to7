//Abstraction

class Payment
{
    process(amount)
    {
        this.connectBank();
        this.deductAmount(500);
        this.sendNotification();
    }

    connectBank()
    {
        console.log("Connecting to Bank")
    }

    deductAmount(amount)
    {
        console.log("Deducting Amount: " + amount)
    }

    sendNotification()
    {
        console.log("Payment Sucessful SMS sent")
    }


}

let p1 = new Payment()
p1.process();

class Vechicle
{
    start()
    {
        throw new Error("Method start() must be implemented")
    }

}

class Car extends Vechicle
{
   start()
   {
    console.log("Started")
   }
}

let c = new Car()
c.start();


class Browser
{
    open()
    {
        throw new Error("Must Implement Open() Method")
    }
}

class Chrome extends Browser
{
    open()
    {
        console.log("Opening Chrome Browser")
    }
}

class FireFox extends Browser
{
    open()
    {
        console.log("Opening Firefox Browser")
    }
}

let c1 = new Chrome();
c1.open();

let f1 = new FireFox()
f1.open();

function makePayment(amount)
{
    console.log("Connecting to Bank Server");
    console.log("Validating Account");
    console.log("Processing Payment");
    console.log(amount + " Processed Sucessfully");
}

makePayment(5000);


class ATM
{   
    #BankName = "SBI";
    withdraw(amount)
    {
        this.#ValidatePin();
        this.#checkBalance(amount);
        console.log(this.#BankName);
    }

    #ValidatePin()
    {
        console.log("Pin Validated")
    }
    #checkBalance(amount)
    {
        console.log("Balance Checked for " + amount)
    }

}

let a = new ATM()
a.withdraw(5000);


class User
{
    #password
    constructor(password)
    {
        this.#password = password;
    }
    checkPassword(input)
    {
        return this.#password === input
    }
}

let user = new User("1234");
console.log(user.checkPassword("1234"));

//Enacapsulation use
//1. Data Security
//2. Controlled Access
//3. Code Maintain easy
