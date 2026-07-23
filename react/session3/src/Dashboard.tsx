import { useEffect, useRef, useState } from "react";

interface Intern {
  id: number;
  name: string;
  score: number;
  role: string;
  isPresent: boolean;
}

function Dashboard() {
  const [interns, setInterns] = useState<Intern[]>([]);
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [panelOpen, setPanelOpen] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Load interns once after the component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setInterns([
        {
          id: 1,
          name: "Rahul",
          score: 92,
          role: "Frontend",
          isPresent: true,
        },
        {
          id: 2,
          name: "Priya",
          score: 78,
          role: "Backend",
          isPresent: true,
        },
        {
          id: 3,
          name: "Amit",
          score: 45,
          role: "Frontend",
          isPresent: false,
        },
        {
          id: 4,
          name: "Sneha",
          score: 95,
          role: "Fullstack",
          isPresent: true,
        },
      ]);

      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Auto-focus the search box when the panel opens
  useEffect(() => {
    if (panelOpen) {
      searchInputRef.current?.focus();
    }
  }, [panelOpen]);

  // Derived data (don't store in state)
  const filteredInterns = interns.filter((intern) =>
    intern.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="card">
        <h2>Intern Dashboard</h2>
        <p>Loading interns...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Intern Dashboard</h2>

      <button onClick={() => setPanelOpen((prev) => !prev)}>
        {panelOpen ? "Hide Search" : "Show Search"}
      </button>

      {panelOpen && (
        <div style={{ margin: "15px 0" }}>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search intern..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}

      <p>
        <strong>
          Showing {filteredInterns.length} of {interns.length} interns
        </strong>
      </p>

      {filteredInterns.map((intern) => (
        <div
          key={intern.id}
          style={{
            border: "1px solid #ddd",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "8px",
          }}
        >
          <h3>{intern.name}</h3>

          <p>Role: {intern.role}</p>

          <p>Score: {intern.score}</p>

          <span
            style={{
              background: intern.score >= 50 ? "green" : "red",
              color: "white",
              padding: "4px 10px",
              borderRadius: "5px",
            }}
          >
            {intern.score >= 50 ? "Pass" : "Fail"}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
