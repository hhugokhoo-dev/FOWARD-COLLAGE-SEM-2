// What is async/await
//Syntatic sugar over Promises -> Basically it makes Promises easier
//No new functionality , just simpler usage

async function asyncFunction() {
  let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 1 resolved");
      //   reject("Promise resolved");
    }, 2000);
  });
  let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 2 resolved");
      //   reject("Promise resolved");
    }, 1000);
  });
  try {
    // The await keyword waits for the promise to be resolved
    let result1 = await promise1; //Essentially acts like a .then ()
    console.log(result1);

    let result2 = await promise2; //Essentially acts like a .then ()
    console.log(result2);

    let combinedPromise = await Promise.all([promise1, promise2]);
    console.log(combinedPromise); // [ 'Promise 1 resolved', 'Promise 2 resolved' ]
  } catch (error) {
    console.log("Error:", error);
  }
}
asyncFunction();

//put together will wait each other, seperate the faster one will appear first
