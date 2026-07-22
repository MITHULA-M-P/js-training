import { useState } from "react";

interface Intern {
  id: number;
  name: string;
  isPresent: boolean;
}

function StateTypes() {
  // TypeScript automatically infers these types
  const [name, setName] = useState("");
  const [score, setScore] = useState(0);
  const [isActive, setIsActive] = useState(false);

  // Explicit types are required because the initial values are ambiguous
  const [selected, setSelected] = useState<Intern | null>(null);
  const [interns, setInterns] = useState<Intern[]>([]);

  /*
    Explore:

    1. setScore("92")
       Error:
       Argument of type 'string' is not assignable to parameter of type 'SetStateAction<number>'.

    2. setSelected({ id: 1, name: "Rahul" })
       Error:
       Property 'isPresent' is missing in type
       '{ id: number; name: string; }'
       but required in type 'Intern'.

    TypeScript prevents invalid data from being stored in state.
  */

  return (
    <div className="card">
      <h2>State Types</h2>

      <p>
        <strong>Name:</strong> {name || "(none)"}
      </p>

      <p>
        <strong>Score:</strong> {score}
      </p>

      <p>
        <strong>Active:</strong> {isActive ? "Yes" : "No"}
      </p>

      <p>
        <strong>Selected:</strong>{" "}
        {selected ? selected.name : "(none)"}
      </p>

      <p>
        <strong>Intern Count:</strong> {interns.length}
      </p>

      <button onClick={() => setName("Rahul")}>
        Set Name
      </button>

      <button onClick={() => setScore(92)}>
        Set Score
      </button>

      <button onClick={() => setIsActive(true)}>
        Activate
      </button>

      <button
        onClick={() =>
          setSelected({
            id: 1,
            name: "Rahul",
            isPresent: true,
          })
        }
      >
        Select Intern
      </button>

      <button
        onClick={() =>
          setInterns([
            {
              id: 1,
              name: "Rahul",
              isPresent: true,
            },
            {
              id: 2,
              name: "Priya",
              isPresent: false,
            },
          ])
        }
      >
        Load Interns
      </button>
    </div>
  );
}

export default StateTypes;