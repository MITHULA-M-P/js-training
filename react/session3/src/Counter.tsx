import { useState } from "react";

function Counter() {
  const [count, setCount] = useState<number>(0);

  // We cannot update state by writing count = count + 1 because React
  // does not detect direct variable changes. Using the setter function
  // (setCount) tells React that the state has changed and it should
  // re-render the component with the updated value.

  return (
    <div className="card">
      <h2>Counter</h2>

      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;