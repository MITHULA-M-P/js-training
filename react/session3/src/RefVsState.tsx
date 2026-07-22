import { useRef, useState } from "react";

function RefVsState() {
  const [stateCount, setStateCount] = useState<number>(0);
  const refCount = useRef<number>(0);

  function incrementState(): void {
    setStateCount((prev) => prev + 1);
  }

  function incrementRef(): void {
    refCount.current += 1;
    console.log("Ref value:", refCount.current);
  }

  /*
    useState updates the UI whenever its value changes because
    React re-renders the component.

    useRef stores a value that persists across renders but
    changing ref.current does NOT trigger a re-render.

    Use useState for data that affects the UI.
    Use useRef for mutable values like DOM references,
    timer IDs, previous values, or counters that don't
    need to re-render the component.
  */

  return (
    <div className="card">
      <h2>Ref vs State</h2>

      <p>
        <strong>State Count:</strong> {stateCount}
      </p>

      <p>
        <strong>Ref Count:</strong> {refCount.current}
      </p>

      <button onClick={incrementState}>
        Increment State
      </button>

      <button
        onClick={incrementRef}
        style={{ marginLeft: "10px" }}
      >
        Increment Ref
      </button>

      <p style={{ marginTop: "15px" }}>
        Open the browser console to see the ref value updating.
      </p>
    </div>
  );
}

export default RefVsState;
