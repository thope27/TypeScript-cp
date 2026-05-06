"use strict";
// function addNums(num1: number, num2: number): number {
//     return num1 + num2;
// }
// console.log(addNums(67 , 20));
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
const myCar = new Car("Toyota", "Camry", 2022);
myCar.start();
console.log(`${myCar.year} ${myCar.make}`);
