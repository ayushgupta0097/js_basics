//! promise

// const { reject } = require("async");

//? states
// 1. pending ---- by defile
// 2. resolved/fulfilled
// 3. rejected

//! crete a promise
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("promise fulfilled");
    // reject({message: " promise rejected"});
  }, 2000);
});

console.log("stare");

//! promise handling
// promise.then((data) => {
//     console.log(data);
//   }).catch((error) => {
//     console.log(error);
//   }).finally(() => {
//     console.log("finally");
//   });

const getUser = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let error = false;
      if (error) {
        reject({ message: "user fetch failed" });
      } else {
        resolve({
          message: "user fetched",
          data: { _id: 1, full_name: "john doe", email: "john@gmail.com" },
        });
      }
    }, 4000);
  });
};
const getPosts = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let error = false;
      if (error) {
        reject({ message: "post fetch failed" });
      } else {
        resolve({
          message: "post fetched",
          data: { _id: 1, userId, title: "post1" },
          data: { _id: 2, userId, title: "post2" },
        });
      }
    }, 4000);
  });
};

// getUser()
// .then((Data)=>{
//   console.log(Data);
//   return getPosts(Data.data._id)
// }).then ((post)=>{
//   console.log(post)
// })
// .catch((error)=>{
//   console.log(error);
// });

// todo: async function
async function getData() {
  try {
    const data = await getUser();
    console.log(data);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("finally");
  }
}

// console.log('start');
// getData();
// console.log('end')

//? promise chain with async/await

async function getData() {
  try {
    const user = await getUser();
    console.log(user);
    const post = await getPosts(user.data._id);
    console.log(post);
  } catch (error) {
    console.log(error);
  }
}
// console.log("start");
// getData();
// console.log("end");

//! promise chain
fetch("https://jsonplaceholder.typicode.com/users", {
  method: "GET",
})
  .then((Response) => {
    // console.log(Response);
    return Response.json();
  })
  .then((user) => {
    // console.log(user);
  })
  .catch((error) => {
    // console.log(error);
  });

async function fetchUers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1",
      {
        method: "GET",
      },
    );
    // console.log(response);
    const Todo = await response.json();
    console.log(Todo);
  } catch (error) {
    console.log(error);
  }
}

fetchUers();

//todo: promise combinator / promise concurrency methods
//! promise.all()
const all = async () => {
  console.log("promise.all");
  try {
    const promises = [getUser(), getPosts()];
    const res = await Promise.all(promises);
    console.log(res)
  } catch (error) {
    console.log(error);
  }
};
all();

//! promise.allSettled()
const allSettled = async () => {
  console.log("promise.allsettled");
  try {
    const res = await Promise.allSettled([getUser(), getPosts()]);
    console.log(res);
  } catch (error) {
    console.log(error);
  }
};
allSettled();

//! promise.race()
const race = async () => {
  console.log("promise.race");
  try {
    const res = await Promise.race([getUser(), getPosts()]);
    console.log(res);
  } catch (error) {
    console.log(error);
  }
};
race();

//! promise.any()
const anyd = async () => {
  console.log("promise.any");
  try {
    const res = await Promise.any([getUser(), getPosts()]);
    console.log(res);
  } catch (error) {
    console.log(error);
  }
};
anyd();


