import { Observer } from "./observer";

export interface Subject {
    notify(value: number, valueName: string): void;
}