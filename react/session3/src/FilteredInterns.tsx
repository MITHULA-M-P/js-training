import { useEffect, useState } from "react";

interface Intern {
  id: number;
  name: string;
  score: number;
  role: string;
}

const allInterns: Intern[] = [
  { id: 1, name: "Rahul", score: 92, role: "Frontend" },
  { id: 2, name: "Priya", score: 78, role: "Backend" },
  { id: 3, name: "Amit", score: 45, role: "Frontend" },
  { id: 4, name: "Sneha", score: 95, role: "Fullstack" },
];

function FilteredInterns() {
  const [role, setRole] = useState<string>("all");
  const [filtered, setFiltered] = useState<Intern[]>(allInterns);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setIsLoading(true);

    const timer = setTimeout(() => {
      const result =
        role === "all"
          ? allInterns
          : allInterns.filter((intern) => intern.role === role);

      setFiltered(result);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [role]);

  /*
    Explore:

    1. No dependency array:
       useEffect() runs after EVERY render.
       Since it updates state, it can trigger continuous re-renders.

    2. Empty dependency array []:
       Runs ONLY once when the component mounts.
       Changing the dropdown will NOT update the filtered list.

    3. [role]:
       Runs once on mount and again whenever the role changes.
       This is the correct dependency for this effect.
  */

  return (
    <div className="card">
      <h2>Filtered Interns</h2>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="all">All</option>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="Fullstack">Fullstack</option>
      </select>

      <hr />

      {isLoading ? (
        <p>Updating...</p>
      ) : (
        <ul>
          {filtered.map((intern) => (
            <li key={intern.id}>
              <strong>{intern.name}</strong> — {intern.role}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FilteredInterns;