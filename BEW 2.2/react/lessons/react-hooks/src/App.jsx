import { useState, useEffect } from "react";
const App = () => {
  const [count, setCount] = useState(0);
  const [secondCount, setSecondCount] = useState(0);

  //useEffect Dependency Array
  // No dependency array - Effect will run on every re-render ,taht means
  // no matter what useState variable is being updated, it will run
  //Empty Dependency array - Effect will run ONLY first load of the component
  //Dependency Array with useState variable - Effect will run when useState variable value changes ,
  // or representitive setter function of the useState variable is called

  useEffect(() => {
    // setCount(count + 1); //Do not do this
    document.title = `You clicked ${count} times,another count ${secondCount} times`;
  }, [count, secondCount]);
  // [] = runs ONCE after initial rendering
  // side effect something happen to count it will do something

  return (
    <div className="d-flex justify-content-center">
      <p>You clicked {count} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setCount(count + 1)}
      >
        Click me
      </button>
      <p>You clicked {secondCount} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setSecondCount(secondCount + 1)}
      >
        Click me
      </button>
    </div>
  );
};

export default App;
