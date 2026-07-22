// ? makes props optional. Default values are used when a prop is not passed.

interface ProfileCardProps {
  name?: string;
  role?: string;
  score?: number;
  skills?: string[];
}

function ProfileCard({
  name = "Unknown",
  role = "Intern",
  score = 0,
  skills = [],
}: ProfileCardProps) {
  return (
    <div className="card">
      <h2>{name}</h2>

      <p>Role: {role}</p>

      <p>Score: {score}</p>

      {skills.length > 0 && (
        <>
          <h4>Skills</h4>

          <ul>
            {skills.map((skill: string, index: number) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </>
      )}

      {/* If skills = [] is removed, TypeScript warns that
          skills may be undefined before calling .length */}
    </div>
  );
}

export default ProfileCard;