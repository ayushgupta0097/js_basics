//! closure

const Counter = ()=>{
    let counter = 0;
 const increment =()=>{
      return ++counter;
     
     
    };
    const decrement = () => {
      return counter--;
    };
    const getCount = () => {
       return counter;
    };
   return {
    increment,
    decrement,
    getCount
   };
};

//? closure 
 const counter = Counter();

 console.log(counter.increment());
 console.log(counter.increment());
 console.log(counter.getCount());
  console.log(counter.decrement()); 
  console.log(counter.decrement());
   console.log(counter.getCount());
    console.log(counter.increment());

    //! funtion factory

    const add = (factor) => {            //? in one line --> const add = (factor) => (num ) => factor+num;
        return ( num) => {
            return factor + num;
        };
    };

    const add10 = add(10);
    const add20 = add(20);

    console.log(add10(10));
    console.log(add10(4));
    console.log(add20(23));

