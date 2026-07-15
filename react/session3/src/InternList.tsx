import { useState } from "react";

interface Intern {
  id: number;
  name: string;
}

function InternList() {
  const [interns, setInterns] = useState<Intern[]>([]);
  const [inputName, setInputName] = useState<string>("");
  const [nextId, setNextId] = useState<number>(1);

  function handleAdd(): void {
    if (!inputName.trim()) return;

    setInterns((prev) => [
      ...prev,
      {
        id: nextId,
        name: inputName.trim(),
      },
    ]);

    setNextId((prev) => prev + 1);
    setInputName("");
  }

  function handleRemove(id: number): void {
    setInterns((prev) => prev.filter((intern) => intern.id !== id));
  }

  /*
    We use [...prev, newIntern] instead of push()
    because React state should never be mutated directly.
    The spread operator creates a new array, allowing React
    to detect the change and re-render.

    We use filter() to remove an item because it also returns
    a new array. Using splice() would modify the existing array,
    which can lead to bugs and prevent proper re-rendering.
  */

  return (
    <div className="card">
      <h2>Intern List</h2>

      <input
        type="text"
        placeholder="Intern Name"
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
      />

      <button onClick={handleAdd}>
        Add
      </button>

      <hr />

      <p>
        <strong>Total Interns:</strong> {interns.length}
      </p>

      <ul>
        {interns.map((intern) => (
          <li key={intern.id}>
            {intern.name}

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => handleRemove(intern.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InternList;