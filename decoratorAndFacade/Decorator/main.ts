import {Chocolate} from "./chocolate.js"
import { Cinnamon } from "./cinnamon.js"
import { Chantilly } from "./chantilly.js"
import { Drink } from "./drink.js"
import { Expresso } from "./expresso.js"
import { Milk } from "./milk.js"
import { Tea } from "./tea.js"
import { Capuccino } from "./capuccino.js"


function placeOrder(): void{
    const myDrink: Drink = new Cinnamon(new Chantilly(new Milk(new Expresso(30, "Expresso."))))
    myDrink.showDescription()
    console.log(`Price: ${myDrink.calculatePrice()}`)
}

placeOrder();