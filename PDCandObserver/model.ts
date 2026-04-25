import { Observer } from "./observer";
import { Subject } from "./subject";

export class Model implements Subject {

    subscribers: Map<string, Observer[]> = new Map();

    constructor(valuesToObserve: string[]){ 
        console.log("Model initialized");
        valuesToObserve.forEach(value => {
            this.subscribers.set(value, []);
        });
    }
    notify(value: number, valueName: string): void {
        if(this.subscribers.has(valueName)){
            this.subscribers.get(valueName)?.forEach(obs => obs.update(value));
            return
        }
    }
    subscribe(valueName: string, obs: Observer): void {
        if(this.subscribers.has(valueName)){
            this.subscribers.get(valueName)?.push(obs);
            return
        }
        console.log(`Error, valueName ${valueName} not found in subscribers`);
    }
}