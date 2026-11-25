import React, { useState } from "react";

// Test data - Do not modify
const items = [
  { id: 1, name: "T-shirt", price: 20, onSale: true },
  { id: 2, name: "Jeans", price: 50, onSale: false },
  { id: 3, name: "Socks", price: 5, onSale: true },
  { id: 4, name: "Hat", price: 15, onSale: false },
  { id: 5, name: "Shoes", price: 65, onSale: true },
];

function App() {
  const [showSaleOnly, setShowSaleOnly] = useState(false);

  const displayedItems = showSaleOnly
    ? items.filter((item) => item.onSale)
    : items;

  return (
    <div>
      <h1>Shopping Cart</h1>
      <button onClick={() => setShowSaleOnly(!showSaleOnly)}>
        {showSaleOnly ? "Show All Items" : "Show Sale Items Only"}
      </button>
      {displayedItems.map((item) => (
        <div key={item.id}>
          <span>{item.name}</span>
          {item.onSale && <span> On Sale!</span>}
          <span> ${item.price}</span>
        </div>
      ))}
    </div>
  );
}

export default App;
