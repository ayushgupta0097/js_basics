//! synchronous programming
 console.log("start");
 console.log("processing");
 console.log("end");

 //! async
//  console.log("-------------ASYNC---------");

//  console.log("start");

//  setTimeout (()=>{
//     console.log("processing");
//  },2000);
//  console.log("end");
console.log("-------------ASYNC---------");
console.log("-------------setTimeout---------");
console.log("start");

const tiem_id=setTimeout((message,user) => {
  console.log("processing", message,user);
}, 2000 , 'hello world' , 'alice');
console.log("end");

//? clearTime(time_id)--------- use to destory the setTime
 
 //! setInterval
//  setInterval(useCallback,setInterval,...args);
// console.log("-------------setInterval---------");
// console.log("start");
// let i=0;
// const interval_id = setInterval(() => {
//     console.log(i);
//     if(i===10){
//         clearInterval(interval_id);
//     }
//     i++
// },1000);
// console.log('end')

const coutdown = (totalSecond) => {
  
  const timer_id =setInterval(() => {
    let hours = Math.floor(totalSecond / 3600);

    let reamingSecond = totalSecond % 3600;

    let mint = Math.floor(reamingSecond / 60);

    let second = reamingSecond % 60;

    hours = String(hours).padStart(2, "0");
    mint = String(mint).padStart(2, "0");
    second = String(second).padStart(2, "0");
    console.log(hours, mint, second);
    if (totalSecond === 0) {
      clearInterval(timer_id);
    }
    totalSecond--;
  }, 1000);
};
coutdown(70)