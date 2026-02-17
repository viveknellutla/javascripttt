// for (let i = 1; i <= 5000; i++) {
//     console.log("Vivek Nelllutla");
// }

// console.log("loop has ended");
// let sum = 0;
// for (let i = 1; i <= 5; i++) {
//     sum = sum + i;
// }
// console.log("sum = ", sum);
// console.log("Loop has ended");

// let i = 1;
// while (i <= 5) {
//     console.log(i);
//     i++;
// }

// let str = "Vivek Nellutla";
// let size = 0;
// for (let i of str) { // for of loop
//     console.log(i);
//     size++;
// }

// console.log("String size =", size);

// let student = {
//     name: "Vivek Nellutla",
//     age: 23,
//     cgpa: 7.5,
//     ispass: true,
// };

// for (let key in student) {
//     console.log(key, "=", student[key]);
// }

// let gameNum = 25;
// let userNum = prompt("Guess the game number :");
// while (userNum != gameNum) {
//     userNum = prompt("You entered wrong number. Guess again : ");

// }
// console.log("Congratulation, you entered the right number");


// let marks = [20, 25, 35, 29, 80];
// console.log(marks);

// let heroes = ["Dad", "Mom", "Sister", "vivek", "viratKohli"];
// for (let i = 0; i < heroes.length; i++) {
//     console.log(heroes[i]);
// }

// let marvelHeroes = ["thor", "spiderman", "ironman"];
// let dcHeroes = ["superman", "batman"];

// let heroes = marvelHeroes.concat(dcHeroes);

// console.log(heroes);

// let arr = [1, 2, 3, 4, 5, 6];
//replace element
// arr.splice(3, 2, 13, 36);
//delete element
//arr.splice(3, 1);
//add element
// arr.splice(3, 0, 13);
// console.log(arr);

let arr = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
arr.pop();
arr.splice(2, 1, "ola");
arr.splice(5, 1);
console.log(arr);