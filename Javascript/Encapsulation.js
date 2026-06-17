class BankAccount
{
    #balance = 0;

    withdarw(amount)
    {
        if(amount <= this.#balance)
        {
            this.#balance -= amount;
        }
    }

    deposit(amount)
    {
        this.#balance += amount;
    }

    getBalance()
    {
        return this.#balance;
    }

}

let acc = new BankAccount()

acc.deposit(5000);
console.log(acc.getBalance())
acc.withdarw(2000);
console.log(acc.getBalance())
