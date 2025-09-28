// let x = 2;
// let y = 3;
// let z = x + y;

// let s1 = "hello";
// let s2 = "world";

// let s = s1 + s2;
// console.log(s)

// console.log("z :", z)

// selection statement 
// single statement
// nested if statement
//  if else statement
// multi if else statement
// switch statement


// Truthy and falsy values
// False e.g 0, "", false , null, undefined
// let x = 2;
// if (x){
//     console.log("Is Truthy");

// } else{
//     console.log("Is falsey ")
// }
// console.log()



// let orderPrice = 1000;
// let coupon = "WERTYUU";
// let city = "Lagos";

// if (coupon.length > 0) {
//     orderPrice = orderPrice - 100;
//     if (city === "Lagos") {
//         orderPrice = orderPrice - 100;
//     }

// }

// console.log("You are paying : " + orderPrice)


// let orderPrice = 1000;
// let coupon = "WERTYUU";
// let city = "Lagos";

// if (coupon) {
//     orderPrice = orderPrice - 100;
//     if (city === "Lagos") {
//         orderPrice = orderPrice - 100;
//     }
//     else{
//         orderPrice = orderPrice - 50;
//     }
// }

// console.log("You are paying : " + orderPrice)



// NEW

// let score = 30;
// if (score >= 70) {
//     console.log('You got a "A"!');

// } else if (score >= 60 && score < 70) {
//     console.log('You got a "B"!');

// } else if (score >= 45 && score < 60) {
//     console.log('You got a "C"!');

// } else if (score < 45 && score >= 0) {
//     console.log("You failed.");
// } else if (score >= 40 && score < 0) {
//     console.log("you failed.");
// }


// console.log("Your score is " + score);


// up; left; right; down

// document.addEventListener("keydown", (e) => {
//     switch (e.key) {
//     case "ArrowUp":
//         console.log("Moving up");
//         break;
//     case "ArrowDown":
//         console.log("Moving down");
//         break;
//     case "ArrowLeft":
//         console.log("Moving left");
//         break;
//     case "ArrowRight":
//         console.log("Moving right");
//         break;
//     default:
//         console.log("Invalid direction");
//     }
// })


//   console.log("press", e);
// if (e.key === "ArrowUp") {
//     console.log("Moving up");


// } else if (e.key === "ArrowDown") {
//     console.log("Moving down");


// } else if (e.key === "ArrowLeft") {
//     console.log("Moving left");

// } else if (e.key === "ArrowRight") {
//     console.log("Moving right");

// } else {
//     console.log("Invalid direction");
// }



//     // console.log("press", e);
// });

// let direction = "down";

// if (direction === "up") {
//     console.log("Moving up");


// } else if (direction === "down") {
//     console.log("Moving down");


// } else if (direction === "left") {
//     console.log("Moving left");

// } else if (direction === "right") {
//     console.log("Moving right");

// } else {
//     console.log("Invalid direction");
// }



// switch (direction) {
//     case "up":
//         console.log("Moving up");
//         break;
//     case "down":
//         console.log("Moving down");
//         break;
//     case "left":
//         console.log("Moving left");
//         break;
//     case "right":
//         console.log("Moving right");
//         break;
//     default:
//         console.log("Invalid direction");
// }

// Switch

//Functions
// function greet() {
//     console.log("Hello World");
// }
// greet();

// ........
// forms of functions
// 1. Function declaration
// 2. Function expression Or Named function
// 3. Arrow function

//Types of functions
// 1. Void function
// 2. Value Return function
// 3. Parameterized function
// 4. Anonymous function




// const cook = () => {
//     console.log("1. Peel the yam");
//     console.log("2. Boil water");
//     console.log("3. Add yam to boiling water");
//     console.log("4. Cook until soft");
// }
// cook(); //calling the functions


// function addTwoNumbers(num1, num2, num3 = 0) {

//     console.log(num1);
//     console.log(num2);
//     console.log(num3);

//     let sum = num1 + num2 + num3;
//     return sum;
// }

// let result = addTwoNumbers(2, 3, 5);
// console.log("The sum is : " + result);

// const cook = function (food) {
//     console.log("I am cooking " + food);
// }

// cook("Jollof Rice");
// cook("Yam and Egg sauce");
// cook("Eba and Egusi soup");

// const cook = function (food) {
//     console.log("I am cooking Yam ");
//     console.log("I am cooking Beans");
//     console.log("I am cooking Soup ");
//     console.log(food);
// }

// cook("I am cooking Rice");

// const cook = function(tuber){
//     console.log("I am cooking " + tuber + " ");
//     console.log("I am cooking " + tuber + " ");
//     console.log("I am cooking " + tuber + " ");
//     console.log("I am cooking " + tuber + " ");
//     console.log("Serve it");


// }
// cook("Yam");
// cook("Beans");
// cook("Rice");

//Arrow function
// const greet = () => {
//     console.log("Hello World");
// }
// greet();

// const  cook = (tuber) => {
//     console.log("I am cooking " + tuber + " ");
//     console.log("I am cooking " + tuber + " ");
//     console.log("I am cooking " + tuber + " ");
//     console.log("I am cooking " + tuber + " ");
//     console.log("Serve it");
// }

// cook("Yam");

// const arr = [1,2,3,4,5,6,7,8,9];

// printing array

// console.log(arr);

// accessing an element
// let element = arr[5];

// console.log(element);
// console.log(element);
// console.log(arr.at(5));

// const arr = [1,2,3,4,5,6,7,8,9];
// // Updating elements

// arr[0] = 20;

// console.log(arr);



// LOOPS
// while loop;
// do while;
// for loop;


// let count = 0;
// while (count < 20) {
//     console.log("Welcome to JavaScript");
//     count++;
// }

// let count = 0;
// while (count < 1000000) {

//     console.log("Welcome to JavaScript");
//     count = count + 1;
// }
// console.log("Loop ended");

// let numOfLines = 12;
// let currentLine = 1;

// while (currentLine <= numOfLines) {
//     console.log(2 + " X "  + currentLine + " = " + (2 * currentLine));
//     currentLine = currentLine + 1;
// }


// let numOfLines = 12;
// let currentLine = 2;

// while (currentLine <= numOfLines) {
//     console.log(2 + " X "  + currentLine + " = " + (2 * currentLine));
//     currentLine = currentLine + 2;
// }


// let numOfLines = 12;
// let currentLine = 1;

// do {
//      console.log(2 + " X "  + currentLine + " = " + (2 * currentLine));
//     currentLine = currentLine + 1;
// } while (currentLine <= numOfLines);


// let numOfLines = 12;
// let startingLine = 1;

// for (let i = startingLine;
//      i <= numOfLines; i++) {

//     console.log(2 + " X "  + i + " = " + (2 * i));
// }

// patterns in Loops


// * * * * * 
// * * * *
// * * *
// * *
// *

// Nesteed for loop
// for (let i = 1; i <= 3; i++) {
//     for (let j = 1; j <= 3; j++) {
//         console.log("*I =  " + i + ", J = " + j);
//     }
// }   



// for (let line = 5; line >= 1; line--) {
//     let lineContent = ""; 
//     for (let i = 1; i <= line; i++) {
//         lineContent = lineContent + "* ";
//     }
//         console.log(lineContent);
//         lineContent = "";   
//     }


// accessing elements
// const number = [10,20,30,40,50];

// // for (let i = 0; i < number.length; i++) {
// //     console.log(number[i]);
// // }

// console.log(number.length);
// console.log(number.at(-2));


// // Updating elements
// number[2] = 1000;
// console.log(number);


// console.log(number);
// number.push(60);
// number[11] = 200;
// console.log(number);

// const newArr = number.concat([1000,2000,3000]);
// console.log(newArr);
// console.log(number);

// const fruits = ["Apple", "Banana", "Orange"];
// console.log(fruits);
// fruits.push("Mango");
// console.log(fruits);

// number.pop(); 
// removes the last element from an array and returns that element. This method changes the length of the array.
// number.push(6);
// adds one or more elements to the end of an array and returns the new length of the array.
// console.log(number);
// number.unshift(20);
// adds one or more elements to the beginning of an array and returns the new length of the array.
// console.log(number);




// number.shift();
// removes the first element from an array and returns that removed element. This method changes the length of the array.
// console.log(number);

// number.splice(1, 3);
// changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.
// console.log(number);


// Write a function that takes in an array of numbers and returns the largest number in the array.

// write a program  that stores 1 to 100 in an array and prints out the sum of all the numbers in the array.

// const numbers = [];
// for (let i = 1; i <= 100; i++) {
//     numbers[i - 1] = i;
// }

// console.log(numbers);

// let sum = 0;
// for (let i = 0; i < numbers.length; i++) {
//     sum = sum + numbers[i];
// }
// console.log("The sum is : " + sum);

// write a program that stores 1 to 100 in an array and prints out the even numbers in the array.
// let SumOfNumbers = 0;
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] % 2 === 0) {
//         SumOfNumbers = SumOfNumbers += numbers[i] ;
//     }
// }
// // console.log("The sum of even numbers is : " + SumOfNumbers);

// const player_X = "X";
// const player_Y = "Y";

// let currentPlayer = player_X;
// let gameOver = false;


// // while (!gameOver) {
// //     prompt("click Okay to roll a die");
// //     const dievalue = 1 + parseInt(Math.random() * 6);
// //     alert("You rolled a " + dievalue);



//     // console.log("Current Player: " + currentPlayer);
// // }
//     // Simulate a turn (In a real game, you'd get input from the player)

// do {
//     alert('${currentPlayer} turn, it is your turn to roll the die.');
//     const dieValue = 1 + parseInt(Math.random() * 6);
//     alert('You rolled a ' + dieValue + '.');
//     // Update player position (In a real game, you'd have a board and positions)


//     if (dieValue === 6) {

//         alert('You rolled a 6! You get another turn🏆🏆🏆.');
//         gameOver
//     }

//     if (currentPlayer === player_X) {
//         currentPlayer = player_Y;
//     } else {
//         currentPlayer = player_X;
//     }
// } while (!gameOver);

// alert('Game Over! Thanks for playing.');


// CORRECTION

// const player_X = "X";
// const player_Y = "Y";

// let currentPlayer = player_X;
// let gameOver = false;

// do {
//     alert(`${currentPlayer}, it is your turn to roll the die.`);
//     const dieValue = Math.floor(Math.random() * 6) + 1;
//     alert('You rolled a ' + dieValue + '.');

//     // Example win condition: if player rolls a 6, game ends
//     if (dieValue === 6) {
//         alert('You rolled a 6! 🎉 Game Over, ' + currentPlayer + ' wins!');
//         gameOver = true;
//     } else {
//         // Switch player turn
//         currentPlayer = (currentPlayer === player_X) ? player_Y : player_X;
//     }
// } while (!gameOver);

// alert('Game Over! Thanks for playing.');
//     // Update player position (In a real game, you'd have a board and positions)


// Nullish coalasensing operator
// Optional chaining
// Logical shortcuts
// Ternary operator

// let age = 17;
// if (age >= 18) {
//     console.log("You are eligible to vote");
// } else {
//     console.log("You are not eligible to vote");
// }


// ternary operator can replace simple if else statements
// condition ? true : false
// age >= 18
//     ? console.log("You are eligible to vote")
//     : console.log("You are not eligible to vote");
// condition ? true : false

// class Dog {
//     id;
//     name;
//     price;

//     constructor(id, name, price, discount) {
//         this.id = id;
//         this.name = name;
//         this .price = price;
//         this.discount = discount;
    
//     }    
//     bark() {
//         console.log(this.name + " says Woof Woof");
//     }
// }


// const Lucy = new Dog(1, "Lucy", 100000, 5);
// const Lucky = new Dog(4, "Lucky", 150000);

// console.log(Lucy, Lucky);


// const lucyprice =  lucy.price - lucy.price * (lucy.discount / 100);
// const luckyprice =  lucky.price - lucky.price * (lucy.discount ?? 0 / 100); 



// console.log("lucy price : ", lucyprice);
// console.log("lucky price : ", luckyprice);

// Lucy.bark();
// Lucky.bark();   

// what are falsy values in JavaScript?
// they are values that evaluate to false in a boolean context. The falsy values in JavaScript are: 
// e.g 0, "", false , null, undefined, NaN

// let s = " ";
// if (s) {
//     console.log("S1");
// } else {
//     console.log("S2");
// }


// let name1 = " ";
// let name2 = "Joy";

// console.log(`welcome, ${name1 || "User"}`);
// console.log(`welcome, ${name2 || "Joy"}`);

// console.log(`welcome, ${"user" && name1}`);
// console.log(`welcome, ${"user" && name2}`);

// console.log(`welcome, ${"user1" && "" &&  "User"}`);
// console.log(`welcome, ${"user2" && name2}`);


