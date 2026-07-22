import { useEffect, useState } from "react";

function EscapeHandler() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent): void {
      console.log("keydown fired");

      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    // Cleanup removes the event listener when the component
    // closes or unmounts. Without cleanup, every time the panel
    // opens a new listener is added. After opening and closing
    // several times, pressing Escape would trigger multiple
    // listeners, causing duplicate logs and memory leaks.
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  /*
    Explore:

    Remove the cleanup function and open/close the panel
    five times.

    Press Escape.

    You'll notice "keydown fired" appears multiple times
    because old event listeners were never removed.

    Cleanup prevents duplicate listeners and memory leaks.
  */

  return (
    <div className="card">
      <h2>Escape Handler</h2>

      <button onClick={() => setIsOpen(true)}>
        Open Panel
      </button>

      {isOpen && (
        <div
          style={{
            marginTop: "15px",
            padding: "15px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <p>Panel is open.</p>
          <p>Press <strong>Escape</strong> to close it.</p>

          <button onClick={() => setIsOpen(false)}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default EscapeHandler;