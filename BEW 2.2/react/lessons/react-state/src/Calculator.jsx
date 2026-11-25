import { useState } from "react";

export default function Calculator() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState(0);
  const addButtonClick = (e) => {
    e.preventDefault();
    setCount(count + Number(inputValue));
  };

  const SubButtonClick = (e) => {
    e.preventDefault();
    setCount(count - Number(inputValue));
  };

  const MulButtonClick = (e) => {
    e.preventDefault();
    setCount(count * Number(inputValue));
  };

  const DevButtonClick = (e) => {
    e.preventDefault();
    setCount(count / Number(inputValue));
  };

  const ResButtonClick = (e) => {
    e.preventDefault();
    setCount(count * Number(0));
  };

  return (
    <div>
      <h2>Addition Calculator</h2>
      <p>Current value is {count}</p>
      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <br />
      <button onClick={addButtonClick}>Add (+)</button>
      {/* create a subtract,multiply and devide button */}

      <br />
      <button onClick={SubButtonClick}>Subtract (-)</button>

      <br />
      <button onClick={MulButtonClick}>Multiply (*)</button>
      <br />
      <button onClick={DevButtonClick}>Devide (/)</button>
      <br />
      <button onClick={ResButtonClick}>Reset (/)</button>
    </div>
  );
}
