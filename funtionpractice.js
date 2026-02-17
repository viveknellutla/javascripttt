// function countVowels(str) {
//     let count = 0;
//     for (const char of str) {
//         if (char === "a" || char === "e" || char === "i" || char === "0" || char === "u") {
//             count++;
//         }

//     }
//     console.log(count);
// }

//forEach function:
// let arr = ["hyderabd", "secunderabad", "mumbai", "chennai", "bengaluru"];

// arr.forEach((val, idx, arr) => {
//     console.log(val.toUpperCase(), idx, arr);
// });

// let nums = [2, 3, 4, 8];

// nums.forEach((num) => {
//     console.log(num * num);
// });

// let calcSquare = (num) => {
//     console.log(num * num);
// }
// nums.forEach(calcSquare);

//maps :
// let nums = [22, 33, 44];

// let newArr = nums.map((val) => {
//     return val * val;
// });
// console.log(newArr);

//filter:

// let arr = [25, 30, 45];
// let evenArr = arr.filter((val) => {
//     return val % 2 === 0;
// });

// console.log(evenArr);

//reduce:
// const array1 = [1, 2, 3, 4];

// const initialValue = 0;
// const sumWithTnitial = array1.reduce((res, curr) => {
//     return res > curr ? rus : curr;
// });
// console.log(sumWithTnitial);


// let marks = [98, 85, 35, 95, 55, 92];

// let toppers = marks.filter((val) => {
//     return val > 85;
// })

// console.log(toppers);


let n = prompt("Enter a number");

let arr = [];

for (let i = 1; i <= n; i++) {
    arr[i - 1] = i;
}

console.log(arr);

let sum = arr.reduce((res, curr) => {
    return res + curr;
})
console.log("sum = ", sum);

let facto = arr.reduce((res, curr) => {
    return res * curr;
})
console.log("factorial = ", facto);