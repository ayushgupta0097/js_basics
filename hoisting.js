//! hoisting 
//? is a behavior of js where variable & function declarations are processesd code execution
//? variable & function declarations are moved to top of their scope 

// js execution phase: memoru creations phase & excecution phase
//{a;10 , greeet: (){}}

console.log(a);
var a = 10;
console.log(a);

greet()

function greet( ){
    console.log("hello world");

}

console.log(b);   //! TDZ --- temoral dead zone
let b=19;
console.log(b);

console.log(c);
constc = 21;
console.log(c);


//* function expression

hoist()
var hoist = ()=>{
    console.log('hoist');
}

//! same erro in const let TDZ--  TEMORAL DEAD ZONE;