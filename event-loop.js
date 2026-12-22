//! event loop

//? 1. callStack --
//? 2. web apis: timers: setTimeoout, setInterval , promises: , fetch , dom events , geolocation
//? 3. task queue
//?    macro task 
//?    micrp tack ---- 
//? 4. event loop 

const timer_id = setTimeout(()=>{
    console.log('processing');
},2000);