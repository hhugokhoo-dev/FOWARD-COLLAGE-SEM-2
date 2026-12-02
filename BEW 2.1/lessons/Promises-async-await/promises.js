const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    // let age = 25;
    // if (age < 21) {
    resolve("You may not enter the bar");
    // } else {
    //   resolve("You may enter the bar");
  }, 2000);
});

console.log(promise);

// Promise { <pending> }
// Need to use something call Then and Catch
// resolve = then reject = catch

promise
  .then((value) => console.log(value))
  .catch((error) => console.log("Error:", error)) // 'Error: Promise is rejected!'
  .finally(() => console.log("Promise is settled!")); // Q: can u put arguement in .finally ?
// technically can but why . The value will always be undefined

let promiseChain = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(1);
  }, 1000);
});

promiseChain
  .then((value) => {
    console.log("First .then() value :", value);
    return value + 1;
  })
  .then((value) => {
    console.log("Second .then() value :", value);
    //Error Propagation - to spread, multiply, or transmit something
    //Meaning you are transmitting an error mid-way
    throw new Error("Error in the second promise"); // toggle this line to see the different , directly jump to catch
    return value + 5;
  })
  .then((Finalvalue) => {
    console.log("Third .then() value :", Finalvalue);
  })
  .catch((error) => console.log("Error:", error)) //  If rejected() is called ,it will jump here 'Error: Promise is rejected!'
  .finally(() => console.log("Clean-up actions")); // This will run no matter if promise is successful or failed
// is to aviod repeating clean up code

// Promise API (Promise.all)
let promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 1 completed");
  }, 2000);
});

let promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    // resolve("Promise 2 completed");
    reject("Promise 2 error")
  }, 1000);
});

Promise.all([promise1, promise2])
  .then((values) => console.log(values)) // ['Promise 1 completed', 'Promise 2 completed']
  .catch((error) => console.log("Error:", error)); 
