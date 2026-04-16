import { Drink } from "./drink";

export class Decorator implements Drink{
    protected drink: Drink

    constructor(drink: Drink){
        this.drink = drink
    }
    showDescription(): void {
        this.drink.showDescription()
    }
    calculatePrice(): Number {
        return this.drink.calculatePrice()
    }
}