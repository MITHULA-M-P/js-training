import Dashboard from "./Dashboard";
import ProfileCard from "./ProfileCard";
import InternProfile, { type Intern } from "./InternProfile";

const rahul: Intern = {
  id: 1,
  name: "Rahul",
  score: 92,
  isPresent: true,
  skills: ["React", "TypeScript", "Node.js"],
};

function App() {
  return (
    <>
      <ProfileCard
        name="Rahul"
        role="Frontend"
        score={92}
        skills={["React", "TypeScript"]}
      />

      <InternProfile intern={rahul} />

      <Dashboard />
    </>
  );
}

export default App;
