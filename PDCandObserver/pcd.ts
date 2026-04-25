import { Subject } from "./subject";
import { Model } from "./model";

export class PCD{
    public name: string;
    private value: number = 0;
    model: Model;

    constructor(model: Model, name: string){
        this.model = model;
        this.name = name;
    }

    setValue(value: number){
        this.value = value;
        this.model.notify(this.value, this.name);
    }

    getValue(): number{
        return this.value;
    }
    notify(): void {
        this.model.notify(this.value, this.name);
    }
}