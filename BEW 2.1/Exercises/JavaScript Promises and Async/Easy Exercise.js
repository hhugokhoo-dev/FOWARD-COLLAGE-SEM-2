function delay(ms, callback) {
  setTimeout(function () {
    callback("done");
  }, ms);
}

delay(2000, function (value) {
  console.log(value);
});

//Question 2

function step1() {
  return Promise.resolve(1);
}

function step2(value) {
  return Promise.resolve(value + 2);
}

function step3(value) {
  return Promise.resolve(value * 3);
}

step1()
  .then(step2)
  .then(step3)
  .then((result) => console.log(result));

// Exercise 3

function maybeFail(shouldFail) {
  return new Promise((resolve, reject) => {
    if (shouldFail) {
      reject(new Error("failed"));
    } else {
      resolve("ok");
    }
  });
}

maybeFail(true).catch((error) => console.log(error.message));
