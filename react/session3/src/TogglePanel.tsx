import { useState } from "react";

function TogglePanel() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Both setIsOpen(!isOpen) and setIsOpen(prev => !prev) work.
  // The functional update (prev => !prev) is safer because it always
  // uses the latest state value, especially when multiple updates happen
  // asynchronously or are batched by React.

  return (
    <div className="card">
      <h2>Toggle Panel</h2>

      <button onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? "Hide Details" : "Show Details"}
      </button>

      {isOpen && (
        <div
          style={{
            marginTop: "15px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <p>
            <strong>Name:</strong> Rahul
          </p>

          <p>
            <strong>Score:</strong> 92
          </p>

          <p>
            <strong>Role:</strong> Frontend
          </p>
        </div>
      )}
    </div>
  );
}

export default TogglePanel;