import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h1 data-testid="title">Counter</h1>
      <p data-testid="count">Count: {count}</p>

      <button data-testid="inc-btn" onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button data-testid="dec-btn" onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </div>
  );
}
