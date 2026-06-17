import { Product } from "./Product.js";
import { CardService } from "./CartService.js";

let p1 = new Product("Dell Laptop", 50000);
let p2 = new Product("Moto Mobile", 25000);

let card = new CardService();

card.addProduct(p1);
card.addProduct(p2);

console.log(card.items.length);

console.log(card.items);
