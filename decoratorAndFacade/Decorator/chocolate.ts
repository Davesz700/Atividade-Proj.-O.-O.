import { Decorator } from "./decorator.js";
import { Drink } from "./drink.js";

export class Chocolate extends Decorator {
    constructor(drink: Drink){
        super(drink)
    }
    showDescription(): void {
        console.log("Chocolate with");
        this.drink.showDescription()
    }
    calculatePrice(): Number {
        var price = 50 
        return price + super.calculatePrice().valueOf()
    }
}