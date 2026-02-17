// let name = "Vivek Nellutla";
// age = 23;
// price = 99.99;
// x = null;
// y = undefined;
// isFollow = false;
// console.log(x);

// {
//     let a = 5;
//     console.log(a);
// }

// {
//   let x = BigInt("1234");
//   console.log(x);
// }

// const student = {
//     fullName: "Vivek Nellutla",
//     age: 23,
//     cgpa: 8.5,
//     isPAss: true,
// };

// student["age"] = student["age"] + 1;
// console.log(student.age); 

// const product = {
//     title: "Ball Pen",
//     rating: 4,
//     offer: 5,
//     price: 270,

// };

// console.log(product);

/*const profile = {
    username: "Vivek Nellutla",
    isFollow: false,
    followers: 1245,
    following: 1,
};
console.log(typeof profile["username"]);*/

//let a = 5;
// let b = 2;

// console.log("a = ", a, " & b = ", b);
// console.log("a + b = ", a + b);
// console.log("a - b = ", a - b);
// console.log("a * b = ", a * b);
// console.log("a / b = ", a / b);
// console.log("a % b = ", a % b);
// console.log("a ** b = ", a ** b);

// let a = 12;
// let b = 3;


// console.log("a = ", a, "AND", "b = ", b);
// a++;
// console.log("a = ", a);

//Asignment Operators

// let a = 5;
// let b = 3;

// a **= 4; // a = 5*5*5*5
// console.log("a = ", a);


// Comparison Operators 
// let a = 5;
// let b = 2;
// console.log("a == b", a == b);


//odd or even
// let num = 10;

// if (num % 2 == 0) {
//     console.log(num, "is even");

// } else {
//     console.log(num, "is odd");
// }

//else-if


// let age = 56;

// if (age < 18) {
//     console.log("juior");
// } else if (age > 60) {
//     console.log("senior");
// } else {
//     console.log("middle")
// }


// let mode = "dark";
// let color;

// if (mode === "dark") {
//     color = "black";
// } else if (mode == "biue") {
//     color: "pink";
// }
// else {
//     color: "white";
// }

// console.log(color);

// if (mode === "dark") {
//     console.log(mode);
// }


// let age = 25;

// let result = age >= 18 ? "adult" : "not adult"; // simpler compact if-else
// console.log(result);


// let num = prompt("enter a number:");

// if (num % 5 === 0) {
//     console.log(num, "is a multiple of 5");
// } else {
//     console.log(num, "is NOT a multiple of 5")
// }

// let num = prompt("enter a number");

// if (num % 2 === 0) {
//     console.log(num, "is a multiple of 2")
// } else {
//     console.log(num, "is NOT a multiple of 2")
// }

let score = prompt("Enter your marks");

if (score >= 90 && score <= 100) {
    grade = "A";
} else if (score >= 70 && score <= 89) {
    grade = "B";
} else if (score >= 60 && score <= 69) {
    grade = "C"
} else if (score >= 50 && score <= 59) {
    grade = "D";
} else if (score >= 0 && score <= 49) {
    grade = "F";
}



console.log("According to your score, your grade was: ", grade);