import { Observer } from "./observer";
import { Subject } from "./subject";

export class University implements Observer {
    name: string;
    subject: Subject;

    constructor(name: string, subject: Subject ) {
        this.name = name;
        this.subject = subject;
    }

    update(value: number): void {
        console.log(`University ${this.name} received update with value: ${value}`);
    }
}