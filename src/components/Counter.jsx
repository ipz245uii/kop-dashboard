import { useState } from "react";

function Counter({ label, initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);

  return (
    <div className="widget">
      <h3>{label}</h3>
      <p className="counter-value">{count}</p>
      <div className="counter-buttons">
        <button onClick={() => setCount((prev) => prev - 1)}>−</button>
        <button onClick={() => setCount(initialValue)}>Reset</button>
        <button onClick={() => setCount((prev) => prev + 1)}>+</button>
      </div>
    </div>
  );
}

export default Counter;
