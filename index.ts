// function addNums(num1: number, num2: number): number {
//     return num1 + num2;
// }
// console.log(addNums(67 , 20));


// let age: number;
// let username: string;
// let score: number | string;
// let isMarried: boolean;
// let CGPA: any;

// age = 250
// username = "Alice";
// score = 446;
// isMarried = false;
// CGPA = 3.9;

// console.log(age, username, score, isMarried, CGPA);


// function addNumbers(a: number,  b: number): number {
//     const total = a + b;

//     return total;
// };

// addNumbers(20, 70);

// // OBJECT VALIDATION IN TYPESCRIPT

// interface User {
//     username: string;
//     age: number;
//     isMarried: boolean;
// };

// const user: User ={
//     username: "alice",
//     age: 3580,
//     isMarried: true,
// };

// type User2 = { 
//     username: string;
//     age: number;
//     isMarried: boolean;
// };

// const user2: User2 = {
//     username: "John",
//     age: 7935,
//     isMarried: false,
// };

// console.log(user2);
// console.log(user);


// // ARRAYS

// const numr: number[] = [8, 9, 5, 4];
//  console.log(numr);

// //  TUPLE

// const data: [string, number, boolean] = ["Alice", 683, false];
// console.log(data);


// interface User {
//     username: string;
//     age: number;
//     isMarried: boolean;
// };

// const userss: User[] = [{username: "John", age: 7935, isMarried: false,}]
//  console.log(userss);


interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

const myCar = new Car("Toyota", "Camry", 2022);

myCar.start();

console.log(`${myCar.year} ${myCar.make}`);