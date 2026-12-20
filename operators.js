//? arithmetic op.


let a = 10;
let b = 29;
 console.log(a + b);

 let sum = a + b;
  console.log(sum);

  //? assighment
  //* =, += , -= , *= , 

  let c =24;
  let d = 56;
   
  c += 10;
  c += d;
  c -= 23;

console.log(c);

//? comparision op;.
 
//* == , === , != , !== ,< ,> <=,>=,
 
let e =10;
let f= 10;
console.log(e==f);  //type conversion aply hunx
console.log (e===f);//type conversion aply hu dain


//? logical op,
//* AND (&&) , OR ( || ) , NOT ( ! ).

let age = 18;
let hasLicence = true;
console.log( age >= 18 && hasLicence);
console.log( age >= 18 || hasLicence);
console.log(!false);

//? unary
//* increment ++ -> +1
let x = 10;
//?post
console.log(x++);
console.log(x++);
console.log(x++);
console.log(x);

//? pre 
console.log(++x);
console.log(++x);
console.log(++x);
console.log(x);

///* decrement

let y = 10;
//?post
console.log(y--);
console.log(y--);
console.log(y--);
console.log(y);

//? pre 
console.log(++x);
console.log(++x);
console.log(++x);
console.log(x);

//? thernay
//* const result = condtion 

let old = 17;

let res = old >= 18 ? "can vote" : "can not vote";

console.log (res)



let z = 23;
console.log( typeof z);

// todo: type conversion , nullish coalescing ( ?? ) , typeof , string opertor


// conversion 
//? explicit type conversion  
 //! type conversion manually

let r = "12";    //String to number
let t = Number (r);
console.log(t);
console.log(typeof t);

let q = 12;    //number to string
let p = String (q);
console.log(p);
console.log(typeof p);

let s = 1;     // number to boolean 
let m = Boolean(s);
console.log(m);

//? implicit type conversion

//? that conversion type it's self

