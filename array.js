//! array

//? arry constructor 
const arr = new Array(5,7,8,8);
console.log(arr)

//? aaray liyeral 
const number = [12 , 14 , 15 ,16];

console.log(number);

let fisr_el = number[0];
console.log("fisr_el",fisr_el);

let last_el = number[3];
console.log("last_el",last_el);

//! length

console.log("length",number.length);

let last_ele = number [number.length -1];
console.log("last ele: ", last_ele);

//! adding new element 
// ? from last index
//aaray_name.push(element);

// // number.push(10);


//? from 0 index 
//* array_name.unshift(elements);

number.unshift(17,18);
console.log(number);

//! removing element
//? from last index
//array_name.pop()

const poppedEl= number.pop();
console.log(poppedEl);
console.log(number);

//? from 0 index 
// array_name.shift();

const f_el = number.shift();
console.log(f_el);
console.log(number);

//! searching 

//? includes --> return : boolean 
console.log(number.includes(78));
console.log(number.includes(15));

//?indexof
console.log(number.indexOf(23));
console.log(number.indexOf(14));

//? lastindexOf
console.log(number.lastIndexOf(14))


//? how to read array odject
let user = [
      {
        _id: 1,
        name: "john doe",
        email: "john@gmail.com",
      },
      {
        _id : 2,
        name: "ram dou",
        email : "ram@gmail.com"
      }
]
const email1 = user[1].email;
console.log(email1);

//todo: splice()