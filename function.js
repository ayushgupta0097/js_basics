//! function

// const { useCallback } = require("react");

//! syntax 
function function_name()
{

}
//! call functin
function_name()

// function greet()
// {
//     console.log("hello world");
// }

// greet();

//? function with input
function greet(name)
{
    console.log("hello", name);
}

greet("ram");
greet("hari");

//? function with default parameter
function greet(name = "guest")
{
    console.log("hello", name);
}

greet("ram");
greet("hari");
greet();

//? function with return type 
function greet(user ="guest"){
    const message = "hello" + user;
    return message;
    // console.log(message);  //! hint : Unreachable code.
}

const result = greet("ram");
console.log(greet("ram"));

const res = greet("hari");
console.log(res);


//? add function
console.log("if you want add,muntiple,sub,div then just type what you want");
console.log("like that :- add(5,4)");
function add(a,b){
    console.log(a+b);
}

add(4,5);

function muntiple(a,b){
    console.log(a*b);
}

muntiple(4,5);

function sub(a,b){
    console.log(a-b);
}

sub(4,5);

function loop(name){
    for( let i=1; i<=10; i++){
        console.log(name);
    }

}

loop("ram")


//? function expression

// const muntipleTwoNumber= function(b,c){
//     let mult=b*c;
//     return mult;
// }

// console.log(muntipleTwoNumber(23,5));

const muntipleTwoNumber= function(b,c){  
    return b*c;
}
console.log(muntipleTwoNumber(23,5));

//? arrow function

// let div = (e,f) =>{
//     return e/f;
// }

// console.log(div);

let div = (e,f) =>  e/f;
console.log(div(50,5));


//todo: totalSum(num_array) => return sum of array elements
function addArray(number){
    
    let sum =0;
    for (let i=0; i<number.length; i++){
        sum +=number[i];
    }
    return sum;
}
console.log(addArray([4,5,6,7,8]));

//todo: 
const getFullName = (first_name , last_name) => (first_name + " " + last_name);

console.log(getFullName("ram","sarma"));

function fullName({first_name, last_name}){
    return first_name+" "+last_name;
}

let person={
    first_name: "john",
    last_name: "dou"
};
console.log(fullName(person));


// todo: callback

const perent= (Callback)=>{  
 console.log("perent");
  Callback(6);
} 

const child = (num) => {
    console.log("child", num*num);
}

perent(child);

const mul = (cb) => {
    console.log(cb);
    console.log("perent");
    // const square =cb(10);
    // console.log(square);
}

const chld= (num) => {
    console.log("child", num * num );
    return num * num;
}

// mul(chld);
mul(chld(20))


//? mul( function(num){
//?     return num*num*num;
//? });
//? mul((num) => {
//?     return num * num* num;
// ?});

// parent((num) => num * num* num);


//todo : higher order function

const outer = ()=>{
    console.log("outer");

    const inner = ()=> {
        console.log("inner");
    }
    return inner;
};

const inner_func = outer();
inner_func();




//todo: IIFE
//todo: generator function