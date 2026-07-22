import { useEffect, useState } from "react";

interface Intern {
  id: number;
  name: string;
  score: number;
  role: string;
}

function InternLoader() {
  const [interns, setInterns] = useState<Intern[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsLoading(true);

    // Data fetching is placed inside useEffect so it runs
    // after the component renders. If it were inside the
    // component body, it would execute on every render,
    // causing repeated API calls and possible infinite loops.

    const timer = setTimeout(() => {
      setInterns([
        {
          id: 1,
          name: "Rahul",
          score: 92,
          role: "Frontend",
        },
        {
          id: 2,
          name: "Priya",
          score: 78,
          role: "Backend",
        },
        {
          id: 3,
          name: "Amit",
          score: 45,
          role: "Frontend",
        },
        {
          id: 4,
          name: "Sneha",
          score: 95,
          role: "Fullstack",
        },
      ]);

      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="card">
        <h2>Intern Loader</h2>
        <p>Loading interns...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Intern Loader</h2>

      <ul>
        {interns.map((intern) => (
          <li key={intern.id}>
            <strong>{intern.name}</strong> — {intern.role} — {intern.score}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InternLoader;