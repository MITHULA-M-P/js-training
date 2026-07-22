import { useRef, useState } from "react";

function StopwatchRef() {
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function handleStart(): void {
    if (isRunning) return;

    setIsRunning(true);

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }

  function handleStop(): void {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setIsRunning(false);
  }

  function handleReset(): void {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setIsRunning(false);
    setSeconds(0);
  }

  /*
    The interval ID is stored in useRef because it does not affect
    what is displayed on the screen. Updating a ref does not cause
    a re-render.

    If we stored the interval ID in useState, every new interval ID
    would trigger an unnecessary re-render. Refs are the correct
    place for mutable values like timers, DOM elements, and IDs.
  */

  return (
    <div className="card">
      <h2>Stopwatch</h2>

      <h3>{seconds} seconds</h3>

      <button
        onClick={handleStart}
        disabled={isRunning}
      >
        Start
      </button>

      <button
        onClick={handleStop}
        disabled={!isRunning}
        style={{ marginLeft: "10px" }}
      >
        Stop
      </button>

      <button
        onClick={handleReset}
        style={{ marginLeft: "10px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default StopwatchRef;