function step1() {
  return Promise.resolve(1);
}

function step2(value) {
  return Promise.resolve(value + 2);
}

function step3(value) {
  return Promise.resolve(value * 3);
}

async function run() {
  try {
    const firstValue = await step1();
    const secondValue = await step2(firstValue);
    return await step3(secondValue);
  } catch (error) {
    console.error("Error:", error);
  }
}

run().then((result) => console.log(result));


// Question 5

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomDelay() {
  return Math.floor(Math.random() * 1000) + 500;
}

async function fetchA() {
  await delay(randomDelay());
  return "A";
}

async function fetchB() {
  await delay(randomDelay());
  return "B";
}

async function fetchC() {
  await delay(randomDelay());
  return "C";
}

async function runSequential() {
  const resultA = await fetchA();
  const resultB = await fetchB();
  const resultC = await fetchC();
  return resultA + resultB + resultC;
}

async function runParallel() {
  const results = await Promise.all([fetchA(), fetchB(), fetchC()]);
  return results.join("");
}

async function compareFetchTimes() {
  let startTime = Date.now();
  const sequentialResult = await runSequential();
  const sequentialTime = Date.now() - startTime;
  console.log(`Sequential: ${sequentialResult} in ${sequentialTime} ms`);

  startTime = Date.now();
  const parallelResult = await runParallel();
  const parallelTime = Date.now() - startTime;
  console.log(`Parallel: ${parallelResult} in ${parallelTime} ms`);
}

compareFetchTimes();