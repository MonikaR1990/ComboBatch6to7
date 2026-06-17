export class CardService
{
    constructor()
    {
        this.items = [];
    }

    addProduct(product)
    {
        this.items.push(product)
    }

    getCartdTotal()
    {
        console.log(this.items.length)
    }

    displayProduct()
    {
        for(let item in this.items)
        {
            console.log(item.name);
        }
    }
    
}

