import { useRef } from "react";

function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFocus(): void {
    inputRef.current?.focus();
  }

  function handleClear(): void {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  }

  /*
    Optional chaining (?.) is used because inputRef.current
    can be null before the input is mounted or after it is
    unmounted. It safely calls focus() only when the element exists.
  */

  return (
    <div className="card">
      <h2>Focus Input</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Type something..."
      />

      <br />
      <br />

      <button onClick={handleFocus}>
        Focus Input
      </button>

      <button
        onClick={handleClear}
        style={{ marginLeft: "10px" }}
      >
        Clear & Focus
      </button>
    </div>
  );
}

export default FocusInput;