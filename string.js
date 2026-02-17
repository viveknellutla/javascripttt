// let str = "Vivek Nellutla";
// console.log(str.length);
let obj = {
    item: "pen",
    price: 10,
};
let output = `the cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);
console.log("the cost of", obj.item, "is", obj.price, "rupees");


//Template Literals
let specialString = 'This is a template literal';
console.log(typeof specialString);
//back slash
console.log("Vivek\nNellutla");
//tabSpace
console.log("Vivek\tNellutla");

// let str = "VivekNellutla";
// console.log(str.slice(4));

// let str1 = "Vivek";
// let str2 = "Nellutla";

// let res = str1.concat(str2); // str1 + str2
// console.log(res);

let fullName = prompt("Enter your fullname without spaces");
let username = "@" + fullName + fullName.length;
console.log(username)