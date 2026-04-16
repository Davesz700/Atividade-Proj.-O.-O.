import { Drink } from "./drink.js";

export class Expresso implements Drink{
    price: Number
    description: String;

    constructor(
        price: Number,
        description: String
    ){
        this.price = price
        this.description = description
    }

    calculatePrice(): Number {
        return this.price
    }
    showDescription(): void {
        console.log(this.description)
    }
}