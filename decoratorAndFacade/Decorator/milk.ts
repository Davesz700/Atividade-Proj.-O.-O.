import { Decorator } from "./decorator.js";
import { Drink } from "./drink.js";
export class Milk extends Decorator {
    constructor(drink: Drink){
        super(drink)
    }
    showDescription(): void {
        console.log("Milk with");
        this.drink.showDescription()
    }
    calculatePrice(): Number {
        var price = 30 
        return price + super.calculatePrice().valueOf()
    }
}