//* control flow
//! conditionl

//? if

const old = 19;
if (old >= 18) {
    console.log("you can vote");
}

//? if else

const age = 17;
if (age >= 18) {
    console.log("you can vote");
} else {
    console.log("you con't vote");
}
 
//? else-if

 let score = 80;

 if (score >= 90) {
    console.log("+A");
 } else if  (score >= 80) {
    console.log("A");
 } 
 else if  (score >= 70) {
    console.log("B+");
 } 
 else if  (score >= 60) {
    console.log("B");
 } 
 else if  (score >= 50) {
    console.log("C+");
 } 
 else if  (score >= 40) {
    console.log("C");
 } 
 else   
 {
    console.log("D");
 }   
 
//? switch

 let d = 1;

switch(d) {
    case 1:
        console.log("Sunday");
        break;
    case 3:
        console.log("Monday");
        break;
    default:
        console.log("Enter in betten 1 and 2");
}

let day = 3;

switch(day){
   case 1:
      case 7: 
      console.log("weekend");
      break
      case 2:
         case 3:
            case 4:
               case 5:
                  case 6:
         console.log("wrok day");
break
default:
   console.log("Eneter day between 1-7");
}



 
// //! looping statement
// //? for loop

for( let i=1; i<=5; i++)
{
   console.log(i);
}

//? while loop
let i = 10;
while( i <=5 ){
   console.log(i);
   i--;
}

//? do-while
let y = 0;
do {
   console.log(y)
   y++
} while( y <= 10);

// //! jump keywords

for (let i = 1; i<= 20; i++ ){
   if( i % 2 !== 0 ){
      continue;
   }
   console.log(i);


}
for (let i = 1; i<= 20; i++ ){
   if( i % 2 == 0 ){
      continue;
   }
   console.log(i);


}

// //! print prime number 1-100

for (let num = 2; num <= 100; num++) {

    let isPrime = true;

    for (let i = 2; i < num; i++) {

        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(num);
    }
}

// todo :
//? for in 
let user =    {
        _id: 1,
        name: "john doe",
        email: "john@gmail.com",
      };

      for( let key in user)
{
console.log(key , user[key]);
};

      //? for of
      let number= [12,23,34,45];

      for (let value of number)
      {
         console.log(value);
      };

      for( let value of "hello world")
      {
         console.log( value);
      };

      