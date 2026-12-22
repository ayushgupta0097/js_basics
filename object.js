//* object 
// user --> name , email , id,
let name = "ram";
let _id = 2;
let email = 'ram@gmail.com'

//! object 
let user ={
    _id: 1,
    name:" ram",
    email: "ram@gmail.com"
};
console.log(user);

//* accessing properties /read
//! dot notation 
console.log(user._id);
const id= user._id;
console.log(id);

//! breaket notation 
console.log (user['name']);
const nam = user["name"]
console.log (nam);

//? dynamic key / variable

let keyToRead= "email";    //--> this line out put ram@gmail.com

keyToRead ="_id";

console.log(user[keyToRead]);

console.log(user);
//? adding new property
//! with dot notation
user.password ='1234';

console.log(user);

//!  with breaket notation 
user['address'] = "ktm";

console.log(user);

//? modify properties

user.name = "john doe";

//? delete properties

delete user.address;

console.log(user);
 //! jun kam dot le gar x t yo kam break le pani kar x


 let product = {
    name: "laptop",
    price: 120000,
    specs: {
        ram: "16 gb",
    Storage: "256 SSD",
    processor:"Intel i7",
    }

 }
 
 console.log(product.specs.ram);
 console.log(product['specs']['Storage']);

 product.price = 130000;
 console.log(product)

 //! optional chain (?.)
let product = {
    name: "laptop",
    price: 120000,

 }
//  if (product){
//     if(product.specs){
        // console.log(product.specs.ram)   
//     }
//  }
console.log(product?.specs?.ram ?? "-");  //! in single lline



 //todo : destructuring 
   
 let student = {
    na : "john" ,
    age : 20,
    city : "KTM",
 }
// console.log(student);   //! without destructuring
// console.log(student.name);
// let { na , age , city}= student;

console.log(na);
console.log(age);
console.log(city);

//todo : spread operator . rest operator