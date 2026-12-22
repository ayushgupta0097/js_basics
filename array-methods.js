//! array methods

let number = [4, 3, 8, 5, 3];
let double = [];

//?forEach
//*array_name.forEach(callback)
// const callback = (value ,index, array) =>{
//     console.log(value,index,array);
//     double[index] = value*2;
// };

number.forEach((valu, inde, arr) => {
  console.log(inde);
  console.log(valu);
  console.log(arr);
});

console.log("MAP");
//? Map
//* array_name.map(callback)=> return new array

const doub = number.map((v) => {
  return v * 2;
});

console.log(number);
console.log(doub);

const users = [
  {
    _id: 1,
    full_Name: "Aadiya Chaudhary",
    email: "aaditya@gmail.com",
    password: 12345,
  },
  {
    _id: 2,
    full_Name: "Aayush Gupta",
    email: "aayush@gmail.com",
    password: 12345,
  },
  {
    _id: 3,
    full_Name: "Nelson Parjuli",
    email: "nelson@gmail.com",
    password: 12345,
  },
];

const email = users.map((v) => {
  return v.email;
});
console.log(email);

//!filter

//* array_name.filter(callback) => return new array
//? return i; // boolean

let numbers = [12, 34, 57, 87, 46];

const even_nukmber = numbers.filter((numbe, i) => {
  return numbe % 2 === 0;
});

console.log(even_nukmber);

//! reduce
//array_name.reduce(callback, inital_value)

let numbe = [12, 34, 56, 47];
const total_sum = numbe.reduce((acc, number) => {
  return acc + number;
}, 0); // 0 is the first value of acc

console.log(total_sum);

//! FIND

let numb = [23, 54, 53, 12, 75];

//? every
console.log(numb.every((val) => val <= 10));

//?
// console.log(numb.some((val)=))

//todo: filter , reduce , find

const products = [
  {
    _id: 1,
    name: "product 1",
    category: "furniture",
  },
  {
    _id: 2,
    name: "product 2",
    category: "electronics",
  },
  {
    _id: 3,
    name: "product 3",
    category: "hardware",
  },
  {
    _id: 4,
    name: "product 4",
    category: "electronics",
  },
  {
    _id: 5,
    name: "product 5",
    category: "furniture",
  },
];

// { furniture:2,electronics:2 , hardware:1 }
// { furniture:[{},{}],electronics:[{},{}] , hardware:[{}] }

const product_count = products.reduce((acc, product) => {
  let category = product.category;
  if (!acc[category]) {
    acc[category] = [];
  }
  acc[category].push(product);
  return acc;
}, {});

console.log(product_count);

const students = [
  {
    _id: 1,
    full_name: "Aaditya Chaudhary",
    email: "aaditya@gmail.com",
    password: "1234",
    marks: [35, 50, 67, 89, 56],
  },
  {
    _id: 2,
    full_name: "Aayush Gupta",
    email: "aayush@gmail.com",
    password: "1234",
    marks: [53, 50, 76, 89, 65],
  },
  {
    _id: 3,
    full_name: "Nelson Parajuli",
    email: "nelson@gmail.com",
    password: "1234",
    marks: [60, 80, 76, 89, 60],
  },
  {
    _id: 4,
    full_name: "Raju Khanal",
    email: "raju@gmail.com",
    password: "1234",
    marks: [40, 30, 26, 38, 60],
  },
  {
    _id: 5,
    full_name: "Roshit Thapa",
    email: "roshit@gmail.com",
    password: "1234",
    marks: [70, 60, 76, 58, 60],
  },
];

// expected output: ["Nelson Parajuli","Raju Khanal","Roshit Thapa"]  => passed students name only
// cutoff ->  avg >= 40 => pass

const passed = students
  .map((studednt) => {
    const avg =
      studednt.marks.reduce((acc, mark) => acc + mark, 0) /
      studednt.marks.length;
    studednt.avg = avg;
    return studednt;
  })
  .filter((stu) => stu.avg >= 40)
  .map((st) => st.full_name);

console.log(passed);

//todo : destructuring

let student = {
  na: "john",
  age: 20,
  city: "KTM",
};
// console.log(student);   //! without destructuring
// console.log(student.name);

let { na, age, city } = student;
console.log("student");
console.log(na);
console.log(age);
console.log(city);

let student1 = {
  na: "ayush",
  age: 20,
  city: "KTM",
};

let { na: student_name, age: student_age } = student;
console.log("student1");
console.log(student_name, student_age);

//! rest operator ...
let stud = {
  nam: "john",
  pass: 233,
  city: "KTM",
};
const { nam, pass, ...otherInfo } = stud;

console.log(otherInfo);

//? iin array

// const [a,b,c,...other]=Array_name

//! rest pramameter ...

const add = (...number) => {
  return numbers.reduce((acc, num) => acc + num);
};
console.log(add(2, 4, 5, 3, 5, 6, 7));

//! spread operator...

let x = {
  a: 10,
  b: 34,
};
let y = {
  c: 34,
  b:45,
  // ...x,
};

// console.log(y);

let z={
 ...x,...y
};
console.log(z);

//! ES6
//! let const
//! teplate literal
//! map, filter, reduce

// todo: class
//todo: promise 
//todo: es module : import/export 

//*object enganced literal