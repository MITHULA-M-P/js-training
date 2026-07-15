import { useState } from "react";

function InternForm() {
  const [name, setName] = useState<string>("");
  const [score, setScore] = useState<number>(0);

  function handleNameChange(
    e: React.ChangeEvent<HTMLInputElement>
  ): void {
    setName(e.target.value);
  }

  function handleScoreChange(
    e: React.ChangeEvent<HTMLInputElement>
  ): void {
    // Even with type="number", the input value is returned as a string.
    // Number() converts it to a numeric value before storing it in state.
    setScore(Number(e.target.value));
  }

  function handleReset(): void {
    setName("");
    setScore(0);
  }

  // A controlled input gets its value from React state.
  // Whenever the user types, state is updated, and React re-renders
  // the input with the latest value. This keeps the UI and state in sync.

  return (
    <div className="card">
      <h2>Intern Form</h2>

      <input
        type="text"
        placeholder="Intern Name"
        value={name}
        onChange={handleNameChange}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={handleScoreChange}
      />

      <br />
      <br />

      <p>
        <strong>Name:</strong> {name || "(none)"}
      </p>

      <p>
        <strong>Score:</strong> {score}
      </p>

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default InternForm;